document.getElementById('report-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('report-msg');
  const data = {
    reporterName: document.getElementById('r-name').value,
    reporterEmail: document.getElementById('r-email').value,
    reporterPhone: document.getElementById('r-phone').value,
    animalType: document.getElementById('r-animalType').value,
    location: document.getElementById('r-location').value,
    urgency: document.getElementById('r-urgency').value,
    description: document.getElementById('r-description').value,
  };
  try {
    const res = await fetch(`${API}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (res.ok) {
      msg.textContent = '✅ Report submitted! We\'ll send help soon.';
      msg.className = 'msg success';
      e.target.reset();
    } else {
      msg.textContent = result.message;
      msg.className = 'msg error';
    }
  } catch {
    msg.textContent = '❌ Error submitting report. Check if backend is running.';
    msg.className = 'msg error';
  }
});