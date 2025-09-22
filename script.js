// toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  // Toggle between fa-bars and fa-xmark (Font Awesome 6) or fa-times (Font Awesome 5)
  if (menuIcon.classList.contains('fa-bars')) {
    menuIcon.classList.remove('fa-bars');
    menuIcon.classList.add('fa-xmark'); // Use 'fa-times' if using Font Awesome 5
  } else {
    menuIcon.classList.remove('fa-xmark'); // Use 'fa-times' if using Font Awesome 5
    menuIcon.classList.add('fa-bars');
  }
  navbar.classList.toggle('active');
}

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if(top >= offset && top < offset + height){ 
      navLinks.forEach(link => {
        link.classList.remove('active');
        document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
      });
    }
  });

  // sticky navbar
  let header = document.querySelector('header');  
  header.classList.toggle('sticky', window.scrollY > 100);
};
// scroll reveal
//  ScrollReveal({
//   reset: true,
//   distance: '80px', 
//   duration: 2000,
//   duration: 2000
//   });
//   ScrollReveal().reveal('.home-content .heading', { origin:'top'});
//   ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact-form', { origin:'bottom'});
// ScrollReveal settings
ScrollReveal({
  reset: true,
  distance: '80px',
  duration: 2000,
  delay: 200
});

// Reveal elements
ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });
