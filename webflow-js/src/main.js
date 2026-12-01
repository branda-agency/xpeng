/* ============================================================
   XPENG Bulgaria — Webflow Custom Code
   Lenis + ScrollTrigger + SplitText + CustomEase
   ============================================================

   GSAP loaded by Webflow native toggle (Site Settings → GSAP).
   Bundled via Vite, hosted on Cloudflare Pages (xpeng-bg.pages.dev).

   ============================================================
   DATA ATTRIBUTES (add in Webflow Designer)
   ============================================================

   ROUTING:
     URL pathname slug used for page routing (automatic, no attributes needed)

   NAV:
     data-menu-wrap               → Nav wrapper for hide/show on scroll
     data-menu-open="false"       → Menu state (JS reads this)
     data-nav-transparent         → Transparent nav (hero pages)
     data-nav-white               → White nav (scrolled state)

   TEXT REVEALS:
     data-split="heading"         → Enables split-text scroll reveal
     data-split-reveal="lines"    → Split type: lines | words | chars

   ELEMENT REVEALS:
     data-reveal-group            → Wrapper; direct children animate in
     data-stagger="100"           → Delay between items in ms
     data-distance="2em"          → Starting Y offset
     data-start="top 80%"         → ScrollTrigger start position

   COLOR PICKER:
     data-color-picker            → Color picker wrapper
     data-color-swatch="white"    → Clickable swatch, value = color key
     data-color-image="white"     → Car image for that color
     data-color-name              → Color name display element
     data-color-active            → Currently active swatch class

   SPECS TABS:
     data-specs-tab="rwd"         → Tab trigger, value = variant key
     data-specs-panel="rwd"       → Panel content for that variant

   FORM CONSENT:
     data-consent-form            → Form requiring consent
     data-consent-checkbox        → Consent checkbox
     data-consent-submit          → Submit button (disabled until checked)

   LENIS CONTROLS:
     data-lenis-stop              → Stops smooth scroll on click
     data-lenis-start             → Resumes smooth scroll on click
     data-lenis-toggle            → Toggles smooth scroll on click

   MODAL:
     data-modal-group-status="not-active" → Modal overlay wrapper (fixed, covers viewport)
     data-modal-name="example"            → Modal card, value = unique name
     data-modal-status="not-active"       → Active state on cards & triggers
     data-modal-target="example"          → Trigger button, value matches modal name
     data-modal-close                     → Close button (on backdrop + X icon)

   DRAWER (right slide):
     data-drawer-group-status="not-active" → Drawer overlay wrapper (fixed, covers viewport)
     data-drawer-name="specs-rwd-sr"       → Drawer panel, value = unique name
     data-drawer-status="not-active"       → Active state on panels & triggers
     data-drawer-target="specs-rwd-sr"     → Trigger button, value matches drawer name
     data-drawer-close                     → Close button (on backdrop + X icon)

   FIND US (store locator):
     data-find-us                     → Page container (100vw × 100vh)
     data-find-us-map                 → Google Maps render target
     data-find-us-sidebar             → Desktop sidebar panel
     data-find-us-filters             → Desktop filter row wrapper
     data-find-us-filter="region"     → Filter select: region
     data-find-us-filter="type"       → Filter select: type
     data-find-us-store-list          → Desktop store card container (scrollable)
     data-find-us-empty               → Empty state (no results)
     data-find-us-seo                 → Hidden SEO markup container
     data-find-us-mobile-filters      → Mobile filter bar (hidden on desktop)
     data-find-us-drawer              → Mobile bottom drawer
     data-find-us-drawer-body         → Drawer scrollable content
     data-find-us-drawer-close        → Drawer close button

   CONFIG CONFIRM DIALOG:
     data-cfg-confirm="not-active"        → Overlay wrapper (fixed, covers viewport)
     data-cfg-confirm-backdrop            → Dark backdrop (click to cancel)
     data-cfg-confirm-message             → Message text element
     data-cfg-confirm-apply               → "Apply changes" button
     data-cfg-confirm-cancel              → "Cancel" button

   BUTTON HOVER:
     data-btn-hover="green"       → Left-to-right fill wipe on hover

   ============================================================ */

import './styles/motion.css';
import 'lenis/dist/lenis.css';
import Lenis from 'lenis';

const { gsap, ScrollTrigger, SplitText, CustomEase } = window;


/* ============================================================
   1. CONFIGURATION
   ============================================================ */

const CONFIG = {
  duration: 0.6,
  stagger: 0.05,

  lenis: {
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.6,
    smoothTouch: false,
    touchMultiplier: 2,
  },

  textReveal: {
    lines: { duration: 0.9, stagger: 0.08, ease: 'expo.out' },
    words: { duration: 0.7, stagger: 0.06, ease: 'expo.out' },
    chars: { duration: 0.5, stagger: 0.01, ease: 'expo.out' },
  },

  elementReveal: {
    duration: 0.9,
    stagger: 0.1,
    distance: '2em',
    start: 'top 80%',
    ease: 'power4.inOut',
  },

  nav: {
    hideDuration: 0.35,
    hideEase: 'power2.inOut',
    showEase: 'power2.out',
    velocityThreshold: 0.1,
    topThreshold: 50,
  },

  heroSlider: {
    interval: 6000,
    crossfadeDuration: 1,
    ease: 'ease-xpeng',
  },
};

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

// Signature easing — smooth, premium, automotive
CustomEase.create('ease-xpeng', '0.65, 0, 0.05, 1');

gsap.defaults({
  ease: 'ease-xpeng',
  duration: CONFIG.duration,
});


/* ============================================================
   2. LENIS SMOOTH SCROLL
   ============================================================ */

let lenis;

function initLenis() {
  lenis = new Lenis(CONFIG.lenis);

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.addEventListener('click', (e) => {
    const target = e.target.closest(
      '[data-lenis-stop], [data-lenis-start], [data-lenis-toggle]'
    );
    if (!target) return;

    if (target.hasAttribute('data-lenis-stop')) {
      lenis.stop();
    } else if (target.hasAttribute('data-lenis-start')) {
      lenis.start();
    } else if (target.hasAttribute('data-lenis-toggle')) {
      lenis.isStopped ? lenis.start() : lenis.stop();
    }
  });
}


/* ============================================================
   3. NAV SCROLL BEHAVIOR
   ============================================================ */

function navScrollHandler(nav, direction, velocity, scroll) {
  // Scrolling class — add when past threshold, remove at top
  if (scroll > CONFIG.nav.topThreshold) {
    nav.classList.add('is--scrolling');
  } else {
    nav.classList.remove('is--scrolling');
  }

  if (Math.abs(velocity) < CONFIG.nav.velocityThreshold) return;
  if (nav.getAttribute('data-menu-open') === 'true') return;

  if (scroll <= CONFIG.nav.topThreshold) {
    if (nav._lastDir !== 0) {
      nav._lastDir = 0;
      gsap.to(nav, {
        yPercent: 0,
        duration: CONFIG.nav.hideDuration,
        ease: CONFIG.nav.showEase,
        overwrite: true,
      });
    }
    return;
  }

  if (direction === nav._lastDir) return;
  nav._lastDir = direction;

  gsap.to(nav, {
    yPercent: direction === 1 ? -110 : 0,
    duration: CONFIG.nav.hideDuration,
    ease: direction === 1 ? CONFIG.nav.hideEase : CONFIG.nav.showEase,
    overwrite: true,
  });
}

function initNavScrollBehavior() {
  const nav = document.querySelector('[data-menu-wrap]');
  if (!nav) return;

  nav._lastDir = 0;
  gsap.set(nav, { yPercent: 0 });

  if (lenis) {
    lenis.on('scroll', ({ direction, velocity, scroll }) => {
      navScrollHandler(nav, direction, velocity, scroll);
    });
  } else {
    // Native scroll fallback (mobile — no Lenis)
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      var scrollY = window.scrollY;
      var delta = scrollY - lastY;
      var direction = delta > 0 ? 1 : -1;
      var velocity = Math.abs(delta);
      lastY = scrollY;
      navScrollHandler(nav, direction, velocity, scrollY);
    }, { passive: true });
  }
}


/* ============================================================
   3a. MOBILE NAV DRAWER
   ============================================================ */

function initMobileNav() {
  var nav = document.querySelector('[data-menu-wrap]');
  var toggle = nav && nav.querySelector('[data-menu-toggle]');
  var drawer = nav && nav.querySelector('[data-nav-drawer]');
  if (!nav || !toggle || !drawer) return;

  function openDrawer() {
    nav.setAttribute('data-menu-open', 'true');
    document.body.style.overflow = 'hidden';
    gsap.set(nav, { yPercent: 0 });
    if (lenis) lenis.stop();
  }

  function closeDrawer() {
    nav.setAttribute('data-menu-open', 'false');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    // Collapse all open groups
    drawer.querySelectorAll('[data-nav-drawer-group].is-open').forEach(function(g) {
      g.classList.remove('is-open');
    });
  }

  toggle.addEventListener('click', function() {
    var isOpen = nav.getAttribute('data-menu-open') === 'true';
    if (isOpen) closeDrawer();
    else openDrawer();
  });

  // Expandable groups
  drawer.querySelectorAll('[data-nav-drawer-group]').forEach(function(group) {
    var header = group.querySelector('[data-nav-drawer-toggle]');
    if (!header) return;
    header.addEventListener('click', function() {
      group.classList.toggle('is-open');
    });
  });

  // Close on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && nav.getAttribute('data-menu-open') === 'true') {
      closeDrawer();
    }
  });

  // Close when clicking a link inside the drawer
  drawer.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      closeDrawer();
    });
  });
}


/* ============================================================
   3b. NAV MEGA MENU — hover panels for model links (BG_R1_046)
   ============================================================ */

function initNavMega() {
  var nav = document.querySelector('[data-menu-wrap]');
  var mega = nav && nav.querySelector('[data-nav-mega]');
  if (!nav || !mega) return;
  var triggers = nav.querySelectorAll('[data-mega-trigger]');
  if (!triggers.length) return;

  var mq = window.matchMedia('(min-width: 992px) and (hover: hover)');
  var closeTimer = null;

  function open(model) {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = null;
    // Already open → instant panel swap, no re-entry animation
    if (nav.hasAttribute('data-mega-open')) {
      nav.classList.add('is--mega-swap');
    } else {
      nav.classList.remove('is--mega-swap');
    }
    nav.setAttribute('data-mega-open', model);
  }

  function close() {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = null;
    nav.removeAttribute('data-mega-open');
    nav.classList.remove('is--mega-swap');
  }

  function scheduleClose() {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = setTimeout(close, 260);
  }

  triggers.forEach(function(trigger) {
    trigger.addEventListener('mouseenter', function() {
      if (mq.matches) open(trigger.getAttribute('data-mega-trigger'));
    });
    trigger.addEventListener('mouseleave', scheduleClose);
  });

  mega.addEventListener('mouseenter', function() {
    if (closeTimer) clearTimeout(closeTimer);
  });
  mega.addEventListener('mouseleave', scheduleClose);

  // Close when the cursor moves to other nav items
  nav.querySelectorAll('.nav__logo, .nav__link:not([data-mega-trigger]), .nav__dropdown, .nav__right').forEach(function(el) {
    el.addEventListener('mouseenter', function() {
      if (nav.hasAttribute('data-mega-open')) scheduleClose();
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') close();
  });

  window.addEventListener('scroll', function() {
    if (nav.hasAttribute('data-mega-open')) close();
  }, { passive: true });
}


/* ============================================================
   4. TEXT REVEALS
   ============================================================ */

function initTextReveals() {
  const headings = document.querySelectorAll('[data-split="heading"]');
  if (!headings.length) return;

  document.fonts.ready.then(() => {
    headings.forEach((heading) => {
      const type = heading.dataset.splitReveal || 'lines';
      const typesToSplit =
        type === 'lines'
          ? ['lines']
          : type === 'words'
            ? ['lines', 'words']
            : ['lines', 'words', 'chars'];
      const config = CONFIG.textReveal[type];

      try {
        SplitText.create(heading, {
          type: typesToSplit.join(', '),
          mask: 'lines',
          autoSplit: true,
          linesClass: 'line',
          wordsClass: 'word',
          charsClass: 'char',
          onSplit(instance) {
            // Override FOUC-prevention CSS — masks control visibility now
            gsap.set(heading, { visibility: 'visible' });

            return gsap.from(instance[type], {
              yPercent: 110,
              duration: config.duration,
              stagger: config.stagger,
              ease: config.ease,
              scrollTrigger: {
                trigger: heading,
                start: 'clamp(top 80%)',
                once: true,
              },
            });
          },
        });
      } catch (e) {
        heading.style.visibility = 'visible';
        console.error('SplitText error:', e);
      }
    });

    // Refresh triggers after all splits are created
    ScrollTrigger.refresh();
  });
}


/* ============================================================
   5. ELEMENT REVEALS
   ============================================================ */

function initElementReveals() {
  const groups = document.querySelectorAll('[data-reveal-group]');
  if (!groups.length) return;

  const defaults = CONFIG.elementReveal;

  groups.forEach((group) => {
    const staggerMs = parseFloat(group.getAttribute('data-stagger'));
    const stagger = isNaN(staggerMs) ? defaults.stagger : staggerMs / 1000;
    const distance = group.getAttribute('data-distance') || defaults.distance;
    const start = group.getAttribute('data-start') || defaults.start;

    const children = Array.from(group.children);
    if (!children.length) return;

    gsap.set(children, { y: distance, autoAlpha: 0 });

    ScrollTrigger.create({
      trigger: group,
      start: start,
      once: true,
      onEnter: () => {
        gsap.to(children, {
          y: 0,
          autoAlpha: 1,
          duration: defaults.duration,
          ease: defaults.ease,
          stagger: stagger,
          onComplete: () => gsap.set(children, { clearProps: 'transform' }),
        });
      },
    });
  });
}


/* ============================================================
   6. COLOR PICKER
   ============================================================ */

function initColorPicker() {
  const pickers = document.querySelectorAll('[data-color-picker]');
  if (!pickers.length) return;

  pickers.forEach((picker) => {
    const swatches = picker.querySelectorAll('[data-color-swatch]');
    const images = picker.querySelectorAll('[data-color-image]');
    const nameEl = picker.querySelector('[data-color-name]');

    // Set initial state — show first swatch's image, hide the rest
    var activeSwatch = picker.querySelector('[data-color-swatch][data-color-active]') || swatches[0];
    var activeColor = activeSwatch.getAttribute('data-color-swatch');
    activeSwatch.setAttribute('data-color-active', '');
    images.forEach((img) => {
      gsap.set(img, { autoAlpha: img.getAttribute('data-color-image') === activeColor ? 1 : 0 });
    });
    if (nameEl) nameEl.textContent = activeSwatch.getAttribute('title') || activeColor;

    swatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        const color = swatch.getAttribute('data-color-swatch');

        // Update active state
        swatches.forEach((s) => s.removeAttribute('data-color-active'));
        swatch.setAttribute('data-color-active', '');

        // Swap images
        images.forEach((img) => {
          const isMatch = img.getAttribute('data-color-image') === color;
          gsap.to(img, {
            autoAlpha: isMatch ? 1 : 0,
            duration: 0.3,
          });
        });

        // Update name
        if (nameEl) {
          nameEl.textContent = swatch.getAttribute('title') || color;
        }
      });
    });
  });
}


/* ============================================================
   7. SPECS TABS
   ============================================================ */

function initSpecsTabs() {
  var sections = document.querySelectorAll('[data-specs-section]');
  if (!sections.length) return;

  sections.forEach(function(section) {
    var tabs = section.querySelectorAll('[data-specs-tab]');
    var panels = section.querySelectorAll('[data-specs-panel]');
    if (!tabs.length || !panels.length) return;

    function activate(variant) {
      tabs.forEach(function(t) {
        t.classList.toggle('is-active', t.getAttribute('data-specs-tab') === variant);
      });
      panels.forEach(function(panel) {
        if (panel.getAttribute('data-specs-panel') === variant) {
          panel.style.display = 'block';
        } else {
          panel.style.display = 'none';
        }
      });
    }

    // Set initial state from active tab (or first tab)
    var activeTab = section.querySelector('[data-specs-tab].is-active') || tabs[0];
    activate(activeTab.getAttribute('data-specs-tab'));

    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        activate(tab.getAttribute('data-specs-tab'));
      });
    });
  });
}


/* ============================================================
   8. FORM CONSENT BLOCKING
   ============================================================ */

function initFormConsent() {
  const forms = document.querySelectorAll('[data-consent-form]');
  if (!forms.length) return;

  forms.forEach((form) => {
    const checkbox = form.querySelector('[data-consent-checkbox]');
    const submit = form.querySelector('[data-consent-submit]');
    if (!checkbox || !submit) return;

    // Disable submit initially
    submit.disabled = true;
    submit.style.opacity = '0.5';
    submit.style.pointerEvents = 'none';

    checkbox.addEventListener('change', () => {
      const isChecked = checkbox.checked;
      submit.disabled = !isChecked;
      submit.style.opacity = isChecked ? '1' : '0.5';
      submit.style.pointerEvents = isChecked ? 'auto' : 'none';
    });
  });
}


/* ============================================================
   8b. FORM FIELD VALIDATION (BG_R2_002 + BG_R2_008)
   BG_R2_002: phone and city accepted any input. Extends the forms'
   native constraint validation (required already works this way)
   with format/length rules and Bulgarian error messages.
   BG_R2_008: real-time feedback — validate each control on blur and
   show an inline Bulgarian message the moment the user leaves an
   invalid field, instead of only surfacing errors on submit.
   ============================================================ */

function initFieldValidation() {
  var MSG = {
    required: 'Това поле е задължително.',
    email: 'Моля, въведете валиден имейл адрес.'
  };

  // ---- BG_R2_002: attach format constraints + custom messages ----
  function wire(input, pattern, maxLen, message) {
    input.setAttribute('pattern', pattern);
    input.setAttribute('maxlength', String(maxLen));
    input.__customMsg = message; // used by the real-time layer below
    input.addEventListener('invalid', function () {
      if (input.validity.patternMismatch) input.setCustomValidity(message);
    });
    input.addEventListener('input', function () { input.setCustomValidity(''); });
  }

  // Phone: optional +, then 6–15 digits with spaces/dashes/parens allowed
  document.querySelectorAll('input[data-name="Телефон"], input[type="tel"]').forEach(function (input) {
    input.setAttribute('inputmode', 'tel');
    wire(
      input,
      '\\+?[\\s\\-\\(\\)]*([0-9][\\s\\-\\(\\)]*){6,15}',
      20,
      'Моля, въведете валиден телефонен номер (6–15 цифри, позволени са +, интервали и тирета).'
    );
  });

  // City: letters only (Cyrillic/Latin), 2–60 chars, spaces and dashes allowed
  document.querySelectorAll('input[data-name="Град"]').forEach(function (input) {
    wire(
      input,
      '[А-Яа-яA-Za-z][А-Яа-яA-Za-z\\s\\-]{1,59}',
      60,
      'Моля, въведете валидно име на град (само букви, мин. 2 знака).'
    );
  });

  // ---- BG_R2_008: real-time (on-blur) validation with inline messages ----
  function messageFor(input) {
    var v = input.validity;
    if (v.valueMissing) return MSG.required;
    if (v.typeMismatch) return input.type === 'email' ? MSG.email : (input.validationMessage || MSG.required);
    if (v.customError) return input.validationMessage;
    if (v.patternMismatch || v.tooShort) return input.__customMsg || (input.type === 'email' ? MSG.email : MSG.required);
    return input.validationMessage || MSG.required;
  }

  // Fields are direct flex children of their row (single fields fill the row;
  // first/last name share one row). Wrap the field in a column cell that occupies
  // the SAME slot (width:100% + shrink, like the field itself), so the error stacks
  // directly under THAT field — tight and per-field — without disturbing a sibling
  // field or the row's spacing. Idempotent: each field is wrapped at most once.
  function cellFor(input) {
    if (input.__cell && input.__cell.isConnected) return input.__cell;
    var cell = document.createElement('div');
    cell.className = 'field-cell';
    cell.style.cssText = 'display:flex;flex-direction:column;flex:0 1 auto;width:100%;min-width:0';
    if (input.parentNode) {
      input.parentNode.insertBefore(cell, input);
      cell.appendChild(input);
      input.style.width = '100%';
    }
    input.__cell = cell;
    return cell;
  }

  function errorEl(input) {
    var el = input.__errorEl;
    if (el && el.isConnected) return el;
    el = document.createElement('div');
    el.className = 'field-error';
    el.setAttribute('aria-live', 'polite');
    el.style.cssText = 'color:#d00;font-size:0.8em;line-height:1.3;margin-top:8px;display:none';
    cellFor(input).appendChild(el);
    input.__errorEl = el;
    return el;
  }

  function showError(input) {
    var el = errorEl(input);
    el.textContent = messageFor(input);
    el.style.display = 'block';
    input.classList.add('is-error');
    input.style.borderColor = '#d00';
    input.setAttribute('aria-invalid', 'true');
  }

  function clearError(input) {
    if (input.__errorEl) { input.__errorEl.style.display = 'none'; input.__errorEl.textContent = ''; }
    input.classList.remove('is-error');
    input.style.borderColor = '';
    input.removeAttribute('aria-invalid');
  }

  var CONTROLS = 'input:not([type="hidden"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="search"]), select, textarea';

  document.querySelectorAll('form').forEach(function (form) {
    form.querySelectorAll(CONTROLS).forEach(function (input) {
      // Validate when the user leaves the field.
      input.addEventListener('blur', function () {
        input.setCustomValidity('');
        // Re-apply our custom pattern message so validationMessage is in Bulgarian.
        if (input.__customMsg && input.value && input.validity.patternMismatch) {
          input.setCustomValidity(input.__customMsg);
        }
        if (input.checkValidity()) clearError(input);
        else showError(input);
      });
      // Once flagged, clear the moment the value becomes valid again.
      var clearIfValid = function () {
        if (!input.classList.contains('is-error')) return;
        input.setCustomValidity('');
        if (input.checkValidity()) clearError(input);
        else { input.__errorEl && (input.__errorEl.textContent = messageFor(input)); }
      };
      input.addEventListener('input', clearIfValid);
      if (input.tagName === 'SELECT') input.addEventListener('change', clearIfValid);
    });
  });

  // ---- Required consent checkboxes (privacy / campaign rules) ----
  // Webflow renders the real <input type="checkbox"> visually hidden
  // (opacity:0; z-index:-1), so a native `required` bubble lands behind the custom
  // box and in the browser's language. Take ownership: strip `required`, then block
  // the submit ourselves with the same inline Bulgarian error used for text fields.
  var CONSENT_MSG = 'Моля, отбележете, за да продължите.';

  function consentRow(cb) {
    return cb.closest('.w-checkbox') || cb.parentNode;
  }

  function consentErrorEl(cb) {
    var el = cb.__errorEl;
    if (el && el.isConnected) return el;
    el = document.createElement('div');
    el.className = 'field-error';
    el.setAttribute('aria-live', 'polite');
    el.style.cssText = 'color:#d00;font-size:0.8em;line-height:1.3;margin-top:8px;display:none';
    var row = consentRow(cb);
    row.parentNode.insertBefore(el, row.nextSibling);
    cb.__errorEl = el;
    return el;
  }

  function consentBox(cb) {
    return consentRow(cb).querySelector('.w-checkbox-input');
  }

  function showConsentError(cb) {
    var el = consentErrorEl(cb);
    el.textContent = CONSENT_MSG;
    el.style.display = 'block';
    cb.setAttribute('aria-invalid', 'true');
    var box = consentBox(cb);
    if (box) { box.classList.add('is-error'); box.style.borderColor = '#d00'; }
  }

  function clearConsentError(cb) {
    if (cb.__errorEl) { cb.__errorEl.style.display = 'none'; cb.__errorEl.textContent = ''; }
    cb.removeAttribute('aria-invalid');
    var box = consentBox(cb);
    if (box) { box.classList.remove('is-error'); box.style.borderColor = ''; }
  }

  document.querySelectorAll('form').forEach(function (form) {
    var required = [].slice.call(
      form.querySelectorAll('input[type="checkbox"][required], input[type="checkbox"][data-required]')
    );
    if (!required.length) return;

    required.forEach(function (cb) {
      cb.removeAttribute('required'); // we own the message from here on
      cb.setAttribute('aria-required', 'true');
      cb.addEventListener('change', function () {
        if (cb.checked) clearConsentError(cb);
      });
    });

    // Capture phase on the form fires before Webflow's own (bubbling) submit handler.
    form.addEventListener('submit', function (e) {
      var missing = required.filter(function (cb) { return !cb.checked; });
      if (!missing.length) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      missing.forEach(showConsentError);
      var row = consentRow(missing[0]);
      if (row.scrollIntoView) row.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, true);
  });
}


/* Newsletter confirmation emails (BG_R2_016) are sent server-side: a Webflow
   form_submission webhook calls the Apps Script in docs/apps-script-forms.js. */


/* ============================================================
   8b. MODAL
   ============================================================ */

function initModal() {
  var group = document.querySelector('[data-modal-group-status]');
  if (!group) return;

  var modals = group.querySelectorAll('[data-modal-name]');
  var triggers = document.querySelectorAll('[data-modal-target]');

  // Webflow's `is--visible` combo class (.modal__card.is--visible { display: flex })
  // outranks our attribute rule, so a card left visible in the Designer stays on
  // screen for every modal. Strip it on init and drive visibility ourselves.
  function hide(m) {
    m.classList.remove('is--visible');
    m.setAttribute('data-modal-status', 'not-active');
  }

  modals.forEach(hide);

  function closeAll() {
    modals.forEach(hide);
    triggers.forEach(function(t) { t.setAttribute('data-modal-status', 'not-active'); });
    group.setAttribute('data-modal-group-status', 'not-active');
  }

  triggers.forEach(function(trigger) {
    trigger.addEventListener('click', function() {
      var name = this.getAttribute('data-modal-target');
      closeAll();
      var modal = group.querySelector('[data-modal-name="' + name + '"]');
      if (modal) {
        modal.setAttribute('data-modal-status', 'active');
        modal.classList.add('is--visible');
      }
      this.setAttribute('data-modal-status', 'active');
      group.setAttribute('data-modal-group-status', 'active');
    });
  });

  group.querySelectorAll('[data-modal-close]').forEach(function(btn) {
    btn.addEventListener('click', closeAll);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeAll();
  });
}


/* ============================================================
   8c. DRAWER (right slide)
   ============================================================ */

function initDrawer() {
  var group = document.querySelector('[data-drawer-group-status]');
  if (!group) return;

  var drawers = group.querySelectorAll('[data-drawer-name]');

  function closeAll() {
    drawers.forEach(function(d) { d.setAttribute('data-drawer-status', 'not-active'); });
    document.querySelectorAll('[data-drawer-target]').forEach(function(t) {
      t.setAttribute('data-drawer-status', 'not-active');
    });
    group.setAttribute('data-drawer-group-status', 'not-active');
  }

  // Event delegation — catches dynamically added triggers
  document.addEventListener('click', function(e) {
    var trigger = e.target.closest('[data-drawer-target]');
    if (!trigger) return;
    e.preventDefault();
    var name = trigger.getAttribute('data-drawer-target');
    closeAll();
    var drawer = group.querySelector('[data-drawer-name="' + name + '"]');
    if (drawer) drawer.setAttribute('data-drawer-status', 'active');
    trigger.setAttribute('data-drawer-status', 'active');
    group.setAttribute('data-drawer-group-status', 'active');
  });

  group.querySelectorAll('[data-drawer-close]').forEach(function(btn) {
    btn.addEventListener('click', closeAll);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeAll();
  });
}


/* ============================================================
   9. PAGE ROUTER
   ============================================================ */

const PRODUCT_SLUGS = ['g9', 'g6', 'p7-plus', 'l03', 'g9l'];
const CONFIGURATOR_SLUGS = ['g9', 'g6', 'p7-plus', 'l03'];

/* Base path — XPENG HQ serves the site at xpeng.com/bg/ through a reverse proxy that
   strips "/bg" before hitting Webflow, so the browser URL carries the prefix but the
   Webflow page slugs do not. Webflow's "href prefix" setting covers Designer links;
   the router and every JS-generated internal URL must use the same prefix. */
const BASE_PATH = /^\/bg(\/|$)/.test(window.location.pathname) ? '/bg' : '';
function sitePath(path) { return BASE_PATH + path; }

/* TEMPORARY (2026-10-19): Webflow's href prefix cannot be switched on until the next
   site publish (pending BAI design approvals), so until then prefix the Designer links
   at runtime. Idempotent: skips hrefs that already carry /bg, protocol-relative URLs
   and anchors. Remove once Site settings → Publishing → href prefix = /bg is live. */
function applyBasePathToLinks() {
  if (!BASE_PATH) return;
  document.querySelectorAll('a[href^="/"]').forEach(function(a) {
    var href = a.getAttribute('href');
    if (href.indexOf('//') === 0) return;
    if (/^\/bg(\/|$|\?|#)/.test(href)) return;
    a.setAttribute('href', BASE_PATH + href);
  });
}

/* Google Maps API key — replace with your own from Google Cloud Console */
var GOOGLE_MAPS_KEY = 'AIzaSyAanOH24hj8hvGzwqXPHVX8ED_TBbayoi4';

function routePage() {
  const path = window.location.pathname.slice(BASE_PATH.length).replace(/^\/|\/$/g, '') || 'home';
  const segments = path.split('/');
  const slug = segments[segments.length - 1];

  if (path === 'home') initHomePage();
  else if (path === 'configurator/summary') {
    if (lenis) lenis.destroy();
    initSummaryPage();
  }
  else if (segments.includes('configurator') && CONFIGURATOR_SLUGS.includes(slug)) {
    if (lenis) lenis.destroy();
    initConfiguratorPage(slug);
  }
  else if (path === 'find-us') {
    if (lenis) lenis.destroy();
    initFindUs();
  }
  else if (path === 'test-drive') initTestDrivePage();
  else if (PRODUCT_SLUGS.includes(slug)) initProductPage();
}


/* ============================================================
   10. PAGE MODULES
   ============================================================ */

function initHomePage() {
  try { initHeroSlider(); } catch (e) { console.error('heroSlider:', e); }
  try { initModelsCarousel(); } catch (e) { console.error('modelsCarousel:', e); }
  try { initPeekSlider(); } catch (e) { console.error('peekSlider:', e); }
}


/* ============================================================
   10a. HERO SLIDER
   ============================================================ */

function initHeroSlider() {
  const wrapper = document.querySelector('[data-hero-slider]');
  if (!wrapper) return;

  const slides = wrapper.querySelectorAll('[data-hero-slide]');
  const bars = wrapper.querySelectorAll('[data-hero-bar]');
  if (slides.length < 2) return;

  const fills = Array.from(bars).map((bar) => bar.querySelector('.hero-slider__bar-fill'));
  const contents = Array.from(slides).map((s) => s.querySelector('.hero-slider__content'));
  const contentChildren = contents.map((c) => c ? Array.from(c.children) : []);

  const { interval } = CONFIG.heroSlider;
  const isMobile = window.innerWidth <= 991;
  const crossfadeDuration = isMobile ? 0.5 : CONFIG.heroSlider.crossfadeDuration;
  const ease = isMobile ? 'none' : CONFIG.heroSlider.ease;
  let current = 0;
  let progressTween = null;
  let isAnimating = false;
  let peekIndex = -1;

  // Strip srcset so images always load the original (Webflow responsive
  // variants can be generated in a lossy format — e.g. palette PNG instead
  // of AVIF — which renders black in some browsers).
  wrapper.querySelectorAll('img').forEach(function(img) { img.removeAttribute('srcset'); img.removeAttribute('sizes'); });

  // Initial state: all slides off-screen right, first slide centered
  gsap.set(slides, { xPercent: 100, autoAlpha: 1 });
  gsap.set(slides[0], { xPercent: 0 });

  function goToSlide(index, direction) {
    if (index === current || isAnimating) return;
    isAnimating = true;

    const prev = current;
    current = index;
    const dir = direction !== undefined ? direction : (index > prev || (prev === slides.length - 1 && index === 0)) ? 1 : -1;

    if (progressTween) progressTween.kill();
    gsap.set(fills, { scaleX: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating = false;
        peekIndex = -1;
        startProgress();
      },
    });

    // Everything runs together — one fluid motion

    // Slides move (continue from current x position if dragged)
    tl.to(slides[prev], {
      xPercent: dir * -100,
      x: 0,
      duration: crossfadeDuration,
      ease,
    }, 0);

    // Next slide: skip fromTo if already peeking from drag
    if (peekIndex === index) {
      tl.to(slides[current], {
        xPercent: 0,
        x: 0,
        duration: crossfadeDuration,
        ease,
      }, 0);
    } else {
      tl.fromTo(slides[current], {
        xPercent: dir * 100,
      }, {
        xPercent: 0,
        x: 0,
        duration: crossfadeDuration,
        ease,
      }, 0);
    }

    // Content out: fast stagger, runs alongside slide
    tl.to(contentChildren[prev], {
      y: '-1.5em',
      autoAlpha: 0,
      duration: 0.3,
      stagger: 0.04,
      ease: 'power2.in',
    }, 0);

    // Content in: starts at 40% of slide duration
    tl.fromTo(contentChildren[current], {
      y: '1.5em',
      autoAlpha: 0,
    }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.5,
      stagger: 0.06,
      ease: 'power2.out',
    }, crossfadeDuration * 0.4);
  }

  function nextSlide() {
    goToSlide((current + 1) % slides.length, 1);
  }

  function prevSlide() {
    goToSlide((current - 1 + slides.length) % slides.length, -1);
  }

  function startProgress() {
    if (progressTween) progressTween.kill();
    gsap.set(fills, { scaleX: 0 });

    progressTween = gsap.to(fills[current], {
      scaleX: 1,
      duration: interval / 1000,
      ease: 'none',
      onComplete: nextSlide,
    });
  }

  // Click on progress bars to jump
  bars.forEach((bar, i) => {
    bar.addEventListener('click', () => goToSlide(i));
  });

  // Drag / swipe to switch slides
  let dragStartX = 0;
  let isDragging = false;
  const COMMIT_THRESHOLD = 80;
  const DRAG_RESISTANCE = 0.4;
  const wrapperWidth = () => wrapper.offsetWidth;

  function snapBack() {
    var tweenTargets = [slides[current]];
    if (peekIndex >= 0) tweenTargets.push(slides[peekIndex]);

    gsap.to(tweenTargets, {
      x: 0,
      duration: 0.4,
      ease: 'power3.out',
      onComplete: () => {
        if (peekIndex >= 0 && peekIndex !== current) {
          gsap.set(slides[peekIndex], { xPercent: 100, x: 0 });
        }
        peekIndex = -1;
        if (progressTween) progressTween.resume();
      },
    });
  }

  wrapper.addEventListener('pointerdown', (e) => {
    if (isAnimating) return;
    // Don't capture pointer on interactive elements — let links/buttons work.
    // Bars included: setPointerCapture retargets the click away from them (BG_R1_018)
    if (e.target.closest('a, button, [data-hero-bar]')) return;
    dragStartX = e.clientX;
    isDragging = true;
    peekIndex = -1;
    wrapper.setPointerCapture(e.pointerId);
    if (progressTween) progressTween.pause();
  });

  wrapper.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const rawDelta = e.clientX - dragStartX;
    const delta = rawDelta * DRAG_RESISTANCE;
    const dir = rawDelta < 0 ? 1 : -1;
    const nextIdx = dir === 1
      ? (current + 1) % slides.length
      : (current - 1 + slides.length) % slides.length;

    // Position peek slide adjacent to current
    if (peekIndex !== nextIdx) {
      // Hide old peek if direction changed
      if (peekIndex >= 0 && peekIndex !== nextIdx) {
        gsap.set(slides[peekIndex], { xPercent: dir === 1 ? 100 : -100, x: 0 });
      }
      peekIndex = nextIdx;
      gsap.set(slides[peekIndex], { xPercent: dir === 1 ? 100 : -100, x: 0 });
    }

    gsap.set(slides[current], { x: delta });
    gsap.set(slides[peekIndex], { x: delta });
  });

  wrapper.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;

    const rawDelta = e.clientX - dragStartX;

    if (Math.abs(rawDelta) > COMMIT_THRESHOLD) {
      if (rawDelta < 0) nextSlide();
      else prevSlide();
    } else {
      snapBack();
    }
  });

  wrapper.addEventListener('pointercancel', () => {
    if (!isDragging) return;
    isDragging = false;
    snapBack();
  });

  // Start autoplay
  startProgress();
}


/* ============================================================
   10b. MODELS CAROUSEL
   ============================================================ */

// 360 viewer CDN — set to Bunny CDN base URL after uploading processed frames
// Folder structure: {ROTATE_CDN}/{model}/{frame}.webp  e.g. .../g6/0.webp
var ROTATE_CDN = 'https://xpeng.b-cdn.net/360';
// Versioned Bunny folders — bump when a model's frame set is replaced (BG_R2_006)
var ROTATE_FOLDERS = { g9: 'g9-v2' };

function initModelsCarousel() {
  const section = document.querySelector('[data-models]');
  if (!section) return;

  const tabs = section.querySelectorAll('[data-models-tab]');
  const slides = section.querySelectorAll('[data-models-slide]');
  const infos = section.querySelectorAll('[data-models-info]');
  const prevBtn = section.querySelector('[data-models-prev]');
  const nextBtn = section.querySelector('[data-models-next]');
  if (slides.length < 2) return;

  const infoChildren = Array.from(infos).map((info) => Array.from(info.children));
  const watermarks = Array.from(slides).map((s) => s.querySelector('.models__watermark'));
  let current = 0;
  tabs.forEach((t, i) => { if (t.classList.contains('is-active')) current = i; });
  let isAnimating = false;
  let onSlideChange = null;

  // Initial state
  gsap.set(slides, { xPercent: 100, autoAlpha: 1 });
  gsap.set(slides[current], { xPercent: 0 });
  gsap.set(infos, { autoAlpha: 0, position: 'absolute', left: 0, right: 0 });
  gsap.set(infos[current], { autoAlpha: 1 });
  gsap.set(watermarks, { autoAlpha: 0, y: '0.5em' });
  gsap.set(watermarks[current], { autoAlpha: 1, y: 0 });

  function updateArrows() {
    if (prevBtn) gsap.to(prevBtn, { autoAlpha: current === 0 ? 0.4 : 1, duration: 0.3 });
    if (nextBtn) gsap.to(nextBtn, { autoAlpha: current === slides.length - 1 ? 0.4 : 1, duration: 0.3 });
  }
  updateArrows();

  function goTo(index, dir) {
    if (index === current || isAnimating) return;
    isAnimating = true;

    const prev = current;
    current = index;
    if (dir === undefined) dir = index > prev ? 1 : -1;
    if (onSlideChange) onSlideChange(current, prev);

    // Update tabs
    tabs.forEach((t) => t.classList.remove('is-active'));
    tabs[current].classList.add('is-active');

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating = false;
        updateArrows();
      },
    });

    // Slides move
    tl.to(slides[prev], {
      xPercent: dir * -100,
      duration: 0.8,
      ease: 'ease-xpeng',
    }, 0);

    tl.fromTo(slides[current], {
      xPercent: dir * 100,
    }, {
      xPercent: 0,
      duration: 0.8,
      ease: 'ease-xpeng',
    }, 0);

    // Watermark out
    tl.to(watermarks[prev], {
      y: '-0.5em',
      autoAlpha: 0,
      duration: 0.4,
      ease: 'power2.in',
    }, 0);

    // Watermark in
    tl.fromTo(watermarks[current], {
      y: '1.5em',
      autoAlpha: 0,
    }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.6,
      ease: 'power2.out',
    }, 0.6);

    // Info out
    tl.to(infoChildren[prev], {
      y: '-1em',
      autoAlpha: 0,
      duration: 0.3,
      stagger: 0.04,
      ease: 'power2.in',
    }, 0);

    tl.set(infos[prev], { autoAlpha: 0 }, 0.3);

    // Info in
    tl.set(infos[current], { autoAlpha: 1 }, 0.3);

    tl.fromTo(infoChildren[current], {
      y: '1em',
      autoAlpha: 0,
    }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.4,
      stagger: 0.06,
      ease: 'power2.out',
    }, 0.4);
  }

  // Tab clicks
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => goTo(i));
  });

  // Arrow clicks
  if (prevBtn) prevBtn.addEventListener('click', () => {
    goTo((current - 1 + slides.length) % slides.length, -1);
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    goTo((current + 1) % slides.length, 1);
  });

  /* -------------------------------------------------------
     360 Rotate Viewers
     Drag-to-rotate functionality for models with 360 frames.
     Each slide with data-360="{model}" gets a rotate viewer.
     ------------------------------------------------------- */
  if (ROTATE_CDN) {
    var rotateViewers = [];
    var isMobile = 'ontouchstart' in window;

    slides.forEach(function (slide, idx) {
      var model = slide.getAttribute('data-360');
      if (!model) return;

      var frameCount = parseInt(slide.getAttribute('data-360-frames')) || 36;
      var wrap = slide.querySelector('[data-rotate]');
      var frameImg = slide.querySelector('[data-rotate-frame]');
      var cursorEl = slide.querySelector('[data-rotate-cursor]');
      var staticImg = slide.querySelector('.models__car-img');
      if (!wrap || !frameImg) return;

      var frames = new Array(frameCount);
      var loaded = false;
      var loadedCount = 0;
      var frameIndex = 0;
      var dragging = false;
      var lastX = 0;
      var rem = 0;

      function preload() {
        if (loadedCount > 0) return; // already started
        for (var i = 0; i < frameCount; i++) {
          (function (fi) {
            var img = new Image();
            img.src = ROTATE_CDN + '/' + (ROTATE_FOLDERS[model] || model) + '/' + fi + '.webp';
            img.onload = function () {
              loadedCount++;
              if (loadedCount === frameCount) {
                loaded = true;
                frameImg.src = frames[0].src;
                wrap.style.display = 'block';
                if (staticImg) {
                  staticImg.style.visibility = 'hidden';
                  staticImg.style.pointerEvents = 'none';
                }
              }
            };
            frames[fi] = img;
          })(i);
        }
      }

      function setFrame(idx) {
        frameIndex = ((idx % frameCount) + frameCount) % frameCount;
        if (loaded) frameImg.src = frames[frameIndex].src;
      }

      function handleDrag(x) {
        var delta = x - lastX + rem;
        if (Math.abs(delta) >= 10) {
          var steps = delta > 0 ? Math.floor(delta / 10) : Math.ceil(delta / 10);
          setFrame(frameIndex + steps);
          rem = delta % 10;
        } else {
          rem = delta;
        }
        lastX = x;
      }

      // --- Mouse events (desktop) ---
      if (!isMobile) {
        wrap.addEventListener('mouseenter', function () {
          if (cursorEl && loaded) cursorEl.style.opacity = '1';
        });
        wrap.addEventListener('mouseleave', function () {
          if (cursorEl) cursorEl.style.opacity = '0';
          dragging = false;
        });
        wrap.addEventListener('mousedown', function (e) {
          if (!loaded) return;
          dragging = true;
          lastX = e.clientX;
          rem = 0;
        });
        wrap.addEventListener('mouseup', function () { dragging = false; });
        wrap.addEventListener('mousemove', function (e) {
          if (cursorEl) {
            var rect = wrap.getBoundingClientRect();
            cursorEl.style.left = (e.clientX - rect.left) + 'px';
            cursorEl.style.top = (e.clientY - rect.top) + 'px';
          }
          if (!dragging || !loaded) return;
          e.preventDefault();
          handleDrag(e.clientX);
        });
      }

      // --- Touch events (mobile) ---
      wrap.addEventListener('touchstart', function (e) {
        if (!loaded) return;
        dragging = true;
        lastX = e.touches[0].pageX;
        rem = 0;
      }, { passive: true });
      wrap.addEventListener('touchmove', function (e) {
        if (!dragging || !loaded) return;
        handleDrag(e.touches[0].pageX);
      }, { passive: true });
      wrap.addEventListener('touchend', function () { dragging = false; });

      rotateViewers.push({ idx: idx, preload: preload, reset: function () { setFrame(0); } });
    });

    if (rotateViewers.length > 0) {
      // Preload all 360 models when section enters viewport
      var obs = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          rotateViewers.forEach(function (v) { v.preload(); });
          obs.disconnect();
        }
      }, { threshold: 0.1 });
      obs.observe(section);

      // Reset rotation on slide change
      onSlideChange = function () {
        rotateViewers.forEach(function (v) { v.reset(); });
      };
    }
  }

}

/* ============================================================
   10c. PEEK SLIDER
   ============================================================ */

function initPeekSlider() {
  const section = document.querySelector('[data-peek-slider]');
  if (!section || window.innerWidth < 1280) return;

  const slides = section.querySelectorAll('[data-peek-slide]');
  const prevBtn = section.querySelector('[data-peek-prev]');
  const nextBtn = section.querySelector('[data-peek-next]');
  if (slides.length < 2) return;

  let current = 0;
  let isAnimating = false;

  function positionSlide(slide, offset, animate) {
    const props = {
      xPercent: offset * 110,
      autoAlpha: offset === 0 ? 1 : 0.4,
      zIndex: offset === 0 ? 2 : 1,
      scale: offset === 0 ? 1 : 0.95,
    };

    if (animate) {
      return gsap.to(slide, {
        ...props,
        duration: 0.8,
        ease: 'ease-xpeng',
      });
    }
    gsap.set(slide, props);
  }

  // Initial layout
  slides.forEach((slide, i) => positionSlide(slide, i - current, false));

  function updateArrows() {
    if (prevBtn) gsap.to(prevBtn, { autoAlpha: current === 0 ? 0.3 : 1, duration: 0.3 });
    if (nextBtn) gsap.to(nextBtn, { autoAlpha: current === slides.length - 1 ? 0.3 : 1, duration: 0.3 });
  }
  updateArrows();

  function goTo(index) {
    if (index === current || isAnimating || index < 0 || index >= slides.length) return;
    isAnimating = true;
    current = index;

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating = false;
        updateArrows();
      },
    });

    slides.forEach((slide, i) => {
      tl.to(slide, {
        xPercent: (i - current) * 110,
        autoAlpha: i === current ? 1 : 0.4,
        zIndex: i === current ? 2 : 1,
        scale: i === current ? 1 : 0.95,
        duration: 0.8,
        ease: 'ease-xpeng',
      }, 0);
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

  // Drag / swipe
  const viewport = section.querySelector('.peek-slider__viewport');
  let dragStartX = 0;
  let isDragging = false;
  const COMMIT_THRESHOLD = 80;
  const DRAG_RESISTANCE = 0.35;

  viewport.addEventListener('pointerdown', (e) => {
    if (isAnimating) return;
    dragStartX = e.clientX;
    isDragging = true;
    viewport.setPointerCapture(e.pointerId);
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const delta = (e.clientX - dragStartX) * DRAG_RESISTANCE;
    const deltaPercent = (delta / viewport.offsetWidth) * 100;

    slides.forEach((slide, i) => {
      gsap.set(slide, {
        xPercent: (i - current) * 110 + deltaPercent,
      });
    });
  });

  viewport.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;

    const rawDelta = e.clientX - dragStartX;

    if (Math.abs(rawDelta) > COMMIT_THRESHOLD) {
      if (rawDelta < 0 && current < slides.length - 1) {
        goTo(current + 1);
      } else if (rawDelta > 0 && current > 0) {
        goTo(current - 1);
      } else {
        // Snap back — at boundaries
        snapBack();
      }
    } else {
      snapBack();
    }
  });

  function snapBack() {
    slides.forEach((slide, i) => {
      gsap.to(slide, {
        xPercent: (i - current) * 110,
        duration: 0.4,
        ease: 'power3.out',
      });
    });
  }
}


/* ============================================================
   10d. TABBED CAROUSEL
   ============================================================ */

function initTabbedCarousel() {
  const sections = document.querySelectorAll('[data-tabbed-carousel]');
  if (!sections.length) return;

  sections.forEach((section) => {
    const images = section.querySelectorAll('[data-tabbed-image]');
    const tabLinks = section.querySelectorAll('.tabbed-carousel__tab');
    if (!images.length || !tabLinks.length) return;

    // Stack images and show only the first
    gsap.set(images, { autoAlpha: 0 });
    gsap.set(images[0], { autoAlpha: 1 });

    let currentImage = 0;

    tabLinks.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        if (i === currentImage) return;
        gsap.to(images[currentImage], { autoAlpha: 0, duration: 0.5, ease: 'power2.inOut' });
        gsap.to(images[i], { autoAlpha: 1, duration: 0.5, ease: 'power2.inOut' });
        currentImage = i;
      });
    });
  });
}


/* ============================================================
   10e. CONFIGURATOR
   ============================================================ */

const CONFIGURATOR_API = 'https://script.google.com/macros/s/AKfycbxDzXiIHLDm4I2sTaWMIBKK-zhQRjwtSuroX1BhnfdyRuua5GHDFDC4VUFAUQzMkdC6cA/exec';

// Accessories hidden from UI but kept in Sheet data (remove from list to re-enable)
const HIDDEN_ACCESSORIES = [];

// Mock data for development (G9)
const MOCK_DATA = {
  g9: {
    model: { model_slug: 'g9', model_name: 'XPENG G9', starting_price: 59600 },
    variants: [
      { variant_code: 'rwd-sr', variant_name: 'RWD Standard Range', price: 59600, is_default: true, range_km: 435, power_kw: 230, acceleration: '6.4s', delivery_time: 'Q4 2026', sort_order: 1 },
      { variant_code: 'rwd-lr', variant_name: 'RWD Long Range', price: 63600, is_default: false, range_km: 570, power_kw: 230, acceleration: '6.4s', delivery_time: 'Q4 2026', sort_order: 2 },
      { variant_code: 'awd', variant_name: 'AWD Performance', price: 71600, is_default: false, range_km: 460, power_kw: 405, acceleration: '3.9s', delivery_time: 'Q1 2027', sort_order: 3 },
    ],
    colors: [
      { variant_code: 'all', color_code: 'arctic-white', color_name: 'Arctic White', color_hex: '#F0EDE8', price: 0, is_default: true, image_front: '', image_side: '', image_rear: '', sort_order: 1 },
      { variant_code: 'all', color_code: 'silver-frost', color_name: 'Silver Frost', color_hex: '#B8B8B8', price: 1000, is_default: false, image_front: '', image_side: '', image_rear: '', sort_order: 2 },
      { variant_code: 'all', color_code: 'midnight-black', color_name: 'Midnight Black', color_hex: '#2D2D2D', price: 1000, is_default: false, image_front: '', image_side: '', image_rear: '', sort_order: 3 },
      { variant_code: 'all', color_code: 'graphite-gray', color_name: 'Graphite Gray', color_hex: '#707070', price: 1500, is_default: false, image_front: '', image_side: '', image_rear: '', sort_order: 4 },
    ],
    interiors: [
      { variant_code: 'all', interior_code: 'black', interior_name: 'Meteorite Black', price: 0, is_default: true, image_thumb: '', image_full: '', sort_order: 1 },
      { variant_code: 'all', interior_code: 'coffee', interior_name: 'Coffee Brown', price: 0, is_default: false, image_thumb: '', image_full: '', sort_order: 2 },
    ],
    wheels: [
      { variant_code: 'all', wheel_code: '20-standard', wheel_name: '20" Standard', price: 0, is_default: true, image_thumb: '', sort_order: 1 },
      { variant_code: 'awd', wheel_code: '21-black-edition', wheel_name: '21" Black Edition', price: 1290, is_default: false, requires_accessory: 'black-edition', image_thumb: '', sort_order: 2 },
    ],
    accessories: [
      { variant_code: 'all', accessory_code: 'tow-hitch', accessory_name: 'Електрически теглич', price: 1260, description: 'Електрически прибиращ се теглич с максимално теглително тегло 1500 кг.', image: '', sort_order: 1 },
      { variant_code: 'awd', accessory_code: 'black-edition', accessory_name: 'Black Edition', price: 1490, description: 'Ярък черен цвят | Оранжеви спирачни апарати | Ярки черни ъгли на стъклата | Ярки черни странични панели | Ярки черни елементи на интелигентните камери | Ярка черна лайсна на предпазната решетка | Ярко черно лого', image: 'https://cdn.prod.website-files.com/6a041f81e8910a5a1669594c/6a2a4fdc77e7d58cc663fc2a_Black%20Edition.avif', sort_order: 3 },
    ],
  },
  g6: {
    model: { model_slug: 'g6', model_name: 'XPENG G6', starting_price: 43600 },
    variants: [
      { variant_code: 'rwd-sr', variant_name: 'RWD Standard Range', price: 43600, is_default: true, range_km: 455, power_kw: 185, acceleration: '6.9s', top_speed: 200, battery_kwh: 67.8, battery_type: 'LFP', dc_charge_power_kw: 382, dc_charge_time: '10-80% in 12 min', energy_consumption: '16.6 kWh/100km', drivetrain: 'RWD', delivery_time: 'Q4 2026', sort_order: 1 },
      { variant_code: 'rwd-lr', variant_name: 'RWD Long Range', price: 47600, is_default: false, range_km: 525, power_kw: 218, acceleration: '6.7s', top_speed: 200, battery_kwh: 80, battery_type: 'LFP', dc_charge_power_kw: 451, dc_charge_time: '10-80% in 12 min', energy_consumption: '17.5 kWh/100km', drivetrain: 'RWD', delivery_time: 'Q4 2026', sort_order: 2 },
      { variant_code: 'awd', variant_name: 'AWD Performance', price: 51600, is_default: false, range_km: 510, power_kw: 358, acceleration: '4.1s', top_speed: 200, battery_kwh: 80, battery_type: 'LFP', dc_charge_power_kw: 451, dc_charge_time: '10-80% in 12 min', energy_consumption: '18.4 kWh/100km', drivetrain: 'AWD', delivery_time: 'Q1 2027', sort_order: 3 },
    ],
    colors: [
      { variant_code: 'all', color_code: 'arctic-white', color_name: 'Arctic White', color_hex: '#F0EDE8', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'all', color_code: 'silver-frost', color_name: 'Silver Frost', color_hex: '#B8B8B8', price: 800, is_default: false, sort_order: 2 },
      { variant_code: 'all', color_code: 'graphite-gray', color_name: 'Graphite Gray', color_hex: '#707070', price: 800, is_default: false, sort_order: 3 },
    ],
    interiors: [
      { variant_code: 'all', interior_code: 'dark-gray', interior_name: 'Dark Gray', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'all', interior_code: 'light-gray', interior_name: 'Light Gray', price: 0, is_default: false, sort_order: 2 },
    ],
    wheels: [
      { variant_code: 'all', wheel_code: '20-sport', wheel_name: '20" Sport', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'awd', wheel_code: '20-black-edition', wheel_name: '20" Black Edition', price: 0, is_default: false, requires_accessory: 'black-edition', sort_order: 2 },
    ],
    accessories: [
      { variant_code: 'all', accessory_code: 'tow-hitch', accessory_name: 'Electric Retractable Towbar', price: 1190, description: '1,500 kg braked / 750 kg unbraked, 75 kg tongue weight', image: '', sort_order: 1 },
      { variant_code: 'awd', accessory_code: 'black-edition', accessory_name: 'Black Edition', price: 1490, description: 'Черен цвят | Черни спирачни апарати | Предно лого с опушено черен ефект | Декоративни елементи с опушено черен ефект на интелигентните камери | Опушено черен ефект на елементите по предната броня | Надписи „XPENG" и „G6" отзад с опушен черен ефект', image: 'https://cdn.prod.website-files.com/6a041f81e8910a5a1669594c/6a2a5349e94f6efe2f62584e_Black%20edition.avif', sort_order: 2 },
    ],
  },
  'p7-plus': {
    model: { model_slug: 'p7-plus', model_name: 'XPENG P7+', starting_price: 46600 },
    variants: [
      { variant_code: 'rwd-sr', variant_name: 'RWD Standard Range', price: 46600, is_default: true, range_km: 455, power_kw: 180, acceleration: '6.9s', top_speed: 200, battery_kwh: 61.7, battery_type: 'LFP', dc_charge_power_kw: 350, dc_charge_time: '20-80% in 10 min', energy_consumption: '15.2 kWh/100km', drivetrain: 'RWD', delivery_time: 'Q4 2026', sort_order: 1 },
      { variant_code: 'rwd-lr', variant_name: 'RWD Long Range', price: 49600, is_default: false, range_km: 530, power_kw: 230, acceleration: '6.2s', top_speed: 200, battery_kwh: 74.9, battery_type: 'LFP', dc_charge_power_kw: 446, dc_charge_time: '20-80% in 10 min', energy_consumption: '16.4 kWh/100km', drivetrain: 'RWD', delivery_time: 'Q4 2026', sort_order: 2 },
      { variant_code: 'awd', variant_name: 'AWD Performance', price: 53600, is_default: false, range_km: 500, power_kw: 370, acceleration: '4.3s', top_speed: 200, battery_kwh: 74.9, battery_type: 'LFP', dc_charge_power_kw: 446, dc_charge_time: '20-80% in 10 min', energy_consumption: '17.4 kWh/100km', drivetrain: 'AWD', delivery_time: 'Q1 2027', sort_order: 3 },
    ],
    colors: [
      { variant_code: 'all', color_code: 'arctic-white', color_name: 'Arctic White', color_hex: '#F0EDE8', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'all', color_code: 'silver-frost', color_name: 'Silver Frost', color_hex: '#B8B8B8', price: 800, is_default: false, sort_order: 2 },
      { variant_code: 'all', color_code: 'graphite-gray', color_name: 'Graphite Gray', color_hex: '#707070', price: 800, is_default: false, sort_order: 3 },
    ],
    interiors: [
      { variant_code: 'rwd-sr', interior_code: 'dark-gray', interior_name: 'Dark Gray', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'rwd-sr', interior_code: 'light-gray', interior_name: 'Light Gray', price: 0, is_default: false, sort_order: 2 },
      { variant_code: 'rwd-lr', interior_code: 'dark-gray', interior_name: 'Dark Gray', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'rwd-lr', interior_code: 'light-gray', interior_name: 'Light Gray', price: 0, is_default: false, sort_order: 2 },
      { variant_code: 'awd', interior_code: 'dark-gray', interior_name: 'Dark Gray', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'awd', interior_code: 'light-gray', interior_name: 'Light Gray', price: 0, is_default: false, sort_order: 2 },
    ],
    wheels: [
      { variant_code: 'rwd-sr', wheel_code: '19-aero', wheel_name: '19" Aero', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'rwd-lr', wheel_code: '20-sport', wheel_name: '20" Sport', price: 0, is_default: true, sort_order: 1 },
      { variant_code: 'awd', wheel_code: '20-sport', wheel_name: '20" Sport', price: 0, is_default: true, sort_order: 1 },
    ],
    accessories: [{ variant_code: 'all', accessory_code: 'tow-hitch', accessory_name: 'Electric Retractable Towbar', price: 1190, description: '1,500 kg braked / 750 kg unbraked, 75 kg tongue weight', image: '', sort_order: 1 }],
  },
};

const EUR_TO_BGN = 1.95583;

/* ----------------------------------------------------------------
   PRICE VISIBILITY TOGGLE
   ----------------------------------------------------------------
   Set to false to hide ALL prices across the configurator and
   summary pages. The configurator still works — users can select
   variants, colors, interiors, wheels, accessories — but no prices
   are displayed anywhere.

   Data in the Google Sheet is NOT affected — prices remain stored,
   they're just not rendered in the UI.

   TO RE-ENABLE PRICES:
   1. Set SHOW_PRICES = true
   2. npm run build
   3. git add + commit + push (Cloudflare auto-deploys)
   4. Publish Webflow site

   Search "SHOW_PRICES" to find all guarded locations.
   ---------------------------------------------------------------- */
var SHOW_PRICES = true;

function formatPrice(num) {
  return num.toLocaleString('de-DE');
}

function resolveDeliveryTime(raw) {
  if (!raw) return '';
  if (raw.startsWith('+')) {
    const days = parseInt(raw.replace('+', '').replace('days', ''), 10);
    const date = new Date();
    date.setDate(date.getDate() + days);
    const quarter = Math.ceil((date.getMonth() + 1) / 3);
    return 'Q' + quarter + ' ' + date.getFullYear();
  }
  return raw;
}

function getOptionsForVariant(items, variantCode) {
  var specific = items.filter(function(o) { return o.variant_code === variantCode; });
  var general = items.filter(function(o) { return o.variant_code === 'all'; });

  // Variant-specific rows override 'all' rows with the same code
  var specificCodes = {};
  specific.forEach(function(o) {
    var key = o.color_code || o.interior_code || o.wheel_code || o.accessory_code || '';
    if (key) specificCodes[key] = true;
  });

  var merged = specific.concat(general.filter(function(o) {
    var key = o.color_code || o.interior_code || o.wheel_code || o.accessory_code || '';
    return !specificCodes[key];
  }));

  return merged.sort(function(a, b) { return (a.sort_order || 0) - (b.sort_order || 0); });
}

async function fetchModelData(modelSlug) {
  // Use mock data for now; swap to API fetch when ready
  if (CONFIGURATOR_API) {
    const res = await fetch(CONFIGURATOR_API + '?model=' + modelSlug);
    return res.json();
  }
  return MOCK_DATA[modelSlug] || null;
}

function initConfiguratorPage(modelSlug) {
  const root = document.querySelector('[data-configurator]');
  if (!root) return;

  root.setAttribute('data-cfg-loading', '');

  // State
  const state = {
    data: null,
    selectedVariant: null,
    selectedColor: null,
    selectedInterior: null,
    selectedWheels: null,
    selectedAccessories: [],
    galleryMode: 'exterior',
  };

  const listeners = [];
  function subscribe(fn) { listeners.push(fn); }
  function notify(changeType) { listeners.forEach((fn) => fn(changeType, state)); }
  function setState(updates, changeType) {
    Object.assign(state, updates);
    notify(changeType);
  }

  // Boot
  fetchModelData(modelSlug).then((data) => {
    if (!data) {
      root.removeAttribute('data-cfg-loading');
      return;
    }

    state.data = data;
    applyDefaults(state, data);
    renderAll(root, state, data, setState);
    bindContinueBtn(root, state);
    bindAccordions(root);
    subscribe((changeType) => handleStateChange(root, state, changeType));
    root.removeAttribute('data-cfg-loading');
    notify('init');
  }).catch((e) => {
    console.error('Configurator load error:', e);
    root.removeAttribute('data-cfg-loading');
  });
}

function applyDefaults(state, data) {
  state.selectedVariant = data.variants.find((v) => v.is_default) || data.variants[0];

  const colors = getOptionsForVariant(data.colors, state.selectedVariant.variant_code);
  state.selectedColor = colors.find((c) => c.is_default) || colors[0];

  const interiors = getOptionsForVariant(data.interiors, state.selectedVariant.variant_code);
  state.selectedInterior = interiors.find((i) => i.is_default) || interiors[0];

  const wheels = getOptionsForVariant(data.wheels, state.selectedVariant.variant_code);
  state.selectedWheels = wheels.find((w) => w.is_default) || null;

  state.selectedAccessories = [];
}

function calculateTotal(state) {
  const base = state.selectedVariant?.price || 0;
  const color = state.selectedColor?.price || 0;
  const interior = state.selectedInterior?.price || 0;
  const wheels = state.selectedWheels?.price || 0;
  const acc = state.selectedAccessories.reduce((sum, code) => {
    const item = state.data.accessories.find((a) => a.accessory_code === code);
    return sum + (item?.price || 0);
  }, 0);
  const totalEur = base + color + interior + wheels + acc;
  return { totalEur, totalBgn: Math.round(totalEur * EUR_TO_BGN) };
}

// ---- Rendering ----

function renderAll(root, state, data, setState) {
  renderHeader(root, data);
  renderVariants(root, state, data, setState);
  renderColors(root, state, data, setState);
  renderInteriors(root, state, data, setState);
  renderWheels(root, state, data, setState);
  renderAccessories(root, state, data, setState);
}

function renderHeader(root, data) {
  const nameEl = root.querySelector('[data-cfg-model-name]');
  const priceEl = root.querySelector('[data-cfg-starting-price]');
  if (nameEl) nameEl.textContent = data.model.model_name;
  if (priceEl) priceEl.textContent = SHOW_PRICES ? 'от ' + formatPrice(data.model.starting_price) + ' EUR' : '';
}

// Headings for the variant list when a model mixes power types (see renderVariants).
const POWER_TYPE_LABELS = {
  BEV: { title: 'Електрически', tag: 'BEV', note: 'Изцяло електрическо задвижване' },
  REEV: { title: 'Електрически с удължен пробег', tag: 'REEV', note: 'Електромотор + бензинов генератор' },
};

function renderVariants(root, state, data, setState) {
  const container = root.querySelector('[data-cfg-cards]');
  if (!container) return;
  const template = container.querySelector('[data-cfg-variant-card]');
  if (!template) return;

  // Group cards by power type (Sheet column `power_type`: BEV / REEV) when a model
  // mixes them — L03 has four electric versions and one range extender (PowerX).
  // Models with a blank or single power type render a flat list as before.
  const groupTemplate = container.querySelector('[data-cfg-variant-group]');
  const powerTypes = [];
  data.variants.forEach(function(v) {
    var t = String(v.power_type || '').trim().toUpperCase();
    if (t && powerTypes.indexOf(t) === -1) powerTypes.push(t);
  });
  const groupCards = !!groupTemplate && powerTypes.length > 1;
  var lastPowerType = null;

  container.innerHTML = '';

  data.variants.forEach((variant) => {
    if (groupCards) {
      var powerType = String(variant.power_type || '').trim().toUpperCase();
      if (powerType !== lastPowerType) {
        var label = POWER_TYPE_LABELS[powerType] || { title: powerType, tag: '', note: '' };
        var group = groupTemplate.cloneNode(true);
        group.setAttribute('data-cfg-variant-group', powerType.toLowerCase());
        var groupTitle = group.querySelector('[data-cfg-group-title]');
        var groupNote = group.querySelector('[data-cfg-group-note]');
        var groupTag = group.querySelector('[data-cfg-group-tag]');
        if (groupTitle) {
          // The title holds a text node followed by the tag span — replace only the text.
          var titleText = Array.prototype.find.call(groupTitle.childNodes, function(n) { return n.nodeType === 3; });
          if (titleText) titleText.nodeValue = label.title;
          else groupTitle.insertBefore(document.createTextNode(label.title), groupTitle.firstChild);
        }
        if (groupTag) {
          groupTag.textContent = label.tag;
          groupTag.hidden = !label.tag;
          // Webflow combo class per type: configurator__group-tag--bev / --reev
          groupTag.classList.add('configurator__group-tag--' + powerType.toLowerCase());
        }
        if (groupNote) {
          groupNote.textContent = label.note;
          groupNote.hidden = !label.note;
        }
        container.appendChild(group);
        lastPowerType = powerType;
      }
    }

    const card = template.cloneNode(true);
    card.setAttribute('data-cfg-variant-card', variant.variant_code);

    const name = card.querySelector('[data-cfg-variant-name]');
    if (name) name.textContent = variant.variant_name;

    const delivery = card.querySelector('[data-cfg-variant-delivery]');
    if (delivery) delivery.textContent = resolveDeliveryTime(variant.delivery_time);

    const specs = card.querySelector('[data-cfg-variant-specs]');
    if (specs && variant.energy_consumption) {
      // CO₂ comes from the Sheet — range extenders are not 0 g/km and have no CO₂ class A.
      // Rows without the columns (G9/G6/P7+) fall back to the BEV values.
      var co2 = (variant.co2_emissions === '' || variant.co2_emissions == null) ? 0 : Number(variant.co2_emissions);
      var co2Class = variant.co2_class;
      // Blank column (G9/G6/P7+) → a zero-emission car is always class A; a range
      // extender emits, so its class must be stated in the Sheet or stays out.
      if (co2Class === undefined || co2Class === '') co2Class = co2 === 0 ? 'A' : '';
      var usage = variant.energy_consumption.replace('km', 'км');
      if (variant.fuel_consumption) {
        usage += ' + ' + String(variant.fuel_consumption).replace('l/100km', 'л/100 км');
      }
      var line = 'Разход на енергия ' + usage + ', CO₂ емисии: ' + co2 + ' г/км';
      if (co2Class) line += ', CO₂ клас: ' + co2Class;
      specs.textContent = line + ' (Комбинирани стойности съгласно WLTP.)';
    }

    const price = card.querySelector('[data-cfg-variant-price]');
    if (price) price.textContent = SHOW_PRICES ? formatPrice(variant.price) + ' EUR' : '';

    // "Show more" opens drawer with full specs
    const expandBtn = card.querySelector('[data-cfg-variant-expand]');
    if (expandBtn) {
      expandBtn.textContent = 'Виж още';
      expandBtn.setAttribute('data-drawer-target', 'specs-' + variant.variant_code);
    }

    if (variant.variant_code === state.selectedVariant?.variant_code) {
      card.setAttribute('data-cfg-active', '');
    }

    card.addEventListener('click', function(e) {
      if (e.target.closest('[data-cfg-variant-expand]')) return;
      var prevVariant = state.selectedVariant?.variant_code;
      if (prevVariant === variant.variant_code) return;

      // Check if current selections survive the variant switch
      var newColors = getOptionsForVariant(data.colors, variant.variant_code);
      var newInteriors = getOptionsForVariant(data.interiors, variant.variant_code);
      var newWheels = getOptionsForVariant(data.wheels, variant.variant_code);

      var colorSurvives = newColors.some(function(c) { return c.color_code === state.selectedColor?.color_code; });
      var interiorSurvives = newInteriors.some(function(i) { return i.interior_code === state.selectedInterior?.interior_code; });
      var wheelSurvives = newWheels.some(function(w) { return w.wheel_code === state.selectedWheels?.wheel_code; });

      // Skip confirmation if the category either survives or has only one option (no user choice lost)
      var colorNeedsConfirm = !colorSurvives && newColors.length > 1;
      var interiorNeedsConfirm = !interiorSurvives && newInteriors.length > 1;
      var wheelNeedsConfirm = !wheelSurvives && newWheels.length > 1;
      var selectionsChange = colorNeedsConfirm || interiorNeedsConfirm || wheelNeedsConfirm;

      function applyVariantChange() {
        state.selectedVariant = variant;

        state.selectedColor = (colorSurvives && newColors.find(function(c) { return c.color_code === state.selectedColor?.color_code; }))
          || newColors.find(function(c) { return c.is_default; }) || newColors[0];

        state.selectedInterior = (interiorSurvives && newInteriors.find(function(i) { return i.interior_code === state.selectedInterior?.interior_code; }))
          || newInteriors.find(function(i) { return i.is_default; }) || newInteriors[0];

        var newDefault = newWheels.find(function(w) { return w.is_default; }) || null;
        if (wheelSurvives && state.selectedWheels) {
          var carried = newWheels.find(function(w) { return w.wheel_code === state.selectedWheels.wheel_code; });
          // Only carry over if the wheel is default in the new variant
          state.selectedWheels = (carried && carried.is_default) ? carried : newDefault;
        } else {
          state.selectedWheels = newDefault;
        }

        // Clear accessories that don't exist in the new variant
        var hadBlackEdition = state.selectedAccessories.includes('black-edition');
        var newAccessories = getOptionsForVariant(data.accessories, variant.variant_code)
          .filter(function(a) { return !HIDDEN_ACCESSORIES.includes(a.accessory_code); });
        var newAccCodes = newAccessories.map(function(a) { return a.accessory_code; });
        state.selectedAccessories = state.selectedAccessories.filter(function(code) {
          return newAccCodes.includes(code);
        });

        // Black Edition dropped by the switch → restore the color picked before it
        if (hadBlackEdition && !state.selectedAccessories.includes('black-edition')) {
          var savedC = state._preBlackEditionColor;
          var restoredC = savedC && newColors.find(function(c) { return c.color_code === savedC.color_code; });
          if (restoredC) state.selectedColor = restoredC;
          state._preBlackEditionColor = null;
        }

        renderColors(root, state, data, setState);
        renderInteriors(root, state, data, setState);
        renderWheels(root, state, data, setState);
        renderAccessories(root, state, data, setState);

        state.galleryMode = 'exterior';
        updateGallery(root, state);
        updatePrice(root, state);
        updateActiveStates(root, state);
      }

      // Confirmation dialog temporarily disabled
      applyVariantChange();
    });

    container.appendChild(card);
  });
}

function renderColors(root, state, data, setState) {
  const container = root.querySelector('[data-cfg-swatches]');
  if (!container) return;
  const template = container.querySelector('[data-cfg-swatch]') || container.lastElementChild;
  if (!template) return;

  const colors = getOptionsForVariant(data.colors, state.selectedVariant?.variant_code);
  container.innerHTML = '';

  // Black Edition defines the exterior color — lock the picker while active
  var beLocked = state.selectedAccessories.includes('black-edition');
  if (beLocked) container.setAttribute('data-cfg-colors-locked', '');
  else container.removeAttribute('data-cfg-colors-locked');

  colors.forEach((color) => {
    const el = template.cloneNode(true);
    el.setAttribute('data-cfg-swatch', color.color_code);

    const dot = el.querySelector('[data-cfg-swatch-dot]') || el.querySelector('.configurator__swatch-dot');
    if (dot) {
      if (color.swatch_image) {
        dot.style.backgroundImage = 'url(' + color.swatch_image + ')';
        dot.style.backgroundSize = 'cover';
        dot.style.backgroundPosition = 'center';
      } else {
        dot.style.backgroundColor = color.color_hex;
      }
    }

    const name = el.querySelector('[data-cfg-swatch-name]');
    if (name) name.textContent = color.color_name;

    const price = el.querySelector('[data-cfg-swatch-price]');
    if (price) price.textContent = SHOW_PRICES && color.price > 0 ? '+' + formatPrice(color.price) + ' EUR' : '';

    if (!beLocked && color.color_code === state.selectedColor?.color_code) {
      el.setAttribute('data-color-active', '');
    } else {
      el.removeAttribute('data-color-active');
    }

    el.addEventListener('click', () => {
      if (state.selectedAccessories.includes('black-edition')) return; // color fixed by Black Edition
      setState({ selectedColor: color }, 'color');
    });

    container.appendChild(el);
  });
}

function renderInteriors(root, state, data, setState) {
  const container = root.querySelector('[data-cfg-interior-options]');
  if (!container) return;
  const template = container.querySelector('[data-cfg-interior-option]') || container.lastElementChild;
  if (!template) return;

  const interiors = getOptionsForVariant(data.interiors, state.selectedVariant?.variant_code);
  container.innerHTML = '';

  interiors.forEach((interior) => {
    const el = template.cloneNode(true);
    el.setAttribute('data-cfg-interior-option', interior.interior_code);

    const thumb = el.querySelector('.configurator__interior-thumb');
    if (thumb && interior.image_thumb) thumb.src = interior.image_thumb;

    const name = el.querySelector('[data-cfg-interior-name]');
    if (name) name.textContent = interior.interior_name;

    if (interior.interior_code === state.selectedInterior?.interior_code) {
      el.setAttribute('data-cfg-active', '');
    }

    el.addEventListener('click', () => {
      setState({ selectedInterior: interior }, 'interior');
    });

    container.appendChild(el);
  });
}

function renderWheels(root, state, data, setState) {
  const step = root.querySelector('[data-cfg-step="wheels"]');
  const container = root.querySelector('[data-cfg-wheel-options]');
  if (!container) return;
  const template = container.querySelector('[data-cfg-wheel-option]') || container.lastElementChild;
  if (!template) return;

  var allWheels = getOptionsForVariant(data.wheels, state.selectedVariant?.variant_code);
  var hasBlackEdition = state.selectedAccessories.includes('black-edition');
  const wheels = hasBlackEdition
    ? allWheels.filter(function(w) { return /black-edition/.test(w.wheel_code); })
    : allWheels.filter(function(w) { return !/black-edition/.test(w.wheel_code); });

  // Hide step if no options; show and auto-select if only one
  if (step && wheels.length === 0) {
    step.style.display = 'none';
    return;
  } else if (step) {
    step.style.display = '';
  }

  // Clean template: strip any stale active state before cloning
  template.removeAttribute('data-cfg-active');

  container.innerHTML = '';

  wheels.forEach((wheel) => {
    const el = template.cloneNode(true);
    el.setAttribute('data-cfg-wheel-option', wheel.wheel_code);
    el.removeAttribute('data-cfg-active');

    const thumb = el.querySelector('.configurator__wheel-thumb');
    if (thumb && wheel.image_thumb) {
      thumb.src = wheel.image_thumb;
      thumb.style.objectFit = 'contain';
    }

    const name = el.querySelector('[data-cfg-wheel-name]');
    if (name) name.textContent = wheel.wheel_name;

    const price = el.querySelector('[data-cfg-wheel-price]');
    if (price) price.textContent = SHOW_PRICES && wheel.price > 0 ? '+' + formatPrice(wheel.price) + ' EUR' : '';

    if (wheel.wheel_code === state.selectedWheels?.wheel_code) {
      el.setAttribute('data-cfg-active', '');
    }

    el.addEventListener('click', () => {
      if (state.selectedWheels?.wheel_code === wheel.wheel_code) {
        // Don't deselect wheels tied to an active accessory package
        if (/black-edition/.test(wheel.wheel_code) && state.selectedAccessories.includes('black-edition')) return;
        if (!wheel.is_default) setState({ selectedWheels: null }, 'wheels');
      } else {
        setState({ selectedWheels: wheel }, 'wheels');
      }
    });

    container.appendChild(el);
  });
}

function renderAccessories(root, state, data, setState) {
  // Rename section title to "Optional"
  var accStep = root.querySelector('[data-cfg-step="accessories"]');
  if (accStep) {
    var stepTitle = accStep.querySelector('.configurator__step-title');
    if (stepTitle) {
      // Preserve accordion icon if present
      var icon = stepTitle.querySelector('.configurator__accordion-icon');
      stepTitle.textContent = 'Опционално оборудване';
      if (icon) stepTitle.appendChild(icon);
    }
  }

  const container = root.querySelector('[data-cfg-accessories]');
  if (!container) return;
  const template = container.querySelector('[data-cfg-accessory]') || container.lastElementChild;
  if (!template) return;

  const accessories = getOptionsForVariant(data.accessories, state.selectedVariant?.variant_code)
    .filter((acc) => !HIDDEN_ACCESSORIES.includes(acc.accessory_code));
  container.innerHTML = '';

  accessories.forEach((acc) => {
    const el = template.cloneNode(true);
    el.setAttribute('data-cfg-accessory', acc.accessory_code);

    const img = el.querySelector('.configurator__accessory-img');
    if (img && acc.image) img.src = acc.image;

    const name = el.querySelector('[data-cfg-accessory-name]');
    if (name) name.textContent = acc.accessory_name;

    const price = el.querySelector('[data-cfg-accessory-price]');
    if (price) price.textContent = SHOW_PRICES ? formatPrice(acc.price) + ' EUR' : '';

    // Render description as bullet list
    const desc = el.querySelector('[data-cfg-accessory-desc]');
    if (desc) {
      if (acc.description) {
        var bullets = acc.description.split('|').filter(function(line) { return line.trim(); });
        if (bullets.length > 1) {
          desc.innerHTML = '<ul class="configurator__accessory-bullets">' +
            bullets.map(function(b) { return '<li>' + b.trim() + '</li>'; }).join('') +
            '</ul>';
        } else {
          desc.textContent = acc.description;
        }
      } else {
        desc.textContent = '';
      }
    }

    const toggle = el.querySelector('[data-cfg-accessory-toggle]');
    const isActive = state.selectedAccessories.includes(acc.accessory_code);
    if (toggle) {
      toggle.textContent = isActive ? 'Премахни' : 'Добави';
      if (isActive) el.setAttribute('data-cfg-active', '');
    }

    if (toggle) {
      toggle.addEventListener('click', (e) => {
        e.preventDefault(); // anchor href="#" would scroll page to top (BG_R2_005)
        e.stopPropagation();
        const list = [...state.selectedAccessories];
        const idx = list.indexOf(acc.accessory_code);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(acc.accessory_code);

        // Black Edition: auto-select/revert wheels + lock color when toggled
        // (package defines the color — no separate color choice/surcharge)
        if (acc.accessory_code === 'black-edition') {
          var bAllWheels = getOptionsForVariant(data.wheels, state.selectedVariant?.variant_code);
          var bColors = getOptionsForVariant(data.colors, state.selectedVariant?.variant_code);
          if (list.includes('black-edition')) {
            var beWheel = bAllWheels.find(function(w) { return /black-edition/.test(w.wheel_code); });
            // Remember current pick, reset to the included default so no color surcharge applies
            state._preBlackEditionColor = state.selectedColor;
            var defColor = bColors.find(function(c) { return c.is_default; }) || bColors[0];
            setState({ selectedAccessories: list, selectedWheels: beWheel || state.selectedWheels, selectedColor: defColor || state.selectedColor }, 'accessories');
          } else {
            var stdWheel = bAllWheels.find(function(w) { return w.is_default; });
            var savedColor = state._preBlackEditionColor;
            var restoredColor = (savedColor && bColors.find(function(c) { return c.color_code === savedColor.color_code; })) || state.selectedColor;
            state._preBlackEditionColor = null;
            setState({ selectedAccessories: list, selectedWheels: stdWheel || null, selectedColor: restoredColor }, 'accessories');
          }
          renderWheels(root, state, data, setState);
          renderColors(root, state, data, setState);
          state.galleryMode = 'exterior';
          updateGallery(root, state);
          return;
        }

        setState({ selectedAccessories: list }, 'accessories');
      });
    }

    container.appendChild(el);
  });
}

// ---- State change handler ----

function handleStateChange(root, state, changeType) {
  updatePrice(root, state);
  updateActiveStates(root, state);

  if (changeType === 'color' || changeType === 'variant' || changeType === 'wheels') {
    state.galleryMode = 'exterior';
    updateGallery(root, state);
  }

  if (changeType === 'interior') {
    state.galleryMode = 'interior';
    updateGallery(root, state);
  }

  if (changeType === 'init') {
    state.galleryMode = 'exterior';
    updateGallery(root, state);
  }

  if (changeType === 'accessories') {
    updateAccessoryToggles(root, state);
  }
}

function bindAccordions(root) {
  var steps = root.querySelectorAll('[data-cfg-step]');
  steps.forEach(function(step) {
    var title = step.querySelector('.configurator__step-title');
    if (!title) return;

    // Add toggle icon
    var icon = document.createElement('span');
    icon.className = 'configurator__accordion-icon';
    title.appendChild(icon);
    title.style.cursor = 'pointer';

    // All sections start open (no data-cfg-closed attribute)

    title.addEventListener('click', function() {
      var isClosed = step.hasAttribute('data-cfg-closed');
      if (isClosed) {
        step.removeAttribute('data-cfg-closed');
      } else {
        step.setAttribute('data-cfg-closed', '');
      }
    });
  });
}

function updatePrice(root, state) {
  const { totalEur, totalBgn } = calculateTotal(state);
  const eurEl = root.querySelector('[data-cfg-total-eur]');
  const bgnEl = root.querySelector('[data-cfg-total-bgn]');
  if (eurEl) eurEl.textContent = SHOW_PRICES ? formatPrice(totalEur) + ' EUR' : '';
  if (bgnEl) bgnEl.textContent = SHOW_PRICES ? formatPrice(totalBgn) + ' лв.' : '';
}

function updateActiveStates(root, state) {
  // Variant cards
  root.querySelectorAll('[data-cfg-variant-card]').forEach((card) => {
    const code = card.getAttribute('data-cfg-variant-card');
    if (code === state.selectedVariant?.variant_code) card.setAttribute('data-cfg-active', '');
    else card.removeAttribute('data-cfg-active');
  });

  // Color swatches (none marked active while Black Edition defines the color)
  var beColorLock = state.selectedAccessories.includes('black-edition');
  root.querySelectorAll('[data-cfg-swatch]').forEach((sw) => {
    const code = sw.getAttribute('data-cfg-swatch');
    if (!beColorLock && code === state.selectedColor?.color_code) sw.setAttribute('data-color-active', '');
    else sw.removeAttribute('data-color-active');
  });

  // Interior options
  root.querySelectorAll('[data-cfg-interior-option]').forEach((opt) => {
    const code = opt.getAttribute('data-cfg-interior-option');
    if (code === state.selectedInterior?.interior_code) opt.setAttribute('data-cfg-active', '');
    else opt.removeAttribute('data-cfg-active');
  });

  // Wheel options
  root.querySelectorAll('[data-cfg-wheel-option]').forEach((opt) => {
    const code = opt.getAttribute('data-cfg-wheel-option');
    if (code === state.selectedWheels?.wheel_code) opt.setAttribute('data-cfg-active', '');
    else opt.removeAttribute('data-cfg-active');
  });
}

// ---- Configuration confirm dialog ----

function showConfigConfirm(root, onApply) {
  var dialog = document.querySelector('[data-cfg-confirm]');
  if (!dialog) { onApply(); return; } // No dialog in DOM — apply immediately

  dialog.setAttribute('data-cfg-confirm', 'active');

  var applyBtn = dialog.querySelector('[data-cfg-confirm-apply]');
  var cancelBtn = dialog.querySelector('[data-cfg-confirm-cancel]');
  var backdrop = dialog.querySelector('[data-cfg-confirm-backdrop]');

  function close(e) {
    if (e && e.preventDefault) e.preventDefault(); // anchor href="#" (BG_R2_005)
    dialog.setAttribute('data-cfg-confirm', 'not-active');
    cleanup();
  }

  function apply(e) {
    if (e && e.preventDefault) e.preventDefault(); // anchor href="#" (BG_R2_005)
    close();
    onApply();
  }

  function onEscape(e) {
    if (e.key === 'Escape') close();
  }

  function cleanup() {
    if (applyBtn) applyBtn.removeEventListener('click', apply);
    if (cancelBtn) cancelBtn.removeEventListener('click', close);
    if (backdrop) backdrop.removeEventListener('click', close);
    document.removeEventListener('keydown', onEscape);
  }

  if (applyBtn) applyBtn.addEventListener('click', apply);
  if (cancelBtn) cancelBtn.addEventListener('click', close);
  if (backdrop) backdrop.addEventListener('click', close);
  document.addEventListener('keydown', onEscape);
}

function updateGallery(root, state) {
  var mainImg = root.querySelector('.configurator__gallery-img');
  if (!mainImg) return;

  var url = '';
  if (state.galleryMode === 'interior') {
    // Show interior panorama
    var interior = state.selectedInterior;
    url = (interior && (interior.image_full || interior.image_thumb)) || '';
  } else {
    // Black Edition selected — show dedicated gallery image (separate from accessory thumbnail)
    var beGallery = {
      g9: 'https://cdn.prod.website-files.com/6a041f81e8910a5a1669594c/6a3bdbe168c02486c7b836f3_g9-black-edition-MAIN.avif',
      g6: 'https://cdn.prod.website-files.com/6a041f81e8910a5a1669594c/6a3bdbe785f5872a728efd2d_g6-black-edition-main.avif'
    };
    if (state.selectedAccessories.includes('black-edition') && state.data) {
      var slug = state.data.model.model_slug;
      // Newer models (L03) carry the Black Edition render on the accessory row itself,
      // so no hardcoded entry is needed — fall back to it.
      var beAcc = (state.data.accessories || []).find(function(a) { return a.accessory_code === 'black-edition'; });
      url = beGallery[slug] || (beAcc && beAcc.image) || '';
    }
    // Normal: show exterior car render — pick alternate wheel image if larger wheels selected
    if (!url) {
      var color = state.selectedColor;
      var wCode = (state.selectedWheels && state.selectedWheels.wheel_code) || '';
      var isLargeWheel = /2[01]/.test(wCode);
      if (isLargeWheel && color && color.image_front_21) {
        url = color.image_front_21;
      } else {
        url = (color && color.image_front) || '';
      }
    }
  }

  if (!url) return;

  var currentSrc = mainImg.getAttribute('src') || '';
  if (currentSrc !== url) {
    gsap.to(mainImg, {
      autoAlpha: 0,
      duration: 0.15,
      onComplete: function() {
        mainImg.onload = function() { gsap.to(mainImg, { autoAlpha: 1, duration: 0.3 }); };
        mainImg.onerror = function() { gsap.set(mainImg, { autoAlpha: 0 }); };
        mainImg.src = url;
      }
    });
  } else {
    gsap.set(mainImg, { autoAlpha: 1 });
  }
}



function updateAccessoryToggles(root, state) {
  root.querySelectorAll('[data-cfg-accessory]').forEach((el) => {
    const code = el.getAttribute('data-cfg-accessory');
    const isActive = state.selectedAccessories.includes(code);
    const toggle = el.querySelector('[data-cfg-accessory-toggle]');
    if (toggle) toggle.textContent = isActive ? 'Премахни' : 'Добави';
    if (isActive) el.setAttribute('data-cfg-active', '');
    else el.removeAttribute('data-cfg-active');
  });
}

// ---- Summary navigation ----

function bindContinueBtn(root, state) {
  const btn = root.querySelector('[data-cfg-continue]');
  if (!btn) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      model: state.data.model.model_slug,
      variant: state.selectedVariant?.variant_code || '',
      color: state.selectedColor?.color_code || '',
      interior: state.selectedInterior?.interior_code || '',
      wheels: state.selectedWheels?.wheel_code || '',
      accessories: state.selectedAccessories.join(','),
    });

    sessionStorage.setItem('xpeng-cfg', JSON.stringify({
      model: state.data.model,
      selectedVariant: state.selectedVariant,
      selectedColor: state.selectedColor,
      selectedInterior: state.selectedInterior,
      selectedWheels: state.selectedWheels,
      // Scoped to the variant like the accessories step itself — an accessory may exist as one row per
      // variant (L03 Black Edition did, on both Ultras, until 2026-11-02), and the summary lists whatever is handed over here.
      selectedAccessories: getOptionsForVariant(state.data.accessories, state.selectedVariant?.variant_code).filter((a) =>
        state.selectedAccessories.includes(a.accessory_code)
      ),
      totals: calculateTotal(state),
    }));

    window.location.href = sitePath('/configurator/summary') + '?' + params.toString();
  });
}


// ---- Summary page ----

function initSummaryPage() {
  var root = document.querySelector('[data-cfg-summary]');
  if (!root) return;

  var stored = sessionStorage.getItem('xpeng-cfg');
  var config = null;

  if (stored) {
    try { config = JSON.parse(stored); } catch (e) { /* fall through */ }
  }

  if (config) {
    renderSummary(root, config);
  } else {
    // Reconstruct from URL params + API
    var params = new URLSearchParams(window.location.search);
    var modelSlug = params.get('model');
    if (!modelSlug) return;

    fetchModelData(modelSlug).then(function(data) {
      if (!data) return;
      config = reconstructConfig(data, params);
      sessionStorage.setItem('xpeng-cfg', JSON.stringify(config));
      renderSummary(root, config);
    });
  }
}

function reconstructConfig(data, params) {
  var variantCode = params.get('variant');
  var colorCode = params.get('color');
  var interiorCode = params.get('interior');
  var wheelCode = params.get('wheels');
  var accCodes = (params.get('accessories') || '').split(',').filter(Boolean);

  var variant = data.variants.find(function(v) { return v.variant_code === variantCode; }) || data.variants[0];
  var colors = getOptionsForVariant(data.colors, variant.variant_code);
  var interiors = getOptionsForVariant(data.interiors, variant.variant_code);
  var wheels = getOptionsForVariant(data.wheels, variant.variant_code);

  var color = colors.find(function(c) { return c.color_code === colorCode; }) || colors[0];
  var interior = interiors.find(function(i) { return i.interior_code === interiorCode; }) || interiors[0];
  var selectedWheels = wheels.find(function(w) { return w.wheel_code === wheelCode; }) || wheels[0];
  // Variant-scoped like the configurator itself: an accessory that exists as separate rows per variant
  // (L03 Black Edition on both Ultras until 2026-11-02) must resolve to one item, not one per row.
  var accessories = getOptionsForVariant(data.accessories, variant.variant_code).filter(function(a) { return accCodes.includes(a.accessory_code); });

  // Black Edition includes the color — no separate color surcharge
  var hasBE = accessories.some(function(a) { return a.accessory_code === 'black-edition'; });
  var totalEur = (variant.price || 0) + (hasBE ? 0 : (color.price || 0)) + (interior.price || 0) + (selectedWheels.price || 0);
  accessories.forEach(function(a) { totalEur += a.price || 0; });

  return {
    model: data.model,
    selectedVariant: variant,
    selectedColor: color,
    selectedInterior: interior,
    selectedWheels: selectedWheels,
    selectedAccessories: accessories,
    totals: { totalEur: totalEur, totalBgn: Math.round(totalEur * EUR_TO_BGN) }
  };
}

function renderSummary(root, config) {
  // Heading
  var heading = root.querySelector('[data-summary-heading]');
  if (heading) heading.textContent = 'Вашият ' + (config.model.model_name || '');

  var hasBlackEdition = config.selectedAccessories.some(function(a) { return a.accessory_code === 'black-edition'; });

  // Car image — Black Edition hero or color-based render
  var carImg = root.querySelector('[data-summary-car-image]');
  if (carImg) {
    var beGallery = {
      g9: 'https://cdn.prod.website-files.com/6a041f81e8910a5a1669594c/6a3bdbe168c02486c7b836f3_g9-black-edition-MAIN.avif',
      g6: 'https://cdn.prod.website-files.com/6a041f81e8910a5a1669594c/6a3bdbe785f5872a728efd2d_g6-black-edition-main.avif'
    };
    var slug = config.model.model_slug;
    var url = '';
    if (hasBlackEdition) {
      // Newer models (L03) carry the Black Edition render on the accessory row itself,
      // so no hardcoded entry is needed — fall back to it.
      var beAcc = config.selectedAccessories.find(function(a) { return a.accessory_code === 'black-edition'; });
      url = beGallery[slug] || (beAcc && beAcc.image) || '';
    }
    if (!url && config.selectedColor) {
      var wCode = (config.selectedWheels && config.selectedWheels.wheel_code) || '';
      var isLargeWheel = /2[01]/.test(wCode);
      url = (isLargeWheel && config.selectedColor.image_front_21) || config.selectedColor.image_front || '';
    }
    if (url) carImg.src = url;
  }

  // Variant line item
  setLineItem(root, 'variant', config.selectedVariant.variant_name, SHOW_PRICES ? formatPrice(config.selectedVariant.price) + ' EUR' : '');

  // Color line item + swatch — hidden entirely for Black Edition (color is part of the package)
  var colorItem = root.querySelector('[data-summary-item="color"]');
  if (hasBlackEdition) {
    if (colorItem) colorItem.style.display = 'none';
  } else {
    if (colorItem) colorItem.style.display = '';
    var colorPrice = SHOW_PRICES && config.selectedColor.price > 0 ? '+' + formatPrice(config.selectedColor.price) + ' EUR' : '';
    setLineItem(root, 'color', config.selectedColor.color_name, colorPrice);
    var swatch = root.querySelector('[data-summary-color-swatch]');
    if (swatch) {
      if (config.selectedColor.swatch_image) {
        swatch.style.backgroundImage = 'url(' + config.selectedColor.swatch_image + ')';
        swatch.style.backgroundSize = 'cover';
        swatch.style.backgroundPosition = 'center';
      } else {
        swatch.style.backgroundColor = config.selectedColor.color_hex;
      }
    }
  }

  // Interior line item
  var interiorPrice = SHOW_PRICES && config.selectedInterior.price > 0 ? '+' + formatPrice(config.selectedInterior.price) + ' EUR' : '';
  setLineItem(root, 'interior', config.selectedInterior.interior_name, interiorPrice);
  setLineThumb(root, 'interior', config.selectedInterior.image_thumb);

  // Wheels line item — hide row when no wheels selected
  var wheelsItem = root.querySelector('[data-summary-item="wheels"]');
  if (config.selectedWheels) {
    if (wheelsItem) wheelsItem.style.display = '';
    var wheelsPrice = SHOW_PRICES && config.selectedWheels.price > 0 ? '+' + formatPrice(config.selectedWheels.price) + ' EUR' : '';
    setLineItem(root, 'wheels', config.selectedWheels.wheel_name, wheelsPrice);
    setLineThumb(root, 'wheels', config.selectedWheels.image_thumb);
  } else {
    if (wheelsItem) wheelsItem.style.display = 'none';
  }

  // Accessories — clone template for each selected accessory
  var accTemplate = root.querySelector('[data-summary-item="accessory"]');
  if (accTemplate) {
    var accContainer = accTemplate.parentElement;
    if (config.selectedAccessories.length === 0) {
      accTemplate.style.display = 'none';
    } else {
      accTemplate.style.display = 'none';
      config.selectedAccessories.forEach(function(acc) {
        var el = accTemplate.cloneNode(true);
        el.style.display = '';
        var label = el.querySelector('[data-summary-item-label]');
        if (label) label.textContent = acc.accessory_name;
        var price = el.querySelector('[data-summary-item-price]');
        if (price) price.textContent = SHOW_PRICES ? '+' + formatPrice(acc.price) + ' EUR' : '';
        var thumb = el.querySelector('.summary__item-thumb') || el.querySelector('[data-summary-item-thumb]') || el.querySelector('img');
        if (thumb && acc.image) thumb.src = acc.image;
        accContainer.appendChild(el);
      });
    }
  }

  // Totals
  var totalEur = root.querySelector('[data-summary-total-eur]');
  if (totalEur) totalEur.textContent = SHOW_PRICES ? formatPrice(config.totals.totalEur) + ' EUR' : '';
  var totalBgn = root.querySelector('[data-summary-total-bgn]');
  if (totalBgn) totalBgn.textContent = SHOW_PRICES ? formatPrice(config.totals.totalBgn) + ' лв.' : '';

  // Test drive link
  var tdLink = root.querySelector('[data-summary-test-drive]');
  if (tdLink) tdLink.href = sitePath('/test-drive') + '?model=' + (config.model.model_slug || '');

  // Pre-order button — disabled until Stripe is set up
  var preorderBtn = root.querySelector('[data-summary-preorder]');
  if (preorderBtn) {
    preorderBtn.disabled = true;
    preorderBtn.style.opacity = '0.5';
    preorderBtn.style.cursor = 'not-allowed';
  }

  // Fade in
  root.classList.add('is-loaded');
}

function setLineItem(root, type, label, price) {
  var item = root.querySelector('[data-summary-item="' + type + '"]');
  if (!item) return;
  var labelEl = item.querySelector('[data-summary-item-label]');
  if (labelEl) labelEl.textContent = label;
  var priceEl = item.querySelector('[data-summary-item-price]');
  if (priceEl) priceEl.textContent = price;
}

function setLineThumb(root, type, src) {
  if (!src) return;
  var item = root.querySelector('[data-summary-item="' + type + '"]');
  if (!item) return;
  var thumb = item.querySelector('.summary__item-thumb') || item.querySelector('[data-summary-item-thumb]') || item.querySelector('img');
  if (thumb) thumb.src = src;
}

// ---- Test drive page ----

function initTestDrivePage() {
  var root = document.querySelector('[data-test-drive]');
  if (!root) return;

  // Map configurator slugs to Webflow radio values
  var slugToValue = { 'g9': 'G9', 'g6': 'G6', 'p7-plus': 'P7+', 'l03': 'L03' };
  var radios = root.querySelectorAll('input[name="Choose-a-model"]');

  /* Dealer select (values = dealership names, the routing key shared with FIND_US_STORES and the
     Apps Script DEALERS map). Find Us links arrive with ?dealer=<store id>. */
  var dealerSelect = root.querySelector('[data-test-drive-dealer]');
  var dealerIdToName = { 'sofia': 'XPENG София', 'plovdiv': 'XPENG Пловдив', 'varna': 'XPENG Варна' };
  /* Demo cars per dealership (radio values). A dealership missing from the map offers every model.
     Plovdiv has no L03 yet (BAI, 2026-11-09); Varna opened with G6 and G9 only (BAI, 2026-11-12).
     Add the model to the list (or drop the entry) once the dealership gets the car. */
  var dealerModels = {
    'XPENG Пловдив': ['G9', 'G6', 'P7+'],
    'XPENG Варна': ['G9', 'G6']
  };

  function selectModel(slug) {
    var value = slugToValue[slug];
    if (!value) return;
    radios.forEach(function(radio) {
      var radioVisual = radio.parentElement.querySelector('.w-radio-input');
      if (radio.value === value) {
        radio.checked = true;
        if (radioVisual) radioVisual.classList.add('w--redirected-checked');
      } else {
        radio.checked = false;
        if (radioVisual) radioVisual.classList.remove('w--redirected-checked');
      }
    });
    syncDealers();
  }

  /* Hide the dealerships that cannot offer the selected model. The select stays enabled so the
     field is still submitted (a disabled select would reach the Apps Script without a dealer). */
  function syncDealers() {
    if (!dealerSelect) return;
    var checked = root.querySelector('input[name="Choose-a-model"]:checked');
    var model = checked ? checked.value : '';
    var available = [];
    Array.prototype.forEach.call(dealerSelect.options, function(opt) {
      if (!opt.value) return;
      var models = dealerModels[opt.value];
      var allowed = !model || !models || models.indexOf(model) !== -1;
      opt.hidden = !allowed;
      opt.disabled = !allowed;
      if (allowed) available.push(opt.value);
    });
    /* A single dealership left is fixed; a choice that no longer offers the model is cleared. */
    if (available.length === 1) dealerSelect.value = available[0];
    else if (dealerSelect.value && available.indexOf(dealerSelect.value) === -1) dealerSelect.value = '';
  }

  radios.forEach(function(radio) { radio.addEventListener('change', syncDealers); });

  // Pre-select from URL params (?model= from configurator/nav, ?dealer= from Find Us) or default to G9
  var params = new URLSearchParams(window.location.search);
  var preselected = params.get('model');
  var dealerParam = params.get('dealer');
  if (dealerSelect && dealerParam && dealerIdToName[dealerParam]) dealerSelect.value = dealerIdToName[dealerParam];
  if (preselected && slugToValue[preselected]) {
    selectModel(preselected);
  } else {
    selectModel('g9');
  }
}

// ---- Product page ----

function initProductPage() {
  try { initColorPicker(); } catch (e) { console.error('colorPicker:', e); }
  try { initSpecsTabs(); } catch (e) { console.error('specsTabs:', e); }
  try { initTabbedCarousel(); } catch (e) { console.error('tabbedCarousel:', e); }
}


/* ============================================================
   10f. CATEGORY SLIDERS (mobile only)
   ============================================================ */

function initCategorySliders() {
  if (window.innerWidth >= 768) return;

  var all = Array.from(document.querySelectorAll('[data-slider-category]'));
  if (all.length < 2) return;

  // Group consecutive sections with the same category
  var groups = [];
  var i = 0;
  while (i < all.length) {
    var cat = all[i].getAttribute('data-slider-category');
    var group = [all[i]];
    var j = i + 1;
    while (j < all.length && all[j].getAttribute('data-slider-category') === cat) {
      group.push(all[j]);
      j++;
    }
    if (group.length >= 2) groups.push(group);
    i = j;
  }

  groups.forEach(buildCategorySlider);
}

function buildCategorySlider(sections) {
  // Create wrapper
  var wrapper = document.createElement('div');
  wrapper.className = 'cat-slider';

  // Create track
  var track = document.createElement('div');
  track.className = 'cat-slider__track';
  wrapper.appendChild(track);

  // Insert wrapper before first section
  sections[0].parentNode.insertBefore(wrapper, sections[0]);

  // Move sections into track as slides
  sections.forEach(function(section) {
    section.classList.add('cat-slider__slide');
    track.appendChild(section);
  });

  // Create dots
  var dots = document.createElement('div');
  dots.className = 'cat-slider__dots';
  sections.forEach(function(_, i) {
    var dot = document.createElement('div');
    dot.className = 'cat-slider__dot';
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', function() { goTo(i); });
    dots.appendChild(dot);
  });
  wrapper.appendChild(dots);

  // Slider state
  var current = 0;

  function goTo(index) {
    if (index < 0 || index >= sections.length) index = current;
    current = index;
    track.style.transform = 'translateX(' + (-current * 100) + '%)';
    var allDots = dots.querySelectorAll('.cat-slider__dot');
    allDots.forEach(function(d, i) {
      d.classList.toggle('is-active', i === current);
    });
  }

  // Touch / swipe with drag follow + velocity
  var startX = 0;
  var moveX = 0;
  var lastX = 0;
  var lastTime = 0;
  var velocityX = 0;
  var dragging = false;
  var locked = false; // true once we commit to horizontal

  wrapper.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    moveX = startX;
    lastX = startX;
    lastTime = Date.now();
    velocityX = 0;
    dragging = true;
    locked = false;
    track.style.transition = 'none';
  }, { passive: true });

  wrapper.addEventListener('touchmove', function(e) {
    if (!dragging) return;
    var x = e.touches[0].clientX;
    var deltaFromStart = x - startX;

    // Lock to horizontal once we move >8px horizontally
    if (!locked && Math.abs(deltaFromStart) > 8) {
      locked = true;
    }

    if (!locked) return;

    // Prevent vertical scroll while swiping horizontally
    e.preventDefault();

    // Track velocity
    var now = Date.now();
    var dt = now - lastTime;
    if (dt > 0) velocityX = (x - lastX) / dt;
    lastX = x;
    lastTime = now;
    moveX = x;

    // Rubber-band at edges
    var pct = deltaFromStart / wrapper.offsetWidth * 100;
    if ((current === 0 && pct > 0) || (current === sections.length - 1 && pct < 0)) {
      pct *= 0.3;
    }
    track.style.transform = 'translateX(' + (-current * 100 + pct) + '%)';
  }, { passive: false });

  wrapper.addEventListener('touchend', function() {
    if (!dragging) return;
    dragging = false;
    track.style.transition = '';
    var delta = moveX - startX;

    // Velocity flick (>0.3 px/ms) or distance (>25% of width)
    var flick = Math.abs(velocityX) > 0.3;
    var far = Math.abs(delta) > wrapper.offsetWidth * 0.25;

    if (flick || far) {
      var dir = (velocityX !== 0) ? (velocityX < 0 ? 1 : -1) : (delta < 0 ? 1 : -1);
      goTo(current + dir);
    } else {
      goTo(current);
    }
  });
}


/* ============================================================
   10g. FIND US (Store Locator)
   ============================================================

   Full-screen Google Maps page with sidebar store list (desktop)
   and bottom drawers (mobile). 1:1 clone of xpeng.com/find-us.

   Data attributes: see header block.
   Docs: docs/find-us-spec.md
   ============================================================ */

/* --- Store data: dealerships supplied by BAI (2026-10-01; Varna 2026-11-12).
   Opening hours are not confirmed yet, so `hours` stays empty and the card
   hides the block. Plovdiv has no street number ("6-ти километър"); its
   coordinates are the dealer group's own map pin for that address. Varna's
   are the OpenStreetMap pin of the showroom at Vladislav Varnenchik 262. --- */
var FIND_US_STORES = [
  {
    id: 'sofia',
    name: 'XPENG София',
    address: 'бул. Царица Йоанна 49, 1324 София',
    city: 'София',
    lat: 42.714454,
    lng: 23.263874,
    phone: '02 80 888',
    email: 'boyko.shatev@gauto.bg',
    coverImage: '',
    services: [
      {
        type: 'experience',
        label: 'Шоурум',
        status: 'open',
        phone: '02 80 888',
        email: 'boyko.shatev@gauto.bg',
        link: '',
        hours: {}
      }
    ]
  },
  {
    id: 'plovdiv',
    name: 'XPENG Пловдив',
    address: 'бул. Пазарджишко шосе, 6-ти километър, Пловдив',
    city: 'Пловдив',
    lat: 42.152329,
    lng: 24.678151,
    phone: '0896 887 943',
    email: 'chavdar.semerdjiev@gauto.bg',
    coverImage: '',
    services: [
      {
        type: 'experience',
        label: 'Шоурум',
        status: 'open',
        phone: '0896 887 943',
        email: 'chavdar.semerdjiev@gauto.bg',
        link: '',
        hours: {}
      }
    ]
  },
  {
    id: 'varna',
    name: 'XPENG Варна',
    address: 'бул. Владислав Варненчик 262, Варна',
    city: 'Варна',
    lat: 43.223110,
    lng: 27.870746,
    phone: '052 808 808',
    phones: ['052 808 808', '0887 000 306'],
    email: 'info@bulauto.com',
    coverImage: '',
    services: [
      {
        type: 'experience',
        label: 'Шоурум',
        status: 'open',
        phone: '052 808 808',
        phones: ['052 808 808', '0887 000 306'],
        email: 'info@bulauto.com',
        link: '',
        hours: {}
      }
    ]
  }
];

var FIND_US_SERVICE_TYPES = [
  { value: 'experience', label: 'Шоурум' },
  { value: 'delivery', label: 'Доставка' },
  { value: 'service', label: 'Сервиз' }
];

var FIND_US_DEFAULT_CENTER = { lat: 42.6977, lng: 23.3219 }; // Sofia
var FIND_US_DEFAULT_ZOOM = 8;

/* --- Marker icon URLs (upload these SVGs to Webflow CDN) --- */
var MARKER_SMALL = 'https://a-cdn.xpeng.com//website/_next/static/media/marker-green-small.357bb4af.svg';
var MARKER_DEFAULT = 'https://a-cdn.xpeng.com//website/_next/static/media/marker-green.f58abdfa.svg';
var MARKER_ACTIVE = 'https://a-cdn.xpeng.com//website/_next/static/media/marker-green-active.44ac9244.svg';
var STORE_COVER_FALLBACK = 'https://a-cdn.xpeng.com/www/public/static/img/store-cover.53b1ff54.jpg';


/* --- Marker icons: webflow-js/public/find-us, served by Cloudflare Pages --- */
var FIND_US_ASSETS = 'https://xpeng-de2.pages.dev/find-us/';
var FIND_US_MARKERS = {
  small: { url: FIND_US_ASSETS + 'marker-small.svg', w: 31, h: 31 },
  normal: { url: FIND_US_ASSETS + 'marker.svg', w: 44, h: 44 },
  active: { url: FIND_US_ASSETS + 'marker-active.svg', w: 74, h: 75 }
};

var FIND_US_DAYS = [
  { key: 'monday', label: 'Понеделник', schema: 'Monday' },
  { key: 'tuesday', label: 'Вторник', schema: 'Tuesday' },
  { key: 'wednesday', label: 'Сряда', schema: 'Wednesday' },
  { key: 'thursday', label: 'Четвъртък', schema: 'Thursday' },
  { key: 'friday', label: 'Петък', schema: 'Friday' },
  { key: 'saturday', label: 'Събота', schema: 'Saturday' },
  { key: 'sunday', label: 'Неделя', schema: 'Sunday' }
];

var FIND_US_TEXT = {
  all: 'Всички',
  comingSoon: ' (Очаквайте скоро)',
  expand: 'Покажи всички',
  collapse: 'Скрий',
  empty: 'Няма намерени обекти в този район.',
  noResult: 'Няма резултати за това търсене.'
};

/* The page is built natively in Webflow: every card, popup and drawer row is a
   Designer element. This module clones those elements as templates, fills them
   with store data and wires the behaviour of xpeng.com/find-us on top. */
function initFindUs() {
  var root = document.querySelector('[data-find-us]');
  if (!root) return;

  var cardTpl = root.querySelector('[data-find-us-store]');
  /* Old page structure (before the Designer rebuild). Remove this branch together
     with initFindUsLegacy once the rebuilt page is published on the live domain. */
  if (!cardTpl) { initFindUsLegacy(); return; }

  function q(sel, ctx) { return (ctx || root).querySelector(sel); }
  function qa(sel, ctx) { return Array.prototype.slice.call((ctx || root).querySelectorAll(sel)); }
  function setField(ctx, name, text) {
    var el = q('[data-find-us-field="' + name + '"]', ctx);
    if (el) el.textContent = text;
    return el;
  }

  /* --- Refs --- */
  var mapEl = q('[data-find-us-map]');
  var seoEl = q('[data-find-us-seo]');
  var loadingEl = q('[data-find-us-loading]');
  var searchInput = q('[data-find-us-search]');
  var listEl = q('[data-find-us-store-list]');
  var emptyEl = q('[data-find-us-empty]');
  var iwEl = q('[data-find-us-iw]');
  var drawerEl = q('[data-find-us-drawer-content]');
  var drawerHandle = q('[data-find-us-drawer-handle]');
  var drawerClose = q('[data-find-us-drawer-close]');
  var mOptionsEl = q('[data-find-us-m-options]');
  var mListEl = q('[data-find-us-m-list]');
  var mEmptyEl = q('[data-find-us-m-empty]');
  var mDetailEl = q('[data-find-us-m-detail]');
  var mDetailScroll = q('[data-find-us-m-detail-scroll]');
  var mButtons = q('[data-find-us-m-buttons]');

  /* --- Templates (taken out of the page, cloned per store) --- */
  cardTpl.remove();
  var iwTpl = iwEl ? iwEl.firstElementChild : null;
  var mOptionTpl = mOptionsEl ? q('[data-find-us-m-option]', mOptionsEl) : null;
  if (mOptionTpl) mOptionTpl.remove();

  /* --- State --- */
  var map = null;
  var overlay = null;
  var markers = {};
  var stores = FIND_US_STORES.slice();
  var filters = { region: '', type: '', keyword: '' };
  var selectedSvc = {};
  var expandedHours = {};
  var activeId = null;
  var iwStore = null;
  var iwSvc = 0;
  var mobileStore = null;
  var drawerMode = 'stores';
  var drawerHeights = { list: 'mid', detail: 'mid' };
  var locationCoords = null;
  var mq = window.matchMedia('(max-width: 991px)');
  var isMobile = mq.matches;

  /* --- Page chrome --- */
  document.body.style.height = '100vh';
  document.body.style.overflow = 'hidden';
  var nav = document.querySelector('[data-menu-wrap]');
  if (nav) nav.classList.add('is--scrolling');


  /* ============================================
     Store helpers
     ============================================ */

  function defaultSvcIndex(store) {
    for (var i = 0; i < store.services.length; i++) {
      if (store.services[i].status === 'open') return i;
    }
    return store.services.length ? 0 : -1;
  }

  function svcIndex(store) {
    var i = selectedSvc[store.id];
    return (i >= 0 && i < store.services.length) ? i : defaultSvcIndex(store);
  }

  function hasHours(svc) {
    return !!svc && !!svc.hours && FIND_US_DAYS.some(function(d) { return svc.hours[d.key]; });
  }

  function todayDay() {
    return FIND_US_DAYS[(new Date().getDay() + 6) % 7];
  }

  /* As on xpeng.com, the button is data-driven: off unless the store opts in with testDrive: true. */
  function hasTestDrive(store) {
    return store.testDrive === true;
  }

  function distanceKm(a, b) {
    var rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad;
    var dLng = (b.lng - a.lng) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }

  function openDirections(store) {
    var url = 'https://www.google.com/maps/dir/?api=1&destination=' + store.lat + ',' + store.lng;
    if (locationCoords) url += '&origin=' + locationCoords.lat + ',' + locationCoords.lng;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function filterStores() {
    var kw = filters.keyword.trim().toLowerCase();
    var kwTight = kw.replace(/\s+/g, '');
    return FIND_US_STORES.filter(function(store) {
      if (filters.region && store.city !== filters.region) return false;
      if (filters.type && !store.services.some(function(s) { return s.type === filters.type; })) return false;
      if (!kw) return true;
      var hay = [store.name, store.address, store.city].join(' ').toLowerCase();
      return hay.indexOf(kw) !== -1 || hay.replace(/\s+/g, '').indexOf(kwTight) !== -1;
    });
  }


  /* ============================================
     Template fillers (shared by card, popup, mobile detail)
     ============================================ */

  function fillLabels(ctx, store, selected, onPick) {
    var wrap = q('[data-find-us-labels]', ctx);
    var tpl = wrap ? q('[data-find-us-label]', wrap) : null;
    if (!tpl) return;
    wrap.innerHTML = '';
    store.services.forEach(function(svc, i) {
      var el = tpl.cloneNode(true);
      var open = svc.status === 'open';
      el.textContent = svc.label + (open ? '' : FIND_US_TEXT.comingSoon);
      el.classList.remove('is-selected', 'is-disabled', 'is-coming');
      if (open) {
        el.classList.toggle('is-selected', i === selected);
      } else {
        el.classList.add('is-disabled');
        el.classList.toggle('is-coming', i === selected);
      }
      el.addEventListener('click', function(e) {
        e.stopPropagation();
        onPick(i);
      });
      wrap.appendChild(el);
    });
  }

  function fillContacts(ctx, svc) {
    var emailRow = q('[data-find-us-email]', ctx);
    var phoneRow = q('[data-find-us-phone]', ctx);
    if (emailRow) {
      if (svc && svc.email) setField(emailRow, 'email', svc.email);
      else emailRow.remove();
    }
    if (phoneRow) {
      /* `phones` lists every number (Varna has two, BAI 2026-12-01); the
         template row is cloned once per extra number. */
      var phones = svc ? (svc.phones || (svc.phone ? [svc.phone] : [])) : [];
      if (!phones.length) { phoneRow.remove(); return; }
      var tpl = phoneRow.cloneNode(true);
      var prev = null;
      phones.forEach(function(num) {
        var row = prev ? tpl.cloneNode(true) : phoneRow;
        setField(row, 'phone', num);
        if (row.tagName === 'A') {
          row.setAttribute('href', 'tel:' + num.replace(/[^\d+]/g, ''));
          row.addEventListener('click', function(e) { e.stopPropagation(); });
        }
        if (prev) prev.parentNode.insertBefore(row, prev.nextSibling);
        prev = row;
      });
    }
  }

  function fillHours(ctx, store, svc) {
    var hoursEl = q('[data-find-us-hours]', ctx);
    if (!hoursEl) return;
    if (!hasHours(svc)) { hoursEl.remove(); return; }

    var expanded = !!expandedHours[store.id];
    var today = todayDay();
    var todayEl = q('[data-find-us-hours-today]', hoursEl);
    var weekEl = q('[data-find-us-hours-week]', hoursEl);
    var rowTpl = weekEl ? q('[data-find-us-hours-row]', weekEl) : null;
    var toggle = q('[data-find-us-hours-toggle]', hoursEl);
    var arrow = q('[data-find-us-hours-arrow]', hoursEl);

    if (todayEl) {
      var showToday = !expanded && !!svc.hours[today.key];
      todayEl.classList.toggle('is-hidden', !showToday);
      if (showToday) {
        setField(todayEl, 'today-day', today.label);
        setField(todayEl, 'today-time', svc.hours[today.key]);
      }
    }

    if (weekEl && rowTpl) {
      weekEl.innerHTML = '';
      FIND_US_DAYS.forEach(function(d) {
        if (!svc.hours[d.key]) return;
        var row = rowTpl.cloneNode(true);
        setField(row, 'row-day', d.label);
        setField(row, 'row-time', svc.hours[d.key]);
        weekEl.appendChild(row);
      });
      weekEl.classList.toggle('is-open', expanded);
    }

    setField(hoursEl, 'toggle-text', expanded ? FIND_US_TEXT.collapse : FIND_US_TEXT.expand);
    if (arrow) arrow.classList.toggle('is-expanded', expanded);
    if (toggle) {
      toggle.addEventListener('click', function(e) {
        e.stopPropagation();
        expandedHours[store.id] = !expanded;
        refreshStore(store);
      });
    }
  }

  /* The link itself is native (Webflow page link, so the /bg href prefix applies);
     only the dealer is appended. */
  function fillTestDrive(link, store) {
    var base = (link.getAttribute('href') || '').split('?')[0];
    link.setAttribute('href', base + '?dealer=' + encodeURIComponent(store.id));
    if (isMobile) link.removeAttribute('target');
    else link.setAttribute('target', '_blank');
    link.addEventListener('click', function(e) { e.stopPropagation(); });
  }

  function fillButtons(ctx, store) {
    var wrap = q('[data-find-us-buttons]', ctx);
    if (!wrap) return;
    var link = q('[data-find-us-test-drive]', wrap);
    if (!link || !hasTestDrive(store)) { wrap.remove(); return; }
    fillTestDrive(link, store);
  }

  /* The template image is only a Designer placeholder: a store without its own photo shows none. */
  function fillImage(ctx, store) {
    var img = q('[data-find-us-image]', ctx);
    if (!img || !store.coverImage) return false;
    img.removeAttribute('srcset');
    img.setAttribute('src', store.coverImage);
    img.setAttribute('alt', store.name);
    return true;
  }


  /* ============================================
     Store cards (desktop list, mobile list, mobile detail)
     ============================================ */

  function buildCard(store, ctx) {
    var card = cardTpl.cloneNode(true);
    var sel = svcIndex(store);
    var svc = store.services[sel];
    card.setAttribute('data-find-us-store', store.id);

    setField(card, 'name', store.name);
    setField(card, 'address', store.address);
    fillLabels(card, store, sel, function(i) {
      selectedSvc[store.id] = i;
      refreshStore(store);
    });
    fillContacts(card, svc);
    fillHours(card, store, svc);

    var img = q('[data-find-us-image]', card);
    var navIcon = q('[data-find-us-nav]', card);
    var line = q('[data-find-us-line]', card);
    var buttons = q('[data-find-us-buttons]', card);

    if (ctx === 'detail') {
      card.classList.add('is-detail');
      if (img && fillImage(card, store)) img.classList.add('is-visible');
      if (navIcon) navIcon.classList.add('is-visible');
      if (line) line.remove();
      if (buttons) buttons.remove();
      var address = q('[data-find-us-address]', card);
      if (address) {
        address.style.cursor = 'pointer';
        address.addEventListener('click', function(e) {
          e.stopPropagation();
          openDirections(store);
        });
      }
    } else {
      if (img) img.remove();
      if (navIcon) navIcon.remove();
      fillButtons(card, store);
      card.addEventListener('click', function() { onCardClick(store); });
    }
    return card;
  }

  function refreshStore(store) {
    [[listEl, 'list'], [mListEl, 'mlist']].forEach(function(pair) {
      var old = pair[0] ? q('[data-find-us-store="' + store.id + '"]', pair[0]) : null;
      if (old) old.replaceWith(buildCard(store, pair[1]));
    });
    if (mobileStore === store) renderDetail(store);
  }

  function renderLists() {
    var none = !stores.length;
    var emptyText = filters.keyword.trim() ? FIND_US_TEXT.noResult : FIND_US_TEXT.empty;

    if (listEl) {
      listEl.innerHTML = '';
      stores.forEach(function(s) { listEl.appendChild(buildCard(s, 'list')); });
      listEl.hidden = none;
    }
    if (mListEl) {
      mListEl.innerHTML = '';
      stores.forEach(function(s) { mListEl.appendChild(buildCard(s, 'mlist')); });
    }
    if (emptyEl) {
      emptyEl.classList.toggle('is-visible', none);
      setField(emptyEl, 'empty-text', emptyText);
    }
    if (mEmptyEl) setField(mEmptyEl, 'empty-text', emptyText);
  }

  function onCardClick(store) {
    if (isMobile) {
      activeId = store.id;
      updateMarkerIcons();
      if (map) map.panTo({ lat: store.lat, lng: store.lng });
      openDetail(store);
    } else {
      selectStore(store);
    }
  }


  /* ============================================
     Filters — desktop dropdowns, mobile drawer lists
     ============================================ */

  var selects = {};

  function initSelect(key, options) {
    var el = q('[data-find-us-select="' + key + '"]');
    if (!el) return;
    var menu = q('[data-find-us-select-menu]', el);
    var optionTpl = menu ? q('[data-find-us-option]', menu) : null;
    var label = q('[data-find-us-select-label]', el);
    var trigger = q('[data-find-us-select-trigger]', el);
    var s = selects[key] = {
      el: el,
      menu: menu,
      label: label,
      arrow: q('[data-find-us-select-arrow]', el),
      placeholder: label ? label.textContent : '',
      options: [{ value: '', label: FIND_US_TEXT.all }].concat(options)
    };

    if (menu && optionTpl) {
      menu.innerHTML = '';
      s.options.forEach(function(opt) {
        var node = optionTpl.cloneNode(true);
        node.textContent = opt.label;
        node.setAttribute('data-find-us-option', opt.value);
        node.addEventListener('click', function(e) {
          e.stopPropagation();
          setFilter(key, opt);
        });
        menu.appendChild(node);
      });
    }

    if (trigger) {
      trigger.addEventListener('click', function(e) {
        e.stopPropagation();
        if (isMobile) openDrawerOptions(key);
        else toggleMenu(key);
      });
      trigger.addEventListener('keydown', function(e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        trigger.click();
      });
    }
  }

  function toggleMenu(key) {
    Object.keys(selects).forEach(function(k) {
      var menu = selects[k].menu;
      if (!menu) return;
      var open = k === key && !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', open);
      qa('[data-find-us-option]', menu).forEach(function(node) {
        node.classList.toggle('is-active', node.getAttribute('data-find-us-option') === filters[k]);
      });
    });
  }

  function setFilter(key, opt) {
    var s = selects[key];
    filters[key] = opt.value;
    if (s.label) {
      var text = opt.value ? opt.label : s.placeholder;
      s.label.textContent = isMobile ? text.toUpperCase() : text;
    }
    toggleMenu(null);
    applyFilters(true);
  }

  function applyFilters(fit) {
    stores = filterStores();
    closeIw();
    activeId = null;
    mobileStore = null;
    renderMarkers();
    renderLists();

    if (fit && map && stores.length) {
      var bounds = new google.maps.LatLngBounds();
      stores.forEach(function(s) { bounds.extend({ lat: s.lat, lng: s.lng }); });
      map.fitBounds(bounds);
      if (stores.length === 1) map.setZoom(11);
    }

    if (isMobile) {
      showDrawerMode('stores');
      setDrawerOpen(true);
    }
  }


  /* ============================================
     Map, markers, popup
     ============================================ */

  function loadGoogleMaps(cb) {
    if (window.google && window.google.maps) { cb(); return; }
    var script = document.createElement('script');
    script.src = 'https://maps.googleapis.com/maps/api/js?key=' + GOOGLE_MAPS_KEY + '&v=weekly&language=bg&callback=__findUsMapsReady';
    script.async = true;
    window.__findUsMapsReady = function() { cb(); };
    script.onerror = function() {
      console.error('[Find Us] Failed to load Google Maps API');
      hideLoading();
    };
    document.head.appendChild(script);
  }

  function hideLoading() {
    if (loadingEl) loadingEl.classList.add('is-hidden');
  }

  function initMap() {
    map = new google.maps.Map(mapEl, {
      zoom: FIND_US_DEFAULT_ZOOM,
      center: FIND_US_DEFAULT_CENTER,
      mapTypeControl: false,
      fullscreenControl: false,
      zoomControl: false,
      cameraControl: false,
      streetViewControl: false,
      keyboardShortcuts: false,
      gestureHandling: 'greedy',
      panControl: true
    });
    map.addListener('zoom_changed', updateMarkerIcons);
    google.maps.event.addListenerOnce(map, 'tilesloaded', hideLoading);
    setTimeout(hideLoading, 4000);

    if (iwEl) {
      overlay = new google.maps.OverlayView();
      overlay.onAdd = function() {
        this.getPanes().floatPane.appendChild(iwEl);
        google.maps.OverlayView.preventMapHitsAndGesturesFrom(iwEl);
      };
      overlay.draw = function() {
        var projection = this.getProjection();
        if (!iwStore || !projection) return;
        var point = projection.fromLatLngToDivPixel(new google.maps.LatLng(iwStore.lat, iwStore.lng));
        iwEl.style.left = point.x + 'px';
        iwEl.style.top = (point.y - markerIcon(iwStore).scaledSize.height) + 'px';
      };
      overlay.onRemove = function() {};
      overlay.setMap(map);
    }
  }

  function markerIcon(store) {
    var zoom = map ? map.getZoom() : FIND_US_DEFAULT_ZOOM;
    var m = zoom < 10 ? FIND_US_MARKERS.small
      : (store.id === activeId ? FIND_US_MARKERS.active : FIND_US_MARKERS.normal);
    return { url: m.url, scaledSize: new google.maps.Size(m.w, m.h) };
  }

  function renderMarkers() {
    if (!map) return;
    Object.keys(markers).forEach(function(id) { markers[id].setMap(null); });
    markers = {};
    stores.forEach(function(store) {
      var marker = new google.maps.Marker({
        position: { lat: store.lat, lng: store.lng },
        map: map,
        icon: markerIcon(store),
        title: store.name
      });
      marker.addListener('click', function() { onMarkerClick(store); });
      markers[store.id] = marker;
    });
  }

  function updateMarkerIcons() {
    stores.forEach(function(store) {
      if (markers[store.id]) markers[store.id].setIcon(markerIcon(store));
    });
    if (overlay && iwStore) overlay.draw();
  }

  function onMarkerClick(store) {
    if (isMobile) {
      activeId = store.id;
      map.panTo({ lat: store.lat, lng: store.lng });
      map.setZoom(11);
      updateMarkerIcons();
      openDetail(store);
    } else {
      selectStore(store);
    }
  }

  /* Desktop: popup above the pin; the map centre is shifted so the pin clears the panel. */
  function selectStore(store) {
    activeId = store.id;
    updateMarkerIcons();
    openIw(store);
    setTimeout(function() {
      if (!map) return;
      map.panTo({ lat: store.lat + 0.08, lng: store.lng - 0.1 });
      map.setZoom(11);
      updateMarkerIcons();
    }, 100);
  }

  /* The popup sits inside Google's map panes, outside the page's font cascade. */
  function syncIwFont() {
    if (!iwEl) return;
    var body = getComputedStyle(document.body);
    iwEl.style.fontSize = body.fontSize;
    iwEl.style.fontFamily = body.fontFamily;
    iwEl.style.lineHeight = body.lineHeight;
    iwEl.style.color = body.color;
  }

  function openIw(store) {
    if (!iwEl || !iwTpl) return;
    iwStore = store;
    iwSvc = defaultSvcIndex(store);
    renderIw();
    syncIwFont();
    iwEl.classList.add('is-open');
    if (overlay) overlay.draw();
  }

  function renderIw() {
    var store = iwStore;
    var box = iwTpl.cloneNode(true);
    var svc = store.services[iwSvc];

    setField(box, 'name', store.name);
    setField(box, 'address', store.address);
    if (!fillImage(box, store)) {
      var img = q('[data-find-us-image]', box);
      if (img) img.parentElement.remove();
      box.classList.add('is-no-image');
    }
    fillLabels(box, store, iwSvc, function(i) {
      iwSvc = i;
      renderIw();
    });
    fillContacts(box, svc);
    fillButtons(box, store);

    var address = q('[data-find-us-address]', box);
    if (address) address.addEventListener('click', function() { openDirections(store); });
    var close = q('[data-find-us-iw-close]', box);
    if (close) close.addEventListener('click', function() {
      closeIw();
      activeId = null;
      updateMarkerIcons();
    });

    iwEl.replaceChild(box, iwEl.firstElementChild);
  }

  function closeIw() {
    iwStore = null;
    if (iwEl) iwEl.classList.remove('is-open');
  }

  function initGeolocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(function(pos) {
      if (!pos || !pos.coords) return;
      locationCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      FIND_US_STORES.sort(function(a, b) {
        return distanceKm(locationCoords, a) - distanceKm(locationCoords, b);
      });
      stores = filterStores();
      renderLists();
      /* Centre on the visitor only when a store would still be in view. */
      if (map && FIND_US_STORES.length && distanceKm(locationCoords, FIND_US_STORES[0]) < 100) {
        map.setCenter(locationCoords);
      }
    }, function() { /* denied or unavailable — keep the default centre */ });
  }


  /* ============================================
     Mobile drawer
     ============================================ */

  function setDrawerOpen(open) {
    if (drawerEl) drawerEl.classList.toggle('is-open', open);
  }

  function drawerHeightKey() {
    return drawerMode === 'detail' ? 'detail' : 'list';
  }

  function applyDrawerHeight() {
    if (!drawerEl) return;
    var h = drawerHeights[drawerHeightKey()];
    drawerEl.classList.toggle('is-min', h === 'min');
    drawerEl.classList.toggle('is-max', h === 'max');
  }

  function showDrawerMode(mode) {
    drawerMode = mode;
    var none = !stores.length;
    var options = mode === 'region' || mode === 'type';
    if (mOptionsEl) mOptionsEl.classList.toggle('is-visible', options);
    if (mListEl) mListEl.classList.toggle('is-hidden', mode !== 'stores' || none);
    if (mEmptyEl) mEmptyEl.classList.toggle('is-visible', mode === 'stores' && none);
    if (mDetailEl) mDetailEl.classList.toggle('is-visible', mode === 'detail');
    Object.keys(selects).forEach(function(k) {
      if (selects[k].arrow) selects[k].arrow.classList.toggle('is-rotated', isMobile && mode === k);
    });
    applyDrawerHeight();
  }

  function openDrawerOptions(key) {
    var s = selects[key];
    if (!s || !mOptionsEl || !mOptionTpl) return;
    mOptionsEl.innerHTML = '';
    s.options.forEach(function(opt) {
      var node = mOptionTpl.cloneNode(true);
      node.textContent = opt.label;
      node.addEventListener('click', function() { setFilter(key, opt); });
      mOptionsEl.appendChild(node);
    });
    mobileStore = null;
    showDrawerMode(key);
    setDrawerOpen(true);
  }

  function renderDetail(store) {
    if (!mDetailScroll) return;
    mDetailScroll.innerHTML = '';
    mDetailScroll.appendChild(buildCard(store, 'detail'));
    if (mButtons) {
      var link = q('[data-find-us-test-drive]', mButtons);
      var show = !!link && hasTestDrive(store);
      mButtons.style.display = show ? '' : 'none';
      if (show) fillTestDrive(link, store);
    }
  }

  /* The list is swapped for the detail without a slide-out, then the drawer slides up again. */
  function openDetail(store) {
    if (!drawerEl) return;
    mobileStore = store;
    renderDetail(store);
    drawerEl.style.transition = 'none';
    setDrawerOpen(false);
    void drawerEl.offsetHeight;
    drawerEl.style.transition = '';
    showDrawerMode('detail');
    requestAnimationFrame(function() { setDrawerOpen(true); });
  }

  function initDrawer() {
    if (!drawerEl) return;

    if (drawerClose) {
      drawerClose.addEventListener('click', function() {
        var wasDetail = drawerMode === 'detail';
        setDrawerOpen(false);
        setTimeout(function() {
          if (wasDetail) {
            mobileStore = null;
            activeId = null;
            updateMarkerIcons();
            showDrawerMode('stores');
            setDrawerOpen(true);
          } else {
            showDrawerMode('');
          }
        }, 300);
      });
    }

    if (drawerHandle) {
      var startY = 0;
      var startHeight = 'mid';
      drawerHandle.addEventListener('touchstart', function(e) {
        startY = e.touches[0].clientY;
        startHeight = drawerHeights[drawerHeightKey()];
      }, { passive: true });
      drawerHandle.addEventListener('touchmove', function(e) {
        var y = e.touches[0].clientY;
        var delta = startY - y;
        if (Math.abs(delta) <= 50) return;
        var next = delta > 0
          ? (startHeight === 'min' ? 'mid' : startHeight === 'mid' ? 'max' : null)
          : (startHeight === 'max' ? 'mid' : startHeight === 'mid' ? 'min' : null);
        if (next) {
          drawerHeights[drawerHeightKey()] = next;
          applyDrawerHeight();
        }
        startY = y;
        startHeight = drawerHeights[drawerHeightKey()];
      }, { passive: true });
    }
  }


  /* ============================================
     SEO markup (hidden Schema.org)
     ============================================ */

  function renderSeo() {
    if (!seoEl) return;
    seoEl.innerHTML = FIND_US_STORES.map(function(store) {
      var hours = store.services.map(function(svc) {
        if (!hasHours(svc)) return '';
        return '<div itemprop="openingHoursSpecification" itemscope itemtype="https://schema.org/OpeningHoursSpecification">' +
          FIND_US_DAYS.map(function(d) {
            return svc.hours[d.key]
              ? '<div><meta itemprop="dayOfWeek" content="https://schema.org/' + d.schema + '"><span>' + svc.hours[d.key] + '</span></div>'
              : '';
          }).join('') + '</div>';
      }).join('');

      return '<div itemscope itemtype="https://schema.org/LocalBusiness">' +
        '<h3 itemprop="name">' + store.name + '</h3>' +
        '<div itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">' +
          '<span itemprop="streetAddress">' + store.address + '</span>' +
        '</div>' +
        '<div><span itemprop="email">' + store.email + '</span></div>' +
        (store.phones || [store.phone]).map(function(t) { return '<div><span itemprop="telephone">' + t + '</span></div>'; }).join('') +
        '<div>' + store.services.map(function(s) { return '<span>' + s.label + '</span>'; }).join('') + '</div>' +
        hours +
        '<div itemprop="geo" itemscope itemtype="https://schema.org/GeoCoordinates">' +
          '<meta itemprop="latitude" content="' + store.lat + '">' +
          '<meta itemprop="longitude" content="' + store.lng + '">' +
        '</div>' +
      '</div>';
    }).join('');
  }


  /* ============================================
     Init
     ============================================ */

  var cities = [];
  FIND_US_STORES.forEach(function(s) {
    if (s.city && cities.indexOf(s.city) === -1) cities.push(s.city);
  });
  initSelect('region', cities.sort().map(function(c) { return { value: c, label: c }; }));
  initSelect('type', FIND_US_SERVICE_TYPES);

  if (searchInput) {
    searchInput.addEventListener('input', function() {
      filters.keyword = searchInput.value;
      applyFilters(false);
    });
    if (searchInput.form) {
      /* The field lives in a native Webflow form block; it must never submit. */
      searchInput.form.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();
        searchInput.blur();
      });
    }
  }

  document.addEventListener('click', function() { toggleMenu(null); });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') toggleMenu(null);
  });

  function onBreakpoint() {
    isMobile = mq.matches;
    toggleMenu(null);
    closeIw();
    activeId = null;
    mobileStore = null;
    updateMarkerIcons();
    renderLists();
    showDrawerMode('stores');
    setDrawerOpen(isMobile);
  }
  if (mq.addEventListener) mq.addEventListener('change', onBreakpoint);
  else mq.addListener(onBreakpoint);
  window.addEventListener('resize', syncIwFont);

  initDrawer();
  renderLists();
  renderSeo();
  showDrawerMode('stores');
  setDrawerOpen(isMobile);

  loadGoogleMaps(function() {
    initMap();
    renderMarkers();
    initGeolocation();

    var preselect = new URLSearchParams(window.location.search).get('store');
    var store = preselect && FIND_US_STORES.filter(function(s) { return s.id === preselect; })[0];
    if (store) google.maps.event.addListenerOnce(map, 'idle', function() { onMarkerClick(store); });
  });
}


/* Legacy renderer for the pre-rebuild page structure (JS-built cards, Google InfoWindow).
   Its styles are scoped under .find-us--legacy in motion.css. Delete once the rebuilt
   page is live. */
function initFindUsLegacy() {
  var container = document.querySelector('[data-find-us]');
  if (!container) return;
  container.classList.add('find-us--legacy');

  /* --- Refs --- */
  var mapEl = container.querySelector('[data-find-us-map]');
  var sidebar = container.querySelector('[data-find-us-sidebar]');
  var filterRow = container.querySelector('[data-find-us-filters]');
  var storeListEl = container.querySelector('[data-find-us-store-list]');
  var emptyEl = container.querySelector('[data-find-us-empty]');
  var seoEl = container.querySelector('[data-find-us-seo]');
  var mobileFilters = container.querySelector('[data-find-us-mobile-filters]');
  var drawer = container.querySelector('[data-find-us-drawer]');
  var drawerBody = drawer ? drawer.querySelector('[data-find-us-drawer-body]') : null;
  var drawerClose = drawer ? drawer.querySelector('[data-find-us-drawer-close]') : null;

  /* --- State --- */
  var map = null;
  var markers = [];
  var infoWindow = null;
  var activeIndex = -1;
  var filteredStores = FIND_US_STORES.slice();
  var currentRegion = '';
  var currentType = '';
  var isMobile = window.innerWidth <= 960;
  var drawerMode = 'list'; // 'list' | 'detail' | 'filter-region' | 'filter-type'
  var drawerHeight = 'mid';
  var locationCoords = null;

  /* --- Lock body scroll --- */
  document.body.style.height = '100vh';
  document.body.style.overflow = 'hidden';

  /* --- Build desktop filters --- */
  buildDesktopFilters();

  /* --- Load Google Maps --- */
  loadGoogleMapsAPI(function() {
    map = initMap(mapEl);
    infoWindow = new google.maps.InfoWindow();
    renderMarkers();
    renderStoreList();
    renderSeoMarkup();
    initGeolocation();
    initMobileUI();
  });


  /* ============================================
     Google Maps Loader
     ============================================ */

  function loadGoogleMapsAPI(cb) {
    if (window.google && window.google.maps) { cb(); return; }
    if (!GOOGLE_MAPS_KEY) {
      console.warn('[Find Us] No Google Maps API key set. Set GOOGLE_MAPS_KEY in main.js.');
      if (mapEl) mapEl.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#f0f0f0;font-family:sans-serif;color:#666;padding:2em;text-align:center"><div><p style="font-size:1.25em;margin-bottom:0.5em">Google Maps API key required</p><p style="font-size:0.875em">Set <code>GOOGLE_MAPS_KEY</code> in main.js to enable the map.</p></div></div>';
      /* Still render the sidebar / store list even without map */
      renderStoreList();
      renderSeoMarkup();
      initMobileUI();
      return;
    }
    var script = document.createElement('script');
    script.src = 'https://maps.googleapis.com/maps/api/js?key=' + GOOGLE_MAPS_KEY + '&v=weekly&language=bg&libraries=geometry,places';
    script.async = true;
    script.defer = true;
    script.onload = function() {
      var poll = setInterval(function() {
        if (window.google && window.google.maps) { clearInterval(poll); cb(); }
      }, 50);
    };
    script.onerror = function() {
      console.error('[Find Us] Failed to load Google Maps API');
    };
    document.head.appendChild(script);
  }


  /* ============================================
     Map Initialization
     ============================================ */

  function initMap(el) {
    if (!el) return null;
    var gmap = new google.maps.Map(el, {
      zoom: FIND_US_DEFAULT_ZOOM,
      center: FIND_US_DEFAULT_CENTER,
      mapTypeControl: false,
      fullscreenControl: false,
      zoomControl: !isMobile,
      streetViewControl: false,
      keyboardShortcuts: false,
      gestureHandling: 'greedy',
      panControl: true
    });

    gmap.addListener('click', function() {
      closeInfoWindow();
      setActiveMarker(-1);
    });

    gmap.addListener('zoom_changed', function() {
      updateMarkerIcons();
    });

    return gmap;
  }


  /* ============================================
     Markers
     ============================================ */

  function renderMarkers() {
    clearMarkers();
    filteredStores.forEach(function(store, i) {
      var marker = new google.maps.Marker({
        position: { lat: store.lat, lng: store.lng },
        map: map,
        icon: getMarkerIcon(i),
        title: store.name
      });
      marker.addListener('click', function() {
        onMarkerClick(i);
      });
      markers.push(marker);
    });
  }

  function clearMarkers() {
    markers.forEach(function(m) { m.setMap(null); });
    markers = [];
  }

  function getMarkerIcon(index) {
    var zoom = map ? map.getZoom() : FIND_US_DEFAULT_ZOOM;
    if (index === activeIndex) {
      return { url: zoom < 10 ? MARKER_SMALL : MARKER_ACTIVE, scaledSize: zoom < 10 ? new google.maps.Size(31, 31) : new google.maps.Size(74, 75) };
    }
    return { url: zoom < 10 ? MARKER_SMALL : MARKER_DEFAULT, scaledSize: zoom < 10 ? new google.maps.Size(31, 31) : new google.maps.Size(44, 44) };
  }

  function updateMarkerIcons() {
    markers.forEach(function(m, i) {
      m.setIcon(getMarkerIcon(i));
    });
  }

  function setActiveMarker(index) {
    activeIndex = index;
    if (map) updateMarkerIcons();
  }

  function onMarkerClick(index) {
    setActiveMarker(index);
    var store = filteredStores[index];
    if (!store) return;

    if (isMobile) {
      openDrawerDetail(store, index);
    } else {
      openInfoWindow(store, index);
    }
    panToStore(store);
  }


  /* ============================================
     Pan & Zoom
     ============================================ */

  function panToStore(store) {
    if (!map) return;
    var offset = isMobile
      ? { lat: store.lat, lng: store.lng }
      : { lat: store.lat + 0.08, lng: store.lng - 0.1 };
    map.panTo(offset);
    map.setZoom(11);
  }


  /* ============================================
     Info Window (Desktop)
     ============================================ */

  function openInfoWindow(store, index) {
    if (!infoWindow || !map) return;
    infoWindow.setContent(buildInfoWindowHTML(store));
    infoWindow.setPosition({ lat: store.lat, lng: store.lng });
    infoWindow.open(map, markers[index]);
  }

  function closeInfoWindow() {
    if (infoWindow) infoWindow.close();
  }

  function buildInfoWindowHTML(store) {
    var svc = store.services[0] || {};
    var img = store.coverImage || (svc.storePic || STORE_COVER_FALLBACK);
    var pills = store.services.map(function(s) {
      var cls = s.status === 'open' ? 'find-us-iw__pill is-active' : 'find-us-iw__pill is-coming-soon';
      var suffix = s.status !== 'open' ? ' (Очаквайте скоро)' : '';
      return '<span class="' + cls + '">' + s.label + suffix + '</span>';
    }).join('');

    var email = svc.email ? '<div class="find-us-iw__contact"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> ' + svc.email + '</div>' : '';
    var phone = svc.phone ? '<div class="find-us-iw__contact"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ' + svc.phone + '</div>' : '';

    var buttons = '';
    var hasExperience = store.testDrive === true;
    if (hasExperience) {
      buttons += '<button class="find-us-iw__btn" onclick="window.open(\'' + sitePath('/test-drive') + '\',\'_blank\')">ТЕСТ ДРАЙВ</button>';
    }

    return '<div class="find-us-iw">' +
      '<div class="find-us-iw__img"><img src="' + img + '" alt="' + store.name + '"></div>' +
      '<div class="find-us-iw__body">' +
        '<div class="find-us-iw__name">' + store.name + '</div>' +
        '<div class="find-us-iw__address">' + store.address + '</div>' +
        '<div class="find-us-iw__pills">' + pills + '</div>' +
        email + phone +
        (buttons ? '<div class="find-us-iw__buttons">' + buttons + '</div>' : '') +
      '</div>' +
    '</div>';
  }


  /* ============================================
     Desktop Filters
     ============================================ */

  function buildDesktopFilters() {
    if (!filterRow) return;
    var cities = getUniqueCities();

    /* Create selects dynamically (Webflow doesn't allow <select> outside forms) */
    var selectStyle = 'flex:1;padding:0.5em 0.75em;border:1px solid #d4d4d4;border-radius:0.25em;font-size:0.875em;color:#1a1a1a;background:#fff;cursor:pointer;font-family:inherit;-webkit-appearance:none;appearance:none;';
    var regionSelect = document.createElement('select');
    regionSelect.className = 'find-us__filter';
    regionSelect.style.cssText = selectStyle;
    regionSelect.setAttribute('data-find-us-filter', 'region');
    regionSelect.innerHTML = '<option value="">Всички региони</option>';
    cities.forEach(function(c) {
      regionSelect.innerHTML += '<option value="' + c + '">' + c + '</option>';
    });
    regionSelect.addEventListener('change', function() {
      currentRegion = this.value;
      applyFilters();
    });
    filterRow.appendChild(regionSelect);

    var typeSelect = document.createElement('select');
    typeSelect.className = 'find-us__filter';
    typeSelect.style.cssText = selectStyle;
    typeSelect.setAttribute('data-find-us-filter', 'type');
    typeSelect.innerHTML = '<option value="">Всички типове</option>';
    FIND_US_SERVICE_TYPES.forEach(function(t) {
      typeSelect.innerHTML += '<option value="' + t.value + '">' + t.label + '</option>';
    });
    typeSelect.addEventListener('change', function() {
      currentType = this.value;
      applyFilters();
    });
    filterRow.appendChild(typeSelect);
  }

  function getUniqueCities() {
    var seen = {};
    var cities = [];
    FIND_US_STORES.forEach(function(s) {
      if (s.city && !seen[s.city]) {
        seen[s.city] = true;
        cities.push(s.city);
      }
    });
    return cities.sort();
  }

  function applyFilters() {
    filteredStores = FIND_US_STORES.filter(function(store) {
      var matchRegion = !currentRegion || store.city === currentRegion;
      var matchType = !currentType || store.services.some(function(s) { return s.type === currentType; });
      return matchRegion && matchType;
    });

    closeInfoWindow();
    setActiveMarker(-1);
    if (map) { renderMarkers(); }
    renderStoreList();

    if (filteredStores.length && map) {
      var bounds = new google.maps.LatLngBounds();
      filteredStores.forEach(function(s) { bounds.extend({ lat: s.lat, lng: s.lng }); });
      map.fitBounds(bounds);
      if (filteredStores.length === 1) map.setZoom(13);
    }

    if (isMobile) openDrawerList();
  }


  /* ============================================
     Store List (Desktop Sidebar)
     ============================================ */

  function renderStoreList() {
    if (!storeListEl) return;
    if (!filteredStores.length) {
      storeListEl.innerHTML = '';
      if (emptyEl) emptyEl.style.display = '';
      return;
    }
    if (emptyEl) emptyEl.style.display = 'none';

    storeListEl.innerHTML = filteredStores.map(function(store, i) {
      return buildStoreCardHTML(store, i);
    }).join('');

    /* Bind click events */
    Array.from(storeListEl.querySelectorAll('[data-store-index]')).forEach(function(card) {
      var idx = parseInt(card.getAttribute('data-store-index'), 10);

      /* Card click → pan map */
      card.addEventListener('click', function(e) {
        if (e.target.closest('.find-us__service-pill') || e.target.closest('.find-us__hours-toggle') || e.target.closest('a')) return;
        setActiveMarker(idx);
        var store = filteredStores[idx];
        if (store && map) {
          panToStore(store);
          openInfoWindow(store, idx);
        }
      });

      /* Service pill clicks */
      Array.from(card.querySelectorAll('.find-us__service-pill')).forEach(function(pill) {
        pill.addEventListener('click', function(e) {
          e.stopPropagation();
          var svcIdx = parseInt(this.getAttribute('data-svc-index'), 10);
          toggleServiceDetail(card, filteredStores[idx], svcIdx);
        });
      });

      /* Hours toggle */
      var toggle = card.querySelector('.find-us__hours-toggle');
      if (toggle) {
        toggle.addEventListener('click', function(e) {
          e.stopPropagation();
          var week = card.querySelector('.find-us__hours-week');
          var today = card.querySelector('.find-us__hours-today');
          if (!week) return;
          var isOpen = week.style.display !== 'none';
          week.style.display = isOpen ? 'none' : '';
          if (today) today.style.display = isOpen ? '' : 'none';
          this.querySelector('.find-us__toggle-text').textContent = isOpen ? 'Повече информация' : 'По-малко';
          var arrow = this.querySelector('.find-us__toggle-arrow');
          if (arrow) arrow.classList.toggle('is-expanded', !isOpen);
        });
      }
    });
  }

  function buildStoreCardHTML(store, index) {
    var svc0 = store.services[0] || {};

    /* Service pills */
    var pills = store.services.map(function(s, si) {
      var cls = 'find-us__service-pill';
      if (si === 0) cls += ' is-active';
      if (s.status !== 'open') cls += ' is-coming-soon';
      var suffix = s.status !== 'open' ? ' (Очаквайте скоро)' : '';
      return '<li class="' + cls + '" data-svc-index="' + si + '">' + s.label + suffix + '</li>';
    }).join('');

    /* Contact for first service */
    var contact = buildServiceDetailHTML(svc0);

    /* Test drive button */
    var hasExperience = store.testDrive === true;
    var tdBtn = hasExperience
      ? '<a href="' + sitePath('/test-drive') + '" class="find-us__cta-button">Тест Драйв</a>'
      : '';

    return '<div class="find-us__store-card" data-store-index="' + index + '">' +
      '<div class="find-us__store-name">' + store.name + '</div>' +
      '<div class="find-us__store-address">' + store.address + '</div>' +
      '<div class="find-us__service-list"><ol>' + pills + '</ol></div>' +
      '<div class="find-us__service-detail">' + contact + '</div>' +
      tdBtn +
    '</div>';
  }

  function buildServiceDetailHTML(svc) {
    if (!svc || !svc.email && !svc.phone) return '';
    var html = '';

    if (svc.email) {
      html += '<div class="find-us__store-email">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> ' +
        svc.email +
      '</div>';
    }

    if (svc.phone) {
      html += '<a href="tel:' + svc.phone.replace(/[^\d+]/g, '') + '" class="find-us__store-phone">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> ' +
        svc.phone +
      '</a>';
    }

    /* Opening hours */
    var hours = buildHoursHTML(svc.hours);
    if (hours) html += hours;

    return html;
  }

  function toggleServiceDetail(card, store, svcIndex) {
    /* Update active pill */
    Array.from(card.querySelectorAll('.find-us__service-pill')).forEach(function(p, i) {
      p.classList.toggle('is-active', i === svcIndex);
    });
    /* Re-render detail */
    var detailEl = card.querySelector('.find-us__service-detail');
    if (detailEl && store.services[svcIndex]) {
      detailEl.innerHTML = buildServiceDetailHTML(store.services[svcIndex]);
      /* Re-bind hours toggle */
      var toggle = detailEl.querySelector('.find-us__hours-toggle');
      if (toggle) {
        toggle.addEventListener('click', function(e) {
          e.stopPropagation();
          var week = detailEl.querySelector('.find-us__hours-week');
          var today = detailEl.querySelector('.find-us__hours-today');
          if (!week) return;
          var isOpen = week.style.display !== 'none';
          week.style.display = isOpen ? 'none' : '';
          if (today) today.style.display = isOpen ? '' : 'none';
          this.querySelector('.find-us__toggle-text').textContent = isOpen ? 'Повече информация' : 'По-малко';
          var arrow = this.querySelector('.find-us__toggle-arrow');
          if (arrow) arrow.classList.toggle('is-expanded', !isOpen);
        });
      }
    }
  }


  /* ============================================
     Opening Hours
     ============================================ */

  function buildHoursHTML(hours) {
    if (!hours) return '';
    var DAYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
    var DAY_LABELS = { monday:'Понеделник', tuesday:'Вторник', wednesday:'Сряда', thursday:'Четвъртък', friday:'Петък', saturday:'Събота', sunday:'Неделя' };
    var jsDay = new Date().getDay(); // 0=Sun
    var todayKey = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'][jsDay];

    var hasAny = DAYS.some(function(d) { return hours[d]; });
    if (!hasAny) return '';

    var todayVal = hours[todayKey] || '';

    /* Today row */
    var todayHTML = todayVal
      ? '<div class="find-us__hours-today"><span class="find-us__hours-day">' + DAY_LABELS[todayKey] + '</span><span class="find-us__hours-time">' + todayVal + '</span></div>'
      : '';

    /* Full week */
    var weekRows = DAYS.map(function(d) {
      if (!hours[d]) return '';
      return '<div class="find-us__hours-day-row"><span class="find-us__hours-day">' + DAY_LABELS[d] + '</span><span class="find-us__hours-time">' + hours[d] + '</span></div>';
    }).join('');

    return '<div class="find-us__hours">' +
      '<div class="find-us__hours-title">Работно време</div>' +
      todayHTML +
      '<div class="find-us__hours-week" style="display:none">' + weekRows + '</div>' +
      '<div class="find-us__hours-toggle">' +
        '<span class="find-us__toggle-text">Повече информация</span>' +
        '<svg class="find-us__toggle-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>' +
      '</div>' +
    '</div>';
  }


  /* ============================================
     Mobile UI
     ============================================ */

  function initMobileUI() {
    if (!isMobile) return;
    if (!drawer || !drawerBody) return;

    /* Hide desktop sidebar */
    if (sidebar) sidebar.style.display = 'none';

    /* Show mobile filters */
    if (mobileFilters) {
      mobileFilters.style.display = '';
      buildMobileFilters();
    }

    /* Show drawer with store list */
    openDrawerList();

    /* Close button */
    if (drawerClose) {
      drawerClose.addEventListener('click', function() {
        closeDrawer();
      });
    }

    /* Drag to resize */
    initDrawerDrag();
  }

  function buildMobileFilters() {
    if (!mobileFilters) return;
    var tabs = mobileFilters.querySelectorAll('[data-find-us-mobile-tab]');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        var filter = this.getAttribute('data-find-us-mobile-tab');
        if (filter === 'region') openDrawerFilterRegion();
        else if (filter === 'type') openDrawerFilterType();
      });
    });
  }

  function openDrawerList() {
    if (!drawer || !drawerBody) return;
    drawerMode = 'list';
    drawer.classList.add('is-open');
    setDrawerHeight('mid');

    if (!filteredStores.length) {
      drawerBody.innerHTML = '<div class="find-us-mobile__empty"><p>Няма намерени обекти в този район.</p></div>';
      return;
    }

    drawerBody.innerHTML = filteredStores.map(function(store, i) {
      return buildMobileStoreCardHTML(store, i);
    }).join('');

    /* Bind card clicks */
    Array.from(drawerBody.querySelectorAll('[data-store-index]')).forEach(function(card) {
      var idx = parseInt(card.getAttribute('data-store-index'), 10);
      card.addEventListener('click', function() {
        var store = filteredStores[idx];
        if (!store) return;
        setActiveMarker(idx);
        panToStore(store);
        openDrawerDetail(store, idx);
      });
    });
  }

  function buildMobileStoreCardHTML(store, index) {
    var pills = store.services.map(function(s) {
      var cls = 'find-us-mobile__pill';
      if (s.status !== 'open') cls += ' is-coming-soon';
      var suffix = s.status !== 'open' ? ' (Очаквайте скоро)' : '';
      return '<span class="' + cls + '">' + s.label + suffix + '</span>';
    }).join('');

    return '<div class="find-us-mobile__store-card" data-store-index="' + index + '">' +
      '<div class="find-us-mobile__store-name">' + store.name + '</div>' +
      '<div class="find-us-mobile__store-address">' + store.address + '</div>' +
      '<div class="find-us-mobile__pills">' + pills + '</div>' +
    '</div>';
  }

  function openDrawerDetail(store, index) {
    if (!drawer || !drawerBody) return;
    drawerMode = 'detail';
    setDrawerHeight('mid');
    drawer.classList.add('is-open');

    var svc = store.services[0] || {};
    var img = store.coverImage || STORE_COVER_FALLBACK;

    var pills = store.services.map(function(s, si) {
      var cls = 'find-us-mobile__pill';
      if (si === 0) cls += ' is-active';
      if (s.status !== 'open') cls += ' is-coming-soon';
      var suffix = s.status !== 'open' ? ' (Очаквайте скоро)' : '';
      return '<span class="' + cls + '" data-svc-index="' + si + '">' + s.label + suffix + '</span>';
    }).join('');

    var contact = buildServiceDetailHTML(svc);

    var hasExperience = store.testDrive === true;
    var buttons = '';
    if (hasExperience) {
      buttons = '<div class="find-us-mobile__buttons"><a href="' + sitePath('/test-drive') + '" class="find-us-mobile__cta-btn">Тест Драйв</a></div>';
    }

    drawerBody.innerHTML =
      '<div class="find-us-mobile__detail">' +
        '<div class="find-us-mobile__detail-name">' + store.name + '</div>' +
        '<div class="find-us-mobile__detail-address">' + store.address + '</div>' +
        '<div class="find-us-mobile__detail-img"><img src="' + img + '" alt="' + store.name + '"></div>' +
        '<div class="find-us-mobile__detail-pills">' + pills + '</div>' +
        '<div class="find-us-mobile__detail-contact">' + contact + '</div>' +
        buttons +
      '</div>';

    /* Bind pill clicks */
    Array.from(drawerBody.querySelectorAll('[data-svc-index]')).forEach(function(pill) {
      pill.addEventListener('click', function() {
        var svcIdx = parseInt(this.getAttribute('data-svc-index'), 10);
        var s = store.services[svcIdx];
        if (!s) return;
        Array.from(drawerBody.querySelectorAll('[data-svc-index]')).forEach(function(p, i) {
          p.classList.toggle('is-active', i === svcIdx);
        });
        var contactEl = drawerBody.querySelector('.find-us-mobile__detail-contact');
        if (contactEl) contactEl.innerHTML = buildServiceDetailHTML(s);
      });
    });
  }

  function openDrawerFilterRegion() {
    if (!drawer || !drawerBody) return;
    drawerMode = 'filter-region';
    drawer.classList.add('is-open');
    setDrawerHeight('mid');

    var cities = getUniqueCities();
    var items = '<div class="find-us-mobile__filter-option" data-value="">Всички</div>';
    cities.forEach(function(c) {
      items += '<div class="find-us-mobile__filter-option" data-value="' + c + '">' + c + '</div>';
    });
    drawerBody.innerHTML = '<div class="find-us-mobile__filter-list">' + items + '</div>';

    Array.from(drawerBody.querySelectorAll('[data-value]')).forEach(function(opt) {
      opt.addEventListener('click', function() {
        currentRegion = this.getAttribute('data-value');
        applyFilters();
        /* Update tab label */
        var tab = mobileFilters ? mobileFilters.querySelector('[data-find-us-mobile-tab="region"]') : null;
        if (tab) tab.textContent = currentRegion || 'Регион';
      });
    });
  }

  function openDrawerFilterType() {
    if (!drawer || !drawerBody) return;
    drawerMode = 'filter-type';
    drawer.classList.add('is-open');
    setDrawerHeight('mid');

    var items = '<div class="find-us-mobile__filter-option" data-value="">Всички</div>';
    FIND_US_SERVICE_TYPES.forEach(function(t) {
      items += '<div class="find-us-mobile__filter-option" data-value="' + t.value + '">' + t.label + '</div>';
    });
    drawerBody.innerHTML = '<div class="find-us-mobile__filter-list">' + items + '</div>';

    Array.from(drawerBody.querySelectorAll('[data-value]')).forEach(function(opt) {
      opt.addEventListener('click', function() {
        currentType = this.getAttribute('data-value');
        applyFilters();
        var tab = mobileFilters ? mobileFilters.querySelector('[data-find-us-mobile-tab="type"]') : null;
        if (tab) tab.textContent = currentType ? FIND_US_SERVICE_TYPES.find(function(t) { return t.value === currentType; }).label : 'Тип';
      });
    });
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawerMode = 'list';
  }

  function setDrawerHeight(h) {
    drawerHeight = h;
    if (!drawer) return;
    var heights = { min: '30vh', mid: '50vh', max: '80vh' };
    var content = drawer.querySelector('.find-us-drawer__content');
    if (content) content.style.height = heights[h] || '50vh';
  }

  function initDrawerDrag() {
    var handle = drawer ? drawer.querySelector('[data-find-us-drawer-handle]') : null;
    if (!handle) return;
    var startY = 0;
    var startHeight = 'mid';

    handle.addEventListener('touchstart', function(e) {
      startY = e.touches[0].clientY;
      startHeight = drawerHeight;
    }, { passive: true });

    handle.addEventListener('touchmove', function(e) {
      var dy = startY - e.touches[0].clientY;
      if (Math.abs(dy) < 50) return;
      if (dy > 0) { // drag up
        if (startHeight === 'min') setDrawerHeight('mid');
        else if (startHeight === 'mid') setDrawerHeight('max');
      } else { // drag down
        if (startHeight === 'max') setDrawerHeight('mid');
        else if (startHeight === 'mid') setDrawerHeight('min');
      }
      startY = e.touches[0].clientY;
      startHeight = drawerHeight;
    }, { passive: true });
  }


  /* ============================================
     Geolocation
     ============================================ */

  function initGeolocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      function(pos) {
        if (!pos || !pos.coords) return;
        locationCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        if (map) {
          map.panTo(locationCoords);
          map.setZoom(10);
        }
      },
      function() { /* denied or error — use default center */ }
    );
  }


  /* ============================================
     SEO Markup (hidden Schema.org)
     ============================================ */

  function renderSeoMarkup() {
    if (!seoEl) return;
    var DAYS_EN = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
    var DAYS_KEY = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

    seoEl.innerHTML = FIND_US_STORES.map(function(store) {
      var hoursMarkup = '';
      if (store.services[0] && store.services[0].hours) {
        var h = store.services[0].hours;
        hoursMarkup = DAYS_KEY.map(function(d, i) {
          if (!h[d]) return '';
          return '<div itemprop="openingHoursSpecification" itemscope itemtype="https://schema.org/OpeningHoursSpecification">' +
            '<meta itemprop="dayOfWeek" content="https://schema.org/' + DAYS_EN[i] + '">' +
            '<span>' + h[d] + '</span>' +
          '</div>';
        }).join('');
      }

      return '<div itemscope itemtype="https://schema.org/LocalBusiness">' +
        '<h3 itemprop="name">' + store.name + '</h3>' +
        '<div itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">' +
          '<span itemprop="streetAddress">' + store.address + '</span>' +
        '</div>' +
        '<span itemprop="email">' + store.email + '</span>' +
        '<span itemprop="telephone">' + store.phone + '</span>' +
        hoursMarkup +
        '<div itemprop="geo" itemscope itemtype="https://schema.org/GeoCoordinates">' +
          '<meta itemprop="latitude" content="' + store.lat + '">' +
          '<meta itemprop="longitude" content="' + store.lng + '">' +
        '</div>' +
      '</div>';
    }).join('');
  }
}


/* ============================================================
   11. INIT
   ============================================================ */

function init() {
  const mm = gsap.matchMedia();
  const isDesktop = window.innerWidth > 991;

  // Functional components — run regardless of motion preference
  applyBasePathToLinks();
  initFormConsent();
  initFieldValidation();
  initModal();
  initDrawer();
  initMobileNav();
  initNavMega();
  initCategorySliders();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    if (isDesktop) initLenis();
    initNavScrollBehavior();
    initTextReveals();
    initElementReveals();
    routePage();
  });

  mm.add('(prefers-reduced-motion: reduce)', () => {
    if (isDesktop) initLenis();
    routePage();

    gsap.set('[data-split="heading"]', { visibility: 'visible' });
    gsap.set('[data-reveal-group] > *', { autoAlpha: 1, y: 0 });
  });
}

// Cookiebot's auto-blocker can re-enable this script after DOMContentLoaded has already
// fired (seen on xpengg.webflow.io), so only wait for the event while the DOM is still loading.
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
