const API_URL = 'http://localhost:3000/api';

// Load all expenses
async function loadExpenses() {
  try {
    const response = await fetch(`${API_URL}/expenses`);
    const expenses = await response.json();
    displayExpenses(expenses);
  } catch (error) {
    console.error('Error loading expenses:', error);
    showMessage('Error loading expenses', 'error');
  }
}

function displayExpenses(expenses) {
  const tbody = document.getElementById('expensesTableBody');
  
  if (expenses.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No expenses found</td></tr>';
    return;
  }

  tbody.innerHTML = expenses.map(expense => `
    <tr>
      <td>${expense.description}</td>
      <td>₹${expense.amount.toFixed(2)}</td>
      <td>${expense.paid_by ? expense.paid_by.name : 'Unknown'} (${expense.paid_by ? expense.paid_by.roll_no : 'N/A'})</td>
      <td>${new Date(expense.date).toLocaleDateString()}</td>
      <td>${expense.notes || '-'}</td>
      <td>
        <button class="btn-delete" onclick="deleteExpense('${expense._id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Load students for dropdown
async function loadStudentsDropdown() {
  try {
    const response = await fetch(`${API_URL}/students`);
    const students = await response.json();
    const select = document.getElementById('paid_by');
    
    select.innerHTML = '<option value="">Paid By</option>' +
      students.map(student => 
        `<option value="${student._id}">${student.name} (${student.roll_no})</option>`
      ).join('');
  } catch (error) {
    console.error('Error loading students:', error);
  }
}

// Set today's date as default
document.getElementById('date').valueAsDate = new Date();

// Add expense
document.getElementById('expenseForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const expenseData = {
    description: document.getElementById('description').value,
    amount: parseFloat(document.getElementById('amount').value),
    paid_by: document.getElementById('paid_by').value,
    date: document.getElementById('date').value,
    notes: document.getElementById('notes').value
  };

  try {
    const response = await fetch(`${API_URL}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expenseData)
    });

    if (response.ok) {
      showMessage('Expense added successfully', 'success');
      document.getElementById('expenseForm').reset();
      document.getElementById('date').valueAsDate = new Date();
      loadExpenses();
    } else {
      const error = await response.json();
      showMessage(error.message || 'Error adding expense', 'error');
    }
  } catch (error) {
    console.error('Error adding expense:', error);
    showMessage('Error adding expense', 'error');
  }
});

// Delete expense
async function deleteExpense(id) {
  if (!confirm('Are you sure you want to delete this expense?')) return;

  try {
    const response = await fetch(`${API_URL}/expenses/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      showMessage('Expense deleted successfully', 'success');
      loadExpenses();
    } else {
      showMessage('Error deleting expense', 'error');
    }
  } catch (error) {
    console.error('Error deleting expense:', error);
    showMessage('Error deleting expense', 'error');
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
loadExpenses();
