# 🚌 Bus Fare Checker

A web application to search for bus routes and check fares between different cities. Users can easily find available buses, compare prices, and book their seats.

## Features

✨ **Key Features:**
- 🔍 Search buses by departure and destination cities
- 💰 View bus fares and real-time seat availability
- 🛫 Check departure and arrival times
- 📱 Responsive design that works on all devices
- ✅ Real-time booking with confirmation
- 🎯 Simple and intuitive user interface

## Project Structure

```
bus-fare-app/
├── server.js                 # Express server with API endpoints
├── package.json              # Project dependencies
├── public/
│   ├── index.html           # Main HTML page
│   ├── style.css            # Styling
│   └── script.js            # Frontend JavaScript
├── .gitignore               # Git ignore rules
└── README.md                # This file
```

## Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Database:** In-memory (for prototype)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/MIAD911K/bus-fare-app.git
   cd bus-fare-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   
   Or for development with hot reload:
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Usage

1. **Select Cities:** Choose your departure city and destination from the dropdowns
2. **Search:** Click the "Search Buses" button
3. **View Results:** See all available buses with fares and schedules
4. **Book:** Click "Book Now" on your preferred bus
5. **Confirm:** Select number of passengers and complete the booking

## API Endpoints

### Get All Cities
```
GET /api/cities
```
Returns an array of all available cities.

### Search Buses
```
GET /api/buses?from=<city>&to=<city>
```
**Query Parameters:**
- `from` (required): Departure city
- `to` (required): Destination city

**Response:**
```json
[
  {
    "id": 1,
    "from": "New York",
    "to": "Boston",
    "busName": "Express Bus Co.",
    "departure": "08:00 AM",
    "arrival": "12:30 PM",
    "fare": 35,
    "seats": 15
  }
]
```

### Book a Bus
```
POST /api/book
```

**Request Body:**
```json
{
  "busId": 1,
  "passengers": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Booking confirmed!",
  "bookingDetails": {
    "busName": "Express Bus Co.",
    "from": "New York",
    "to": "Boston",
    "departure": "08:00 AM",
    "arrival": "12:30 PM",
    "passengers": 2,
    "totalFare": 70,
    "bookingId": "BUS1629820800000"
  }
}
```

## Sample Routes

The app includes sample bus data for these routes:
- New York ↔ Boston
- New York ↔ Philadelphia
- Boston ↔ Philadelphia

Feel free to add more cities and routes by modifying the `busDatabase` array in `server.js`.

## Future Enhancements

🚀 **Planned Features:**
- Database integration (SQLite/PostgreSQL)
- User authentication and profiles
- Payment gateway integration
- Email notifications
- Admin panel for managing buses and routes
- Ticket cancellation and refunds
- Rating and reviews system
- Multi-language support

## License

MIT License

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## Support

For issues or questions, please create an issue in the GitHub repository.

---

**Made with ❤️ for travelers everywhere**
