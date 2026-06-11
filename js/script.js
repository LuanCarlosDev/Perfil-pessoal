document.addEventListener('DOMContentLoaded', function () {

  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    }
  }

  var hamburger = document.getElementById('hamburger');
  var navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    var menuLinks = navMenu.querySelectorAll('a');
    for (var i = 0; i < menuLinks.length; i++) {
      menuLinks[i].addEventListener('click', function () {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      });
    }
  }

  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var navLinks = document.querySelectorAll('.navbar-menu a');

  for (var j = 0; j < navLinks.length; j++) {
    var href = navLinks[j].getAttribute('href');
    if (href === currentPage) {
      navLinks[j].classList.add('active');
    } else {
      navLinks[j].classList.remove('active');
    }
  }

  var revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    var observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    var revealObserver = new IntersectionObserver(function (entries, observer) {
      for (var k = 0; k < entries.length; k++) {
        var entry = entries[k];
        if (entry.isIntersecting) {
          entry.target.classList.add('active');

          if (entry.target.classList.contains('skill-bar-card')) {
            var barFill = entry.target.querySelector('.skill-bar-fill');
            if (barFill) {
              barFill.style.width = barFill.getAttribute('data-percent');
            }
          }

          revealObserver.unobserve(entry.target);
        }
      }
    }, observerOptions);

    for (var l = 0; l < revealElements.length; l++) {
      revealObserver.observe(revealElements[l]);
    }
  } else {
    for (var m = 0; m < revealElements.length; m++) {
      revealElements[m].classList.add('active');
      if (revealElements[m].classList.contains('skill-bar-card')) {
        var barFillFallback = revealElements[m].querySelector('.skill-bar-fill');
        if (barFillFallback) {
          barFillFallback.style.width = barFillFallback.getAttribute('data-percent');
        }
      }
    }
  }

});
