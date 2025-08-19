# 🚀 SuNaAI-Lab GitHub Pages Deployment Guide

**FREE Professional Hosting with Custom Domain!**

## 💰 **Cost Savings**
- **AWS ECS:** $71.10/month = $853.20/year
- **GitHub Pages:** $0/month = $0/year
- **Domain:** $10-15/year
- **Total Savings:** **$838-843/year!** 🎉

---

## 📋 **Prerequisites**

### **1. GitHub Account**
- ✅ GitHub account created
- ✅ Git installed locally

### **2. Domain Name**
- ✅ Purchase `sunaai-lab.com` (or your preferred domain)
- **Cost:** $10-15/year from any registrar

### **3. Local Setup**
- ✅ SuNaAI-Lab code ready
- ✅ Node.js and npm installed

---

## 🚀 **Step-by-Step Deployment**

### **Step 1: Create GitHub Repository**

1. **Go to GitHub.com** and sign in
2. **Click "New repository"**
3. **Repository name:** `sunaai-lab`
4. **Description:** `SuNaAI-Lab - Remote Collaborative AI Lab`
5. **Visibility:** Public (required for free GitHub Pages)
6. **Click "Create repository"**

### **Step 2: Push Your Code to GitHub**

```bash
# Navigate to your project directory
cd sunaai-lab

# Initialize git (if not already done)
git init

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/sunaai-lab.git

# Add all files
git add .

# Commit
git commit -m "Initial commit: SuNaAI-Lab website"

# Push to main branch
git push -u origin main
```

### **Step 3: Deploy to GitHub Pages**

```bash
# Navigate to web app directory
cd apps/web

# Make deployment script executable
chmod +x ../../ops/github/deploy.sh

# Run deployment script
../../ops/github/deploy.sh
```

**What this script does:**
- ✅ Builds your Next.js app
- ✅ Creates static export
- ✅ Pushes to `gh-pages` branch
- ✅ Sets up custom domain

---

## ⚙️ **Step 4: Enable GitHub Pages**

### **In GitHub Repository:**

1. **Go to Settings** → **Pages**
2. **Source:** Select `Deploy from a branch`
3. **Branch:** Select `gh-pages` → `/ (root)`
4. **Click Save**

### **Add Custom Domain:**

1. **Custom domain:** Enter `sunaai-lab.com`
2. **Check "Enforce HTTPS"**
3. **Click Save**

---

## 🌐 **Step 5: Configure DNS**

### **At Your Domain Registrar:**

Add these DNS records:

| Type | Name | Value |
|------|------|-------|
| **A** | `@` | `185.199.108.153` |
| **A** | `@` | `185.199.109.153` |
| **A** | `@` | `185.199.110.153` |
| **A** | `@` | `185.199.111.153` |
| **CNAME** | `www` | `YOUR_USERNAME.github.io` |

**Note:** Replace `YOUR_USERNAME` with your actual GitHub username.

---

## ⏱️ **Step 6: Wait for Propagation**

- **DNS propagation:** 5-15 minutes
- **GitHub Pages deployment:** 2-5 minutes
- **SSL certificate:** 5-10 minutes

---

## 🎉 **Success Indicators**

Your deployment is successful when:
- ✅ Website accessible at `https://sunaai-lab.com`
- ✅ HTTPS working (green lock in browser)
- ✅ All pages loading correctly
- ✅ Images and styles working

---

## 🔄 **Updating Your Website**

### **Automatic Updates:**
```bash
# Make changes to your code
# Then run deployment again
cd apps/web
../../ops/github/deploy.sh
```

### **Manual Updates:**
1. **Edit files locally**
2. **Commit and push to main branch**
3. **Run deployment script**
4. **Changes go live in 2-5 minutes**

---

## 🚨 **Troubleshooting**

### **Common Issues:**

1. **404 Error:**
   - Check if `gh-pages` branch exists
   - Verify GitHub Pages is enabled

2. **Custom Domain Not Working:**
   - Wait for DNS propagation
   - Check DNS records are correct

3. **Build Errors:**
   - Check Node.js version (use 18+)
   - Verify all dependencies installed

4. **Images Not Loading:**
   - Check if images are in `public` folder
   - Verify image paths are correct

---

## 📱 **Mobile Compatibility**

✅ **Your website is already mobile-responsive!**  
✅ **Works perfectly on all devices**  
✅ **No additional configuration needed**  

---

## 🎯 **What You Get**

- 🌐 **Professional hosting:** FREE
- 🔗 **Custom domain:** `sunaai-lab.com`
- 🔒 **SSL certificate:** FREE
- 🚀 **Global CDN:** FREE
- 📱 **Mobile responsive:** Already done
- 🔄 **Easy updates:** One command deployment
- 💰 **Cost:** $0/month (just domain cost)

---

## 🆘 **Need Help?**

If you encounter issues:
1. Check GitHub Pages documentation
2. Verify DNS settings
3. Check repository settings
4. Look at deployment logs

---

**Ready to deploy? Let's get your SuNaAI-Lab website live for FREE! 🚀**
