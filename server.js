const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Sample database (in-memory for prototype)
const busDatabase = [
  {
    id: 1,
    from: 'New York',
    to: 'Boston',
    busName: 'Express Bus Co.',
    departure: '08:00 AM',
    arrival: '12:30 PM',
    fare: 35,
    seats: 15
  },
  {
    id: 2,
    from: 'New York',
    to: 'Boston',
    busName: 'Premium Travels',
    departure: '10:00 AM',
    arrival: '02:00 PM',
    fare: 45,
    seats: 8
  },
  {
    id: 3,
    from: 'New York',
    to: 'Boston',
    busName: 'Budget Lines',
    departure: '06:00 AM',
    arrival: '10:30 AM',
    fare: 25,
    seats: 20
  },
  {
    id: 4,
    from: 'Boston',
    to: 'New York',
    busName: 'Express Bus Co.',
    departure: '03:00 PM',
    arrival: '07:30 PM',
    fare: 35,
    seats: 12
  },
  {
    id: 5,
    from: 'Boston',
    to: 'New York',
    busName: 'Comfort Coach',
    departure: '05:00 PM',
    arrival: '09:30 PM',
    fare: 50,
    seats: 5
  },
  {
    id: 6,
    from: 'New York',
    to: 'Philadelphia',
    busName: 'City Transport',
    departure: '09:00 AM',
    arrival: '11:30 AM',
    fare: 20,
    seats: 18
  },
  {
    id: 7,
    from: 'Philadelphia',
    to: 'New York',
    busName: 'City Transport',
    departure: '02:00 PM',
    arrival: '04:30 PM',
    fare: 20,
    seats: 10
  },
  {
    id: 8,
    from: 'Boston',
    to: 'Philadelphia',
    busName: 'Northeast Routes',
    departure: '07:00 AM',
    arrival: '01:00 PM',
    fare: 55,
    seats: 14
  }
];

// Get all unique cities
app.get('/api/cities', (req, res) => {
  const cities = [...new Set(busDatabase.map(bus => bus.from))].sort();
  res.json(cities);
});

// Search buses by route
app.get('/api/buses', (req, res) => {
  const { from, to } = req.query;

  if (!from || !to) {
    return res.status(400).json({ error: 'Please provide both "from" and "to" cities' });
  }

  const buses = busDatabase.filter(bus => 
    bus.from.toLowerCase() === from.toLowerCase() && 
    bus.to.toLowerCase() === to.toLowerCase()
  );

  if (buses.length === 0) {
    return res.status(404).json({ message: 'No buses found for this route' });
  }

  res.json(buses);
});

// Book a bus (simple booking simulation)
app.post('/api/book', (req, res) => {
  const { busId, passengers } = req.body;

  if (!busId || !passengers || passengers < 1) {
    return res.status(400).json({ error: 'Invalid booking request' });
  }

  const bus = busDatabase.find(b => b.id === busId);
  
  if (!bus) {
    return res.status(404).json({ error: 'Bus not found' });
  }

  if (bus.seats < passengers) {
    return res.status(400).json({ error: `Only ${bus.seats} seats available` });
  }

  // Simulate booking
  bus.seats -= passengers;
  const totalFare = bus.fare * passengers;

  res.json({
    success: true,
    message: 'Booking confirmed!',
    bookingDetails: {
      busName: bus.busName,
      from: bus.from,
      to: bus.to,
      departure: bus.departure,
      arrival: bus.arrival,
      passengers: passengers,
      totalFare: totalFare,
      bookingId: `BUS${Date.now()}`
    }
  });
});

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚌 Bus Fare App running at http://localhost:${PORT}`);
});
