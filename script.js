// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Open external links in a new tab
document.querySelectorAll('a[href^="http"]').forEach(function (a) {
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
});
