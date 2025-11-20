// Lazy-load YouTube thumbnails and open videos in an accessible modal player.

document.addEventListener('DOMContentLoaded', () => {
  const videos = Array.from(document.querySelectorAll('.video[data-youtube-id]'));

  if (!videos.length) return;

  // Create modal container (single instance)
  const modal = document.createElement('div');
  modal.className