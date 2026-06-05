const API = 'http://localhost:5000/api';

function getToken() { return localStorage.getItem('token'); }
function getUser() { return JSON.parse(localStorage.getItem('user') || 'null'); }
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

// Real animal images from Unsplash (free, no key needed)
const ANIMAL_IMAGES = {
  dog: [
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80',
    'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80',
    'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80',
    'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&q=80',
    'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&q=80',
    'https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?w=400&q=80',
  ],
  cat: [
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80',
    'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&q=80',
    'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=400&q=80',
    'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=400&q=80',
  ],
  bird: [
    'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&q=80',
    'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=400&q=80',
  ],
  rabbit: [
    'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&q=80',
    'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&q=80',
  ],
  other: [
    'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=400&q=80',
  ]
};

function getAnimalImage(animal) {
  if (animal.imageUrl && animal.imageUrl.startsWith('http')) return animal.imageUrl;
  const imgs = ANIMAL_IMAGES[animal.species] || ANIMAL_IMAGES.other;
  const idx = (animal.name || '').charCodeAt(0) % imgs.length;
  return imgs[idx];
}

document.addEventListener('DOMContentLoaded', () => {
  const user = getUser();
  const loginLink = document.getElementById('nav-login');
  const logoutLink = document.getElementById('nav-logout');
  const adminLink = document.getElementById('nav-admin');
  if (user) {
    if (loginLink) loginLink.style.display = 'none';
    if (logoutLink) { logoutLink.style.display = 'inline'; logoutLink.textContent = `Logout`; }
    if (adminLink) adminLink.style.display = 'inline';
  } else {
    if (logoutLink) logoutLink.style.display = 'none';
    if (adminLink) adminLink.style.display = 'none';
  }
});