# 🆘 TROUBLESHOOTING QUICK REFERENCE

## Problem: "Server is not running"

**Symptoms:** Blank page, connection refused, ERR_CONNECTION_REFUSED

**Solution:**
1. Open PowerShell in the rover-scout-website folder
2. Run: `npm start`
3. Wait for message: "🎖️ Rover Scout Server running on http://localhost:3000"
4. Try http://localhost:3000 again

---

## Problem: "Setup.bat doesn't work"

**Symptoms:** Batch file doesn't run or closes immediately

**Solution:**
1. Open PowerShell
2. Navigate: `cd c:\Users\63936\Desktop\rs\rover-scout-website`
3. Run: `npm install`
4. If error, copy the error message and search it online

---

## Problem: "Node.js not found"

**Symptoms:** "node is not recognized", setup fails

**Solution:**
1. Download from https://nodejs.org/
2. Install Node.js (choose LTS version)
3. Restart PowerShell
4. Try again: `npm start`

---

## Problem: "Emails not sending"

**Symptoms:** No email arrives, registration goes through but no mail

**Solution:**
1. Check `.env` file has correct Gmail user:
   - Format: `GMAIL_USER=your-email@gmail.com`
2. Check `.env` has correct app password:
   - Format: `GMAIL_PASSWORD=abcd efgh ijkl mnop` (with spaces)
3. Check spam/trash in Gmail
4. Try generating new app password at https://myaccount.google.com/
5. Restart server: `npm start`

---

## Problem: "2-Step Verification not available"

**Symptoms:** Can't find "2-Step Verification" on Google Account

**Solution:**
1. Make sure you're logged in to correct Gmail account
2. Go to https://myaccount.google.com/
3. Click "Security" → "How you sign in to Google"
4. If still missing, try: https://myaccount.google.com/security

---

## Problem: "App password not generating"

**Symptoms:** No "App passwords" option visible

**Solution:**
1. Enable 2-Step Verification FIRST
2. Wait 5 minutes
3. Reload the page
4. App Passwords should now appear
5. Select "Mail" and "Windows Computer"

---

## Problem: "Port 3000 already in use"

**Symptoms:** Error: "EADDRINUSE: address already in use :::3000"

**Solution (Windows PowerShell):**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
npm start
```

Or use different port:
```
$env:PORT=3001; npm start
```

---

## Problem: "Form won't submit"

**Symptoms:** Click submit, nothing happens, no success message

**Solution:**
1. Check browser console (F12 → Console tab)
2. Look for red error messages
3. Check required fields are filled:
   - First Name
   - Last Name
   - Age (1-100)
   - Email (must be valid format)
   - Phone
4. Make sure email format is correct: user@example.com

---

## Problem: "Admin dashboard empty"

**Symptoms:** Dashboard shows "No registrations yet"

**Solution:**
1. Check registration form works: submit test registration
2. Check email arrived (means form works)
3. Reload dashboard at http://localhost:3000/admin.html
4. If still empty, submit another registration
5. If no email, see "Emails not sending" section

---

## Problem: "Real-time updates not working"

**Symptoms:** Refresh dashboard manually to see new registrations

**Solution:**
1. Refresh the admin page: F5 or Ctrl+R
2. Check connection status (should say "Connected")
3. If says "Disconnected", wait 5 seconds
4. Check firewall isn't blocking connections
5. Try different browser (Chrome, Firefox, Edge)

---

## Problem: "Dashboard won't load"

**Symptoms:** Blank page at http://localhost:3000/admin.html

**Solution:**
1. Check server is running (look for "🎖️ Rover Scout Server..." message)
2. Open http://localhost:3000 (registration form) first
3. If that doesn't load, server isn't running: `npm start`
4. Clear browser cache: Ctrl+Shift+Delete
5. Try incognito mode: Ctrl+Shift+N

---

## Problem: "Form doesn't validate"

**Symptoms:** Can submit form with blank fields

**Solution:**
1. Check that ALL required fields have something
2. Age must be between 1-100
3. Email must have @ and domain (.com, .ph, etc.)
4. Phone accepts only numbers
5. Refresh page: F5

---

## Problem: "File not found errors"

**Symptoms:** "Cannot find module", missing files

**Solution:**
1. Make sure you're in correct folder: `c:\Users\63936\Desktop\rs\rover-scout-website`
2. Check all files are there: `dir` in PowerShell
3. Reinstall: `npm install`
4. Check no files were accidentally deleted

---

## Problem: "Getting CORS error"

**Symptoms:** Cross-Origin Request Blocked error

**Solution:**
1. This usually means server isn't running
2. Start server: `npm start`
3. Make sure you're accessing http://localhost (not external IP)
4. Try different browser
5. Clear cache: Ctrl+Shift+Delete

---

## Problem: "Stuck on 'Connecting...' status"

**Symptoms:** Admin dashboard shows "Connecting..." but never connects

**Solution:**
1. Refresh the page: F5
2. Restart server: Stop (Ctrl+C) then `npm start`
3. Wait 10 seconds for server to fully start
4. Try different browser
5. Check firewall settings

---

## Problem: ".env file not working"

**Symptoms:** Changes to .env don't take effect

**Solution:**
1. Make sure to SAVE the .env file after editing
2. Restart server: Ctrl+C then `npm start`
3. Verify file format (no quotes around values):
   ```
   ✅ CORRECT: GMAIL_USER=user@gmail.com
   ❌ WRONG: GMAIL_USER="user@gmail.com"
   ```
4. No spaces around = sign

---

## Problem: "Data seems to disappear"

**Symptoms:** Registrations were there, now they're gone

**Solution:**
1. Data is in `data/registrations.json`
2. Don't delete this file!
3. Server needs to be running to access it
4. Refresh page: F5 (don't delete data/registrations.json)
5. If accidentally deleted, submissions are lost

---

## Problem: "Website looks ugly/broken"

**Symptoms:** CSS not loading, no colors, poor layout

**Solution:**
1. Hard refresh: Ctrl+Shift+F5 (Windows)
2. Clear browser cache: Ctrl+Shift+Delete
3. Try different browser
4. Check that all files in `/public` exist
5. Make sure server is running

---

## QUICK FIXES

### Try These First:
1. **Refresh page:** F5
2. **Hard refresh:** Ctrl+Shift+F5
3. **Restart server:** Ctrl+C then `npm start`
4. **Clear cache:** Ctrl+Shift+Delete
5. **Try different browser:** Chrome, Firefox, Edge

### Still Not Working?

1. Check browser console: F12
2. Look for RED error messages
3. Take screenshot of error
4. Check relevant section above
5. Read README.md for detailed help

---

## ERROR MESSAGES GUIDE

| Error | Meaning |
|-------|---------|
| EADDRINUSE | Port 3000 in use |
| ENOENT | File missing |
| EAUTH | Gmail password wrong |
| CORS error | Server not running |
| Connection refused | Server not running |
| Cannot find module | npm install needed |

---

## GETTING HELP

1. **Check:** Is server running?
2. **Check:** Is .env configured?
3. **Check:** Are all files in place?
4. **Search:** Browser console for errors
5. **Read:** README.md and relevant guide

---

**If still stuck, check README.md for more detailed troubleshooting!**

🎖️ Rover Scout of the Philippines
