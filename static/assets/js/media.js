// Media Platform Core JavaScript

// Data storage keys
const STORAGE_KEYS = {
  MEDIA: 'learningschool_media',
  ADMIN_UNLOCKED: 'learningschool_admin',
  CURRENT_YOUTUBE_MASTER: 'learningschool_youtube_master',
  NEWS: 'learningschool_news'
};

// Secret key detection
let gKeyPresses = 0;
let gKeyTimeout = null;

document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'g') {
    gKeyPresses++;
    clearTimeout(gKeyTimeout);
    gKeyTimeout = setTimeout(() => {
      gKeyPresses = 0;
    }, 2000);

    if (gKeyPresses === 5) {
      gKeyPresses = 0;
      showKeypad();
    }
  }
});

// Keypad functions
let keypadCode = '';

function showKeypad() {
  document.getElementById('keypadModal').classList.add('active');
  keypadCode = '';
  updateKeypadDisplay();
}

function closeKeypad() {
  document.getElementById('keypadModal').classList.remove('active');
  keypadCode = '';
}

function keypadInput(num) {
  if (keypadCode.length < 4) {
    keypadCode += num;
    updateKeypadDisplay();
  }
}

function keypadClear() {
  keypadCode = '';
  updateKeypadDisplay();
}

function updateKeypadDisplay() {
  const display = document.getElementById('keypadDisplay');
  let displayText = '';
  for (let i = 0; i < 4; i++) {
    displayText += i < keypadCode.length ? '*' : '_';
  }
  display.textContent = displayText;
}

function keypadSubmit() {
  if (keypadCode === '9165') {
    localStorage.setItem(STORAGE_KEYS.ADMIN_UNLOCKED, 'true');
    closeKeypad();
    showAdminPanel();
  } else {
    const display = document.getElementById('keypadDisplay');
    display.style.color = '#ff4444';
    setTimeout(() => {
      display.style.color = 'white';
      keypadCode = '';
      updateKeypadDisplay();
    }, 500);
  }
}

// Admin Panel
function showAdminPanel() {
  // Create admin panel modal if it doesn't exist
  if (!document.getElementById('adminModal')) {
    createAdminPanel();
  }
  document.getElementById('adminModal').classList.add('active');
  loadContentList();
  loadMasterNames();
  loadNewsForAdmin();
}

function closeAdminPanel() {
  document.getElementById('adminModal').classList.remove('active');
}

function createAdminPanel() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.id = 'adminModal';
  modal.innerHTML = `
    <div class="modal-content admin-panel">
      <h2>Admin Panel</h2>
      <div class="admin-tabs">
        <button class="admin-tab active" onclick="switchAdminTab('upload')">Upload Content</button>
        <button class="admin-tab" onclick="switchAdminTab('manage')">Manage Content</button>
        <button class="admin-tab" onclick="switchAdminTab('news')">News</button>
      </div>

      <!-- Upload Section -->
      <div class="admin-section active" id="uploadSection">
        <div class="form-group">
          <label>Content Type</label>
          <select id="contentType" onchange="handleContentTypeChange()">
            <option value="tvshow">TV Show</option>
            <option value="youtube">YouTube</option>
          </select>
        </div>

        <!-- TV Show Fields -->
        <div id="tvshowFields">
          <div class="form-group">
            <label>Master Name (Series Title)</label>
            <select id="tvMasterSelect" onchange="handleTVMasterChange()">
              <option value="new">+ Create New Series</option>
            </select>
          </div>
          <div class="form-group" id="newMasterNameGroup">
            <label>New Series Name</label>
            <input type="text" id="newMasterName" placeholder="Enter series name">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Season</label>
              <input type="number" id="tvSeason" min="1" value="1">
            </div>
            <div class="form-group">
              <label>Episode</label>
              <input type="number" id="tvEpisode" min="1" value="1">
            </div>
          </div>
          <div class="form-group">
            <label>Episode Title (Optional)</label>
            <input type="text" id="tvEpisodeTitle" placeholder="Episode title">
          </div>
        </div>

        <!-- YouTube Fields -->
        <div id="youtubeFields" style="display: none;">
          <div class="form-group">
            <label>Master Channel Name</label>
            <select id="ytMasterSelect" onchange="handleYTMasterChange()">
              <option value="new">+ Create New Channel</option>
            </select>
          </div>
          <div class="form-group" id="newYTMasterGroup">
            <label>New Channel Name</label>
            <input type="text" id="newYTMaster" placeholder="Enter channel name">
          </div>
          <div class="form-group">
            <label>Video Title</label>
            <input type="text" id="ytVideoTitle" placeholder="Video title">
          </div>
        </div>

        <!-- Upload Type -->
        <div class="form-group">
          <label>Upload Method</label>
          <div class="upload-type-toggle">
            <button class="upload-type-btn active" onclick="setUploadType('url')" id="urlUploadBtn">URL</button>
            <button class="upload-type-btn" onclick="setUploadType('file')" id="fileUploadBtn">File Upload</button>
          </div>
        </div>

        <!-- URL Input -->
        <div class="form-group" id="urlInputGroup">
          <label>Video URL</label>
          <input type="text" id="videoUrl" placeholder="https://...">
        </div>

        <!-- File Input -->
        <div class="form-group" id="fileInputGroup" style="display: none;">
          <label>Video File</label>
          <div class="file-upload-area" onclick="document.getElementById('videoFile').click()">
            <i class="bi bi-cloud-upload"></i>
            <p id="fileUploadText">Click to select video file</p>
          </div>
          <input type="file" id="videoFile" accept="video/*" style="display: none;" onchange="handleFileSelect(this)">
        </div>

        <!-- Cover Image -->
        <div class="form-group">
          <label>Cover Image</label>
          <div class="upload-type-toggle">
            <button class="upload-type-btn active" onclick="setCoverType('url')" id="coverUrlBtn">URL</button>
            <button class="upload-type-btn" onclick="setCoverType('file')" id="coverFileBtn">File Upload</button>
          </div>
        </div>
        <div class="form-group" id="coverUrlGroup">
          <input type="text" id="coverUrl" placeholder="https://... (cover image URL)">
        </div>
        <div class="form-group" id="coverFileGroup" style="display: none;">
          <div class="file-upload-area" onclick="document.getElementById('coverFile').click()">
            <i class="bi bi-image"></i>
            <p id="coverUploadText">Click to select cover image</p>
          </div>
          <input type="file" id="coverFile" accept="image/*" style="display: none;" onchange="handleCoverSelect(this)">
        </div>

        <button class="btn-primary" onclick="uploadContent()">Upload Content</button>
      </div>

      <!-- Manage Section -->
      <div class="admin-section" id="manageSection">
        <div class="content-list" id="contentList">
          <!-- Content items will be loaded here -->
        </div>
      </div>

      <!-- News Section -->
      <div class="admin-section" id="newsSection">
        <div class="form-group">
          <label>News Title</label>
          <input type="text" id="newsTitle" placeholder="Enter news title">
        </div>
        <div class="form-group">
          <label>News Content</label>
          <textarea id="newsContent" rows="6" placeholder="Enter news content..."></textarea>
        </div>
        <button class="btn-primary" onclick="uploadNews()">Publish News</button>
        
        <h3 style="color: white; margin-top: 30px; font-family: Poppins;">Published News</h3>
        <div class="content-list" id="newsList">
          <!-- News items will be loaded here -->
        </div>
      </div>

      <button class="close-modal" onclick="closeAdminPanel()" style="margin-top: 20px;">Close Admin Panel</button>
    </div>
  `;
  document.body.appendChild(modal);
}

let currentUploadType = 'url';
let currentCoverType = 'url';
let selectedVideoFile = null;
let selectedCoverFile = null;

function setUploadType(type) {
  currentUploadType = type;
  document.getElementById('urlUploadBtn').classList.toggle('active', type === 'url');
  document.getElementById('fileUploadBtn').classList.toggle('active', type === 'file');
  document.getElementById('urlInputGroup').style.display = type === 'url' ? 'block' : 'none';
  document.getElementById('fileInputGroup').style.display = type === 'file' ? 'block' : 'none';
}

function setCoverType(type) {
  currentCoverType = type;
  document.getElementById('coverUrlBtn').classList.toggle('active', type === 'url');
  document.getElementById('coverFileBtn').classList.toggle('active', type === 'file');
  document.getElementById('coverUrlGroup').style.display = type === 'url' ? 'block' : 'none';
  document.getElementById('coverFileGroup').style.display = type === 'file' ? 'block' : 'none';
}

function handleFileSelect(input) {
  if (input.files && input.files[0]) {
    selectedVideoFile = input.files[0];
    document.getElementById('fileUploadText').textContent = selectedVideoFile.name;
  }
}

function handleCoverSelect(input) {
  if (input.files && input.files[0]) {
    selectedCoverFile = input.files[0];
    document.getElementById('coverUploadText').textContent = selectedCoverFile.name;
    
    // Create data URL for cover
    const reader = new FileReader();
    reader.onload = (e) => {
      selectedCoverFile.dataUrl = e.target.result;
    };
    reader.readAsDataURL(input.files[0]);
  }
}

function handleContentTypeChange() {
  const type = document.getElementById('contentType').value;
  document.getElementById('tvshowFields').style.display = type === 'tvshow' ? 'block' : 'none';
  document.getElementById('youtubeFields').style.display = type === 'youtube' ? 'block' : 'none';
}

function handleTVMasterChange() {
  const select = document.getElementById('tvMasterSelect');
  document.getElementById('newMasterNameGroup').style.display = select.value === 'new' ? 'block' : 'none';
}

function handleYTMasterChange() {
  const select = document.getElementById('ytMasterSelect');
  document.getElementById('newYTMasterGroup').style.display = select.value === 'new' ? 'block' : 'none';
}

function switchAdminTab(tab) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  
  event.target.classList.add('active');
  document.getElementById(tab + 'Section').classList.add('active');
}

function loadMasterNames() {
  const media = getMedia();
  
  // Get unique TV show master names
  const tvMasters = [...new Set(media.filter(m => m.type === 'tvshow').map(m => m.masterName))];
  const tvSelect = document.getElementById('tvMasterSelect');
  tvSelect.innerHTML = '<option value="new">+ Create New Series</option>';
  tvMasters.forEach(name => {
    tvSelect.innerHTML += `<option value="${name}">${name}</option>`;
  });
  
  // Get unique YouTube master names
  const ytMasters = [...new Set(media.filter(m => m.type === 'youtube').map(m => m.masterName))];
  const ytSelect = document.getElementById('ytMasterSelect');
  ytSelect.innerHTML = '<option value="new">+ Create New Channel</option>';
  ytMasters.forEach(name => {
    ytSelect.innerHTML += `<option value="${name}">${name}</option>`;
  });
}

async function uploadContent() {
  const contentType = document.getElementById('contentType').value;
  let videoSource = '';
  let coverImage = '';

  // Get video source
  if (currentUploadType === 'url') {
    videoSource = document.getElementById('videoUrl').value;
  } else if (selectedVideoFile) {
    // For file upload, create a data URL (in production, you'd upload to a server)
    videoSource = await fileToDataUrl(selectedVideoFile);
  }

  // Get cover image
  if (currentCoverType === 'url') {
    coverImage = document.getElementById('coverUrl').value;
  } else if (selectedCoverFile && selectedCoverFile.dataUrl) {
    coverImage = selectedCoverFile.dataUrl;
  }

  if (!videoSource) {
    alert('Please provide a video source');
    return;
  }

  const media = getMedia();
  const newItem = {
    id: Date.now().toString(),
    type: contentType,
    videoSource,
    coverImage: coverImage || '/assets/img/none.webp',
    createdAt: new Date().toISOString()
  };

  if (contentType === 'tvshow') {
    const masterSelect = document.getElementById('tvMasterSelect');
    newItem.masterName = masterSelect.value === 'new' 
      ? document.getElementById('newMasterName').value 
      : masterSelect.value;
    newItem.season = parseInt(document.getElementById('tvSeason').value) || 1;
    newItem.episode = parseInt(document.getElementById('tvEpisode').value) || 1;
    newItem.episodeTitle = document.getElementById('tvEpisodeTitle').value || `Episode ${newItem.episode}`;
  } else {
    const masterSelect = document.getElementById('ytMasterSelect');
    newItem.masterName = masterSelect.value === 'new'
      ? document.getElementById('newYTMaster').value
      : masterSelect.value;
    newItem.title = document.getElementById('ytVideoTitle').value || 'Untitled Video';
  }

  if (!newItem.masterName) {
    alert('Please provide a master name');
    return;
  }

  media.push(newItem);
  saveMedia(media);
  
  // Reset form
  document.getElementById('videoUrl').value = '';
  document.getElementById('coverUrl').value = '';
  selectedVideoFile = null;
  selectedCoverFile = null;
  document.getElementById('fileUploadText').textContent = 'Click to select video file';
  document.getElementById('coverUploadText').textContent = 'Click to select cover image';
  
  loadMasterNames();
  loadContentList();
  renderMediaGrid();
  alert('Content uploaded successfully!');
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadContentList() {
  const media = getMedia();
  const list = document.getElementById('contentList');
  
  if (media.length === 0) {
    list.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center;">No content uploaded yet</p>';
    return;
  }

  list.innerHTML = media.map(item => `
    <div class="content-item">
      <div class="content-item-info">
        <img src="${item.coverImage}" alt="" class="content-item-thumb">
        <div>
          <p class="content-item-title">${item.masterName}</p>
          <p class="content-item-meta">${item.type === 'tvshow' ? `S${item.season}E${item.episode}` : item.title}</p>
        </div>
      </div>
      <button class="btn-danger" onclick="deleteContent('${item.id}')">Delete</button>
    </div>
  `).join('');
}

function deleteContent(id) {
  if (confirm('Are you sure you want to delete this content?')) {
    const media = getMedia().filter(m => m.id !== id);
    saveMedia(media);
    loadContentList();
    renderMediaGrid();
  }
}

// News functions
function uploadNews() {
  const title = document.getElementById('newsTitle').value;
  const content = document.getElementById('newsContent').value;
  
  if (!title || !content) {
    alert('Please provide both title and content');
    return;
  }

  const news = getNews();
  news.unshift({
    id: Date.now().toString(),
    title,
    content,
    createdAt: new Date().toISOString()
  });
  saveNews(news);
  
  document.getElementById('newsTitle').value = '';
  document.getElementById('newsContent').value = '';
  loadNewsForAdmin();
  alert('News published!');
}

function loadNewsForAdmin() {
  const news = getNews();
  const list = document.getElementById('newsList');
  
  if (news.length === 0) {
    list.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center;">No news published yet</p>';
    return;
  }

  list.innerHTML = news.map(item => `
    <div class="content-item">
      <div class="content-item-info">
        <div>
          <p class="content-item-title">${item.title}</p>
          <p class="content-item-meta">${new Date(item.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <button class="btn-danger" onclick="deleteNews('${item.id}')">Delete</button>
    </div>
  `).join('');
}

function deleteNews(id) {
  if (confirm('Are you sure you want to delete this news?')) {
    const news = getNews().filter(n => n.id !== id);
    saveNews(news);
    loadNewsForAdmin();
  }
}

// Storage functions
function getMedia() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.MEDIA)) || [];
  } catch {
    return [];
  }
}

function saveMedia(media) {
  localStorage.setItem(STORAGE_KEYS.MEDIA, JSON.stringify(media));
}

function getNews() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NEWS)) || [];
  } catch {
    return [];
  }
}

function saveNews(news) {
  localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(news));
}

// Media Grid Rendering
function renderMediaGrid(category = 'all') {
  const media = getMedia();
  const grid = document.getElementById('mediaGrid');
  const emptyState = document.getElementById('emptyState');
  
  // Group media by master name
  const grouped = {};
  media.forEach(item => {
    if (category !== 'all' && 
        ((category === 'tvshows' && item.type !== 'tvshow') ||
         (category === 'youtube' && item.type !== 'youtube'))) {
      return;
    }
    
    if (!grouped[item.masterName]) {
      grouped[item.masterName] = {
        masterName: item.masterName,
        type: item.type,
        coverImage: item.coverImage,
        items: []
      };
    }
    grouped[item.masterName].items.push(item);
    // Update cover image to the latest one
    if (item.coverImage && item.coverImage !== '/assets/img/none.webp') {
      grouped[item.masterName].coverImage = item.coverImage;
    }
  });

  const groups = Object.values(grouped);
  
  if (groups.length === 0) {
    grid.innerHTML = '';
    grid.appendChild(emptyState);
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';
  grid.innerHTML = groups.map(group => `
    <div class="media-card" onclick="openMediaDetail('${group.masterName}')">
      <img src="${group.coverImage || '/assets/img/none.webp'}" alt="${group.masterName}" class="media-card-image">
      <div class="media-card-info">
        <h3 class="media-card-title">${group.masterName}</h3>
        <p class="media-card-meta">${group.type === 'tvshow' ? `${group.items.length} episode${group.items.length > 1 ? 's' : ''}` : `${group.items.length} video${group.items.length > 1 ? 's' : ''}`}</p>
      </div>
    </div>
  `).join('');
}

// Category filter
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.category-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMediaGrid(tab.dataset.category);
    });
  });
  
  renderMediaGrid();
});

// Media Detail Modal
function openMediaDetail(masterName) {
  const media = getMedia().filter(m => m.masterName === masterName);
  if (media.length === 0) return;

  const firstItem = media[0];
  
  if (firstItem.type === 'youtube' && media.length === 1) {
    // Single YouTube video - play directly
    openVideoPlayer(media[0]);
    return;
  }

  if (firstItem.type === 'tvshow') {
    showEpisodeSelector(masterName, media);
  } else {
    showVideoList(masterName, media);
  }
}

function showEpisodeSelector(masterName, episodes) {
  // Group by seasons
  const seasons = {};
  episodes.forEach(ep => {
    if (!seasons[ep.season]) seasons[ep.season] = [];
    seasons[ep.season].push(ep);
  });

  // Sort episodes within each season
  Object.values(seasons).forEach(eps => {
    eps.sort((a, b) => a.episode - b.episode);
  });

  const seasonNumbers = Object.keys(seasons).sort((a, b) => a - b);

  // Create or update episode selector modal
  let modal = document.getElementById('episodeModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'episodeModal';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content episode-selector">
      <h2>${masterName}</h2>
      <div class="season-tabs">
        ${seasonNumbers.map((s, i) => `
          <button class="season-tab ${i === 0 ? 'active' : ''}" onclick="showSeason(${s})" data-season="${s}">
            Season ${s}
          </button>
        `).join('')}
      </div>
      <div id="episodeGrid" class="episode-grid">
        ${renderEpisodes(seasons[seasonNumbers[0]])}
      </div>
      <button class="close-modal" onclick="closeEpisodeModal()">Close</button>
    </div>
  `;

  modal.classList.add('active');
  
  // Store seasons data for switching
  window.currentSeasons = seasons;
}

function renderEpisodes(episodes) {
  return episodes.map(ep => `
    <div class="episode-card" onclick="openVideoPlayer(${JSON.stringify(ep).replace(/"/g, '&quot;')})">
      <div class="episode-number">${ep.episode}</div>
      <div class="episode-info">
        <h4>${ep.episodeTitle || `Episode ${ep.episode}`}</h4>
        <p>Season ${ep.season}</p>
      </div>
    </div>
  `).join('');
}

function showSeason(seasonNum) {
  document.querySelectorAll('.season-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.season-tab[data-season="${seasonNum}"]`).classList.add('active');
  document.getElementById('episodeGrid').innerHTML = renderEpisodes(window.currentSeasons[seasonNum]);
}

function closeEpisodeModal() {
  document.getElementById('episodeModal').classList.remove('active');
}

function showVideoList(masterName, videos) {
  let modal = document.getElementById('videoListModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'videoListModal';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content episode-selector">
      <h2>${masterName}</h2>
      <div class="episode-grid">
        ${videos.map((vid, i) => `
          <div class="episode-card" onclick='openVideoPlayer(${JSON.stringify(vid).replace(/'/g, "\\'")})'>
            <div class="episode-number">${i + 1}</div>
            <div class="episode-info">
              <h4>${vid.title || 'Untitled'}</h4>
              <p>${new Date(vid.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        `).join('')}
      </div>
      <button class="close-modal" onclick="closeVideoListModal()">Close</button>
    </div>
  `;

  modal.classList.add('active');
}

function closeVideoListModal() {
  document.getElementById('videoListModal').classList.remove('active');
}

// Video Player
function openVideoPlayer(mediaItem) {
  // Parse if string
  if (typeof mediaItem === 'string') {
    mediaItem = JSON.parse(mediaItem);
  }
  
  // Navigate to player page
  localStorage.setItem('currentVideo', JSON.stringify(mediaItem));
  window.location.href = '/player.html';
}
