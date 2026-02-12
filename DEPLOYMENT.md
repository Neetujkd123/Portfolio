# Deployment Guide

This guide covers deploying your Frontend Developer Portfolio to various hosting platforms.

## Prerequisites

- Project built successfully: `npm run build`
- `dist/` folder created with production-ready files

## 🚀 Deployment Options

### 1. Vercel (Recommended)

#### Step 1: Create Vercel Account
- Visit [vercel.com](https://vercel.com)
- Sign up with GitHub/GitLab/Bitbucket

#### Step 2: Deploy via Git
1. Push your code to GitHub
2. Go to Vercel dashboard
3. Click "New Project"
4. Select your repository
5. Vercel auto-detects Vite settings
6. Click "Deploy"

#### Step 3: Custom Domain
1. Go to project settings
2. Add custom domain
3. Update DNS records

**Advantages:**
- Zero-config deployment
- Automatic builds on push
- Preview deployments
- Fast CDN

---

### 2. Netlify

#### Step 1: Create Netlify Account
- Visit [netlify.com](https://netlify.com)
- Sign up with GitHub/GitLab/Bitbucket

#### Step 2: Connect Repository
1. Click "New site from Git"
2. Select your Git provider
3. Choose repository

#### Step 3: Configure Build
- Build command: `npm run build`
- Publish directory: `dist`
- Click "Deploy site"

#### Step 4: Custom Domain
1. Go to Site settings
2. Custom domain settings
3. Update DNS

**Advantages:**
- Continuous deployment
- Form handling
- Serverless functions
- Edge functions

---

### 3. GitHub Pages

#### Step 1: Update vite.config.js
```javascript
export default defineConfig({
  base: '/your-repo-name/', // if not deployed to root
  plugins: [react()],
})
```

#### Step 2: Create GitHub Actions Workflow
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

#### Step 3: Configure GitHub Pages
1. Go to repository Settings
2. Select GitHub Pages
3. Choose "gh-pages" branch
4. Save

**Advantages:**
- Free hosting
- Version control integration
- No account needed

---

### 4. Traditional Hosting (cPanel/FTP)

#### Step 1: Build Project
```bash
npm run build
```

#### Step 2: Upload Files
1. Connect via FTP/SFTP
2. Upload contents of `dist/` folder
3. Ensure `index.html` is in root directory

#### Step 3: Configure Server
- Point domain to hosting server
- Ensure SPA routing works (see below)

#### Step 4: SPA Routing Setup
If using traditional hosting, configure `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

### 5. AWS S3 + CloudFront

#### Step 1: Create S3 Bucket
1. Sign in to AWS Console
2. Create new S3 bucket
3. Enable static website hosting
4. Upload `dist/` contents

#### Step 2: Create CloudFront Distribution
1. Create CloudFront distribution
2. Set S3 bucket as origin
3. Update DNS to CloudFront URL

#### Step 3: SSL Certificate
Use AWS Certificate Manager for HTTPS

---

## 🔧 Environment Configuration

### Production Environment Variables
Create `.env.production`:

```
VITE_API_BASE_URL=https://api.yoursite.com
VITE_ENABLE_ANALYTICS=true
```

### Build Command
```bash
npm run build
```

This reads environment variables and optimizes the build.

---

## 📊 Monitoring & Analytics

### Add Google Analytics
1. Create Google Analytics account
2. Get Measurement ID
3. Add to `.env.production`
4. Implement GA tracking

### Error Monitoring
Consider using:
- Sentry for error tracking
- LogRocket for session replay
- Datadog for performance monitoring

---

## 🔒 Security Checklist

- ✅ HTTPS enabled on all domains
- ✅ Security headers configured
- ✅ Environment variables secured
- ✅ No sensitive data in code
- ✅ Regular dependency updates
- ✅ Content Security Policy (CSP) set

### Security Headers (Vercel/Netlify)
Add to `vercel.json` or `netlify.toml`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## 🚨 Troubleshooting

### Issue: Blank page on deployment
**Solution:** Check if `base` in `vite.config.js` matches deployment path

### Issue: Routes not working
**Solution:** Ensure SPA routing is configured on server

### Issue: Slow performance
**Solution:**
- Enable compression
- Use CDN
- Optimize images
- Check bundle size

### Issue: CORS errors
**Solution:**
- Check API endpoint configuration
- Set CORS headers on backend
- Use proxy if needed

---

## 📈 Performance Optimization

### Bundle Analysis
```bash
npm install --save-dev vite-plugin-visualizer
```

### Images
- Compress images before deploying
- Use WebP format
- Lazy load images

### Code Splitting
Already configured with Vite - routes load on demand

### Caching
- Set proper cache headers
- Versioned assets
- Service Worker for offline support

---

## 🔄 Continuous Deployment

### Update Process
1. Make changes locally
2. Commit and push to main branch
3. Platform automatically builds and deploys
4. Preview deployment before going live

### Rollback
Most platforms support instant rollbacks to previous deployments.

---

## 📞 Support Resources

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages Docs: https://pages.github.com
- Vite Deployment Guide: https://vitejs.dev/guide/static-deploy.html

---

**Choose the deployment platform that best fits your needs!**
