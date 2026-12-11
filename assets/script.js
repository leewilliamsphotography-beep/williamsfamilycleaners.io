/* ============================================================
   Williams Family Cleaners — shared behaviour
   One script for all pages; every block checks its elements
   exist before wiring up.
   ============================================================ */

(function () {
  'use strict';

  var d = document;

  /* ---------- Subtle seasonal theme ---------- */
  var SEASON_OVERRIDE = ''; // Leave '' for automatic, or set 'winter' | 'spring' | 'summer' | 'autumn' | 'none'
  var season = SEASON_OVERRIDE;
  if (!season) {
    var m = new Date().getMonth(); // 0 = Jan ... 11 = Dec
    if (m === 11 || m <= 1) season = 'winter';
    else if (m >= 2 && m <= 4) season = 'spring';
    else if (m >= 5 && m <= 7) season = 'summer';
    else season = 'autumn';
  }
  if (season && season !== 'none') {
    d.documentElement.setAttribute('data-season', season);
  }

  /* ---------- Shared header injection ---------- */
  var headerMount = d.getElementById('site-header');
  if (headerMount) {
    var currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var navItems = [
      { href: 'index.html', label: 'Home', match: ['index.html', ''] },
    
      { href: 'services.html', label: 'Services & prices', match: ['services.html'] },
      { href: 'about.html', label: 'About us', match: ['about.html'] },
      { href: 'contact.html', label: 'Contact', match: ['contact.html'] },
      { href: 'terms.html', label: 'T&Cs', match: ['terms.html'] },
    ];

    var linksHtml = navItems.map(function (item) {
      var isCurrent = item.match.indexOf(currentFile) !== -1;
      return '<a href="' + item.href + '"' + (isCurrent ? ' aria-current="page"' : '') + '>' + item.label + '</a>';
    }).join(' ');

    headerMount.innerHTML =
      '<header>' +
        '<div class="container header-inner">' +
          '<a href="index.html" class="brand">' +
            '<span class="brand-name">' +
              'Williams Family Cleaners' +
              '<small>Eastbourne &amp; Polegate</small>' +
            '</span>' +
          '</a>' +
          '<div class="header-actions">' +
            '<a class="header-phone" href="tel:+447512763201">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
              '<span>07512 763201</span>' +
            '</a>' +
            '<nav class="main-nav" id="main-nav" aria-label="Primary Navigation">' +
              linksHtml +
              '<a class="btn btn-teal" href="contact.html#quoteForm">Get a free quote</a>' +
            '</nav>' +
            '<button class="hamburger" id="navBtn" type="button" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="main-nav">' +
              '<span></span><span></span><span></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>';
  }

  /* Footer year */
  var yearEl = d.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  /* ---------- Shared footer injection ---------- */
  var footerMount = d.getElementById('site-footer');
  if (footerMount) {
    var footerPages = [
      { href: 'index.html', label: 'Home' },
      { href: 'terms.html', label: 'T&Cs' },
      { href: 'services.html', label: 'Services & prices' },
      { href: 'about.html', label: 'About us' },
      { href: 'contact.html', label: 'Contact' }
    ];

    var footerPagesHtml = footerPages.map(function (item) {
      return '<li><a href="' + item.href + '">' + item.label + '</a></li>';
    }).join('');

    footerMount.innerHTML =
      '<footer>' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<div class="footer-brand">' +
                '<span class="logo-mark" role="img" aria-label="Williams Family Cleaners logo"></span>' +
                '<span>' +
                  '<b>Williams Family Cleaners</b>' +
                  '<small>Eastbourne &amp; Polegate</small>' +
                '</span>' +
              '</div>' +
              '<p class="blurb">Family-run domestic cleaning across Eastbourne, Polegate, Hampden Park, Langney, Old Town, Willingdon and Westham.</p>' +
            '</div>' +
            '<div>' +
              '<h4>Pages</h4>' +
              '<ul>' + footerPagesHtml + '</ul>' +
            '</div>' +
            '<div>' +
              '<h4>Contact</h4>' +
              '<ul>' +
                '<li><a href="tel:+447512763201">07512 763201</a></li>' +
                '<li><a href="https://wa.me/447512763201" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>' +
                '<li><a href="mailto:williamsfamilycleaners@gmail.com">williamsfamilycleaners@gmail.com</a></li>' +
                '<li><button type="button" data-open-privacy>Privacy Notice</button></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4>Service Area</h4>' +
              '<ul>' +
                '<li><a href="contact.html">BN21 · BN22 · BN23</a></li>' +
                '<li><a href="services.html">Bathroom &amp; Limescale</a></li>' +
                '<li><a href="services.html">Regular Maintenance</a></li>' +
                '<li><a href="services.html">End of Tenancy</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; <span id="year">2026</span> Williams Family Cleaners. All rights reserved.</span>' +
            '<span>Eastbourne, East Sussex</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }



  /* Sticky header shadow */
  var header = d.querySelector('header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  /* Accessible mobile menu */
  var navBtn = d.getElementById('navBtn');
  var mainNav = d.getElementById('main-nav');
  if (navBtn && mainNav) {
    function setMenu(open, returnFocus) {
      mainNav.classList.toggle('open', open);
      navBtn.setAttribute('aria-expanded', String(open));
      if (!open && returnFocus) navBtn.focus();
    }
    navBtn.addEventListener('click', function () {
      setMenu(!mainNav.classList.contains('open'));
    });
    mainNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) setMenu(false, true);
    });
    d.addEventListener('click', function (e) {
      if (mainNav.classList.contains('open') && header && !header.contains(e.target)) setMenu(false);
    });
  }

  /* Scroll reveal */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });
    d.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    d.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- "What's included" tabs (services page) ---------- */
  var incTabs = Array.prototype.slice.call(d.querySelectorAll('.inc-tab'));
  var incPanels = Array.prototype.slice.call(d.querySelectorAll('.inc-panel'));

  function activateTab(tab) {
    incTabs.forEach(function (t) {
      var active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    incPanels.forEach(function (p) {
      p.hidden = p.id !== tab.getAttribute('aria-controls');
    });
  }

  if (incTabs.length && incPanels.length) {
    incTabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () { activateTab(tab); });
      tab.addEventListener('keydown', function (e) {
        var tgt = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          tgt = incTabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + incTabs.length) % incTabs.length];
        } else if (e.key === 'Home') {
          tgt = incTabs[0];
        } else if (e.key === 'End') {
          tgt = incTabs[incTabs.length - 1];
        }
        if (tgt) {
          e.preventDefault();
          activateTab(tgt);
          tgt.focus();
        }
      });
    });

    /* "See the full checklist" links on service cards -> open right tab */
    d.querySelectorAll('[data-tab-link]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var key = link.getAttribute('data-tab-link');
        var target = incTabs.filter(function (t) { return t.getAttribute('data-tab') === key; })[0];
        if (target) activateTab(target);
        var box = d.getElementById('included');
        if (box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    /* Deep link support: services.html?tab=kitchen (also from other pages) */
    var tabParam = new URLSearchParams(location.search).get('tab');
    if (tabParam) {
      var tabByKey = incTabs.filter(function (t) { return t.getAttribute('data-tab') === tabParam; })[0];
      if (tabByKey) activateTab(tabByKey);
    }
  }

  /* ---------- Postcode quick-check (contact page) ---------- */
  var pcForm = d.getElementById('postcodeForm');
  var pcInput = d.getElementById('pc-input');
  var pcResult = d.getElementById('pcResult');
  var areaInput = d.getElementById('f-area');
  var quoteForm = d.getElementById('quoteForm');

  function highlightQuoteForm() {
    if (!quoteForm) return;
    quoteForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    quoteForm.classList.add('highlighted');
    setTimeout(function () { quoteForm.classList.remove('highlighted'); }, 1600);
    var nameField = d.getElementById('f-name');
    if (nameField) {
      setTimeout(function () { nameField.focus({ preventScroll: true }); }, 450);
    }
  }

  if (pcForm && pcInput && pcResult) {
    pcForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = pcInput.value.trim().toUpperCase().replace(/\s+/g, ' ');
      var compact = raw.replace(/\s+/g, '');
      if (!compact) {
        pcResult.textContent = 'Enter the start of your postcode (e.g. BN21) to check.';
        return;
      }
      var match = compact.match(/^BN2([123])/);
      if (match) {
        var district = 'BN2' + match[1];
        pcResult.innerHTML = 'Great news — we cover <strong>' + district + '</strong>! ' +
          '<button type="button" id="usePostcodeBtn">Use ' + raw + ' in the quote form →</button>';
        d.getElementById('usePostcodeBtn').addEventListener('click', function () {
          if (areaInput) areaInput.value = raw;
          highlightQuoteForm();
        });
      } else {
        pcResult.innerHTML = 'We mainly cover <strong>BN21, BN22 &amp; BN23</strong>, though we can sometimes help nearby depending on the job — <a href="#quoteForm">message us to check</a>.';
      }
    });
  }

  /* ---------- Privacy notice modal (all pages, footer link) ---------- */
  var privacyDialog = d.getElementById('privacyDialog');
  var closePrivacy = d.getElementById('closePrivacy');
  var lastPrivacyTrigger = null;
  if (privacyDialog && closePrivacy) {
    d.querySelectorAll('[data-open-privacy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lastPrivacyTrigger = btn;
        privacyDialog.showModal();
      });
    });
    closePrivacy.addEventListener('click', function () { privacyDialog.close(); });
    privacyDialog.addEventListener('click', function (e) {
      if (e.target === privacyDialog) privacyDialog.close();
    });
    privacyDialog.addEventListener('close', function () {
      if (lastPrivacyTrigger) lastPrivacyTrigger.focus();
    });
  }

  /* ---------- Quote form pre-fill from click-through links ---------- */
  var SERVICE_KEYS = {
    bathroom: 'Bathroom deep clean & limescale removal (from £45)',
    regular:  'Regular maintenance care (from £16/hr)',
    oneoff:   'Room-based deep clean (from £120)',
    tenancy:  'End of tenancy clean (from £140)',
    kitchen:  'Kitchen & appliance clean (from £45)',
    glass:    'Glass, mirrors & shower screens (from £25)',
    urgent:   'Out-of-hours / emergency clean',
    other:    'Something else'
  };

  var serviceSelect = d.getElementById('f-service');

  if (quoteForm && serviceSelect) {
    var wanted = new URLSearchParams(location.search).get('service');
    if (wanted && Object.prototype.hasOwnProperty.call(SERVICE_KEYS, wanted)) {
      serviceSelect.value = SERVICE_KEYS[wanted];
      setTimeout(function () {
        quoteForm.classList.add('highlighted');
        setTimeout(function () { quoteForm.classList.remove('highlighted'); }, 2200);
      }, 250);
    }
  }

  /* ---------- Contact-page self links ---------- */
  if (d.body && d.body.getAttribute('data-page') === 'contact') {
    d.querySelectorAll('a[href="contact.html#quoteForm"]').forEach(function (a) {
      a.setAttribute('href', '#quoteForm');
    });
  }

  /* ---------- Quote form submission (Formspree + fallbacks) ---------- */
  var FORM_ENDPOINT = 'https://formspree.io/f/mqpqrleg';
  var CONTACT_EMAIL = 'williamsfamilycleaners@gmail.com';
  var WHATSAPP_NUMBER = '447512763201';
  var formStatus = d.getElementById('formStatus');
  var submitBtn = d.getElementById('submitBtn');

  if (quoteForm && formStatus && submitBtn) {
    var submitBtnDefault = submitBtn.innerHTML;
    formStatus.setAttribute('tabindex', '-1');

    function showStatus(html, isError, focusStatus) {
      formStatus.innerHTML = html;
      formStatus.className = 'form-status visible' + (isError ? ' error' : '');
      if (focusStatus !== false) formStatus.focus({ preventScroll: false });
    }

    function actionButtonsHtml(service, summary) {
      var waHref = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hi Williams Family Cleaners,\n\n' + summary);
      var mailHref = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Quote request — ' + service) + '&body=' + encodeURIComponent(summary);
      return (
        '<div class="status-buttons">' +
          '<a class="btn btn-wa" href="' + waHref + '" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>' +
          '<a class="btn btn-teal" href="' + mailHref + '">Open Email App</a>' +
          '<button type="button" class="btn btn-outline" id="copySummaryBtn">Copy Details</button>' +
        '</div>'
      );
    }

    quoteForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = quoteForm.name.value.trim();
      var phone = quoteForm.phone.value.trim();
      var email = quoteForm.email.value.trim();
      var service = quoteForm.service.value;
      var area = quoteForm.area.value.trim();
      var message = quoteForm.message.value.trim();
      var termsEl = d.getElementById('f-terms');
      var termsAgreed = termsEl ? termsEl.checked : true;

      if (!name) {
        showStatus('<h4>Please enter your name</h4><p>Let us know who we are replying to.</p>', true, false);
        quoteForm.name.focus();
        return;
      }
      if (!phone && !email) {
        showStatus('<h4>How should we reply?</h4><p>Please add either a phone number or an email address so we can send your quote.</p>', true, false);
        quoteForm.phone.focus();
        return;
      }
      if (!service) {
        showStatus('<h4>Please choose a service</h4><p>Select the type of clean you need from the dropdown above.</p>', true, false);
        quoteForm.service.focus();
        return;
      }
      if (termsEl && !termsAgreed) {
        showStatus('<h4>Please confirm the booking terms</h4><p>Tick the box agreeing to our Booking &amp; Cancellation Terms and cooling-off request before sending.</p>', true, false);
        termsEl.focus();
        return;
      }

      var payload = {
        name: name,
        phone: phone || '(not provided)',
        service: service,
        area: area || '(not provided)',
        message: message || '(not provided)',
        terms_agreed: termsAgreed ? 'yes' : 'no',
        _subject: 'Quote request — ' + service
      };
      if (email) payload.email = email;

      var summary =
        'Name: ' + name + '\n' +
        (phone ? 'Phone: ' + phone + '\n' : '') +
        (email ? 'Email: ' + email + '\n' : '') +
        'Service: ' + service + '\n' +
        (area ? 'Area: ' + area + '\n' : '') +
        'Agreed to Booking & Cancellation Terms (incl. cooling-off request): ' + (termsAgreed ? 'Yes' : 'No') + '\n' +
        '\nDetails:\n' + (message || '(not specified)');

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        quoteForm.reset();
        var safeName = name.replace(/[<>&"]/g, '');
        showStatus('<h4>Request sent — thank you, ' + safeName + '!</h4><p>We’ve received your details and will be in touch today. Need to send a bathroom photo too? Message us on WhatsApp anytime.</p>', false);
      }).catch(function () {
        showStatus('<h4>Could not send automatically</h4><p>Please send your request in one tap using WhatsApp or your email app below:</p>' + actionButtonsHtml(service, summary), true);
        var copyBtn = d.getElementById('copySummaryBtn');
        if (copyBtn) {
          copyBtn.addEventListener('click', function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(summary).then(function () {
                copyBtn.textContent = 'Copied!';
              }, function () {
                copyBtn.textContent = 'Copy manually';
              });
            } else {
              copyBtn.textContent = 'Copy manually';
            }
          });
        }
      }).finally(function () {
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitBtnDefault;
      });
    });
  }
})();