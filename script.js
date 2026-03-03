const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');

if (sidebar && sidebarToggle) {
  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  document.addEventListener('click', (event) => {
    if (window.innerWidth > 980) {
      return;
    }

    const target = event.target;
    const clickedInsideSidebar = sidebar.contains(target);
    const clickedToggle = sidebarToggle.contains(target);

    if (!clickedInsideSidebar && !clickedToggle) {
      sidebar.classList.remove('open');
    }
  });
}
