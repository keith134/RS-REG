// ============================================
// ADMIN DASHBOARD - REAL-TIME UPDATES
// ============================================

const API_URL = 'http://localhost:3000/api';
const tableBody = document.getElementById('tableBody');
const connectionStatus = document.getElementById('connectionStatus');
const statusDot = document.querySelector('.status-dot');
const totalCount = document.getElementById('totalCount');
const lastUpdated = document.getElementById('lastUpdated');

let registrations = [];
let eventSource = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
  loadInitialData();
  setupRealTimeUpdates();
  setupSearchFilter();
});

// Load initial data
async function loadInitialData() {
  try {
    const response = await fetch(`${API_URL}/registrations`);
    if (!response.ok) throw new Error('Failed to load registrations');
    
    registrations = await response.json();
    renderTable();
    updateStats();
  } catch (error) {
    console.error('Error loading data:', error);
    updateConnectionStatus(false);
  }
}

// Setup real-time updates via Server-Sent Events
function setupRealTimeUpdates() {
  try {
    eventSource = new EventSource(`${API_URL}/events`);
    
    eventSource.onopen = () => {
      console.log('✓ Connected to real-time updates');
      updateConnectionStatus(true);
    };

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'connected') {
        console.log('✓ Real-time connection established');
      } else if (data.type === 'newRegistration') {
        handleNewRegistration(data.data);
      }
    };

    eventSource.onerror = (error) => {
      console.error('EventSource error:', error);
      updateConnectionStatus(false);
      
      // Attempt to reconnect after 3 seconds
      if (eventSource.readyState === EventSource.CLOSED) {
        setTimeout(setupRealTimeUpdates, 3000);
      }
    };
  } catch (error) {
    console.error('Error setting up real-time updates:', error);
    updateConnectionStatus(false);
  }
}

// Handle new registration
function handleNewRegistration(registration) {
  // Add to beginning of array
  registrations.unshift(registration);
  
  // Re-render table
  renderTable();
  updateStats();
  
  // Highlight the new row
  setTimeout(() => {
    const firstRow = tableBody.querySelector('tr:first-child');
    if (firstRow) {
      firstRow.classList.add('new-row');
      // Play notification sound (optional)
      playNotificationSound();
      // Remove highlight after animation
      setTimeout(() => {
        firstRow.classList.remove('new-row');
      }, 2000);
    }
  }, 100);
}

// Render table with registrations
function renderTable() {
  if (registrations.length === 0) {
    tableBody.innerHTML = `
      <tr class="empty-state">
        <td colspan="16" style="text-align: center; padding: 40px;">
          <p style="color: #999;">No registrations yet. Waiting for submissions...</p>
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = registrations.map(reg => `
    <tr>
      <td>${reg.id.substring(0, 8)}...</td>
      <td><strong>${reg.firstName} ${reg.lastName}</strong></td>
      <td>${reg.age}</td>
      <td>${reg.email}</td>
      <td>${reg.phone}</td>
      <td>${reg.address || '-'}</td>
      <td>${reg.barangay || '-'}</td>
      <td>${reg.city || '-'}</td>
      <td>${reg.province || '-'}</td>
      <td>${reg.roverScoutRank || '-'}</td>
      <td>${reg.troop || '-'}</td>
      <td>${reg.emergencyContact || '-'}</td>
      <td>${reg.emergencyPhone || '-'}</td>
      <td>${reg.additionalInfo ? reg.additionalInfo.substring(0, 50) + '...' : '-'}</td>
      <td>${formatDate(reg.submittedAt)}</td>
      <td>
        <button class="btn-view" onclick="viewDetails('${reg.id}')">View</button>
      </td>
    </tr>
  `).join('');
}

// View registration details
function viewDetails(registrationId) {
  const registration = registrations.find(r => r.id === registrationId);
  if (!registration) return;

  const modal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');

  modalBody.innerHTML = `
    <div class="detail-row">
      <div class="detail-label">Full Name</div>
      <div class="detail-value">${registration.firstName} ${registration.lastName}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Age</div>
      <div class="detail-value">${registration.age}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Email</div>
      <div class="detail-value"><a href="mailto:${registration.email}" style="color: #667eea; text-decoration: none;">${registration.email}</a></div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Phone</div>
      <div class="detail-value"><a href="tel:${registration.phone}" style="color: #667eea; text-decoration: none;">${registration.phone}</a></div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Street Address</div>
      <div class="detail-value">${registration.address || 'Not provided'}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Barangay</div>
      <div class="detail-value">${registration.barangay || 'Not provided'}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">City/Municipality</div>
      <div class="detail-value">${registration.city || 'Not provided'}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Province</div>
      <div class="detail-value">${registration.province || 'Not provided'}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Scout Rank</div>
      <div class="detail-value">${registration.roverScoutRank || 'Not provided'}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Troop/Group</div>
      <div class="detail-value">${registration.troop || 'Not provided'}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Emergency Contact</div>
      <div class="detail-value">${registration.emergencyContact || 'Not provided'}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Emergency Phone</div>
      <div class="detail-value"><a href="tel:${registration.emergencyPhone}" style="color: #667eea; text-decoration: none;">${registration.emergencyPhone || 'Not provided'}</a></div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Additional Info</div>
      <div class="detail-value">${registration.additionalInfo || 'Not provided'}</div>
    </div>
    <div class="detail-row">
      <div class="detail-label">Submitted</div>
      <div class="detail-value">${formatDateFull(registration.submittedAt)}</div>
    </div>
  `;

  modal.classList.add('show');
}

// Close modal
function closeModal() {
  document.getElementById('detailModal').classList.remove('show');
}

// Setup search filter
function setupSearchFilter() {
  const searchInput = document.getElementById('searchInput');
  let searchTimeout;

  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      const query = e.target.value.toLowerCase();
      filterRegistrations(query);
    }, 300);
  });
}

// Filter registrations
function filterRegistrations(query) {
  if (!query) {
    renderTable();
    return;
  }

  const filtered = registrations.filter(reg => {
    const fullName = `${reg.firstName} ${reg.lastName}`.toLowerCase();
    const email = reg.email.toLowerCase();
    const phone = reg.phone.toLowerCase();
    const city = (reg.city || '').toLowerCase();
    const province = (reg.province || '').toLowerCase();

    return (
      fullName.includes(query) ||
      email.includes(query) ||
      phone.includes(query) ||
      city.includes(query) ||
      province.includes(query)
    );
  });

  tableBody.innerHTML = filtered.length === 0
    ? `<tr class="empty-state"><td colspan="16" style="text-align: center; padding: 40px;"><p style="color: #999;">No matching registrations found</p></td></tr>`
    : filtered.map(reg => `
      <tr>
        <td>${reg.id.substring(0, 8)}...</td>
        <td><strong>${reg.firstName} ${reg.lastName}</strong></td>
        <td>${reg.age}</td>
        <td>${reg.email}</td>
        <td>${reg.phone}</td>
        <td>${reg.address || '-'}</td>
        <td>${reg.barangay || '-'}</td>
        <td>${reg.city || '-'}</td>
        <td>${reg.province || '-'}</td>
        <td>${reg.roverScoutRank || '-'}</td>
        <td>${reg.troop || '-'}</td>
        <td>${reg.emergencyContact || '-'}</td>
        <td>${reg.emergencyPhone || '-'}</td>
        <td>${reg.additionalInfo ? reg.additionalInfo.substring(0, 50) + '...' : '-'}</td>
        <td>${formatDate(reg.submittedAt)}</td>
        <td>
          <button class="btn-view" onclick="viewDetails('${reg.id}')">View</button>
        </td>
      </tr>
    `).join('');
}

// Update statistics
function updateStats() {
  totalCount.textContent = registrations.length;
  
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  lastUpdated.textContent = `${hours}:${minutes}`;
}

// Update connection status
function updateConnectionStatus(isConnected) {
  if (isConnected) {
    connectionStatus.textContent = 'Connected';
    statusDot.classList.add('connected');
  } else {
    connectionStatus.textContent = 'Disconnected';
    statusDot.classList.remove('connected');
  }
}

// Format date for table
function formatDate(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  
  if (date.toDateString() === today.toDateString()) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

// Format full date
function formatDateFull(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString([], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

// Refresh data manually
async function refreshData() {
  try {
    await loadInitialData();
    console.log('✓ Data refreshed');
  } catch (error) {
    console.error('Error refreshing data:', error);
  }
}

// Export to CSV
function exportToCSV() {
  if (registrations.length === 0) {
    alert('No registrations to export');
    return;
  }

  const headers = [
    'ID',
    'First Name',
    'Last Name',
    'Age',
    'Email',
    'Phone',
    'Address',
    'Barangay',
    'City',
    'Province',
    'Scout Rank',
    'Troop',
    'Emergency Contact',
    'Emergency Phone',
    'Additional Info',
    'Submitted At'
  ];

  const rows = registrations.map(reg => [
    reg.id,
    reg.firstName,
    reg.lastName,
    reg.age,
    reg.email,
    reg.phone,
    reg.address || '',
    reg.barangay || '',
    reg.city || '',
    reg.province || '',
    reg.roverScoutRank || '',
    reg.troop || '',
    reg.emergencyContact || '',
    reg.emergencyPhone || '',
    reg.additionalInfo || '',
    formatDateFull(reg.submittedAt)
  ]);

  let csv = headers.join(',') + '\n';
  rows.forEach(row => {
    csv += row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',') + '\n';
  });

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rover-scout-registrations-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
}

// Play notification sound (optional)
function playNotificationSound() {
  // Create a simple beep sound using Web Audio API
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (e) {
    // Fallback: silent if Web Audio API is not available
  }
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Close modal on background click
document.getElementById('detailModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('detailModal')) {
    closeModal();
  }
});
