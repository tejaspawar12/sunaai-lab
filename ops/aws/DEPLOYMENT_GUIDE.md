# 🚀 SuNaAI-Lab AWS Deployment Guide

This guide will walk you through deploying your SuNaAI-Lab website to AWS step by step.

## 📋 **Prerequisites**

### **1. AWS Account Setup**
- ✅ AWS Account with billing enabled
- ✅ AWS CLI installed and configured
- ✅ Appropriate permissions (ECS, ECR, IAM, VPC, etc.)

### **2. Local Environment**
- ✅ Docker running locally
- ✅ Website working locally (✅ COMPLETED)
- ✅ AWS CLI configured with your credentials

## 🎯 **Deployment Architecture**

```
Internet → Route 53 → Application Load Balancer → ECS Fargate → Containers
                                    ↓
                              Target Groups
                                    ↓
                              ECS Services (Web + M-Maze)
```

## 📁 **Files Created**

1. **`ecs-task-definition.json`** - Container configuration
2. **`ecs-service-definition.json`** - Service configuration  
3. **`alb-config.json`** - Load balancer configuration
4. **`deploy.sh`** - Automated deployment script
5. **`DEPLOYMENT_GUIDE.md`** - This guide

## 🚀 **Step-by-Step Deployment**

### **Phase 1: Infrastructure Setup**

#### **Step 1: Get Your AWS Account ID**
```bash
aws sts get-caller-identity --query Account --output text
```

#### **Step 2: Choose Your AWS Region**
- **Recommended:** `us-east-1` (N. Virginia)
- **Alternative:** `us-west-2` (Oregon), `eu-west-1` (Ireland)

#### **Step 3: Create VPC and Security Groups**
```bash
# Create VPC (if you don't have one)
aws ec2 create-vpc --cidr-block 10.0.0.0/16 --region YOUR_REGION

# Create security groups
aws ec2 create-security-group \
    --group-name sunaai-lab-sg \
    --description "Security group for SuNaAI-Lab" \
    --vpc-id vpc-xxxxxxxxx \
    --region YOUR_REGION

# Add inbound rules
aws ec2 authorize-security-group-ingress \
    --group-id sg-xxxxxxxxx \
    --protocol tcp \
    --port 80 \
    --cidr 0.0.0.0/0 \
    --region YOUR_REGION

aws ec2 authorize-security-group-ingress \
    --group-id sg-xxxxxxxxx \
    --protocol tcp \
    --port 443 \
    --cidr 0.0.0.0/0 \
    --region YOUR_REGION
```

### **Phase 2: Deploy to ECS**

#### **Step 4: Run the Deployment Script**
```bash
cd ops/aws
chmod +x deploy.sh
./deploy.sh YOUR_REGION YOUR_ACCOUNT_ID
```

**Example:**
```bash
./deploy.sh us-east-1 123456789012
```

**What this script does:**
- ✅ Creates ECR repositories
- ✅ Builds and pushes Docker images
- ✅ Creates ECS cluster
- ✅ Registers task definition
- ✅ Creates ECS service

### **Phase 3: Load Balancer Setup**

#### **Step 5: Create Application Load Balancer**
```bash
# Create ALB
aws elbv2 create-load-balancer \
    --name sunaai-lab-alb \
    --subnets subnet-xxxxxxxxx subnet-yyyyyyyyy \
    --security-groups sg-xxxxxxxxx \
    --region YOUR_REGION

# Create target group
aws elbv2 create-target-group \
    --name sunaai-lab-tg \
    --protocol HTTP \
    --port 3000 \
    --vpc-id vpc-xxxxxxxxx \
    --target-type ip \
    --health-check-path /api/healthz \
    --region YOUR_REGION

# Create listener
aws elbv2 create-listener \
    --load-balancer-arn arn:aws:elasticloadbalancing:REGION:ACCOUNT:loadbalancer/app/sunaai-lab-alb/xxx \
    --protocol HTTP \
    --port 80 \
    --default-actions Type=forward,TargetGroupArn=arn:aws:elasticloadbalancing:REGION:ACCOUNT:targetgroup/sunaai-lab-tg/xxx \
    --region YOUR_REGION
```

### **Phase 4: Domain and SSL**

#### **Step 6: Buy Domain (Optional)**
- Go to Route 53 or any domain registrar
- Buy `sunaai-lab.com` (or your preferred domain)

#### **Step 7: Request SSL Certificate**
```bash
# Request certificate
aws acm request-certificate \
    --domain-name yourdomain.com \
    --validation-method DNS \
    --region YOUR_REGION

# Add HTTPS listener to ALB
aws elbv2 create-listener \
    --load-balancer-arn arn:aws:elasticloadbalancing:REGION:ACCOUNT:loadbalancer/app/sunaai-lab-alb/xxx \
    --protocol HTTPS \
    --port 443 \
    --certificates CertificateArn=arn:aws:acm:REGION:ACCOUNT:certificate/xxx \
    --default-actions Type=forward,TargetGroupArn=arn:aws:elasticloadbalancing:REGION:ACCOUNT:targetgroup/sunaai-lab-tg/xxx \
    --region YOUR_REGION
```

#### **Step 8: Configure DNS**
- Point your domain to the ALB DNS name
- Wait for SSL certificate validation

## 🔧 **Configuration Updates Needed**

### **Update Placeholder Values**
In all JSON files, replace:
- `ACCOUNT_ID` → Your AWS Account ID
- `REGION` → Your chosen AWS region
- `subnet-xxxxxxxxx` → Your actual subnet IDs
- `sg-xxxxxxxxx` → Your actual security group ID
- `vpc-xxxxxxxxx` → Your actual VPC ID

## 📊 **Cost Estimation**

### **Monthly Costs (Approximate)**
- **ECS Fargate:** $30-50 (2 tasks, 1GB RAM each)
- **Application Load Balancer:** $20-25
- **ECR Storage:** $5-10
- **Data Transfer:** $5-15
- **Route 53:** $0.50 per hosted zone
- **Total:** **$60-100/month**

## 🚨 **Troubleshooting**

### **Common Issues**
1. **Permission Denied** → Check IAM roles and policies
2. **VPC Configuration** → Ensure subnets are in different AZs
3. **Health Check Failures** → Verify container health endpoints
4. **Image Pull Errors** → Check ECR repository permissions

### **Useful Commands**
```bash
# Check ECS service status
aws ecs describe-services --cluster sunaai-lab-cluster --services sunaai-lab-service --region YOUR_REGION

# Check task status
aws ecs list-tasks --cluster sunaai-lab-cluster --region YOUR_REGION

# View logs
aws logs describe-log-groups --log-group-name-prefix /ecs/sunaai-lab --region YOUR_REGION
```

## 🎉 **Success Indicators**

Your deployment is successful when:
- ✅ ECS service shows "RUNNING" status
- ✅ Load balancer health checks pass
- ✅ Website accessible via ALB DNS name
- ✅ All containers healthy

## 📞 **Next Steps After Deployment**

1. **Test your website** via the ALB DNS name
2. **Set up monitoring** with CloudWatch
3. **Configure auto-scaling** if needed
4. **Set up CI/CD pipeline** for future updates

## 🆘 **Need Help?**

If you encounter issues:
1. Check AWS CloudTrail for error logs
2. Verify all placeholder values are replaced
3. Ensure proper IAM permissions
4. Check VPC and security group configuration

---

**Ready to deploy? Let's get your SuNaAI-Lab website live on AWS! 🚀**
