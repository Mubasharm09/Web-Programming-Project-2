// theme toggle script - runs on every page

var savedTheme = localStorage.getItem('unifind-theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
}

function toggleTheme() {
  var isLight = document.body.classList.toggle('light-mode');

  if (isLight) {
    localStorage.setItem('unifind-theme', 'light');
  } else {
    localStorage.setItem('unifind-theme', 'dark');
  }

  updateIcon();
}

function updateIcon() {
  var btn = document.getElementById('themeBtn');
  if (!btn) return;

  var isLight = document.body.classList.contains('light-mode');
  btn.textContent = isLight ? '🌙' : '☀️';
  btn.title = isLight ? 'Switch to dark mode' : 'Switch to light mode';
}

window.addEventListener('DOMContentLoaded', function() {
  updateIcon();
});
