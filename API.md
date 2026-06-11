# 🔌 API Documentation

## Base URL
```
http://localhost:3000/api
```

## Endpoints

### 1. Health Check
**Get server status**

```
GET /api/health
```

**Response:**
```json
{
  "status": "ok"
}
```

---

### 2. Get All Registrations
**Retrieve all submitted registrations**

```
GET /api/registrations
```

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "firstName": "Juan",
    "lastName": "Dela Cruz",
    "age": 25,
    "email": "juan@example.com",
    "phone": "09123456789",
    "address": "123 Main St",
    "barangay": "San Isidro",
    "city": "Manila",
    "province": "Metro Manila",
    "roverScoutRank": "Rover Scout First Class",
    "troop": "123",
    "emergencyContact": "Maria Dela Cruz",
    "emergencyPhone": "09987654321",
    "additionalInfo": "Interested in leadership programs",
    "submittedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

**Status Codes:**
- `200 OK` - Success

---

### 3. Register New Scout
**Submit a new registration**

```
POST /api/register
Content-Type: application/json
```

**Request Body:**
```json
{
  "firstName": "Juan",
  "lastName": "Dela Cruz",
  "age": 25,
  "email": "juan@example.com",
  "phone": "09123456789",
  "address": "123 Main St",
  "barangay": "San Isidro",
  "city": "Manila",
  "province": "Metro Manila",
  "roverScoutRank": "Rover Scout First Class",
  "troop": "123",
  "emergencyContact": "Maria Dela Cruz",
  "emergencyPhone": "09987654321",
  "additionalInfo": "Interested in leadership programs"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Registration submitted successfully",
  "registration": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "firstName": "Juan",
    "lastName": "Dela Cruz",
    "age": 25,
    "email": "juan@example.com",
    "phone": "09123456789",
    "address": "123 Main St",
    "barangay": "San Isidro",
    "city": "Manila",
    "province": "Metro Manila",
    "roverScoutRank": "Rover Scout First Class",
    "troop": "123",
    "emergencyContact": "Maria Dela Cruz",
    "emergencyPhone": "09987654321",
    "additionalInfo": "Interested in leadership programs",
    "submittedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Response (Error):**
```json
{
  "error": "Missing required fields"
}
```

**Status Codes:**
- `200 OK` - Registration successful
- `400 Bad Request` - Missing required fields
- `500 Internal Server Error` - Server error

**Required Fields:**
- `firstName` (string)
- `lastName` (string)
- `age` (number)
- `email` (string, valid email)
- `phone` (string)

**Optional Fields:**
- `address` (string)
- `barangay` (string)
- `city` (string)
- `province` (string)
- `roverScoutRank` (string)
- `troop` (string)
- `emergencyContact` (string)
- `emergencyPhone` (string)
- `additionalInfo` (string)

---

### 4. Real-Time Events Stream
**Subscribe to real-time registration updates**

```
GET /api/events
```

**Response Type:** Server-Sent Events (text/event-stream)

**Example Event:**
```
data: {"type":"newRegistration","data":{"id":"...","firstName":"Juan",...}}
```

**Event Types:**
- `connected` - Connection established
- `newRegistration` - New registration submitted

---

## Usage Examples

### JavaScript (Fetch API)
```javascript
// Submit registration
const response = await fetch('http://localhost:3000/api/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    age: 25,
    email: 'juan@example.com',
    phone: '09123456789'
  })
});

const result = await response.json();
console.log(result);
```

### JavaScript (Real-Time Updates)
```javascript
const eventSource = new EventSource('http://localhost:3000/api/events');

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === 'newRegistration') {
    console.log('New registration:', data.data);
  }
};

eventSource.onerror = () => {
  console.log('Connection error');
};
```

### Curl
```bash
# Get all registrations
curl http://localhost:3000/api/registrations

# Submit registration
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Juan",
    "lastName": "Dela Cruz",
    "age": 25,
    "email": "juan@example.com",
    "phone": "09123456789"
  }'
```

---

## CORS Support
All endpoints support CORS (Cross-Origin Resource Sharing), allowing requests from any origin.

---

## Rate Limiting
Currently, no rate limiting is implemented. For production, consider adding rate limiting middleware.

---

## Error Handling
All errors return JSON format:
```json
{
  "error": "Error message describing what went wrong"
}
```

---

## Data Storage
- Registrations are stored in `data/registrations.json`
- Each registration gets a unique UUID
- Submission timestamp is automatically added

---

## Email Notifications
When a new registration is submitted:
1. Email is sent to the configured RECIPIENT_EMAIL (keithcharlespacatangdandan@gmail.com)
2. Email includes all registration details
3. Email contains HTML formatted content
4. Timestamp is included in the email

---

## Real-Time Updates
- Uses Server-Sent Events (SSE) protocol
- Broadcasts new registrations to all connected clients
- Maintains connection for 24+ hours
- Automatic reconnection on disconnect

---

For more details, see README.md
