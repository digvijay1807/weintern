const API_BASE = 'http://localhost:5000/api/employees';

let sortBy = 'id';
let sortOrder = 'desc';
let pendingDeleteId = null;
let isDeleting = false;

const tableBody = document.getElementById('employeeTableBody');
const searchInput = document.getElementById('searchInput');
const statusBar = document.getElementById('statusBar');

const employeeModal = document.getElementById('employeeModal');
const modalTitle = document.getElementById('modalTitle');
const employeeForm = document.getElementById('employeeForm');
const empId = document.getElementById('empId');
const empName = document.getElementById('empName');
const empDepartment = document.getElementById('empDepartment');
const empRole = document.getElementById('empRole');
const empSalary = document.getElementById('empSalary');
const empJoinDate = document.getElementById('empJoinDate');
const formError = document.getElementById('formError');
const saveBtn = document.getElementById('saveBtn');

const deleteModal = document.getElementById('deleteModal');
const deleteMessage = document.getElementById('deleteMessage');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

const sortHeaders = Array.from(document.querySelectorAll('th[data-sort]'));

function setStatus(message, isError = false) {
  statusBar.textContent = message;
  statusBar.classList.toggle('error', isError);
}

async function parseJsonSafe(res) {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { error: text };
  }
}

function updateSortIndicators() {
  sortHeaders.forEach((th) => {
    const col = th.dataset.sort;
    const baseLabel = th.dataset.label || th.textContent.replace(/\s*[▲▼]$/, '').trim();
    th.dataset.label = baseLabel;

    if (col === sortBy) {
      const arrow = sortOrder === 'asc' ? '▲' : '▼';
      th.textContent = `${baseLabel} ${arrow}`;
      th.setAttribute('aria-sort', sortOrder === 'asc' ? 'ascending' : 'descending');
    } else {
      th.textContent = baseLabel;
      th.removeAttribute('aria-sort');
    }
  });
}

async function fetchEmployees() {
  const search = encodeURIComponent(searchInput.value.trim());
  const url = `${API_BASE}?search=${search}&sortBy=${encodeURIComponent(sortBy)}&order=${encodeURIComponent(sortOrder)}`;
  tableBody.innerHTML = '<tr><td colspan="7" class="empty">Loading employees...</td></tr>';
  updateSortIndicators();

  try {
    const res = await fetch(url);
    const data = await parseJsonSafe(res);
    if (!res.ok) {
      throw new Error(data.error || 'Unable to load employees.');
    }
    renderTable(Array.isArray(data) ? data : []);
  } catch (err) {
    tableBody.innerHTML = '<tr><td colspan="7" class="empty">Failed to connect to API server.</td></tr>';
    setStatus(err.message || 'Failed to connect to API server.', true);
  }
}

function renderTable(employees) {
  if (!employees.length) {
    tableBody.innerHTML = '<tr><td colspan="7" class="empty">No employee records found.</td></tr>';
    return;
  }

  tableBody.innerHTML = employees.map((emp) => `
    <tr>
      <td>${escapeHtml(emp.id)}</td>
      <td>${escapeHtml(emp.name)}</td>
      <td>${escapeHtml(emp.department)}</td>
      <td>${escapeHtml(emp.role)}</td>
      <td>₹${Number(emp.salary).toLocaleString('en-IN')}</td>
      <td>${escapeHtml(emp.join_date)}</td>
      <td>
        <div class="actions">
          <button type="button" class="btn btn-secondary btn-sm edit-btn" data-id="${escapeHtml(emp.id)}">Edit</button>
          <button type="button" class="btn btn-danger btn-sm delete-btn" data-id="${escapeHtml(emp.id)}" data-name="${escapeHtml(emp.name)}">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function openAddModal() {
  empId.value = '';
  employeeForm.reset();
  formError.textContent = '';
  modalTitle.textContent = 'Add Employee';
  employeeModal.classList.remove('hidden');
  empName.focus();
}

async function openEditModal(id) {
  formError.textContent = '';
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`);
    const emp = await parseJsonSafe(res);
    if (!res.ok) {
      throw new Error(emp.error || 'Employee record not found.');
    }

    empId.value = emp.id;
    empName.value = emp.name ?? '';
    empDepartment.value = emp.department ?? '';
    empRole.value = emp.role ?? '';
    empSalary.value = emp.salary ?? '';
    empJoinDate.value = emp.join_date ?? '';
    modalTitle.textContent = 'Edit Employee';
    employeeModal.classList.remove('hidden');
    empName.focus();
  } catch (err) {
    setStatus(err.message || 'Unable to load employee.', true);
  }
}

function closeEmployeeModal() {
  employeeModal.classList.add('hidden');
  formError.textContent = '';
}

function openDeleteModal(id, name) {
  pendingDeleteId = id;
  deleteMessage.textContent = `Are you sure you want to delete "${name}" (ID #${id})?`;
  deleteModal.classList.remove('hidden');
  confirmDeleteBtn.focus();
}

function closeDeleteModal() {
  if (isDeleting) return;
  pendingDeleteId = null;
  deleteModal.classList.add('hidden');
}

function validateFormPayload(payload) {
  if (payload.name.length < 2) {
    return 'Name is required (at least 2 characters).';
  }
  if (payload.department.length < 2) {
    return 'Department is required (at least 2 characters).';
  }
  if (payload.role.length < 2) {
    return 'Role is required (at least 2 characters).';
  }
  if (Number.isNaN(payload.salary) || payload.salary <= 0) {
    return 'Salary must be a positive number.';
  }
  if (!payload.join_date || Number.isNaN(Date.parse(payload.join_date))) {
    return 'A valid join date (YYYY-MM-DD) is required.';
  }
  return null;
}

tableBody.addEventListener('click', (e) => {
  const editBtn = e.target.closest('.edit-btn');
  if (editBtn) {
    openEditModal(editBtn.dataset.id);
    return;
  }

  const deleteBtn = e.target.closest('.delete-btn');
  if (deleteBtn) {
    openDeleteModal(deleteBtn.dataset.id, deleteBtn.dataset.name || '');
  }
});

employeeForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  formError.textContent = '';

  const payload = {
    name: empName.value.trim(),
    department: empDepartment.value.trim(),
    role: empRole.value.trim(),
    salary: Number(empSalary.value),
    join_date: empJoinDate.value
  };

  const validationMessage = validateFormPayload(payload);
  if (validationMessage) {
    formError.textContent = validationMessage;
    return;
  }

  const id = empId.value.trim();
  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_BASE}/${encodeURIComponent(id)}` : API_BASE;

  saveBtn.disabled = true;
  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await parseJsonSafe(res);
    if (!res.ok) {
      formError.textContent = data.error || 'Request failed.';
      return;
    }

    closeEmployeeModal();
    setStatus(id ? 'Employee updated successfully.' : 'Employee added successfully.');
    fetchEmployees();
  } catch {
    formError.textContent = 'Network error. Is the backend running?';
  } finally {
    saveBtn.disabled = false;
  }
});

confirmDeleteBtn.addEventListener('click', async () => {
  if (!pendingDeleteId || isDeleting) return;

  isDeleting = true;
  confirmDeleteBtn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(pendingDeleteId)}`, {
      method: 'DELETE'
    });
    const data = await parseJsonSafe(res);
    if (!res.ok) {
      setStatus(data.error || 'Delete failed.', true);
      return;
    }

    isDeleting = false;
    closeDeleteModal();
    setStatus('Employee deleted successfully.');
    fetchEmployees();
  } catch {
    setStatus('Network error while deleting employee.', true);
  } finally {
    isDeleting = false;
    confirmDeleteBtn.disabled = false;
  }
});

document.getElementById('openAddBtn').addEventListener('click', openAddModal);
document.getElementById('closeModalBtn').addEventListener('click', closeEmployeeModal);
document.getElementById('cancelModalBtn').addEventListener('click', closeEmployeeModal);
document.getElementById('cancelDeleteBtn').addEventListener('click', closeDeleteModal);

// Backdrop click to close modals
employeeModal.addEventListener('click', (e) => {
  if (e.target === employeeModal) closeEmployeeModal();
});

deleteModal.addEventListener('click', (e) => {
  if (e.target === deleteModal) closeDeleteModal();
});

// Escape key closes whichever modal is open
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!deleteModal.classList.contains('hidden')) {
    closeDeleteModal();
  } else if (!employeeModal.classList.contains('hidden')) {
    closeEmployeeModal();
  }
});

let searchTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(fetchEmployees, 250);
});

sortHeaders.forEach((th) => {
  th.addEventListener('click', () => {
    const col = th.dataset.sort;
    if (sortBy === col) {
      sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      sortBy = col;
      sortOrder = 'asc';
    }
    fetchEmployees();
  });
});

fetchEmployees();