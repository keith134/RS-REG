# 🎖️ Rover Scout of the Philippines - Registration Website

A beautiful, modern registration website for Rover Scout of the Philippines with real-time data synchronization and email notifications.

## ✨ Features

- **Modern Design**: Beautiful glassmorphic 3D design with smooth animations
- **Registration Form**: Comprehensive form with all necessary fields
- **Email Notifications**: Automatic email sending to your Gmail inbox
- **Real-Time Dashboard**: Live updates of all registrations as they come in
- **Search & Filter**: Quick search by name, email, phone, city, or province
- **Export Data**: Download all registrations as CSV
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Server-Sent Events**: Real-time connection for live updates
- **Data Persistence**: All registrations saved locally

## 📋 Requirements

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **Gmail Account** (for email notifications)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd rover-scout-website
npm install
```

### 2. Setup Gmail Configuration

To send emails automatically, you need to configure your Gmail account:

**Step 1: Enable 2-Step Verification**
- Go to https://myaccount.google.com/
- Click on "Security" in the left menu
- Scroll to "How you sign in to Google"
- Enable "2-Step Verification"

**Step 2: Create App Password**
- Go to https://myaccount.google.com/
- Click on "Security" in the left menu
- Scroll to "App passwords" (appears only after 2FA is enabled)
- Select "Mail" and "Windows Computer" (or your device)
- Google will generate a 16-character password
- Copy this password

**Step 3: Configure .env File**
- Open `.env` file in the project root
- Replace with your Gmail details:

```
GMAIL_USER=your-email@gmail.com
GMAIL_PASSWORD=your-app-password
RECIPIENT_EMAIL=keithcharlespacatangdandan@gmail.com
```

**Example:**
```
GMAIL_USER=myemail@gmail.com
GMAIL_PASSWORD=abcd efgh ijkl mnop
RECIPIENT_EMAIL=keithcharlespacatangdandan@gmail.com
```

### 3. Start the Server

```bash
npm start
```

You should see:
```
🎖️ Rover Scout Server running on http://localhost:3000
📧 Email notifications will be sent to: keithcharlespacatangdandan@gmail.com
```

### 4. Access the Website

**Registration Form:**
- Open http://localhost:3000 in your browser

**Admin Dashboard (Real-Time):**
- Open http://localhost:3000/admin.html in a new tab

## 📝 Registration Form Fields

### Personal Information
- First Name *
- Last Name *
- Age *
- Email *
- Phone *

### Address Details
- Street Address
- Barangay
- City/Municipality
- Province

### Rover Scout Information
- Scout Rank (dropdown)
- Troop/Group Number

### Emergency Contact
- Contact Person Name
- Contact Person Phone

### Additional Information
- Tell us more about yourself (textarea)

\* = Required field

## 📊 Admin Dashboard Features

### Real-Time Updates
- **Live Connection**: Shows connection status (connected/disconnected)
- **New Registration Highlight**: Highlights new entries in real-time
- **Statistics**: Total registrations count and last update time

### Search & Filter
- Search by name, email, phone, city, or province
- Results update in real-time as you type

### Actions
- **View Details**: Click "View" button to see full registration details in a modal
- **Export CSV**: Download all registrations as a CSV file
- **Manual Refresh**: Refresh data manually with the refresh button

## 🔧 Troubleshooting

### "Server is not reachable"
- Make sure the server is running with `npm start`
- Check if port 3000 is not being used by another application
- Try: `npm stop` then `npm start` again

### Emails not sending
- Verify Gmail credentials in `.env` file
- Check if 2-Step Verification is enabled
- Verify App Password is correct (16 characters with spaces)
- Make sure Less Secure Apps is disabled (use App Passwords instead)
- Check spam/trash folder in Gmail

### Real-time updates not working
- Make sure your browser allows persistent connections
- Check browser console for errors (F12 -> Console)
- Try refreshing the admin dashboard

### Port 3000 already in use
```bash
# On Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# Or use a different port
PORT=3001 npm start
```

## 📁 Project Structure

```
rover-scout-website/
├── public/
│   ├── index.html          # Registration form page
│   ├── admin.html          # Admin dashboard
│   ├── styles.css          # Form page styles
│   ├── admin-styles.css    # Dashboard styles
│   ├── client.js           # Form submission handler
│   └── admin.js            # Dashboard real-time logic
├── src/
│   └── (backend code)
├── data/
│   └── registrations.json  # Stored registrations
├── server.js               # Express server & API
├── package.json            # Dependencies
├── .env                    # Configuration (private)
└── README.md              # This file
```

## 🔐 Security Notes

- `.env` file contains sensitive information - never commit to git
- Add `.env` to `.gitignore` if using version control
- Email addresses and phone numbers are stored in plain text
- Consider adding HTTPS for production deployment
- Add authentication to admin dashboard for production

## 📧 Email Template Features

Each registration email includes:
- Beautiful HTML formatted email
- All submitted information
- Personal information
- Address details
- Rover Scout rank and troop
- Emergency contact information
- Timestamp of submission

## 🚢 Deployment

### For Local Network Access
To access from other computers on your network:

1. Find your computer's IP address:
```bash
# Windows PowerShell
ipconfig
# Look for "IPv4 Address"
```

2. Update the API_URL in `public/client.js` and `public/admin.js`:
```javascript
const API_URL = 'http://your-ip:3000/api';
```

3. Access from other computers using: `http://your-ip:3000`

### For Internet Deployment
- Consider using services like Heroku, Vercel, or DigitalOcean
- Use environment variables for configuration
- Add proper authentication
- Use HTTPS instead of HTTP
- Consider using a cloud email service

## 🎨 Customization

### Change Colors
Edit `:root` variables in `styles.css` and `admin-styles.css`:
```css
:root {
  --primary: #667eea;
  --secondary: #764ba2;
  --accent: #f093fb;
  /* ... */
}
```

### Add Custom Fields
1. Add input to `index.html`
2. Add field to form data in `client.js`
3. Update server.js to handle the field
4. Display in admin dashboard `admin.js`

### Change Email Template
Edit the HTML template in `server.js` at the `mailOptions` section

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Check browser console for errors (F12)
3. Check server console output
4. Review the setup steps again

## 📄 License

This project is created for Rover Scout of the Philippines.

## 🙏 Credits

Built with:
- Node.js & Express
- Nodemailer for email
- Modern CSS with glassmorphism
- Server-Sent Events for real-time updates

---

**Happy Scouting! 🎖️**

Rover Scout of the Philippines - Building Tomorrow's Leaders Today
