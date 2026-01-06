# Auto Loan Checker - Deployment Guide

## Deploy to Vercel with Your GoDaddy Domain

### Step 1: Push Your Code to GitHub

1. **Create a GitHub account** (if you don't have one):
   - Go to https://github.com
   - Click "Sign up" and follow the instructions

2. **Create a new repository**:
   - Click the "+" icon in the top right
   - Select "New repository"
   - Name it: `auto-loan-checker`
   - Make it **Public**
   - Click "Create repository"

3. **Upload your code**:
   - On your computer, open Terminal (Mac) or Command Prompt (Windows)
   - Navigate to your project folder:
     ```bash
     cd /path/to/your/project
     ```

   - Run these commands one by one:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/auto-loan-checker.git
     git push -u origin main
     ```

   Replace `YOUR-USERNAME` with your actual GitHub username.

---

### Step 2: Deploy to Vercel

1. **Create a Vercel account**:
   - Go to https://vercel.com
   - Click "Sign Up"
   - Choose "Continue with GitHub" (easiest option)
   - Authorize Vercel to access your GitHub

2. **Import your project**:
   - Click "Add New" → "Project"
   - Find your `auto-loan-checker` repository
   - Click "Import"

3. **Configure the project**:
   - **Framework Preset**: Vite (should auto-detect)
   - **Root Directory**: Leave as `.`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. **Add Environment Variables** (CRITICAL):
   - Click "Environment Variables"
   - Add these two variables:

   ```
   VITE_SUPABASE_URL
   Value: [Your Supabase URL from .env file]

   VITE_SUPABASE_ANON_KEY
   Value: [Your Supabase Anon Key from .env file]
   ```

   **How to find these values:**
   - Open your `.env` file in this project
   - Copy the values after `=` for each variable

5. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes for deployment to complete
   - You'll get a URL like: `auto-loan-checker.vercel.app`
   - Test it to make sure everything works!

---

### Step 3: Connect Your GoDaddy Domain

1. **Get your domain ready in Vercel**:
   - In your Vercel project, click "Settings"
   - Click "Domains"
   - Type your domain name (e.g., `yourdomain.com`)
   - Click "Add"

2. **Vercel will show you DNS records to add**. It will look something like:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

3. **Configure GoDaddy DNS**:
   - Log into your GoDaddy account
   - Go to "My Products"
   - Find your domain, click "DNS" or "Manage DNS"

4. **Add/Update DNS Records**:

   **For the A Record:**
   - Click "Add" or edit existing A record with name "@"
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21` (or whatever Vercel shows)
   - TTL: `600` (or default)
   - Save

   **For the CNAME Record:**
   - Click "Add" or edit existing CNAME with name "www"
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com` (or whatever Vercel shows)
   - TTL: `600` (or default)
   - Save

5. **Wait for DNS propagation**:
   - Can take 5 minutes to 48 hours (usually 10-30 minutes)
   - Check status in Vercel - it will show "Valid Configuration" when ready
   - SSL certificate will be automatically issued

6. **Test your site**:
   - Visit `https://yourdomain.com`
   - Should see your Auto Loan Checker app!

---

## Troubleshooting

### "Environment variables not working"
- Make sure you added them in Vercel dashboard
- Redeploy after adding variables (Vercel → Deployments → three dots → Redeploy)

### "DNS not updating"
- Wait at least 30 minutes
- Clear your browser cache
- Try in incognito/private browsing mode
- Check DNS propagation: https://dnschecker.org

### "Site shows 404 error"
- Make sure `vercel.json` file is in your project root
- Redeploy from Vercel dashboard

### "Database not working"
- Verify Supabase environment variables are correct
- Check Supabase dashboard to ensure database tables exist
- Look at browser console (F12) for error messages

---

## Environment Variables Reference

Your `.env` file should contain:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**IMPORTANT:** Never commit your `.env` file to GitHub! It's already in `.gitignore` to protect your keys.

---

## Updating Your Site

Whenever you make changes:

1. Push to GitHub:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```

2. Vercel automatically deploys your changes!
   - Watch the deployment in Vercel dashboard
   - Usually takes 1-2 minutes

---

## Cost

- **Vercel**: FREE (more than enough for this project)
- **Supabase**: FREE tier (includes database)
- **GoDaddy Domain**: Whatever you're already paying (usually $10-20/year)

**Total additional cost: $0** 🎉

---

## Need Help?

Common issues:
- GoDaddy DNS changes: Can take up to 48 hours, but usually 10-30 minutes
- Forgot environment variables: Add them in Vercel → Project Settings → Environment Variables
- Deployment failed: Check the build logs in Vercel for error messages

---

## Summary

1. ✅ Push code to GitHub
2. ✅ Deploy to Vercel (free)
3. ✅ Add environment variables in Vercel
4. ✅ Update GoDaddy DNS to point to Vercel
5. ✅ Wait for DNS propagation
6. ✅ Visit your domain - it works!
