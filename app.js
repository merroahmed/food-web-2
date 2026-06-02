/* =============================================
   RESTORAN — app.js
   ============================================= */

// ─── Navbar scroll effect ───────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

// ─── Mobile hamburger ────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.innerHTML = navLinks.classList.contains('open') ? '✕' : '&#9776;';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  hamburger.innerHTML = '&#9776;';
}));

// ─── Menu Data ───────────────────────────────
const menuData = {
  breakfast: [
    { name: "Eggs Benedict",   desc: "Poached eggs, hollandaise, toasted brioche",  price: "$18", img: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=200&q=70" },
    { name: "Avocado Toast",   desc: "Multigrain bread, smashed avo, chili flakes",  price: "$14", img: "https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=200&q=70" },
    { name: "Pancake Stack",   desc: "Fluffy buttermilk pancakes with maple syrup",  price: "$13", img: "https://images.unsplash.com/photo-1575853121743-60c24f0a7502?w=200&q=70" },
    { name: "French Omelette", desc: "Three eggs, herbs, gruyère cheese",            price: "$16", img: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=200&q=70" },
    { name: "Acai Bowl",       desc: "Frozen acai, granola, fresh berries, honey",   price: "$15", img: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=200&q=70" },
    { name: "Classic Waffle",  desc: "Belgian waffle, whipped cream, fresh fruits",  price: "$12", img: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=200&q=70" },
  ],
  lunch: [
    { name: "Grilled Chicken Burger", desc: "Brioche bun, lettuce, pickles, sriracha mayo", price: "$22", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=70" },
    { name: "Margherita Pizza",       desc: "San Marzano tomato, buffalo mozzarella, basil", price: "$24", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=70" },
    { name: "Caesar Salad",           desc: "Romaine, parmesan, anchovy, house croutons",   price: "$17", img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=200&q=70" },
    { name: "BBQ Ribs",               desc: "Slow-cooked pork ribs, smoky BBQ glaze",       price: "$32", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&q=70" },
    { name: "Pasta Carbonara",        desc: "Spaghetti, guanciale, egg, pecorino",           price: "$21", img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200&q=70" },
    { name: "Club Sandwich",          desc: "Triple-decker, turkey, bacon, avocado",         price: "$19", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&q=70" },
  ],
  dinner: [
    { name: "Grilled Salmon",    desc: "Atlantic salmon, lemon beurre blanc, asparagus",  price: "$38", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=200&q=70" },
    { name: "Beef Tenderloin",   desc: "8oz filet mignon, truffle butter, red wine jus",  price: "$52", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&q=70" },
    { name: "Lamb Chops",        desc: "Herb-crusted rack of lamb, mint gremolata",        price: "$48", img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=200&q=70" },
    { name: "Lobster Bisque",    desc: "Cream soup, cognac, fresh lobster medallions",     price: "$28", img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=200&q=70" },
    { name: "Duck Confit",       desc: "Crispy duck leg, cherry reduction, polenta",       price: "$42", img: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=200&q=70" },
    { name: "Mushroom Risotto",  desc: "Arborio rice, wild mushrooms, truffle oil",        price: "$26", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=200&q=70" },
  ]
};

// ─── Render Menu ────────────────────────────
function renderMenu(tab) {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = '';
  menuData[tab].forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animationDelay = `${i * 0.06}s`;
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" loading="lazy">
      <div class="menu-info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
      <span class="menu-price">${item.price}</span>
    `;
    grid.appendChild(card);
  });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.tab);
  });
});

renderMenu('breakfast');

// ─── Testimonials (mobile carousel) ─────────
let currentTesti = 0;
const cards = document.querySelectorAll('.testi-card');
const dots  = document.querySelectorAll('.dot');

function showTesti(i) {
  cards.forEach(c => c.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  cards[i].classList.add('active');
  dots[i].classList.add('active');
  currentTesti = i;
}

dots.forEach(dot => dot.addEventListener('click', () => showTesti(+dot.dataset.i)));

// Auto-rotate testimonials on mobile
setInterval(() => {
  if (window.innerWidth <= 768) showTesti((currentTesti + 1) % cards.length);
}, 4000);

// ─── Booking Form ─────────────────────────────
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', e => {
  e.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = '✓ Your table has been reserved! We\'ll confirm via email shortly.';
  bookingForm.reset();
  setTimeout(() => note.textContent = '', 5000);
});

// Set min date to today for date input
const dateInput = document.getElementById('dateInput');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ─── Newsletter ───────────────────────────────
function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail');
  const msg   = document.getElementById('nlMsg');
  if (!email.value || !email.value.includes('@')) {
    msg.textContent = 'Please enter a valid email.';
    msg.style.color = '#e74c3c';
  } else {
    msg.textContent = '✓ You\'re subscribed! Check your inbox.';
    msg.style.color = '#2ecc71';
    email.value = '';
    setTimeout(() => msg.textContent = '', 4000);
  }
}

// ─── Intersection Observer (fade-in on scroll) ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about-grid, .menu-section .container, .testi-card, .booking-form').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});
