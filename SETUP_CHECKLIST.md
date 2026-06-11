# ✅ Setup Checklist

Use this checklist to verify everything is set up correctly.

## Pre-Installation

- [ ] Windows, Mac, or Linux computer
- [ ] Internet connection
- [ ] Gmail account
- [ ] Administrator access to your computer

## Installation

- [ ] Node.js installed (check by running: `node --version`)
- [ ] npm installed (check by running: `npm --version`)
- [ ] Project folder created: `c:\Users\63936\Desktop\rs\rover-scout-website`

## Dependencies

- [ ] Ran `npm install` successfully
- [ ] No error messages during installation
- [ ] `node_modules` folder created

## Gmail Configuration

- [ ] Logged into your Gmail account
- [ ] 2-Step Verification ENABLED on your Gmail
- [ ] Created an App Password (16 characters)
- [ ] Copied the App Password
- [ ] Updated `.env` file with:
  - [ ] GMAIL_USER (your-email@gmail.com)
  - [ ] GMAIL_PASSWORD (16-character app password)
  - [ ] RECIPIENT_EMAIL (keithcharlespacatangdandan@gmail.com)
- [ ] Saved the `.env` file

## Server Setup

- [ ] Ran `npm start` or `start.bat`
- [ ] No error messages
- [ ] See message: "🎖️ Rover Scout Server running on http://localhost:3000"

## Website Access

- [ ] Open http://localhost:3000 in browser
- [ ] Registration form loads
- [ ] Form fields are visible and styled beautifully
- [ ] Form looks responsive on your device

## Admin Dashboard

- [ ] Open http://localhost:3000/admin.html in new browser tab
- [ ] Dashboard loads
- [ ] Shows "Connected" or "Connecting..." status
- [ ] Table is visible (may be empty)

## Form Testing

- [ ] Fill out registration form with test data
- [ ] All required fields: ✓
  - [ ] First Name
  - [ ] Last Name
  - [ ] Age
  - [ ] Email
  - [ ] Phone
- [ ] Click "Submit Registration"
- [ ] Success message appears
- [ ] Form resets

## Email Verification

- [ ] Check your Gmail inbox
- [ ] Look for email from your Gmail account
- [ ] Email contains all registration details
- [ ] Email is formatted nicely (HTML)
- [ ] If not found:
  - [ ] Check SPAM folder
  - [ ] Wait 2 minutes
  - [ ] Check .env file again

## Real-Time Dashboard

- [ ] Refresh admin dashboard (http://localhost:3000/admin.html)
- [ ] Your test registration appears in the table
- [ ] Total count shows 1
- [ ] "Last Updated" time is recent

## Real-Time Updates (Live Test)

- [ ] Keep admin dashboard open
- [ ] In another window/tab, open registration form
- [ ] Submit another registration
- [ ] Return to admin dashboard (WITHOUT refreshing)
- [ ] New registration appears instantly
- [ ] Total count increased to 2

## Dashboard Features

- [ ] Search box works (try searching by name)
- [ ] Results filter as you type
- [ ] "View" button opens detail modal
- [ ] Modal shows all information
- [ ] "Export CSV" button works
- [ ] Download includes all registrations

## Mobile Responsiveness

- [ ] Open registration form on mobile browser
- [ ] Form looks good and readable
- [ ] Buttons are touchable
- [ ] No overlapping text

## Troubleshooting Steps

If something doesn't work:

- [ ] Check server console for errors
- [ ] Check browser console (F12)
- [ ] Verify .env file is correct
- [ ] Restart the server
- [ ] Check Gmail settings again
- [ ] See troubleshooting section in README.md

## Ready to Deploy!

Once all checkboxes are checked:

- [ ] Website is working locally
- [ ] Email notifications work
- [ ] Real-time dashboard works
- [ ] Ready to share or deploy!

## Next Steps

### To Share Locally
- [ ] Share your computer's IP address with others
- [ ] Update API_URL in client.js and admin.js
- [ ] Others can access: http://your-ip:3000

### To Deploy Online
- [ ] Research deployment platforms (Heroku, DigitalOcean, etc.)
- [ ] Set up hosting account
- [ ] Deploy the project
- [ ] Configure domain name
- [ ] Enable HTTPS

### To Customize
- [ ] Edit colors in CSS files
- [ ] Add/remove form fields
- [ ] Change email template
- [ ] Add custom branding

---

## Quick Reference

### Start Server
```bash
npm start
# or double-click start.bat (Windows)
```

### Access Points
- Registration: http://localhost:3000
- Dashboard: http://localhost:3000/admin.html
- Health Check: http://localhost:3000/api/health

### Key Files
- `.env` - Your Gmail credentials (KEEP SECRET!)
- `server.js` - Backend logic
- `public/index.html` - Registration form
- `public/admin.html` - Dashboard
- `data/registrations.json` - All submissions

### Stop Server
- Press `Ctrl+C` in terminal
- Or close the terminal window

---

**If all checkboxes are checked, your website is ready to go! 🎉**

Questions? Check README.md or QUICKSTART.md

🎖️ Rover Scout of the Philippines - Building Tomorrow's Leaders Today
