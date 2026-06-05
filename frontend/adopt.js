async function loadAnimals() {
  const search = document.getElementById('search').value;
  const species = document.getElementById('species-filter').value;
  const status = document.getElementById('status-filter').value;

  let url = `${API}/animals?`;
  if (search) url += `search=${search}&`;
  if (species) url += `species=${species}&`;
  if (status) url += `status=${status}&`;

  try {
    const res = await fetch(url);
    const animals = await res.json();
    const grid = document.getElementById('animals-grid');

    if (!animals.length) {
      grid.innerHTML = '<p style="text-align:center;padding:3rem;color:#a09888">No animals found 🐾</p>';
      return;
    }

    grid.innerHTML = animals.map(a => `
      <div class="animal-card">
        ${a.imageUrl
          ? `<img src="${a.imageUrl}" alt="${a.name}" onerror="this.style.display='none'">`
          : `<div class="animal-emoji">${a.species === 'dog' ? '🐕' : a.species === 'cat' ? '🐈' : a.species === 'bird' ? '🐦' : a.species === 'rabbit' ? '🐇' : '🐾'}</div>`}
        <div class="animal-info">
          <h3>${a.name}</h3>
          <div class="animal-meta">
            <span class="badge badge-orange">${a.species}</span>
            <span class="badge ${a.status === 'available' ? 'badge-green' : 'badge-blue'}">${a.status}</span>
            ${a.gender ? `<span class="badge badge-orange">${a.gender}</span>` : ''}
          </div>
          ${a.breed ? `<p><strong>Breed:</strong> ${a.breed}</p>` : ''}
          ${a.age ? `<p><strong>Age:</strong> ${a.age}</p>` : ''}
          ${a.description ? `<p>${a.description.substring(0,100)}...</p>` : ''}
          ${a.location ? `<p class="animal-location">📍 ${a.location}</p>` : ''}
        </div>
      </div>
    `).join('');
  } catch (err) {
    document.getElementById('animals-grid').innerHTML = '<p style="color:#f44336;text-align:center;padding:2rem">Error loading animals. Make sure backend is running.</p>';
  }
}

// Show add form if logged in
document.addEventListener('DOMContentLoaded', () => {
  if (getUser()) document.getElementById('add-animal-section').style.display = 'block';
  loadAnimals();
});

// Add animal form
document.getElementById('add-animal-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('add-animal-msg');
  const data = {
    name: document.getElementById('a-name').value,
    species: document.getElementById('a-species').value,
    breed: document.getElementById('a-breed').value,
    age: document.getElementById('a-age').value,
    gender: document.getElementById('a-gender').value,
    location: document.getElementById('a-location').value,
    imageUrl: document.getElementById('a-imageUrl').value,
    description: document.getElementById('a-description').value,
  };
  try {
    const res = await fetch(`${API}/animals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (res.ok) {
      msg.textContent = '✅ Animal added successfully!';
      msg.className = 'msg success';
      loadAnimals();
      e.target.reset();
    } else {
      msg.textContent = result.message;
      msg.className = 'msg error';
    }
  } catch {
    msg.textContent = '❌ Error adding animal';
    msg.className = 'msg error';
  }
});