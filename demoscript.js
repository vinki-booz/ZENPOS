document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  // Check for saved theme in localStorage or user's OS preference
  const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  root.setAttribute('data-theme', savedTheme);
  themeToggleBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  themeToggleBtn.addEventListener('click', () => {
    const newTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme); // Save the choice
    themeToggleBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  });
});

  document.getElementById("linkbtn").addEventListener("click", function() {
    window.open("https://google.com");
  });