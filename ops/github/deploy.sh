#!/bin/bash

# SuNaAI-Lab GitHub Pages Deployment Script
# This script builds and deploys your Next.js app to GitHub Pages

set -e

echo "🚀 Starting SuNaAI-Lab GitHub Pages Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the web app directory.${NC}"
    exit 1
fi

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo -e "${RED}❌ Error: Git repository not initialized. Please run 'git init' first.${NC}"
    exit 1
fi

# Check if remote origin is set
if ! git remote get-url origin > /dev/null 2>&1; then
    echo -e "${RED}❌ Error: Git remote 'origin' not set. Please add your GitHub repository.${NC}"
    echo -e "${YELLOW}Example: git remote add origin https://github.com/yourusername/sunaai-lab.git${NC}"
    exit 1
fi

echo -e "${YELLOW}📦 Installing dependencies...${NC}"
npm install

echo -e "${YELLOW}🔨 Building the app for production...${NC}"
npm run build

echo -e "${YELLOW}📁 Creating out directory for GitHub Pages...${NC}"
mkdir -p out

echo -e "${YELLOW}📋 Copying built files to out directory...${NC}"
cp -r .next/out/* out/ 2>/dev/null || cp -r .next/static out/ 2>/dev/null || echo "No static files to copy"

echo -e "${YELLOW}📝 Creating .nojekyll file (required for GitHub Pages)...${NC}"
touch out/.nojekyll

echo -e "${YELLOW}📝 Creating CNAME file for custom domain...${NC}"
echo "sunaai-lab.com" > out/CNAME

echo -e "${YELLOW}📝 Creating README for GitHub Pages...${NC}"
cat > out/README.md << EOF
# SuNaAI-Lab Website

This is the deployed version of the SuNaAI-Lab website.

Visit: https://sunaai-lab.com

## Repository
https://github.com/yourusername/sunaai-lab
EOF

echo -e "${YELLOW}🔀 Switching to gh-pages branch...${NC}"
git checkout -b gh-pages 2>/dev/null || git checkout gh-pages

echo -e "${YELLOW}🗑️ Clearing old files...${NC}"
git rm -rf . || true

echo -e "${YELLOW}📁 Adding new built files...${NC}"
git add out/

echo -e "${YELLOW}📋 Moving files to root...${NC}"
git mv out/* . 2>/dev/null || true
rmdir out 2>/dev/null || true

echo -e "${YELLOW}📝 Committing changes...${NC}"
git add .
git commit -m "Deploy SuNaAI-Lab website to GitHub Pages" || true

echo -e "${YELLOW}🚀 Pushing to GitHub...${NC}"
git push origin gh-pages --force

echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo -e "${YELLOW}🌐 Your website will be available at:${NC}"
echo -e "${GREEN}   https://yourusername.github.io/sunaai-lab${NC}"
echo -e "${YELLOW}🔗 After setting up custom domain:${NC}"
echo -e "${GREEN}   https://sunaai-lab.com${NC}"

echo -e "${YELLOW}📋 Next steps:${NC}"
echo -e "${YELLOW}1. Go to your GitHub repository settings${NC}"
echo -e "${YELLOW}2. Enable GitHub Pages (Source: gh-pages branch)${NC}"
echo -e "${YELLOW}3. Add custom domain: sunaai-lab.com${NC}"
echo -e "${YELLOW}4. Wait for DNS propagation (5-15 minutes)${NC}"

# Switch back to main branch
git checkout main 2>/dev/null || git checkout master 2>/dev/null || echo "Note: Please switch back to your main branch manually"
