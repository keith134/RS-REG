const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static('public'));

// Data storage file
const dataFile = path.join(__dirname, 'data', 'registrations.json');
const dataDir = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize data file
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
}

// Store for connected clients (SSE)
let clients = [];

// Configure Nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD
  }
});

// Routes

// Get all registrations
app.get('/api/registrations', (req, res) => {
  try {
    const data = fs.readFileSync(dataFile, 'utf8');
    const registrations = JSON.parse(data);
    res.json(registrations);
  } catch (error) {
    res.json([]);
  }
});

// Submit registration form
app.post('/api/register', async (req, res) => {
  try {
    console.log('📝 Received registration request...');
    const {
      firstName,
      lastName,
      age,
      email,
      phone,
      address,
      barangay,
      city,
      province,
      roverScoutRank,
      troop,
      emergencyContact,
      emergencyPhone,
      additionalInfo
    } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !age || !email || !phone) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create registration object
    const registration = {
      id: uuidv4(),
      firstName,
      lastName,
      age,
      email,
      phone,
      address,
      barangay,
      city,
      province,
      roverScoutRank,
      troop,
      emergencyContact,
      emergencyPhone,
      additionalInfo,
      submittedAt: new Date().toISOString()
    };

    // Save to file
    let registrations = [];
    if (fs.existsSync(dataFile)) {
      const data = fs.readFileSync(dataFile, 'utf8');
      registrations = JSON.parse(data);
    }
    registrations.push(registration);
    fs.writeFileSync(dataFile, JSON.stringify(registrations, null, 2));

    // Send email notification
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.RECIPIENT_EMAIL,
      subject: `🎖️ New Rover Scout Registration - ${firstName} ${lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; border-radius: 10px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center;">
            <h2 style="margin: 0;">🎖️ New Rover Scout Registration</h2>
          </div>
          <div style="padding: 20px;">
            <h3>Personal Information</h3>
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Age:</strong> ${age}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            
            <h3>Address Details</h3>
            <p><strong>Address:</strong> ${address}</p>
            <p><strong>Barangay:</strong> ${barangay}</p>
            <p><strong>City:</strong> ${city}</p>
            <p><strong>Province:</strong> ${province}</p>
            
            <h3>Rover Scout Information</h3>
            <p><strong>Rank:</strong> ${roverScoutRank}</p>
            <p><strong>Troop:</strong> ${troop}</p>
            
            <h3>Emergency Contact</h3>
            <p><strong>Contact Person:</strong> ${emergencyContact}</p>
            <p><strong>Phone:</strong> ${emergencyPhone}</p>
            
            ${additionalInfo ? `<h3>Additional Information</h3><p>${additionalInfo}</p>` : ''}
            
            <p style="color: #888; font-size: 12px; margin-top: 20px;">
              Submitted at: ${new Date(registration.submittedAt).toLocaleString()}
            </p>
          </div>
          <div style="background: #f5f5f5; padding: 20px; text-align: center; border-top: 1px solid #ddd;">
            <p style="margin: 0; color: #666;">Rover Scout of the Philippines</p>
          </div>
        </div>
      `
    };

    // Send email asynchronously (don't wait for it)
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log('⚠️ Email error (registration still saved):', error.message);
      } else {
        console.log('✅ Email sent successfully');
      }
    });

    // Notify all connected clients
    broadcastUpdate(registration);

    // Return success immediately (email is being sent asynchronously)
    res.json({ success: true, message: 'Registration submitted successfully', registration });

  } catch (error) {
    console.error('❌ Registration error:', error.message);
    res.status(500).json({ error: error.message || 'Registration failed' });
  }
});

// Server-Sent Events for real-time updates
app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*');

  // Send initial connection message
  res.write('data: {"type":"connected"}\n\n');

  // Add this client to the list
  const clientId = uuidv4();
  clients.push({ id: clientId, res });

  // Remove client when connection closes
  req.on('close', () => {
    clients = clients.filter(c => c.id !== clientId);
  });
});

// Broadcast update to all connected clients
function broadcastUpdate(data) {
  const message = `data: ${JSON.stringify({ type: 'newRegistration', data })}\n\n`;
  clients.forEach(client => {
    try {
      client.res.write(message);
    } catch (error) {
      console.error('Error sending to client:', error);
    }
  });
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🎖️ Rover Scout Server running on http://localhost:${PORT}`);
  console.log('📧 Email notifications will be sent to:', process.env.RECIPIENT_EMAIL);
});
