const API_URL = 'http://localhost:3000/api';

// Load all contributions
async function loadContributions() {
  try {
    const response = await fetch(`${API_URL}/contributions`);
    const contributions = await response.json();
    displayContributions(contributions);
  } catch (error) {
    console.error('Error loading contributions:', error);
    showMessage('Error loading contributions', 'error');
  }
}

function displayContributions(contributions) {
  const tbody = document.getElementById('contributionsTableBody');
  
  if (contributions.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No contributions found</td></tr>';
    return;
  }

  tbody.innerHTML = contributions.map(contrib => `
    <tr>
      <td>${contrib.student_id ? contrib.student_id.name : 'Unknown'}</td>
      <td>${contrib.student_id ? contrib.student_id.roll_no : 'N/A'}</td>
      <td>₹${contrib.amount.toFixed(2)}</td>
      <td>${contrib.mode_of_payment}</td>
      <td>${new Date(contrib.date).toLocaleDateString()}</td>
      <td>
        <button class="btn-delete" onclick="deleteContribution('${contrib._id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Load students for dropdown
async function loadStudentsDropdown() {
  try {
    const response = await fetch(`${API_URL}/students`);
    const students = await response.json();
    const select = document.getElementById('student_id');
    
    select.innerHTML = '<option value="">Select Student</option>' +
      students.map(student => 
        `<option value="${student._id}">${student.name} (${student.roll_no})</option>`
      ).join('');
  } catch (error) {
    console.error('Error loading students:', error);
  }
}

// Set today's date as default
document.getElementById('date').valueAsDate = new Date();

// Add contribution
document.getElementById('contributionForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const contributionData = {
    student_id: document.getElementById('student_id').value,
    amount: parseFloat(document.getElementById('amount').value),
    mode_of_payment: document.getElementById('mode_of_payment').value,
    date: document.getElementById('date').value
  };

  try {
    const response = await fetch(`${API_URL}/contributions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contributionData)
    });

    if (response.ok) {
      showMessage('Contribution added successfully', 'success');
      document.getElementById('contributionForm').reset();
      document.getElementById('date').valueAsDate = new Date();
      loadContributions();
    } else {
      const error = await response.json();
      showMessage(error.message || 'Error adding contribution', 'error');
    }
  } catch (error) {
    console.error('Error adding contribution:', error);
    showMessage('Error adding contribution', 'error');
  }
});

// Delete contribution
async function deleteContribution(id) {
  if (!confirm('Are you sure you want to delete this contribution?')) return;

  try {
    const response = await fetch(`${API_URL}/contributions/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      showMessage('Contribution deleted successfully', 'success');
      loadContributions();
    } else {
      showMessage('Error deleting contribution', 'error');
    }
  } catch (error) {
    console.error('Error deleting contribution:', error);
    showMessage('Error deleting contribution', 'error');
  }
}

function showMessage(message, type) {
  const messageDiv = document.getElementById('message');
  messageDiv.textContent = message;
  messageDiv.className = type;
  setTimeout(() => {
    messageDiv.className = '';
    messageDiv.textContent = '';
  }, 3000);
}

// Load data on page load
loadStudentsDropdown();
loadContributions();
