// Header animation 
const stickyEffect = document.querySelector('.header');

stickyEffect.classList.add('sticky-effect');

const scrollEffect = () => {
    if (window.scrollY > 0) {
        stickyEffect.classList.add('sticky-effect');

      } 
      
      else {
        stickyEffect.classList.remove('sticky-effect');
      }
}
setInterval(scrollEffect);

// Humburger menu animation 

const menuIcon = document.getElementById('menu-icon');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('active');
});