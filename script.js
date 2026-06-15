// Fade-in on scroll using Intersection Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

// Filter by category
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
const countEl = document.getElementById('count');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visible = 0;

    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
      if (match) {
        visible++;
        // Re-trigger fade-in for newly visible cards
        card.classList.remove('visible');
        setTimeout(() => card.classList.add('visible'), 30);
      }
    });

    countEl.textContent = visible;
  });
});

// Clicking anywhere on the card opens the link
cards.forEach((card) => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('.card-link')) return;
    const url = card.dataset.link;
    if (url) window.open(url, '_blank', 'noopener');
  });
});
