const AUTH_API = 'http://localhost:5001/api/auth';

function getToken() {
  return localStorage.getItem('weintern_token');
}

function setSession(token, user) {
  localStorage.setItem('weintern_token', token);
  localStorage.setItem('weintern_user', JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem('weintern_token');
  localStorage.removeItem('weintern_user');
}

async function requireAuth() {
  const token = getToken();
  if (!token) {
    window.location.href = 'login.html';
    return null;
  }

  const res = await fetch(`${AUTH_API}/me`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) {
    clearSession();
    window.location.href = 'login.html';
    return null;
  }

  return res.json();
}