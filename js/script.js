//CIS 148 - Alan Guadron

//this script adds the functionality for the menu toggle button and form submission
//it also handles the animations of elements

const button = document.getElementById('toggle');
const menu = document.getElementById('menu');
const submitButton = false;

function setMenu(isOpen) {
  menu.classList.toggle('open', isOpen);
  button.setAttribute('aria-expanded', isOpen);   
  button.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

document.addEventListener('click', function (event) {
  if (button.contains(event.target)) {
    setMenu(!menu.classList.contains('open'));
  } else if (!menu.contains(event.target) || event.target.tagName === 'A') {
    setMenu(false);
  }
});

if (submitButton) {
  submitButton.addEventListener('click', function (event) {
    alert("Thanks for your message! This form is only practice, so it wasn't actually sent.");
    event.preventDefault();
    document.querySelector('form').reset();
  });
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    setMenu(false);
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  });

  const items = document.querySelectorAll('.block .wrap > *, .card, .panel, .project, .timeline > li');
  items.forEach(function (item) {
    item.classList.add('reveal');
    observer.observe(item);
  });

  const mountains = document.querySelectorAll('.mtn');
  window.addEventListener('scroll', function () {
    mountains.forEach(function (mountain) {
      const distance = window.scrollY * mountain.dataset.speed;
      mountain.style.transform = 'translateY(' + distance + 'px)';
    });
  });
}
