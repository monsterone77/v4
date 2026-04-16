// News Page JavaScript

const NEWS_STORAGE_KEY = 'learningschool_news';

document.addEventListener('DOMContentLoaded', () => {
  loadNews();
});

function loadNews() {
  const news = getNews();
  const newsList = document.getElementById('newsList');
  const emptyNews = document.getElementById('emptyNews');
  
  if (news.length === 0) {
    emptyNews.style.display = 'block';
    return;
  }
  
  emptyNews.style.display = 'none';
  
  newsList.innerHTML = news.map(item => `
    <article class="news-card">
      <div class="news-card-header">
        <h2 class="news-card-title">${escapeHtml(item.title)}</h2>
        <span class="news-card-date">${formatDate(item.createdAt)}</span>
      </div>
      <p class="news-card-content">${escapeHtml(item.content)}</p>
    </article>
  `).join('');
}

function getNews() {
  try {
    return JSON.parse(localStorage.getItem(NEWS_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  
  // Less than 24 hours ago
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) {
      const minutes = Math.floor(diff / 60000);
      return minutes <= 1 ? 'Just now' : `${minutes} minutes ago`;
    }
    return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
  }
  
  // Less than 7 days ago
  if (diff < 604800000) {
    const days = Math.floor(diff / 86400000);
    return days === 1 ? 'Yesterday' : `${days} days ago`;
  }
  
  // Otherwise show full date
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
