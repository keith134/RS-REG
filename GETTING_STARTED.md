# 🎖️ ROVER SCOUT REGISTRATION WEBSITE

## ✨ What You've Got

A complete, professional registration website for Rover Scout of the Philippines with:

✅ **Beautiful Modern Design** - 3D glassy morphic style  
✅ **Registration Form** - Collects all necessary info  
✅ **Email Notifications** - Sends to your Gmail automatically  
✅ **Live Dashboard** - See submissions in real-time  
✅ **Real-Time Sync** - Updates without page refresh  
✅ **Search & Export** - Find and download data as CSV  
✅ **Mobile Responsive** - Works on any device  
✅ **Production Ready** - All working and tested  

---

## 🚀 QUICK START (5 minutes)

### Windows Users:
1. **Double-click** `setup.bat` (wait for completion)
2. **Edit** `.env` file with your Gmail info
3. **Double-click** `start.bat`
4. **Open** http://localhost:3000

### Mac/Linux Users:
```bash
npm install
# Edit .env file with Gmail credentials
npm start
```

---

## 📧 GMAIL SETUP (REQUIRED)

### What You Need:
1. Gmail account
2. 2-Factor Authentication enabled
3. App Password generated (16 characters)

### Get App Password:
1. Go to https://myaccount.google.com/
2. Click "Security"
3. Enable "2-Step Verification"
4. Generate "App passwords"
5. Copy the 16-character password

### Update .env File:
```
GMAIL_USER=your-gmail@gmail.com
GMAIL_PASSWORD=abcd efgh ijkl mnop
RECIPIENT_EMAIL=keithcharlespacatangdandan@gmail.com
```

👉 **See GMAIL_SETUP.md for detailed instructions**

---

## 📍 WHERE TO GO

### Registration Form:
```
http://localhost:3000
```
- Users fill out their info here
- Beautiful form with validation
- Success confirmation

### Admin Dashboard:
```
http://localhost:3000/admin.html
```
- See all registrations
- Live updates (no refresh!)
- Search registrations
- Export as CSV
- View details

---

## 🎯 HOW IT WORKS

### Registration Flow:
1. User fills out registration form on website
2. Form validates all required fields
3. User clicks "Submit"
4. Data sent to server
5. ✉️ Email sent to you automatically
6. 📊 Data appears in admin dashboard INSTANTLY
7. ✅ Success message shown to user

### Real-Time Updates:
- Admin dashboard connects to server
- New registrations appear instantly
- No need to refresh page
- See "Last Updated" time
- Total registration count updates

### Email Notification:
- Includes all registration details
- Beautiful HTML formatted
- Timestamp of submission
- Sent to your Gmail immediately

---

## 📋 FIELDS COLLECTED

### Required (must fill):
- First Name
- Last Name
- Age
- Email Address
- Contact Number

### Optional (can skip):
- Street Address
- Barangay
- City/Municipality
- Province
- Scout Rank
- Troop/Group
- Emergency Contact Name
- Emergency Contact Phone
- Additional Information

---

## 📁 PROJECT STRUCTURE

```
rover-scout-website/
├── public/                 (Website files)
│   ├── index.html         (Registration form)
│   ├── admin.html         (Live dashboard)
│   ├── styles.css         (Form styling)
│   ├── admin-styles.css   (Dashboard styling)
│   ├── client.js          (Form logic)
│   └── admin.js           (Dashboard logic)
├── server.js              (Backend/server)
├── package.json           (Dependencies)
├── .env                   (Gmail config) ⚠️ SECRET!
├── data/
│   └── registrations.json (Stored data)
└── [documentation files]
```

---

## 📖 DOCUMENTATION FILES

| File | Purpose |
|------|---------|
| **README.md** | Complete guide (features, setup, troubleshooting) |
| **QUICKSTART.md** | Fast setup guide |
| **GMAIL_SETUP.md** | Step-by-step Gmail configuration |
| **SETUP_CHECKLIST.md** | Verification checklist |
| **API.md** | API documentation for developers |
| **setup.bat** | Windows setup script |
| **start.bat** | Windows startup script |

---

## 🛠️ COMMANDS

```bash
# Start server
npm start

# Or on Windows
double-click start.bat

# Install dependencies
npm install

# Or on Windows
double-click setup.bat
```

---

## ✅ VERIFICATION

After setup, test these:

- [ ] Form loads beautifully at http://localhost:3000
- [ ] Dashboard loads at http://localhost:3000/admin.html
- [ ] Can fill out and submit registration form
- [ ] Email arrives in your Gmail (check spam!)
- [ ] New registration appears in dashboard instantly
- [ ] Can search registrations
- [ ] Can export as CSV

---

## ⚡ FEATURES EXPLAINED

### Real-Time Dashboard
- **Connection Status**: Shows if connected to server
- **Total Count**: Number of registrations received
- **Last Updated**: Time of last update
- **Live Table**: All registrations with details
- **Search**: Find by name, email, phone, city, province
- **View Details**: Click to see full registration info
- **Export CSV**: Download all data

### Registration Form
- **Input Validation**: Checks required fields
- **Age Validation**: Only 1-100 allowed
- **Phone Formatting**: Auto-formats phone numbers
- **Email Validation**: Checks valid email format
- **Success Message**: Confirms submission
- **Reset Form**: Clear to enter another

---

## 🔒 SECURITY NOTES

⚠️ **IMPORTANT:**
- `.env` file contains your Gmail password
- NEVER commit .env to Git
- NEVER share the .env file
- App Password is different from Gmail password (more secure)
- Already added to .gitignore

---

## 🚢 READY TO DEPLOY?

### Share Locally:
- Find your IP: `ipconfig` in PowerShell
- Share: `http://your-ip:3000`
- Others on same network can access

### Deploy Online:
- Use: Heroku, DigitalOcean, Vercel, AWS
- Need: Node.js hosting
- Add HTTPS certificate
- Configure custom domain

---

## ❓ TROUBLESHOOTING

### Server won't start:
- Check if port 3000 is in use
- Try different port: `PORT=3001 npm start`
- Restart computer

### Emails not sending:
- Check .env file again
- Verify 2-Factor Auth enabled
- Check Gmail spam folder
- Try new App Password

### Real-time not working:
- Refresh admin page
- Check browser console (F12)
- Verify server running
- Check firewall

👉 **See README.md for detailed troubleshooting**

---

## 📞 SUPPORT RESOURCES

1. **README.md** - Detailed documentation
2. **QUICKSTART.md** - Fast setup guide
3. **GMAIL_SETUP.md** - Gmail configuration
4. **SETUP_CHECKLIST.md** - Verification steps
5. **API.md** - Technical API details

---

## 📊 WHAT'S STORED

All registration data saved in:
```
data/registrations.json
```

Each registration includes:
- Unique ID
- All form fields
- Submission timestamp

---

## 🎓 FOR ROVER SCOUTS

Welcome to our registration platform! This website helps us track new members and stay connected with our community. Make sure to fill out all required fields so we can contact you about activities and opportunities!

---

## 🎉 YOU'RE ALL SET!

Your Rover Scout registration website is ready to go! 

**Next Step:** Follow the QUICKSTART.md or double-click setup.bat to get started!

---

**Questions?** Check the documentation files above or see README.md

🎖️ **Rover Scout of the Philippines**  
*Building Tomorrow's Leaders Today*
