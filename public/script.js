let selectedBusId = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
  loadCities();
  setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
  document.getElementById('searchForm').addEventListener('submit', handleSearch);
  document.getElementById('bookingForm').addEventListener('submit', handleBooking);
  document.getElementById('passengers').addEventListener('input', updateTotalFare);
  
  const closeButtons = document.querySelectorAll('.close');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      if (this.closest('#bookingModal')) {
        closeBookingModal();
      } else if (this.closest('#confirmationModal')) {
        closeConfirmationModal();
      }
    });
  });

  // Close modal when clicking outside
  window.addEventListener('click', (event) => {
    const bookingModal = document.getElementById('bookingModal');
    const confirmationModal = document.getElementById('confirmationModal');
    
    if (event.target === bookingModal) {
      closeBookingModal();
    }
    if (event.target === confirmationModal) {
      closeConfirmationModal();
    }
  });
}

// Load cities into dropdown
async function loadCities() {
  try {
    const response = await fetch('/api/cities');
    const cities = await response.json();
    
    const fromSelect = document.getElementById('fromCity');
    const toSelect = document.getElementById('toCity');
    
    cities.forEach(city => {
      const option1 = document.createElement('option');
      option1.value = city;
      option1.textContent = city;
      fromSelect.appendChild(option1);
      
      const option2 = document.createElement('option');
      option2.value = city;
      option2.textContent = city;
      toSelect.appendChild(option2);
    });
  } catch (error) {
    console.error('Error loading cities:', error);
    alert('Failed to load cities');
  }
}

// Handle search
async function handleSearch(event) {
  event.preventDefault();
  
  const from = document.getElementById('fromCity').value;
  const to = document.getElementById('toCity').value;
  
  if (!from || !to) {
    alert('Please select both departure and destination cities');
    return;
  }

  if (from === to) {
    alert('Departure and destination cities cannot be the same');
    return;
  }

  // Show loading
  const loading = document.getElementById('loading');
  const resultsSection = document.getElementById('resultsSection');
  const noResultsSection = document.getElementById('noResultsSection');
  
  loading.style.display = 'block';
  resultsSection.style.display = 'none';
  noResultsSection.style.display = 'none';

  try {
    const response = await fetch(`/api/buses?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
    
    loading.style.display = 'none';
    
    if (!response.ok) {
      noResultsSection.style.display = 'block';
      return;
    }

    const buses = await response.json();
    displayBuses(buses);
    resultsSection.style.display = 'block';
  } catch (error) {
    console.error('Error searching buses:', error);
    loading.style.display = 'none';
    alert('Error searching buses. Please try again.');
  }
}

// Display buses
function displayBuses(buses) {
  const container = document.getElementById('busesContainer');
  container.innerHTML = '';

  buses.forEach(bus => {
    const busCard = document.createElement('div');
    busCard.className = 'bus-card';
    
    const seatsClass = bus.seats <= 5 ? 'low' : '';
    const seatsText = bus.seats <= 0 ? 'No seats available' : `${bus.seats} seats available`;

    busCard.innerHTML = `
      <div class="bus-card-header">
        <div class="bus-name">${bus.busName}</div>
        <div class="fare"><span class="fare-currency">$</span>${bus.fare}</div>
      </div>

      <div class="bus-route">
        <span class="route-city">${bus.from}</span>
        <span class="route-arrow">→</span>
        <span class="route-city">${bus.to}</span>
      </div>

      <div class="bus-details">
        <div class="detail-item">
          <span class="detail-label">⏱️ Departure:</span>
          <span class="detail-value">${bus.departure}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">🕐 Arrival:</span>
          <span class="detail-value">${bus.arrival}</span>
        </div>
      </div>

      <div class="seats-available ${seatsClass}">
        ${seatsText}
      </div>

      <button class="btn-book-bus" ${bus.seats <= 0 ? 'disabled' : ''} onclick="openBookingModal(${bus.id}, '${bus.busName}', ${bus.fare}, ${bus.seats})">
        ${bus.seats <= 0 ? 'Sold Out' : 'Book Now'}
      </button>
    `;

    container.appendChild(busCard);
  });
}

// Open booking modal
function openBookingModal(busId, busName, fare, seats) {
  if (seats <= 0) return;

  selectedBusId = busId;
  
  const bookingDetails = document.getElementById('bookingDetails');
  bookingDetails.innerHTML = `
    <div class="booking-detail-item">
      <span class="booking-detail-label">Bus:</span>
      <span class="booking-detail-value">${busName}</span>
    </div>
    <div class="booking-detail-item">
      <span class="booking-detail-label">Price per seat:</span>
      <span class="booking-detail-value">$${fare}</span>
    </div>
    <div class="booking-detail-item">
      <span class="booking-detail-label">Available seats:</span>
      <span class="booking-detail-value">${seats}</span>
    </div>
  `;

  document.getElementById('pricePerSeat').textContent = `$${fare}`;
  document.getElementById('passengers').max = seats;
  document.getElementById('passengers').value = 1;
  updateTotalFare();

  document.getElementById('bookingModal').style.display = 'block';
}

// Close booking modal
function closeBookingModal() {
  document.getElementById('bookingModal').style.display = 'none';
  selectedBusId = null;
}

// Close confirmation modal
function closeConfirmationModal() {
  document.getElementById('confirmationModal').style.display = 'none';
  // Reset search
  document.getElementById('searchForm').reset();
  document.getElementById('resultsSection').style.display = 'none';
  document.getElementById('noResultsSection').style.display = 'none';
}

// Update total fare
function updateTotalFare() {
  const passengers = parseInt(document.getElementById('passengers').value) || 0;
  const pricePerSeat = parseInt(document.getElementById('pricePerSeat').textContent.replace('$', ''));
  const total = passengers * pricePerSeat;
  document.getElementById('totalFare').textContent = `$${total}`;
}

// Handle booking
async function handleBooking(event) {
  event.preventDefault();

  const passengers = parseInt(document.getElementById('passengers').value);

  if (!selectedBusId || passengers < 1) {
    alert('Invalid booking details');
    return;
  }

  try {
    const response = await fetch('/api/book', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        busId: selectedBusId,
        passengers: passengers
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || 'Booking failed');
      return;
    }

    // Close booking modal
    closeBookingModal();

    // Show confirmation
    const confirmationDetails = document.getElementById('confirmationDetails');
    confirmationDetails.innerHTML = `
      <div class="booking-detail-item">
        <span class="booking-detail-label">Booking ID:</span>
        <span class="booking-detail-value"><strong>${data.bookingDetails.bookingId}</strong></span>
      </div>
      <div class="booking-detail-item">
        <span class="booking-detail-label">Bus:</span>
        <span class="booking-detail-value">${data.bookingDetails.busName}</span>
      </div>
      <div class="booking-detail-item">
        <span class="booking-detail-label">Route:</span>
        <span class="booking-detail-value">${data.bookingDetails.from} → ${data.bookingDetails.to}</span>
      </div>
      <div class="booking-detail-item">
        <span class="booking-detail-label">Departure:</span>
        <span class="booking-detail-value">${data.bookingDetails.departure}</span>
      </div>
      <div class="booking-detail-item">
        <span class="booking-detail-label">Passengers:</span>
        <span class="booking-detail-value">${data.bookingDetails.passengers}</span>
      </div>
      <div class="booking-detail-item">
        <span class="booking-detail-label">Total Fare:</span>
        <span class="booking-detail-value"><strong style="color: #27AE60;">$${data.bookingDetails.totalFare}</strong></span>
      </div>
    `;

    document.getElementById('confirmationModal').style.display = 'block';

  } catch (error) {
    console.error('Error booking bus:', error);
    alert('Error processing booking. Please try again.');
  }
}
