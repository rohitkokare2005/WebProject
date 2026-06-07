# Hotel Swagat - Backend Setup & Running Guide

## Backend Requirements
- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation Steps

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

This will install:
- **express** - Web server framework
- **cors** - Cross-Origin Resource Sharing support
- **sqlite3** - Database
- **body-parser** - Parse request bodies

### 2. Start the Backend Server
```bash
npm start
```

You should see output like:
```
✅ Hotel Swagat Backend Server running on http://localhost:5000
📚 API Documentation:
   GET  http://localhost:5000/api/bookings - Get all bookings
   POST http://localhost:5000/api/bookings - Create booking
   ...
```

### 3. Start the Frontend (in another terminal)
```bash
python -m http.server 8000
```

### 4. Open the Website
Visit: http://localhost:8000

## File Structure
```
Hotel-Booking-Website-in-HTML-CSS/
├── backend/
│   ├── package.json          # Backend dependencies
│   ├── server.js             # Main Express server
│   ├── hotel_swagat.db       # SQLite database (auto-created)
│   └── node_modules/         # Dependencies (after npm install)
├── index.html
├── bb.html                   # Booking form (connected to backend)
├── contact.html              # Contact form (connected to backend)
├── rooms.html
├── explore.html
└── ...
```

## API Endpoints

### Bookings
- **GET** `/api/bookings` - Get all bookings
- **POST** `/api/bookings` - Create new booking
  - Required fields: `name`, `email`, `phone`, `room_type`, `check_in`, `check_out`, `guests`
  - Optional: `message`
- **GET** `/api/bookings/:id` - Get booking by ID
- **DELETE** `/api/bookings/:id` - Delete booking

### Contacts
- **POST** `/api/contacts` - Submit contact message
  - Required fields: `name`, `email`, `message`
- **GET** `/api/contacts` - Get all contact messages

### Health Check
- **GET** `/api/health` - Check backend status

## Database
- **Database File**: `backend/hotel_swagat.db` (SQLite)
- **Tables Created**:
  - `bookings` - Stores hotel booking information
  - `contacts` - Stores contact form submissions

## Troubleshooting

### Issue: "Backend not running" alert
**Solution**: Make sure the backend server is running:
```bash
cd backend
npm start
```

### Issue: "Cannot find module 'express'"
**Solution**: Install dependencies:
```bash
cd backend
npm install
```

### Issue: Port 5000 already in use
**Solution**: Change the PORT in `server.js` and update the `API_URL` in HTML files

### Issue: Database locked
**Solution**: Restart the backend server

## Testing with curl

### Create a booking:
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "room_type": "Luxury Suite",
    "check_in": "2024-06-20",
    "check_out": "2024-06-25",
    "guests": 2,
    "message": "Please arrange late checkout"
  }'
```

### Get all bookings:
```bash
curl http://localhost:5000/api/bookings
```

## Production Deployment Notes
For production, consider:
1. Using PostgreSQL instead of SQLite
2. Adding authentication/authorization
3. Implementing rate limiting
4. Adding input validation & sanitization
5. Setting up HTTPS
6. Using environment variables for configuration
7. Adding logging and monitoring
8. Running on a proper server (not `http.server`)

---
**Happy Booking!** 🏨
