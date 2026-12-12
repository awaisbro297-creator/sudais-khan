(function () {
  'use strict';

  var WHATSAPP_NUMBER = '923195277344';
  var EMAIL_ADDRESS = 'awaisbro297@gmail.com';

  function initFooterYear() {
    var yearElements = document.querySelectorAll('[data-current-year]');
    var currentYear = String(new Date().getFullYear());
    yearElements.forEach(function (el) {
      el.textContent = currentYear;
    });
  }

  function initMobileMenu() {
    var toggleButton = document.getElementById('menu-toggle');
    var mobileMenu = document.getElementById('mobile-menu');

    if (!toggleButton || !mobileMenu) {
      return;
    }

    function setMenuOpen(isOpen) {
      mobileMenu.classList.toggle('is-open', isOpen);
      toggleButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggleButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    }

    toggleButton.addEventListener('click', function () {
      var isCurrentlyOpen = mobileMenu.classList.contains('is-open');
      setMenuOpen(!isCurrentlyOpen);
    });

    var mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        toggleButton.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  function initImageFallback() {
    var managedImages = document.querySelectorAll('img[data-hide-on-error]');

    function hideImageContainer(img) {
      var container = img.closest('[data-image-container]');
      if (container) {
        container.classList.add('is-hidden');
      } else {
        img.classList.add('is-hidden');
      }

      if (img.getAttribute('data-hide-on-error') === 'hero') {
        var heroGrid = document.getElementById('hero-grid');
        if (heroGrid) {
          heroGrid.classList.add('no-media');
        }
      }
    }

    managedImages.forEach(function (img) {
      img.addEventListener('error', function () {
        hideImageContainer(img);
      });

      if (img.complete && img.naturalWidth === 0) {
        hideImageContainer(img);
      }
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) {
      return;
    }

    var nameInput = document.getElementById('contact-name');
    var serviceSelect = document.getElementById('contact-service');
    var messageInput = document.getElementById('contact-message');

    var errorName = document.getElementById('error-name');
    var errorService = document.getElementById('error-service');
    var errorMessage = document.getElementById('error-message');
    var errorSummary = document.getElementById('form-error-summary');

    var sendWhatsAppBtn = document.getElementById('send-whatsapp-btn');
    var sendEmailBtn = document.getElementById('send-email-btn');

    function setFieldValidity(inputEl, errorEl, isValid) {
      if (!inputEl || !errorEl) {
        return;
      }
      inputEl.classList.toggle('is-invalid', !isValid);
      errorEl.classList.toggle('is-visible', !isValid);
      inputEl.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    }

    function clearErrorSummaryIfReady() {
      if (!errorSummary) {
        return;
      }
      var hasInvalid = form.querySelector('.is-invalid');
      if (!hasInvalid) {
        errorSummary.classList.remove('is-visible');
        errorSummary.textContent = '';
      }
    }

    if (nameInput) {
      nameInput.addEventListener('input', function () {
        if (nameInput.value.trim().length > 0) {
          setFieldValidity(nameInput, errorName, true);
          clearErrorSummaryIfReady();
        }
      });
    }

    if (serviceSelect) {
      serviceSelect.addEventListener('change', function () {
        if (serviceSelect.value.trim().length > 0) {
          setFieldValidity(serviceSelect, errorService, true);
          clearErrorSummaryIfReady();
        }
      });
    }

    if (messageInput) {
      messageInput.addEventListener('input', function () {
        if (messageInput.value.trim().length > 0) {
          setFieldValidity(messageInput, errorMessage, true);
          clearErrorSummaryIfReady();
        }
      });
    }

    function validateForm() {
      var nameVal = nameInput ? nameInput.value.trim() : '';
      var serviceVal = serviceSelect ? serviceSelect.value.trim() : '';
      var messageVal = messageInput ? messageInput.value.trim() : '';

      var isNameValid = nameVal.length > 0;
      var isServiceValid = serviceVal.length > 0;
      var isMessageValid = messageVal.length > 0;

      setFieldValidity(nameInput, errorName, isNameValid);
      setFieldValidity(serviceSelect, errorService, isServiceValid);
      setFieldValidity(messageInput, errorMessage, isMessageValid);

      if (!isNameValid || !isServiceValid || !isMessageValid) {
        if (errorSummary) {
          errorSummary.textContent = 'Please complete your name, chosen service, and message before continuing.';
          errorSummary.classList.add('is-visible');
        }

        if (!isNameValid && nameInput) {
          nameInput.focus();
        } else if (!isServiceValid && serviceSelect) {
          serviceSelect.focus();
        } else if (!isMessageValid && messageInput) {
          messageInput.focus();
        }
        return null;
      }

      if (errorSummary) {
        errorSummary.classList.remove('is-visible');
        errorSummary.textContent = '';
      }

      return {
        name: nameVal,
        service: serviceVal,
        message: messageVal
      };
    }

    function openExternalUrl(url) {
      var link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    if (sendWhatsAppBtn) {
      sendWhatsAppBtn.addEventListener('click', function () {
        var data = validateForm();
        if (!data) {
          return;
        }

        var text =
          'Hello Sudais, my name is ' +
          data.name +
          '.\nService: ' +
          data.service +
          '\nMessage: ' +
          data.message;

        var whatsappUrl =
          'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);

        openExternalUrl(whatsappUrl);
      });
    }

    if (sendEmailBtn) {
      sendEmailBtn.addEventListener('click', function () {
        var data = validateForm();
        if (!data) {
          return;
        }

        var subject = 'Project Inquiry: ' + data.service + ' - ' + data.name;
        var body =
          'Hello Sudais,\n\n' +
          'Name: ' +
          data.name +
          '\nService: ' +
          data.service +
          '\n\nMessage:\n' +
          data.message;

        var mailtoUrl =
          'mailto:' +
          EMAIL_ADDRESS +
          '?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(body);

        window.location.href = mailtoUrl;
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFooterYear();
    initMobileMenu();
    initImageFallback();
    initContactForm();
  });
})();
