document.addEventListener('DOMContentLoaded', () => {
  if (!getUser()) { window.location.href = 'login.html'; return; }
  loadReports();
  loadAdoptions();
});

function showAdminTab(tab) {
  document.getElementById('admin-reports').style.display = tab === 'reports' ? 'block' : 'none';
  document.getElementById('admin-adoptions').style.display = tab === 'adoptions' ? 'block' : 'none';
  document.getElementById('tab-reports').style.background = tab === 'reports' ? '#FF6B35' : 'rgba(255,255,255,0.05)';
  document.getElementById('tab-reports').style.color = tab === 'reports' ? 'white' : '#a09888';
  document.getElementById('tab-adoptions').style.background = tab === 'adoptions' ? '#FF6B35' : 'rgba(255,255,255,0.05)';
  document.getElementById('tab-adoptions').style.color = tab === 'adoptions' ? 'white' : '#a09888';
}

async function loadReports() {
  try {
    const res = await fetch(`${API}/reports`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    const reports = await res.json();
    const list = document.getElementById('reports-list');
    if (!reports.length) { list.innerHTML = '<p style="text-align:center;color:#a09888;padding:2rem">No stray reports yet.</p>'; return; }
    list.innerHTML = reports.map(r => `
      <div style="background:#16213e;border-radius:16px;padding:1.5rem;margin-bottom:1rem;border:1px solid rgba(255,107,53,0.15)">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem">
          <div>
            <h3 style="font-family:'Playfair Display',serif;margin-bottom:0.5rem">${r.reporterName} reported a ${r.animalType || 'animal'}</h3>
            <p style="color:#a09888;margin-bottom:0.3rem">📍 ${r.location}</p>
            <p style="color:#a09888;margin-bottom:0.3rem">📞 ${r.reporterPhone || 'N/A'} | ✉️ ${r.reporterEmail || 'N/A'}</p>
            <p style="margin-bottom:0.5rem">${r.description}</p>
            <span style="padding:0.3rem 0.8rem;border-radius:50px;font-size:0.75rem;background:${r.urgency === 'high' ? 'rgba(244,67,54,0.2)' : r.urgency === 'medium' ? 'rgba(255,152,0,0.2)' : 'rgba(76,175,80,0.2)'};color:${r.urgency === 'high' ? '#f44336' : r.urgency === 'medium' ? '#FF9800' : '#4CAF50'}">
              ${r.urgency?.toUpperCase()} URGENCY
            </span>
            <span style="margin-left:0.5rem;padding:0.3rem 0.8rem;border-radius:50px;font-size:0.75rem;background:rgba(255,107,53,0.2);color:#FF6B35">${r.status}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.5rem">
            <button onclick="updateReport('${r._id}','in-progress')" class="btn-secondary" style="padding:0.5rem 1rem;font-size:0.85rem">🔄 In Progress</button>
            <button onclick="updateReport('${r._id}','resolved')" class="btn-primary" style="padding:0.5rem 1rem;font-size:0.85rem">✅ Resolved</button>
          </div>
        </div>
        <p style="color:#a09888;font-size:0.8rem;margin-top:0.5rem">Reported: ${new Date(r.createdAt).toLocaleString()}</p>
      </div>
    `).join('');
  } catch { document.getElementById('reports-list').innerHTML = '<p style="color:#f44336;text-align:center">Error loading reports.</p>'; }
}

async function loadAdoptions() {
  try {
    const res = await fetch(`${API}/adoptions`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    const adoptions = await res.json();
    const list = document.getElementById('adoptions-list');
    if (!adoptions.length) { list.innerHTML = '<p style="text-align:center;color:#a09888;padding:2rem">No adoption requests yet.</p>'; return; }
    list.innerHTML = adoptions.map(a => `
      <div style="background:#16213e;border-radius:16px;padding:1.5rem;margin-bottom:1rem;border:1px solid rgba(255,107,53,0.15)">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem">
          <div>
            <h3 style="font-family:'Playfair Display',serif;margin-bottom:0.5rem">${a.adopterName} wants to adopt <span style="color:#FF6B35">${a.animalName}</span></h3>
            <p style="color:#a09888;margin-bottom:0.3rem">✉️ ${a.adopterEmail} | 📞 ${a.adopterPhone}</p>
            <p style="color:#a09888;margin-bottom:0.3rem">🏠 ${a.address || 'No address given'}</p>
            <p style="color:#a09888;margin-bottom:0.3rem">🐾 Has other pets: ${a.hasOtherPets}</p>
            <p style="margin-bottom:0.5rem"><strong>Reason:</strong> ${a.reason || 'Not provided'}</p>
            <span style="padding:0.3rem 0.8rem;border-radius:50px;font-size:0.75rem;background:${a.status === 'approved' ? 'rgba(76,175,80,0.2)' : a.status === 'rejected' ? 'rgba(244,67,54,0.2)' : 'rgba(255,107,53,0.2)'};color:${a.status === 'approved' ? '#4CAF50' : a.status === 'rejected' ? '#f44336' : '#FF6B35'}">${a.status.toUpperCase()}</span>
          </div>
          ${a.status === 'pending' ? `
          <div style="display:flex;flex-direction:column;gap:0.5rem">
            <button onclick="updateAdoption('${a._id}','approved')" class="btn-primary" style="padding:0.5rem 1rem;font-size:0.85rem">✅ Approve</button>
            <button onclick="updateAdoption('${a._id}','rejected')" class="btn-secondary" style="padding:0.5rem 1rem;font-size:0.85rem">❌ Reject</button>
          </div>` : ''}
        </div>
        <p style="color:#a09888;font-size:0.8rem;margin-top:0.5rem">Requested: ${new Date(a.createdAt).toLocaleString()}</p>
      </div>
    `).join('');
  } catch { document.getElementById('adoptions-list').innerHTML = '<p style="color:#f44336;text-align:center">Error loading adoptions.</p>'; }
}

async function updateReport(id, status) {
  await fetch(`${API}/reports/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
    body: JSON.stringify({ status })
  });
  loadReports();
}

async function updateAdoption(id, status) {
  await fetch(`${API}/adoptions/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
    body: JSON.stringify({ status })
  });
  loadAdoptions();
}