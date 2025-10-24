const API_URL = 'http://localhost:3000/api';

// Load all students
async function loadStudents() {
  try {
    const response = await fetch(`${API_URL}/students`);
    const students = await response.json();
    displayStudents(students);
  } catch (error) {
    console.error('Error loading students:', error);
    showMessage('Error loading students', 'error');
  }
}

function displayStudents(students) {
  const tbody = document.getElementById('studentsTableBody');
  
  if (students.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No students found</td></tr>';
    return;
  }

  tbody.innerHTML = students.map(student => `
    <tr>
      <td>${student.name}</td>
      <td>${student.roll_no}</td>
      <td>${student.hostel}</td>
      <td>${student.contact}</td>
      <td>${student.role}</td>
      <td>
        <button class="btn-delete" onclick="deleteStudent('${student._id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Add student
document.getElementById('studentForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const studentData = {
    name: document.getElementById('name').value,
    roll_no: document.getElementById('roll_no').value,
    hostel: document.getElementById('hostel').value,
    contact: document.getElementById('contact').value,
    role: document.getElementById('role').value
  };

  try {
    const response = await fetch(`${API_URL}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData)
    });

    if (response.ok) {
      showMessage('Student added successfully', 'success');
      document.getElementById('studentForm').reset();
      loadStudents();
    } else {
      const error = await response.json();
      showMessage(error.message || 'Error adding student', 'error');
    }
  } catch (error) {
    console.error('Error adding student:', error);
    showMessage('Error adding student', 'error');
  }
});

// Delete student
async function deleteStudent(id) {
  if (!confirm('Are you sure you want to delete this student?')) return;

  try {
    const response = await fetch(`${API_URL}/students/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      showMessage('Student deleted successfully', 'success');
      loadStudents();
    } else {
      showMessage('Error deleting student', 'error');
    }
  } catch (error) {
    console.error('Error deleting student:', error);
    showMessage('Error deleting student', 'error');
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

// Load students on page load
loadStudents();
