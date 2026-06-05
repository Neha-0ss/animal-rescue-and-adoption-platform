function showTab(tab) {
  document.getElementById('login-tab').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('register-tab').style.display = tab === 'register' ? 'block' : 'none';
  document.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('active', (i === 0 && tab === 'login') || (i === 1 && tab === 'register')));
}

document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('login-msg');
  try {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: document.getElementById('l-email').value, password: document.getElementById('l-password').value })
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      msg.textContent = '✅ Login successful! Redirecting...';
      msg.className = 'msg success';
      setTimeout(() => window.location.href = 'index.html', 1000);
    } else {
      msg.textContent = data.message;
      msg.className = 'msg error';
    }
  } catch {
    msg.textContent = '❌ Error connecting to server';
    msg.className = 'msg error';
  }
});

document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('register-msg');
  try {
    const res = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: document.getElementById('reg-name').value, email: document.getElementById('reg-email').value, password: document.getElementById('reg-password').value })
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      msg.textContent = '✅ Account created! Redirecting...';
      msg.className = 'msg success';
      setTimeout(() => window.location.href = 'index.html', 1000);
    } else {
      msg.textContent = data.message;
      msg.className = 'msg error';
    }
  } catch {
    msg.textContent = '❌ Error connecting to server';
    msg.className = 'msg error';
  }
});