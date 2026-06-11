# 🚀 QUICK START GUIDE

## For Windows Users

### Step 1: Setup
1. Double-click `setup.bat`
2. Wait for it to complete
3. Edit `.env` file with your Gmail credentials

### Step 2: Run
1. Double-click `start.bat`
2. Server will start on http://localhost:3000

### Step 3: Use
1. Open http://localhost:3000 for registration form
2. Open http://localhost:3000/admin.html for live dashboard

---

## For Mac/Linux Users

### Step 1: Navigate to folder
```bash
cd rover-scout-website
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Configure .env
```bash
nano .env
```
Edit the file with your Gmail credentials and save (Ctrl+X, Y, Enter)

### Step 4: Start server
```bash
npm start
```

### Step 5: Use
1. Open http://localhost:3000 for registration form
2. Open http://localhost:3000/admin.html for live dashboard

---

## Gmail Setup (Required!)

### What you need:
1. Gmail account
2. 2-Factor Authentication enabled
3. App-specific password generated

### How to setup:
1. Go to https://myaccount.google.com/
2. Click "Security" on the left
3. Enable "2-Step Verification"
4. Generate "App password" for Mail
5. Copy the 16-character password
6. Paste it in .env file as GMAIL_PASSWORD

### Example .env:
```
GMAIL_USER=your-email@gmail.com
GMAIL_PASSWORD=abcd efgh ijkl mnop
RECIPIENT_EMAIL=keithcharlespacatangdandan@gmail.com
```

---

## Features Overview

### 📋 Registration Form
- Beautiful glassy design
- Mobile responsive
- Form validation
- Auto-formatting for phone numbers
- Success confirmation

### 📊 Admin Dashboard
- Real-time registration updates
- Live connection indicator
- Search & filter registrations
- View detailed registration info
- Export to CSV
- Statistics (total count, last updated)

### 📧 Email Notifications
- HTML formatted emails
- All registration details included
- Automatic timestamp
- Sent to your Gmail instantly

### 🔄 Real-Time Synchronization
- Server-Sent Events (SSE)
- New registrations appear instantly
- No page refresh needed
- Connection status indicator

---

## Common Issues

### Port 3000 already in use
```bash
npm start -- --port 3001
```

### Emails not sending
- Check .env file has correct Gmail password
- Verify 2-Factor Authentication is enabled
- Check spam folder in Gmail
- Try generating a new App Password

### Real-time updates not working
- Refresh the admin page
- Check browser console (F12)
- Make sure server is running
- Check firewall settings

---

## File Information

### Public (User-Facing)
- `index.html` - Registration form page
- `admin.html` - Live dashboard
- `styles.css` - Form styling
- `admin-styles.css` - Dashboard styling
- `client.js` - Form logic
- `admin.js` - Dashboard logic

### Server-Side
- `server.js` - Express server & API
- `.env` - Configuration (YOUR SECRET!)
- `package.json` - Dependencies

### Data
- `data/registrations.json` - All submissions stored here

---

## Next Steps

1. ✅ Run setup.bat
2. ✅ Configure .env with Gmail
3. ✅ Run start.bat
4. ✅ Test registration form
5. ✅ Check admin dashboard
6. ✅ Send to others or deploy!

---

**Questions?** Check README.md for detailed information!

🎖️ Rover Scout of the Philippines - Building Tomorrow's Leaders Today
