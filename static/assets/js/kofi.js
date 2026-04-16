// Ko-fi Widget Loader

(function() {
  // Don't load on player page
  if (window.location.pathname === '/player.html') {
    return;
  }

  // Check if Ko-fi is enabled in settings
  const kofiEnabled = localStorage.getItem('kofiEnabled') !== 'false';
  
  if (!kofiEnabled) {
    return;
  }

  // Load Ko-fi script
  const script = document.createElement('script');
  script.src = 'https://storage.ko-fi.com/cdn/scripts/overlay-widget.js';
  script.onload = function() {
    if (typeof kofiWidgetOverlay !== 'undefined') {
      kofiWidgetOverlay.draw('learningschools', {
        'type': 'floating-chat',
        'floating-chat.donateButton.text': 'Donate',
        'floating-chat.donateButton.background-color': '#323842',
        'floating-chat.donateButton.text-color': '#fff'
      });
    }
  };
  document.body.appendChild(script);
})();
