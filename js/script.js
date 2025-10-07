// mobile menu toggle (works across pages)
// Make sure elements with these IDs exist on each page
(function(){
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  if(menuToggle && nav){
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });

    // Close menu when clicking a nav link (good UX)
    nav.addEventListener('click', e => {
      if(e.target.tagName === 'A'){
        nav.classList.remove('open');
      }
    });
  }
})();
