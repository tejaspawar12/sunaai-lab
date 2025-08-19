#!/bin/bash

# SuNaAI-Lab AWS Deployment Script
# Usage: ./deploy.sh [region] [account-id]

set -e

# Configuration
REGION=${1:-us-east-1}
ACCOUNT_ID=${2:-}
CLUSTER_NAME="sunaai-lab-cluster"
SERVICE_NAME="sunaai-lab-service"
TASK_FAMILY="sunaai-lab"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting SuNaAI-Lab AWS Deployment...${NC}"
echo -e "${YELLOW}Region: ${REGION}${NC}"
echo -e "${YELLOW}Account ID: ${ACCOUNT_ID}${NC}"

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI is not installed. Please install it first.${NC}"
    exit 1
fi

# Check if logged in to AWS
if ! aws sts get-caller-identity &> /dev/null; then
    echo -e "${RED}❌ Not logged in to AWS. Please run 'aws configure' first.${NC}"
    exit 1
fi

# Function to replace placeholders in JSON files
replace_placeholders() {
    local file=$1
    sed -i "s/REGION/${REGION}/g" "$file"
    sed -i "s/ACCOUNT_ID/${ACCOUNT_ID}/g" "$file"
}

# Function to create ECR repositories
create_ecr_repositories() {
    echo -e "${YELLOW}📦 Creating ECR repositories...${NC}"
    
    # Create web repository
    aws ecr create-repository \
        --repository-name sunaai-web \
        --region $REGION \
        --image-scanning-configuration scanOnPush=true \
        --encryption-configuration encryptionType=AES256 || true
    
    # Create mmaze repository
    aws ecr create-repository \
        --repository-name sunaai-mmaze \
        --region $REGION \
        --image-scanning-configuration scanOnPush=true \
        --encryption-configuration encryptionType=AES256 || true
    
    echo -e "${GREEN}✅ ECR repositories created/verified${NC}"
}

# Function to build and push Docker images
build_and_push_images() {
    echo -e "${YELLOW}🐳 Building and pushing Docker images...${NC}"
    
    # Get ECR login token
    aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com
    
    # Build and push web image
    echo -e "${YELLOW}Building web image...${NC}"
    docker build -t sunaai-web ../../apps/web/
    docker tag sunaai-web:latest $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/sunaai-web:latest
    docker push $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/sunaai-web:latest
    
    # Build and push mmaze image
    echo -e "${YELLOW}Building mmaze image...${NC}"
    docker build -t sunaai-mmaze ../../services/m-maze-api/
    docker tag sunaai-mmaze:latest $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/sunaai-mmaze:latest
    docker push $ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/sunaai-mmaze:latest
    
    echo -e "${GREEN}✅ Docker images built and pushed${NC}"
}

# Function to create ECS cluster
create_ecs_cluster() {
    echo -e "${YELLOW}🏗️ Creating ECS cluster...${NC}"
    
    aws ecs create-cluster \
        --cluster-name $CLUSTER_NAME \
        --region $REGION \
        --capacity-providers FARGATE \
        --default-capacity-provider-strategy capacityProvider=FARGATE,weight=1 || true
    
    echo -e "${GREEN}✅ ECS cluster created/verified${NC}"
}

# Function to register task definition
register_task_definition() {
    echo -e "${YELLOW}📋 Registering task definition...${NC}"
    
    # Replace placeholders in task definition
    replace_placeholders "ecs-task-definition.json"
    
    aws ecs register-task-definition \
        --cli-input-json file://ecs-task-definition.json \
        --region $REGION
    
    echo -e "${GREEN}✅ Task definition registered${NC}"
}

# Function to create service
create_service() {
    echo -e "${YELLOW}🚀 Creating ECS service...${NC}"
    
    # Replace placeholders in service definition
    replace_placeholders "ecs-service-definition.json"
    
    aws ecs create-service \
        --cli-input-json file://ecs-service-definition.json \
        --region $REGION || true
    
    echo -e "${GREEN}✅ ECS service created/verified${NC}"
}

# Main deployment flow
main() {
    if [ -z "$ACCOUNT_ID" ]; then
        echo -e "${RED}❌ Please provide your AWS Account ID${NC}"
        echo -e "${YELLOW}Usage: ./deploy.sh [region] [account-id]${NC}"
        exit 1
    fi
    
    create_ecr_repositories
    build_and_push_images
    create_ecs_cluster
    register_task_definition
    create_service
    
    echo -e "${GREEN}🎉 Deployment completed successfully!${NC}"
    echo -e "${YELLOW}Next steps:${NC}"
    echo -e "${YELLOW}1. Set up Application Load Balancer${NC}"
    echo -e "${YELLOW}2. Configure security groups and VPC${NC}"
    echo -e "${YELLOW}3. Set up domain and SSL certificate${NC}"
}

# Run main function
main "$@"
