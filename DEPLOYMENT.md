# Deploy Your Portfolio - GitHub Pages & Vercel Guide

## 🌐 **Option 1: GitHub Pages (Free & Easy)**

### Setup Steps:

1. **Go to your repository settings:**
   - Visit: https://github.com/Ramanshh17/Portfolio/settings
   - Click **Pages** in the left sidebar

2. **Configure GitHub Pages:**
   - Under "Build and deployment"
   - Select **Source**: `Deploy from a branch`
   - Select **Branch**: `main` (root folder)
   - Click **Save**

3. **Your site will be published at:**
   ```
   https://Ramanshh17.github.io/Portfolio/
   ```

4. **Wait 1-2 minutes**, then visit the URL above

### ✅ Already Fixed For You:
- Added `.nojekyll` file (prevents Jekyll processing)
- Added `404.html` (handles profile routing)
- These files ensure the profile links work correctly!

---

## 🚀 **Option 2: Vercel (Recommended - Faster)**

### Setup Steps:

1. **Connect your GitHub to Vercel:**
   - Go to: https://vercel.com/import
   - Click "Import Git Repository"
   - Select your GitHub account
   - Search for "Portfolio" repository
   - Click "Import"

2. **Configure Vercel (Most settings are automatic):**
   - **Project Name**: `portfolio` (or your choice)
   - **Framework Preset**: `Other` (since it's static HTML)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: Leave empty
   - **Output Directory**: Leave empty
   - Click **Deploy**

3. **Your site will be at:**
   ```
   https://your-vercel-username.vercel.app
   ```

4. **Add a Custom Domain (Optional):**
   - After deployment, go to **Settings** → **Domains**
   - Add your custom domain (if you own one)

### ✅ Vercel Benefits:
- ⚡ **Faster loading** (Vercel's CDN is worldwide)
- 🔄 **Auto-deploys** when you push to `main` branch
- 📊 **Analytics & monitoring** included free
- 🌍 **Works perfectly** with your routing setup

---

## 📊 **Comparison**

| Feature | GitHub Pages | Vercel |
|---------|-------------|--------|
| Cost | Free | Free |
| Custom Domain | Yes | Yes |
| Auto-Deploy | Yes | Yes |
| Speed | Good | Excellent |
| Analytics | No | Yes |
| Setup Difficulty | Easy | Easy |
| Recommended | ✅ | ✅✅ |

---

## 🔍 **Test Locally Before Publishing**

Make sure everything works locally first:

```bash
cd c:\Users\user\Desktop\portfolio
python -m http.server 8080
```

Then visit: http://localhost:8080

Test all profiles:
- Click "RAMANSH" intro
- Try each profile (Recruiter, Developer, Adventurer, Stalker)
- Click resume and LinkedIn links
- Check mobile responsiveness

---

## 📝 **After Deployment Checklist**

- [ ] Link works from laptop browser
- [ ] Link works from mobile browser  
- [ ] Link works from different network (phone hotspot)
- [ ] Profile routes work (`/profile/recruiter/`, etc.)
- [ ] Resume PDF downloads correctly
- [ ] LinkedIn link opens in new tab
- [ ] Navigation links work properly

---

## 🔗 **Your Deployment URLs**

Once set up:
- **GitHub Pages**: https://Ramanshh17.github.io/Portfolio/
- **Vercel**: https://portfolio-[your-username].vercel.app

You can use EITHER one, or both! Share whichever you prefer.

---

## ❓ Need Help?

If profile routes show "Index of" directory listing:
- ✅ Already fixed with `.nojekyll` and `404.html` files
- These files are now committed and pushed to GitHub

If deployment doesn't work:
- Verify `main` branch is set in GitHub Pages settings
- Wait 2-3 minutes for GitHub Pages to rebuild
- Clear browser cache (Ctrl+Shift+Del)
