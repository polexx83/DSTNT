// Sidebar functionality
(function() {
  // Set active menu item
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  document.querySelectorAll('.sidebar-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href && (href === currentPage || href.endsWith(currentPage))) {
      item.classList.add('active');
    }
  });

  // Add click handler for banners
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', function(e) {
      // Remove active from all items
      document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
      // Add active to clicked item
      this.classList.add('active');
    });
  });
})();


