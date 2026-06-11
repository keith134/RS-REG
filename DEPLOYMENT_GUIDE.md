# 🚀 DEPLOY YOUR WEBSITE - COMPLETE GUIDE

After uploading to GitHub, you can deploy your Rover Scout website online for FREE or cheap!

---

## 🌍 DEPLOYMENT OPTIONS

| Platform | Cost | Setup Time | Best For |
|----------|------|-----------|----------|
| **Heroku** | Free → $5/month | 5 min | Easy Node.js hosting |
| **Vercel** | Free → $20/month | 5 min | Fast deployment |
| **Railway** | Free → $5/month | 5 min | Simple & reliable |
| **Render** | Free → $7/month | 10 min | Good free tier |
| **DigitalOcean App Platform** | $5/month | 15 min | Powerful & cheap |
| **AWS Amplify** | Free → varies | 15 min | Enterprise ready |

---

## ⭐ RECOMMENDED: HEROKU (Easiest)

### Step 1: Create Heroku Account
1. Go to https://www.heroku.com/
2. Click "Sign up"
3. Create account with email
4. Verify email

### Step 2: Install Heroku CLI
1. Download from https://devcenter.heroku.com/articles/heroku-cli
2. Install and restart terminal

### Step 3: Deploy from GitHub

**Option A: Using Dashboard (Easiest)**
1. Go to https://dashboard.heroku.com
2. Click "New" → "Create new app"
3. Enter app name: `rover-scout-website` (or similar)
4. Click "Create app"
5. Go to "Deploy" tab
6. Choose "GitHub" as deployment method
7. Connect your GitHub account
8. Search for `rover-scout-website` repository
9. Click "Connect"
10. Click "Deploy Branch" (or enable auto-deploy)

**Option B: Using Terminal**
```powershell
# Login to Heroku
heroku login

# Create app
heroku create rover-scout-website-yourname

# Push to Heroku
git push heroku main

# View logs
heroku logs --tail
```

### Step 4: Configure Environment Variables
1. Go to Heroku app dashboard
2. Click "Settings"
3. Click "Reveal Config Vars"
4. Add variables:
   - **Key:** `GMAIL_USER` | **Value:** your-email@gmail.com
   - **Key:** `GMAIL_PASSWORD` | **Value:** your-app-password
   - **Key:** `RECIPIENT_EMAIL` | **Value:** keithcharlespacatangdandan@gmail.com

5. Click "Add"
6. Restart app: More → "Restart all dynos"

### Step 5: Visit Your Website!
1. Go to https://rover-scout-website-yourname.herokuapp.com
2. Registration form should load!

### Step 6: Custom Domain (Optional)
1. Go to Heroku app "Settings"
2. Add "Domains and certificates"
3. Purchase domain (GoDaddy, Namecheap, etc.)
4. Configure DNS pointing to Heroku

---

## 🚀 ALTERNATIVE: RAILWAY (Simpler!)

### Step 1: Create Railway Account
1. Go to https://railway.app
2. Sign up with GitHub
3. Authorize Railway

### Step 2: Deploy from GitHub
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Select your `rover-scout-website` repository
4. Select branch: `main`
5. Wait for deployment

### Step 3: Add Environment Variables
1. Click on your deployed app
2. Go to "Variables" tab
3. Add:
   - `GMAIL_USER`
   - `GMAIL_PASSWORD`
   - `RECIPIENT_EMAIL`

### Step 4: Get Your URL
1. Go to "Settings" tab
2. Copy your Railway URL
3. Visit: `https://your-railway-app.up.railway.app`

---

## 🔗 ALTERNATIVE: VERCEL (Fast!)

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub
3. Authorize Vercel

### Step 2: Deploy
1. Click "New Project"
2. Select your `rover-scout-website` repository
3. Configure:
   - **Framework Preset:** Other (Node.js)
   - **Build Command:** `npm install`
   - **Output Directory:** public
4. Add environment variables (same as Heroku)
5. Click "Deploy"

---

## 📊 DATABASE UPGRADE (Optional)

Currently your website stores data in JSON. For production, upgrade to a database:

### MongoDB Atlas (Free tier available)
```javascript
// Update server.js to use MongoDB instead of JSON file
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI);

// Define registration schema
const registrationSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  age: Number,
  email: String,
  phone: String,
  // ... other fields
  submittedAt: { type: Date, default: Date.now }
});
```

### Firebase Realtime Database
- Easy setup
- Real-time synchronization built-in
- Free tier includes 100 concurrent connections

---

## 🔒 PRODUCTION CHECKLIST

Before going live:

- [ ] Environment variables configured
- [ ] `.env` file NOT in GitHub (verify .gitignore)
- [ ] Custom domain set up
- [ ] SSL certificate enabled (auto on most platforms)
- [ ] Email notifications tested
- [ ] Database backed up
- [ ] Monitoring/alerts set up
- [ ] Error logging configured

---

## 📈 MONITOR YOUR DEPLOYMENT

### Heroku
```powershell
# View logs
heroku logs --tail

# View app info
heroku apps:info

# Restart app
heroku restart
```

### Railway
- Dashboard shows realtime logs
- View metrics and resources
- Monitor deployment status

### Vercel
- Analytics dashboard
- Edge function logs
- Performance monitoring

---

## 💰 COST EXAMPLES

### Free Deployment
- **Heroku:** Free tier (limited, may sleep)
- **Railway:** $5 project with free quota
- **Vercel:** Free tier with limitations
- **Render:** Free tier available

### Cheap Production ($5-20/month)
- **Heroku Eco:** $5/month (always on)
- **Railway:** $5-10/month (reliable)
- **DigitalOcean App:** $5+/month (powerful)
- **AWS Amplify:** Free + usage costs

---

## 🆘 COMMON DEPLOYMENT ISSUES

### "Port 3000 not accessible"
- Most platforms assign random port
- Change in `server.js`:
  ```javascript
  const PORT = process.env.PORT || 3000;
  ```

### "Emails not sending"
- Environment variables not set
- Gmail app password expired
- Check app logs for error

### "Database connection errors"
- Connection string wrong
- Database firewall blocking
- Check platform logs

---

## 📱 SHARE YOUR LIVE WEBSITE!

Once deployed:
```
🎖️ Check out the Rover Scout Registration Website:
https://your-deployed-url.com

📝 Register here: https://your-deployed-url.com
📊 View dashboard: https://your-deployed-url.com/admin.html
```

---

## 🆓 FREE TIER LIMITATIONS

Most platforms free tiers have limits:
- **Dyno hours** (Heroku) - 550 hours/month
- **CPU usage** - Limited
- **Memory** - Usually 512MB
- **Projects** - Limited per account
- **Custom domains** - Usually paid

For your Rover Scout website, free tier is usually **sufficient**!

---

## 🎯 NEXT STEPS

1. ✅ Push to GitHub (see GITHUB_SETUP.md)
2. 🚀 Deploy to Heroku, Railway, or Vercel
3. 📧 Test email notifications
4. 🔗 Share your live website
5. 📊 Monitor and improve

---

## 📚 DEPLOYMENT RESOURCES

- **Heroku Docs:** https://devcenter.heroku.com
- **Railway Docs:** https://docs.railway.app
- **Vercel Docs:** https://vercel.com/docs
- **Node.js Deployment:** https://nodejs.org/en/docs/guides/nodejs-web-app/

---

## 🎉 YOU'RE LIVE!

Your Rover Scout website is now accessible to the world! 🌍

Share it with:
- Scout organizations
- Friends and family
- Social media
- School/university groups

---

**Questions?** Check platform-specific documentation!

🎖️ Rover Scout of the Philippines - Building Tomorrow's Leaders Today
