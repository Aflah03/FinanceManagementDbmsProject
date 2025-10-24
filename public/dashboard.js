const API_URL = 'http://localhost:3000/api';

// Load summary data
async function loadSummary() {
  try {
    const response = await fetch(`${API_URL}/summary`);
    const data = await response.json();

    document.getElementById('totalFunds').textContent = `₹${data.totalFunds.toFixed(2)}`;
    document.getElementById('totalExpenses').textContent = `₹${data.totalExpenses.toFixed(2)}`;
    document.getElementById('balance').textContent = `₹${data.balance.toFixed(2)}`;
    document.getElementById('studentStats').textContent = 
      `${data.studentsContributed}/${data.totalStudents} Contributed`;

    displayNotContributedStudents(data.studentsNotContributed);
  } catch (error) {
    console.error('Error loading summary:', error);
  }
}

function displayNotContributedStudents(students) {
  const container = document.getElementById('notContributedList');
  
  if (students.length === 0) {
    container.innerHTML = '<p>All students have contributed! 🎉</p>';
    return;
  }

  container.innerHTML = students.map(student => `
    <div class="student-item">
      <strong>${student.name}</strong> (${student.roll_no}) - ${student.hostel} - ${student.contact}
    </div>
  `).join('');
}

// Load data on page load
loadSummary();
