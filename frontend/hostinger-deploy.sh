#!/bin/bash

# Hostinger Deployment Script for KYC & AML Platform
# Make sure to run this script from your project root directory

echo "🚀 Starting Hostinger deployment process..."

# Step 1: Install dependencies
echo "📦 Installing dependencies..."
npm install

# Step 2: Build the application
echo "🔨 Building the application..."
npm run build

# Step 3: Create deployment package
echo "📁 Creating deployment package..."
mkdir -p hostinger-deploy
cp -r dist/* hostinger-deploy/
cp .htaccess hostinger-deploy/
cp .env.example hostinger-deploy/.env

# Step 4: Create zip file for easy upload
echo "🗜️ Creating zip file..."
cd hostinger-deploy
zip -r ../hostinger-deployment.zip .
cd ..

echo "✅ Deployment package ready!"
echo ""
echo "📋 Next steps:"
echo "1. Upload hostinger-deployment.zip to your Hostinger File Manager"
echo "2. Extract the zip file in your public_html directory"
echo "3. Update the .env file with your Supabase credentials"
echo "4. Configure your custom domain in Hostinger control panel"
echo "5. Enable SSL certificate"
echo ""
echo "📁 Files ready for upload:"
echo "   - hostinger-deployment.zip (contains all files)"
echo "   - deployment-guide.md (detailed instructions)"
echo ""
echo "🌐 Your application will be available at your custom domain once deployed!"