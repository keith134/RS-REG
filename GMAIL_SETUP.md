# 📧 Gmail Setup Guide

## Why is Gmail needed?
The website automatically sends email notifications to you when someone submits a registration. This is part of the real-time update system.

---

## Step-by-Step Setup (5 minutes)

### Step 1: Go to Google Account Settings
1. Open https://myaccount.google.com/
2. Make sure you're logged in with your Gmail account

### Step 2: Enable 2-Factor Authentication
1. Click **"Security"** in the left sidebar
2. Scroll to **"How you sign in to Google"**
3. Click **"2-Step Verification"**
4. Click **"Get Started"**
5. Follow the prompts to set up 2FA (Google will send you a code via SMS)
6. Complete the setup

### Step 3: Create App Password
1. Go back to Google Account Settings
2. Click **"Security"** (left sidebar)
3. Scroll down to **"App passwords"** (this only shows after 2FA is enabled)
4. You might need to sign in again
5. Select **"Mail"** from the first dropdown
6. Select **"Windows Computer"** (or your device) from the second dropdown
7. Click **"Generate"**
8. Google will show a 16-character password like: `abcd efgh ijkl mnop`

### Step 4: Copy the Password
1. Copy the 16-character app password (including spaces)
2. Do NOT use your regular Gmail password

### Step 5: Update .env File
1. Open the `.env` file in the rover-scout-website folder
2. Replace the values:

```env
GMAIL_USER=your-actual-email@gmail.com
GMAIL_PASSWORD=abcd efgh ijkl mnop
RECIPIENT_EMAIL=keithcharlespacatangdandan@gmail.com
```

**Example:**
```env
GMAIL_USER=juan.dela.cruz@gmail.com
GMAIL_PASSWORD=bcde fghi jklm nopq
RECIPIENT_EMAIL=keithcharlespacatangdandan@gmail.com
```

### Step 6: Save and Start
1. Save the `.env` file
2. Run `start.bat`
3. Test by submitting a registration form

---

## Troubleshooting Gmail

### "Authentication failed" error
- Double-check the app password is copied correctly
- Make sure there are NO extra spaces at the beginning or end
- The password should have spaces IN the middle (normal)
- Try generating a new app password

### "2-Step Verification not found"
- 2FA must be enabled FIRST
- Go back to Step 2
- Complete 2-Step Verification setup
- Then generate App Password

### Email not arriving
- Check SPAM folder in Gmail
- Wait 1-2 minutes (sometimes emails are slow)
- Check that .env file was saved correctly
- Restart the server

### "Less Secure Apps" warning
- Ignore this if you're using App Password
- App Passwords are MORE secure than that old method

---

## Security Tips

1. **Never commit .env to Git** - It contains your password!
2. **Add to .gitignore** - The file already has this
3. **Different password** - App Password is different from your regular Gmail password
4. **Safe to share code** - Just don't include the .env file

---

## Advanced: Multiple Email Accounts

You can send to multiple emails by editing `server.js`:

Find this line:
```javascript
to: process.env.RECIPIENT_EMAIL,
```

Change to:
```javascript
to: 'email1@gmail.com, email2@gmail.com, email3@gmail.com',
```

---

## Advanced: Send FROM different email

If you have multiple Gmail accounts and want to use a different one:

1. Create App Password for that account
2. Update .env:
```env
GMAIL_USER=different-account@gmail.com
GMAIL_PASSWORD=new-app-password
```

---

## Disabling Email (Temporary)

If you want to test without sending emails:

1. Open `server.js`
2. Find the `transporter.sendMail` section
3. Comment out the email sending (add `//` at start of line)

But for the website to work properly, you need email configured!

---

## Questions?

See README.md for more help or check API.md for technical details.

**Remember:** The 16-character App Password is YOUR SECRET - keep it safe!

🎖️ Rover Scout of the Philippines
