// Settings Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // Load saved theme
  const savedTheme = localStorage.getItem('selectedOption') || 'deepsea';
  updateActiveTheme(savedTheme);

  // Load Ko-fi toggle state
  const kofiEnabled = localStorage.getItem('kofiEnabled') !== 'false';
  document.getElementById('kofiToggle').checked = kofiEnabled;
  document.getElementById('kofiStatus').textContent = kofiEnabled ? 'Enabled' : 'Disabled';

  // Load particles toggle state
  const particlesEnabled = localStorage.getItem('particlesDisabled') !== 'true';
  document.getElementById('particlesToggle').checked = particlesEnabled;
  document.getElementById('particlesStatus').textContent = particlesEnabled ? 'Enabled' : 'Disabled';
});

function setTheme(theme) {
  localStorage.setItem('selectedOption', theme);
  updateActiveTheme(theme);
  
  // Reload to apply theme
  window.location.reload();
}

function updateActiveTheme(theme) {
  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.theme === theme) {
      btn.classList.add('active');
    }
  });
}

function toggleKofi(enabled) {
  localStorage.setItem('kofiEnabled', enabled);
  document.getElementById('kofiStatus').textContent = enabled ? 'Enabled' : 'Disabled';
  
  // Update Ko-fi widget visibility
  const kofiWidget = document.querySelector('.floatingchat-container-wrap');
  if (kofiWidget) {
    kofiWidget.style.display = enabled ? 'block' : 'none';
  }
}

function toggleParticles(enabled) {
  localStorage.setItem('particlesDisabled', !enabled);
  document.getElementById('particlesStatus').textContent = enabled ? 'Enabled' : 'Disabled';
  
  const particlesEl = document.getElementById('particles-js');
  if (particlesEl) {
    particlesEl.style.display = enabled ? 'block' : 'none';
  }
}
