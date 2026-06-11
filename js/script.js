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

  var contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var isValid = true;
      var nome = document.getElementById('formNome');
      var email = document.getElementById('formEmail');
      var assunto = document.getElementById('formAssunto');
      var mensagem = document.getElementById('formMensagem');
      var successBox = document.getElementById('formSuccess');

      var formInputs = contactForm.querySelectorAll('input, textarea');
      for (var n = 0; n < formInputs.length; n++) {
        formInputs[n].classList.remove('error');
      }

      if (nome && nome.value.trim() === '') {
        nome.classList.add('error');
        isValid = false;
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email && (email.value.trim() === '' || !emailRegex.test(email.value.trim()))) {
        email.classList.add('error');
        isValid = false;
      }

      if (assunto && assunto.value.trim() === '') {
        assunto.classList.add('error');
        isValid = false;
      }

      if (mensagem && mensagem.value.trim() === '') {
        mensagem.classList.add('error');
        isValid = false;
      }

      if (isValid) {
        contactForm.reset();
        
        if (successBox) {
          successBox.classList.add('show');
          
          setTimeout(function () {
            successBox.classList.remove('show');
          }, 5000);
        }
      }
    });

    var formFields = contactForm.querySelectorAll('input, textarea');
    for (var p = 0; p < formFields.length; p++) {
      formFields[p].addEventListener('input', function () {
        this.classList.remove('error');
      });
    }
  }

});
