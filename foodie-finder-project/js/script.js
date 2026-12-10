// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

// Restaurant category filters and search
const filterButtons = document.querySelectorAll('.filter-button');
const restaurantCards = document.querySelectorAll('.restaurant-card');
const searchInput = document.getElementById('restaurantSearch');
const emptyMessage = document.getElementById('emptyMessage');

let activeFilter = 'all';

function updateRestaurants() {
  const searchText = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  restaurantCards.forEach((card) => {
    const category = card.dataset.category;
    const name = card.dataset.name.toLowerCase();
    const matchesFilter = activeFilter === 'all' || category === activeFilter;
    const matchesSearch = name.includes(searchText) || card.textContent.toLowerCase().includes(searchText);
    const shouldShow = matchesFilter && matchesSearch;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount++;
  });

  emptyMessage.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    updateRestaurants();
  });
});

searchInput.addEventListener('input', updateRestaurants);
document.getElementById('year').textContent = new Date().getFullYear();
