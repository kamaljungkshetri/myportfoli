const cur = document.getElementById('cur');
const ring = document.getElementById('curRing');

// Custom Cursor Movement
document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px';
  cur.style.top = e.clientY + 'px';
  ring.style.left = e.clientX + 'px';
  ring.style.top = e.clientY + 'px';
});

// Cursor Hover Effects
document.querySelectorAll('a,button,.skill-item,.coffee-card').forEach(el => {
  el.addEventListener('mouseenter', () => { 
    cur.style.width='20px'; 
    cur.style.height='20px'; 
  });
  el.addEventListener('mouseleave', () => { 
    cur.style.width='12px'; 
    cur.style.height='12px'; 
  });
});

// Intersection Observer for Animations
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { 
    if(e.isIntersecting) e.target.classList.add('visible'); 
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up,.skill-item,.coffee-card,.yt-wrapper').forEach(el => {
  el.classList.add('fade-up');
  obs.observe(el);
});

// Hero Elements Staggered Load
document.querySelectorAll('.hero-left > *').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.7s ${i * 0.12}s ease, transform 0.7s ${i * 0.12}s ease`;
  setTimeout(() => { 
    el.style.opacity='1'; 
    el.style.transform='translateY(0)'; 
  }, 100);
});