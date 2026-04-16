// Custom Video Player JavaScript

const video = document.getElementById('videoPlayer');
const playerContainer = document.getElementById('playerContainer');
const playOverlay = document.getElementById('playOverlay');
const playPauseBtn = document.getElementById('playPauseBtn');
const playPauseIcon = document.getElementById('playPauseIcon');
const progressContainer = document.getElementById('progressContainer');
const progressFilled = document.getElementById('progressFilled');
const progressBuffered = document.getElementById('progressBuffered');
const progressTooltip = document.getElementById('progressTooltip');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeBtn = document.getElementById('volumeBtn');
const volumeIcon = document.getElementById('volumeIcon');
const volumeSlider = document.getElementById('volumeSlider');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const fullscreenIcon = document.getElementById('fullscreenIcon');
const loadingSpinner = document.getElementById('loadingSpinner');
const settingsMenu = document.getElementById('settingsMenu');
const qualityMenu = document.getElementById('qualityMenu');
const speedMenu = document.getElementById('speedMenu');

let hideControlsTimeout;
let isSettingsOpen = false;

// Load video from localStorage
document.addEventListener('DOMContentLoaded', () => {
  const videoData = localStorage.getItem('currentVideo');
  if (videoData) {
    const mediaItem = JSON.parse(videoData);
    loadVideo(mediaItem);
  } else {
    goBack();
  }
});

function loadVideo(mediaItem) {
  // Set video source
  video.src = mediaItem.videoSource;
  
  // Update page title
  let title = 'Learningschool | ';
  if (mediaItem.type === 'tvshow') {
    title += `${mediaItem.masterName} - S${mediaItem.season}E${mediaItem.episode}`;
  } else {
    title += mediaItem.title || mediaItem.masterName;
  }
  document.title = title;
  
  // Show loading
  loadingSpinner.classList.add('active');
  
  video.load();
}

// Video events
video.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(video.duration);
  detectVideoQualities();
});

video.addEventListener('canplay', () => {
  loadingSpinner.classList.remove('active');
});

video.addEventListener('waiting', () => {
  loadingSpinner.classList.add('active');
});

video.addEventListener('playing', () => {
  loadingSpinner.classList.remove('active');
});

video.addEventListener('timeupdate', () => {
  const progress = (video.currentTime / video.duration) * 100;
  progressFilled.style.width = `${progress}%`;
  currentTimeEl.textContent = formatTime(video.currentTime);
});

video.addEventListener('progress', () => {
  if (video.buffered.length > 0) {
    const buffered = (video.buffered.end(video.buffered.length - 1) / video.duration) * 100;
    progressBuffered.style.width = `${buffered}%`;
  }
});

video.addEventListener('play', () => {
  playPauseIcon.className = 'bi bi-pause-fill';
  playOverlay.classList.add('hidden');
  startHideControlsTimer();
});

video.addEventListener('pause', () => {
  playPauseIcon.className = 'bi bi-play-fill';
  playOverlay.classList.remove('hidden');
  clearTimeout(hideControlsTimeout);
  playerContainer.classList.remove('hide-cursor');
});

video.addEventListener('ended', () => {
  playPauseIcon.className = 'bi bi-arrow-counterclockwise';
  playOverlay.classList.remove('hidden');
});

video.addEventListener('volumechange', () => {
  updateVolumeIcon();
  volumeSlider.value = video.volume;
});

// Play/Pause toggle
function togglePlay() {
  if (video.paused || video.ended) {
    video.play();
  } else {
    video.pause();
  }
}

// Skip forward/backward
function skip(seconds) {
  video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds));
}

// Volume controls
function toggleMute() {
  video.muted = !video.muted;
  updateVolumeIcon();
}

function setVolume(value) {
  video.volume = value;
  video.muted = value === 0;
}

function updateVolumeIcon() {
  if (video.muted || video.volume === 0) {
    volumeIcon.className = 'bi bi-volume-mute-fill';
  } else if (video.volume < 0.5) {
    volumeIcon.className = 'bi bi-volume-down-fill';
  } else {
    volumeIcon.className = 'bi bi-volume-up-fill';
  }
}

// Progress bar interaction
progressContainer.addEventListener('click', (e) => {
  const rect = progressContainer.getBoundingClientRect();
  const pos = (e.clientX - rect.left) / rect.width;
  video.currentTime = pos * video.duration;
});

progressContainer.addEventListener('mousemove', (e) => {
  const rect = progressContainer.getBoundingClientRect();
  const pos = (e.clientX - rect.left) / rect.width;
  const time = pos * video.duration;
  progressTooltip.textContent = formatTime(time);
  progressTooltip.style.left = `${e.clientX - rect.left}px`;
});

// Fullscreen
function toggleFullscreen() {
  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    if (playerContainer.requestFullscreen) {
      playerContainer.requestFullscreen();
    } else if (playerContainer.webkitRequestFullscreen) {
      playerContainer.webkitRequestFullscreen();
    }
    fullscreenIcon.className = 'bi bi-fullscreen-exit';
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
    fullscreenIcon.className = 'bi bi-fullscreen';
  }
}

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) {
    fullscreenIcon.className = 'bi bi-fullscreen';
  }
});

// Settings menu
function toggleSettings() {
  isSettingsOpen = !isSettingsOpen;
  settingsMenu.classList.toggle('active', isSettingsOpen);
  qualityMenu.classList.remove('active');
  speedMenu.classList.remove('active');
}

function showQualityMenu() {
  settingsMenu.classList.remove('active');
  qualityMenu.classList.add('active');
}

function hideQualityMenu() {
  qualityMenu.classList.remove('active');
  settingsMenu.classList.add('active');
}

function showSpeedMenu() {
  settingsMenu.classList.remove('active');
  speedMenu.classList.add('active');
}

function hideSpeedMenu() {
  speedMenu.classList.remove('active');
  settingsMenu.classList.add('active');
}

// Quality selection (placeholder - actual implementation depends on video source)
function detectVideoQualities() {
  // For basic implementation, we just show auto
  // In production, you'd detect available qualities from HLS/DASH manifest
  const qualityOptions = document.getElementById('qualityOptions');
  qualityOptions.innerHTML = `
    <div class="settings-item active" onclick="setQuality('auto')">
      <span>Auto</span>
      <i class="bi bi-check-lg"></i>
    </div>
  `;
}

function setQuality(quality) {
  document.getElementById('currentQuality').textContent = quality === 'auto' ? 'Auto' : quality;
  hideQualityMenu();
  toggleSettings();
}

// Playback speed
function setSpeed(speed) {
  video.playbackRate = speed;
  document.getElementById('currentSpeed').textContent = speed === 1 ? '1x' : `${speed}x`;
  
  // Update active state
  speedMenu.querySelectorAll('.settings-item').forEach(item => {
    item.classList.remove('active');
    if (item.textContent.includes(speed === 1 ? 'Normal' : `${speed}x`)) {
      item.classList.add('active');
    }
  });
  
  hideSpeedMenu();
  toggleSettings();
}

// Hide controls timer
function startHideControlsTimer() {
  clearTimeout(hideControlsTimeout);
  playerContainer.classList.remove('hide-cursor');
  hideControlsTimeout = setTimeout(() => {
    if (!video.paused && !isSettingsOpen) {
      playerContainer.classList.add('hide-cursor');
    }
  }, 3000);
}

// Show controls on mouse move
playerContainer.addEventListener('mousemove', () => {
  if (!video.paused) {
    startHideControlsTimer();
  }
});

// Click on video to toggle play
video.addEventListener('click', togglePlay);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  switch (e.key.toLowerCase()) {
    case ' ':
    case 'k':
      e.preventDefault();
      togglePlay();
      break;
    case 'arrowleft':
    case 'j':
      e.preventDefault();
      skip(-10);
      break;
    case 'arrowright':
    case 'l':
      e.preventDefault();
      skip(10);
      break;
    case 'arrowup':
      e.preventDefault();
      setVolume(Math.min(1, video.volume + 0.1));
      break;
    case 'arrowdown':
      e.preventDefault();
      setVolume(Math.max(0, video.volume - 0.1));
      break;
    case 'm':
      toggleMute();
      break;
    case 'f':
      toggleFullscreen();
      break;
    case 'escape':
      if (isSettingsOpen) {
        toggleSettings();
      }
      break;
  }
});

// Close settings when clicking outside
document.addEventListener('click', (e) => {
  if (isSettingsOpen && !e.target.closest('.settings-dropdown')) {
    toggleSettings();
  }
});

// Format time helper
function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (hours > 0) {
    return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Go back
function goBack() {
  localStorage.removeItem('currentVideo');
  window.location.href = '/';
}

// Prevent context menu on video
video.addEventListener('contextmenu', (e) => {
  e.preventDefault();
});
