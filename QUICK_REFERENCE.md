# ⚡ QUICK REFERENCE - GITHUB & DEPLOYMENT

## 🚀 3-STEP UPLOAD TO GITHUB

### Step 1: Create Repo
```
https://github.com/new
- Name: rover-scout-website
- Public: ✅
- License: MIT
```

### Step 2: Copy Commands
After creating repo, GitHub shows you these. Run in PowerShell:
```powershell
cd c:\Users\63936\Desktop\rs\rover-scout-website
git remote add origin https://github.com/YOUR-USERNAME/rover-scout-website.git
git branch -M main
git push -u origin main
```

### Step 3: Verify
Visit: `https://github.com/YOUR-USERNAME/rover-scout-website`

---

## 🌐 1-STEP DEPLOYMENT

Choose one:

### Heroku (Easiest)
```
1. https://www.heroku.com → Sign up
2. https://dashboard.heroku.com → New app
3. Deploy tab → GitHub → rover-scout-website
4. Settings → Add ENV vars → Deploy
5. Visit: your-app.herokuapp.com
```

### Railway (Simpler)
```
1. https://railway.app → GitHub signup
2. New Project → Select repo
3. Add ENV vars
4. Deploy → Visit Railway URL
```

### Vercel (Fast)
```
1. https://vercel.com → GitHub signup
2. New Project → Select repo
3. Add ENV vars → Deploy
4. Visit Vercel URL
```

---

## 📋 ENVIRONMENT VARIABLES NEEDED

On hosting platform, add these:

```
GMAIL_USER=your-gmail@gmail.com
GMAIL_PASSWORD=your-app-password
RECIPIENT_EMAIL=keithcharlespacatangdandan@gmail.com
```

Get app password: https://myaccount.google.com/apppasswords

---

## 🔗 IMPORTANT LINKS

| Task | Link |
|------|------|
| Create GitHub Repo | https://github.com/new |
| View Your Repo | https://github.com/YOUR-USERNAME/rover-scout-website |
| Personal Access Token | https://github.com/settings/tokens |
| Deploy on Heroku | https://dashboard.heroku.com |
| Deploy on Railway | https://railway.app |
| Deploy on Vercel | https://vercel.com |

---

## 📤 GIT COMMANDS

```powershell
# Initial upload (one time)
git remote add origin https://github.com/YOUR-USERNAME/rover-scout-website.git
git branch -M main
git push -u origin main

# Future updates
git add .
git commit -m "Your message"
git push

# Check status
git status
git log --oneline
git remote -v
```

---

## ✅ YOUR CURRENT STATUS

```
✅ Git initialized locally
✅ Initial commit created
✅ Files staged and ready
✅ .env protected by .gitignore
✅ All documentation included
✅ Ready to push to GitHub!
```

---

## 🎯 NEXT ACTIONS

1. ▶️ **Create GitHub account** → https://github.com/signup
2. ▶️ **Create repository** → https://github.com/new
3. ▶️ **Run push commands** → (see GIT COMMANDS above)
4. ▶️ **Choose hosting** → Heroku / Railway / Vercel
5. ▶️ **Deploy** → Follow platform instructions
6. ▶️ **Add env variables** → On hosting platform
7. ▶️ **Visit your live website!** 🎉

---

## 📞 HELP RESOURCES

| Document | For |
|----------|-----|
| GITHUB_SETUP.md | Detailed GitHub instructions |
| DEPLOYMENT_GUIDE.md | Deployment on different platforms |
| GITHUB_DEPLOYMENT_COMPLETE.md | Complete end-to-end guide |
| TROUBLESHOOTING.md | Common issues |

---

## 💰 COST

- **GitHub:** FREE
- **Heroku:** FREE (or $5/month for always-on)
- **Railway:** FREE tier available ($5/month recommended)
- **Vercel:** FREE with generous limits
- **Custom domain:** $10-15/year (optional)

**Total:** Can run entirely FREE!

---

## 🎉 RESULT

After following these steps, you'll have:

✅ Code on GitHub  
✅ Website accessible online  
✅ Live registrations working  
✅ Emails being sent  
✅ Shareable URL  

Example: `https://rover-scout-app.herokuapp.com`

---

**Let's go make it live! 🚀**

Questions? See detailed guides: GITHUB_SETUP.md or DEPLOYMENT_GUIDE.md

🎖️ Rover Scout of the Philippines
