// ============================================
// CLIENT-SIDE REGISTRATION FORM HANDLER
// ============================================

const API_URL = 'http://localhost:3000/api';

// Get form element
const registrationForm = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');

// Form submission handler
registrationForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Disable submit button
  const submitBtn = registrationForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.classList.add('loading');

  try {
    // Gather form data
    const formData = {
      firstName: document.getElementById('firstName').value.trim(),
      lastName: document.getElementById('lastName').value.trim(),
      age: parseInt(document.getElementById('age').value),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      address: document.getElementById('address').value.trim(),
      barangay: document.getElementById('barangay').value.trim(),
      city: document.getElementById('city').value.trim(),
      province: document.getElementById('province').value.trim(),
      roverScoutRank: document.getElementById('roverScoutRank').value.trim(),
      troop: document.getElementById('troop').value.trim(),
      emergencyContact: document.getElementById('emergencyContact').value.trim(),
      emergencyPhone: document.getElementById('emergencyPhone').value.trim(),
      additionalInfo: document.getElementById('additionalInfo').value.trim()
    };

    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.age || !formData.email || !formData.phone) {
      throw new Error('Please fill in all required fields');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      throw new Error('Please enter a valid email address');
    }

    // Send data to server
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Registration failed');
    }

    const data = await response.json();

    // Show success message
    registrationForm.style.display = 'none';
    successMessage.style.display = 'flex';

    // Log success
    console.log('Registration successful:', data);

  } catch (error) {
    console.error('Error:', error);
    alert(`❌ Error: ${error.message}`);
  } finally {
    // Re-enable submit button
    submitBtn.disabled = false;
    submitBtn.classList.remove('loading');
    submitBtn.innerHTML = originalText;
  }
});

// Reset form handler
function resetForm() {
  registrationForm.reset();
  registrationForm.style.display = 'flex';
  successMessage.style.display = 'none';
}

// Add input validation for age
const ageInput = document.getElementById('age');
ageInput.addEventListener('input', (e) => {
  if (e.target.value < 1 || e.target.value > 100) {
    if (e.target.value < 1) e.target.value = 1;
    if (e.target.value > 100) e.target.value = 100;
  }
});

// Add phone number formatting
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 11) {
    value = value.slice(0, 11);
  }
  e.target.value = value;
});

const emergencyPhoneInput = document.getElementById('emergencyPhone');
emergencyPhoneInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 11) {
    value = value.slice(0, 11);
  }
  e.target.value = value;
});

// Add smooth scroll to form sections
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.form-section');
  sections.forEach((section, index) => {
    section.style.animationDelay = `${index * 0.1}s`;
  });

  // Check server connection
  checkServerConnection();
});

// Check if server is running
async function checkServerConnection() {
  try {
    const response = await fetch(`${API_URL}/health`);
    if (!response.ok) {
      console.warn('Server health check failed');
    }
  } catch (error) {
    console.warn('⚠️ Server is not reachable. Make sure the server is running on http://localhost:3000');
  }
}
