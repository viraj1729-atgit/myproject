/* ================================================================
   script_v2.js — Monginis Website | Full JavaScript Interactivity
   ================================================================
   EXISTING FEATURES (unchanged):
     1. Button Click Interaction  — Order/Store modals
     2. Form Validation           — Newsletter email validation
     3. Dynamic Content Change    — Dark / Light theme toggle
     4. Show / Hide Sections      — Mobile hamburger menu
     5. Interactive Navigation    — Active link + smooth scroll

   NEW FEATURES ADDED:
     6. Image Slider / Gallery    — Auto + manual hero image slideshow
     7. Back-to-Top Button        — Appears on scroll, smooth scroll up
     8. Product Card Hover Popup  — Shows product details on hover/click
     9. Countdown Timer           — Live countdown to next sale/event
    10. Scroll Reveal Animation   — Sections fade-in as they enter viewport
   ================================================================ */


/* ================================================================
   ── EXISTING FEATURE 1 ── BUTTON CLICK INTERACTION
   Order Online / Visit Our Nearest Store → styled modal popup
   ================================================================ */
function buildModal() {
    var html = [
        '<div id="js-modal" role="dialog" aria-modal="true" style="',
            'display:none;position:fixed;inset:0;z-index:9999;',
            'background:rgba(0,0,0,0.55);align-items:center;justify-content:center;">',
          '<div id="js-modal-inner" style="',
              'background:#fff;border-radius:16px;padding:40px 30px;',
              'max-width:400px;width:90%;text-align:center;position:relative;',
              'box-shadow:0 10px 40px rgba(0,0,0,0.2);">',
            '<button id="js-modal-close" style="position:absolute;top:12px;right:16px;',
                'background:none;border:none;font-size:26px;cursor:pointer;color:#999;">',
              '&times;</button>',
            '<div id="js-modal-icon"  style="font-size:56px;margin-bottom:12px;"></div>',
            '<h2 id="js-modal-title" style="font-size:22px;margin-bottom:10px;color:#333;"></h2>',
            '<p  id="js-modal-msg"   style="font-size:15px;color:#666;margin-bottom:24px;line-height:1.6;"></p>',
            '<button id="js-modal-ok" style="padding:12px 36px;background:#E91E8C;color:#fff;',
                'border:none;border-radius:25px;font-size:15px;font-weight:bold;cursor:pointer;">',
              'Got it!</button>',
          '</div>',
        '</div>',
        '<style>@keyframes modalPop{from{transform:scale(0.8);opacity:0}to{transform:scale(1);opacity:1}}',
        '#js-modal-inner{animation:modalPop 0.25s ease}</style>'
    ].join('');

    document.body.insertAdjacentHTML('beforeend', html);
    document.getElementById('js-modal-close').addEventListener('click', closeModal);
    document.getElementById('js-modal-ok').addEventListener('click', closeModal);
    document.getElementById('js-modal').addEventListener('click', function (e) {
        if (e.target === this) closeModal();
    });
}

function openModal(icon, title, message) {
    document.getElementById('js-modal-icon').textContent  = icon;
    document.getElementById('js-modal-title').textContent = title;
    document.getElementById('js-modal-msg').textContent   = message;
    document.getElementById('js-modal').style.display     = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('js-modal').style.display = 'none';
    document.body.style.overflow = '';
}

function initButtonInteractions() {
    var buttons = document.querySelectorAll('.service-card .btn');
    buttons.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            if (btn.textContent.trim() === 'Order Online') {
                openModal('🛵', 'Order Placed!',
                    'Your order is being prepared. Fresh cakes will be delivered right to your doorstep!');
            } else {
                openModal('🏪', 'Find Our Store!',
                    'Locate your nearest Monginis store and walk in for a delicious treat today!');
            }
        });
    });
}


/* ================================================================
   ── EXISTING FEATURE 2 ── FORM VALIDATION
   Newsletter email — inline error/success messages, no alerts
   ================================================================ */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function initFormValidation() {
    var input = document.querySelector('.newsletter-form input[type="email"]');
    var btn   = document.querySelector('.newsletter-form button');

    var msg = document.createElement('p');
    msg.id  = 'newsletter-msg';
    msg.style.cssText = 'margin-top:10px;font-size:14px;font-weight:600;min-height:20px;';
    document.querySelector('.newsletter-form').insertAdjacentElement('afterend', msg);

    btn.addEventListener('click', function (e) {
        e.preventDefault();
        var val = input.value.trim();

        if (val === '') {
            showNewsMsg('⚠️ Please enter your email address.', '#c0392b');
            input.style.borderColor = '#c0392b';
            return;
        }
        if (!isValidEmail(val)) {
            showNewsMsg('⚠️ Enter a valid email — e.g. name@example.com', '#c0392b');
            input.style.borderColor = '#c0392b';
            return;
        }

        showNewsMsg('✅ Thank you! Sweet deals are on their way 🎂', '#27ae60');
        input.style.borderColor = '#27ae60';
        input.value = '';
        setTimeout(function () { msg.textContent = ''; input.style.borderColor = ''; }, 4000);
    });

    input.addEventListener('input', function () { msg.textContent = ''; input.style.borderColor = ''; });

    function showNewsMsg(text, color) { msg.textContent = text; msg.style.color = color; }
}


/* ================================================================
   ── EXISTING FEATURE 3 ── DARK / LIGHT THEME TOGGLE
   Button in header; preference saved in localStorage
   ================================================================ */
var DARK_CSS = [
    'body.dark-mode{background:#1a1a2e!important;color:#e0e0e0!important}',
    'body.dark-mode header{background:#16213e!important}',
    'body.dark-mode .logo{color:#d4a017!important}',
    'body.dark-mode .nav-menu a{color:#e0e0e0!important}',
    'body.dark-mode .main-heading{background:#16213e!important}',
    'body.dark-mode .main-heading h1{color:#e0e0e0!important}',
    'body.dark-mode .service-card.purple{background:#2c2c54!important}',
    'body.dark-mode .service-card.purple h2,body.dark-mode .service-card.purple h3,body.dark-mode .service-card.purple p{color:#e0e0e0!important}',
    'body.dark-mode .shop-section{background:#1e1e3f!important}',
    'body.dark-mode .shop-header h2,body.dark-mode .product-card h3{color:#e0e0e0!important}',
    'body.dark-mode .testimonials{background:#1a1a2e!important}',
    'body.dark-mode .testimonials h2{color:#e0e0e0!important}',
    'body.dark-mode .testimonial-card{background:#16213e!important}',
    'body.dark-mode .testimonial-text{color:#bbb!important}',
    'body.dark-mode .testimonial-author{color:#e0e0e0!important}',
    'body.dark-mode .speciality{background:#1a1a2e!important}',
    'body.dark-mode .speciality h2,body.dark-mode .speciality-item h3{color:#e0e0e0!important}',
    'body.dark-mode .search-footer{background:#16213e!important;color:#aaa!important}',
    'body.dark-mode footer{background:#0f3460!important}',
    'body.dark-mode .footer-section h3{color:#e0e0e0!important}',
    'body.dark-mode .footer-section a{color:#ccc!important}',
    'body.dark-mode .footer-bottom{color:#aaa!important;border-top-color:#333!important}',
    'body.dark-mode #js-modal-inner{background:#16213e!important}',
    'body.dark-mode #js-modal-title{color:#e0e0e0!important}',
    'body.dark-mode #js-modal-msg{color:#bbb!important}'
].join('');

function applyTheme(dark) {
    var btn = document.getElementById('theme-toggle-btn');
    if (dark) {
        document.body.classList.add('dark-mode');
        btn.textContent = '☀️ Light Mode';
    } else {
        document.body.classList.remove('dark-mode');
        btn.textContent = '🌙 Dark Mode';
    }
}

function initThemeToggle() {
    var style = document.createElement('style');
    style.textContent = DARK_CSS;
    document.head.appendChild(style);

    var btn = document.createElement('button');
    btn.id  = 'theme-toggle-btn';
    btn.style.cssText = 'padding:7px 15px;border:2px solid #E91E8C;border-radius:20px;' +
        'background:transparent;color:#E91E8C;font-weight:bold;cursor:pointer;font-size:13px;' +
        'white-space:nowrap;margin-right:10px;';

    var nav       = document.querySelector('nav.container');
    var menuToggle = document.querySelector('.menu-toggle');
    nav.insertBefore(btn, menuToggle);

    var saved = localStorage.getItem('monginis-theme');
    applyTheme(saved === 'dark');

    btn.addEventListener('click', function () {
        var nowDark = !document.body.classList.contains('dark-mode');
        applyTheme(nowDark);
        localStorage.setItem('monginis-theme', nowDark ? 'dark' : 'light');
    });
}


/* ================================================================
   ── EXISTING FEATURE 4 ── MOBILE HAMBURGER MENU
   Opens/closes nav; bars animate into X
   ================================================================ */
function initMobileNav() {
    var toggle = document.querySelector('.menu-toggle');
    var menu   = document.querySelector('.nav-menu');

    var style = document.createElement('style');
    style.textContent = [
        '.nav-menu.js-open{display:flex!important;animation:slideDown 0.25s ease}',
        '@keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}',
        '.menu-toggle span{display:block;transition:transform 0.3s,opacity 0.3s}',
        '.menu-toggle.js-open span:nth-child(1){transform:rotate(45deg) translate(5px,6px)}',
        '.menu-toggle.js-open span:nth-child(2){opacity:0}',
        '.menu-toggle.js-open span:nth-child(3){transform:rotate(-45deg) translate(5px,-6px)}'
    ].join('');
    document.head.appendChild(style);

    toggle.addEventListener('click', function () {
        var open = menu.classList.toggle('js-open');
        toggle.classList.toggle('js-open', open);
    });

    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            menu.classList.remove('js-open');
            toggle.classList.remove('js-open');
        });
    });

    document.addEventListener('click', function (e) {
        if (!toggle.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove('js-open');
            toggle.classList.remove('js-open');
        }
    });
}


/* ================================================================
   ── EXISTING FEATURE 5 ── INTERACTIVE NAVIGATION
   Smooth scroll + active link highlight on scroll
   ================================================================ */
function initInteractiveNav() {
    var links  = document.querySelectorAll('.nav-menu a[href^="#"]');
    var header = document.querySelector('header');

    links.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var target = document.querySelector(link.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            var offset = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 8;
            window.scrollTo({ top: offset, behavior: 'smooth' });
        });
    });

    var style = document.createElement('style');
    style.textContent = '.nav-menu a.nav-active{color:#E91E8C!important;font-weight:700;border-bottom:2px solid #E91E8C;padding-bottom:2px;}';
    document.head.appendChild(style);

    var sections = [];
    links.forEach(function (link) {
        var sec = document.querySelector(link.getAttribute('href'));
        if (sec) sections.push({ link: link, sec: sec });
    });

    function updateActive() {
        var sy = window.scrollY;
        var hh = header.offsetHeight + 10;
        var current = null;
        sections.forEach(function (item) {
            if (item.sec.getBoundingClientRect().top + sy - hh <= sy) current = item;
        });
        links.forEach(function (l) { l.classList.remove('nav-active'); });
        if (current) current.link.classList.add('nav-active');
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
}


/* ================================================================
   ── NEW FEATURE 6 ── IMAGE SLIDER / GALLERY
   Hero product images auto-slide every 3s.
   Prev / Next arrow buttons for manual control.
   Active dot indicator shows current slide.
   ================================================================ */
function initImageSlider() {
    var container = document.querySelector('.hero-products');
    if (!container) return;

    var imgs = container.querySelectorAll('.hero-product-img');
    if (imgs.length < 2) return;

    var current = 0;
    var total   = imgs.length;
    var timer;

    /* -- Inject slider styles -- */
    var style = document.createElement('style');
    style.textContent = [
        '.hero-products{position:relative;overflow:hidden;width:100%;max-width:500px;}',
        '.hero-product-img{',
            'display:none!important;width:100%!important;height:300px!important;',
            'border-radius:15px;object-fit:cover;transition:opacity 0.5s ease;}',
        '.hero-product-img.slide-active{display:block!important;opacity:1;}',
        '.slider-btn{',
            'position:absolute;top:50%;transform:translateY(-50%);',
            'background:rgba(255,255,255,0.85);border:none;border-radius:50%;',
            'width:38px;height:38px;font-size:18px;cursor:pointer;z-index:10;',
            'box-shadow:0 2px 8px rgba(0,0,0,0.2);transition:background 0.2s;}',
        '.slider-btn:hover{background:#E91E8C;color:#fff;}',
        '#slider-prev{left:8px;}',
        '#slider-next{right:8px;}',
        '.slider-dots{',
            'display:flex;justify-content:center;gap:8px;margin-top:12px;}',
        '.slider-dot{',
            'width:10px;height:10px;border-radius:50%;',
            'background:#ccc;border:none;cursor:pointer;transition:background 0.3s;}',
        '.slider-dot.active{background:#E91E8C;}'
    ].join('');
    document.head.appendChild(style);

    /* -- Show a specific slide -- */
    function goTo(index) {
        imgs[current].classList.remove('slide-active');
        dots[current].classList.remove('active');
        current = (index + total) % total;
        imgs[current].classList.add('slide-active');
        dots[current].classList.add('active');
    }

    /* -- Auto-advance -- */
    function startAuto() { timer = setInterval(function () { goTo(current + 1); }, 3000); }
    function stopAuto()  { clearInterval(timer); }

    /* -- Prev / Next buttons -- */
    var prev = document.createElement('button');
    prev.id        = 'slider-prev';
    prev.className = 'slider-btn';
    prev.innerHTML = '&#8249;';
    prev.setAttribute('aria-label', 'Previous');

    var next = document.createElement('button');
    next.id        = 'slider-next';
    next.className = 'slider-btn';
    next.innerHTML = '&#8250;';
    next.setAttribute('aria-label', 'Next');

    container.appendChild(prev);
    container.appendChild(next);

    prev.addEventListener('click', function () { stopAuto(); goTo(current - 1); startAuto(); });
    next.addEventListener('click', function () { stopAuto(); goTo(current + 1); startAuto(); });

    /* -- Dot indicators -- */
    var dotsWrap = document.createElement('div');
    dotsWrap.className = 'slider-dots';
    var dots = [];
    for (var i = 0; i < total; i++) {
        var dot = document.createElement('button');
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', 'Slide ' + (i + 1));
        (function (idx) {
            dot.addEventListener('click', function () { stopAuto(); goTo(idx); startAuto(); });
        })(i);
        dotsWrap.appendChild(dot);
        dots.push(dot);
    }
    container.insertAdjacentElement('afterend', dotsWrap);

    /* -- Init first slide -- */
    imgs[0].classList.add('slide-active');
    dots[0].classList.add('active');
    startAuto();
}


/* ================================================================
   ── NEW FEATURE 7 ── BACK-TO-TOP BUTTON
   Appears after scrolling 300px down.
   Smooth-scrolls to top on click.
   ================================================================ */
function initBackToTop() {
    /* -- Create button -- */
    var btn = document.createElement('button');
    btn.id  = 'back-to-top';
    btn.innerHTML  = '&#8679;';
    btn.setAttribute('aria-label', 'Back to top');
    btn.style.cssText = [
        'position:fixed;bottom:30px;right:30px;z-index:8888;',
        'width:46px;height:46px;border-radius:50%;',
        'background:#E91E8C;color:#fff;border:none;',
        'font-size:22px;cursor:pointer;',
        'box-shadow:0 4px 14px rgba(233,30,140,0.4);',
        'opacity:0;pointer-events:none;',
        'transition:opacity 0.3s,transform 0.3s;',
        'transform:translateY(10px);'
    ].join('');
    document.body.appendChild(btn);

    /* -- Show / hide on scroll -- */
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            btn.style.opacity = '1';
            btn.style.pointerEvents = 'auto';
            btn.style.transform = 'translateY(0)';
        } else {
            btn.style.opacity = '0';
            btn.style.pointerEvents = 'none';
            btn.style.transform = 'translateY(10px)';
        }
    }, { passive: true });

    /* -- Scroll to top on click -- */
    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


/* ================================================================
   ── NEW FEATURE 8 ── PRODUCT CARD HOVER POPUP (TOOLTIP)
   Hovering / clicking a product card shows a quick-info popup
   with the product name and a short description.
   ================================================================ */
function initProductTooltips() {
    /* Product info map: alt text → description */
    var info = {
        'Wedding Cake'    : 'Elegant multi-tier wedding cakes crafted to make your big day unforgettable! 💍',
        'Photo Cake'      : 'Personalised photo cakes printed with edible ink — perfect for any occasion! 📸',
        'E-Motion Cake'   : 'Animated e-motion cakes that move! A truly memorable celebration. 🎬',
        '3D Cake'         : 'Stunning 3D sculpted cakes that look almost too good to eat! 🎨',
        'Pastry'          : 'Freshly baked pastries with premium ingredients. Crispy, flaky perfection! 🥐',
        'Chocolate Cake'  : 'Rich Belgian chocolate cake — every bite is pure heaven. 🍫',
        'Coffee and Dessert':'Smooth coffee-infused cakes that pair beautifully with your morning brew. ☕',
        'Brownie'         : 'Dense, fudgy brownies loaded with chocolate chips. Impossible to resist! 🍫'
    };

    /* -- Tooltip element -- */
    var tip = document.createElement('div');
    tip.id  = 'prod-tooltip';
    tip.style.cssText = [
        'position:fixed;z-index:8000;max-width:220px;',
        'background:#fff;border-radius:10px;padding:12px 15px;',
        'box-shadow:0 6px 20px rgba(0,0,0,0.15);',
        'pointer-events:none;opacity:0;',
        'transition:opacity 0.25s;font-size:13px;line-height:1.5;',
        'border-top:3px solid #E91E8C;'
    ].join('');
    document.body.appendChild(tip);

    /* -- Attach to each product card -- */
    document.querySelectorAll('.product-card').forEach(function (card) {
        var img  = card.querySelector('img');
        var name = card.querySelector('h3');
        if (!img) return;

        var key  = img.getAttribute('alt') || (name ? name.textContent : '');
        var desc = info[key] || 'A delicious Monginis specialty made with love! 🎂';
        var label = name ? name.textContent : key;

        card.style.cursor = 'pointer';

        function showTip(e) {
            tip.innerHTML = '<strong style="color:#E91E8C;">' + label + '</strong><br>' + desc;
            tip.style.opacity = '1';
            moveTip(e);
        }
        function moveTip(e) {
            var x = e.clientX + 14;
            var y = e.clientY - 10;
            /* keep inside viewport */
            if (x + 230 > window.innerWidth) x = e.clientX - 234;
            if (y + 100 > window.innerHeight) y = e.clientY - 110;
            tip.style.left = x + 'px';
            tip.style.top  = y + 'px';
        }
        function hideTip() { tip.style.opacity = '0'; }

        card.addEventListener('mouseenter', showTip);
        card.addEventListener('mousemove',  moveTip);
        card.addEventListener('mouseleave', hideTip);
        /* Also works on touch/click */
        card.addEventListener('click', function (e) {
            if (tip.style.opacity === '1') { hideTip(); } else { showTip(e); }
        });
    });
}


/* ================================================================
   ── NEW FEATURE 9 ── COUNTDOWN TIMER
   Counts down to the next big Monginis sale (set 7 days from now).
   Displayed as a live banner above the promo section.
   ================================================================ */
function initCountdownTimer() {
    /* Set target = 7 days from now (you can change this date) */
    var target = new Date();
    target.setDate(target.getDate() + 7);
    target.setHours(0, 0, 0, 0);

    /* -- Build the countdown banner -- */
    var banner = document.createElement('div');
    banner.id  = 'countdown-banner';
    banner.style.cssText = [
        'background:#1a0033;color:#fff;text-align:center;',
        'padding:16px 20px;font-size:15px;'
    ].join('');

    banner.innerHTML = [
        '<span style="margin-right:12px;">🎉 Next Big Sale ends in:</span>',
        '<span id="cd-days"  style="font-weight:bold;color:#FFD700;">00</span>',
        '<span style="margin:0 4px;">d</span>',
        '<span id="cd-hours" style="font-weight:bold;color:#FFD700;">00</span>',
        '<span style="margin:0 4px;">h</span>',
        '<span id="cd-mins"  style="font-weight:bold;color:#FFD700;">00</span>',
        '<span style="margin:0 4px;">m</span>',
        '<span id="cd-secs"  style="font-weight:bold;color:#FFD700;">00</span>',
        '<span style="margin:0 4px;">s</span>'
    ].join('');

    /* Insert above the promo banner section */
    var promo = document.querySelector('.promo-banner');
    if (promo) promo.insertAdjacentElement('beforebegin', banner);
    else document.body.insertAdjacentElement('afterbegin', banner);

    /* -- Tick every second -- */
    function tick() {
        var now  = new Date().getTime();
        var diff = target.getTime() - now;

        if (diff <= 0) {
            banner.innerHTML = '🎉 The Sale is LIVE right now! Use code <strong>MONGINIS</strong> for 10% OFF!';
            return;
        }

        var days  = Math.floor(diff / (1000 * 60 * 60 * 24));
        var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        var secs  = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
        document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('cd-mins').textContent  = String(mins).padStart(2, '0');
        document.getElementById('cd-secs').textContent  = String(secs).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
}


/* ================================================================
   ── NEW FEATURE 10 ── SCROLL REVEAL ANIMATION
   Sections and cards fade + slide up into view as you scroll.
   Uses IntersectionObserver (no library needed).
   ================================================================ */
function initScrollReveal() {
    /* -- Inject reveal CSS -- */
    var style = document.createElement('style');
    style.textContent = [
        '.reveal{opacity:0;transform:translateY(40px);transition:opacity 0.6s ease,transform 0.6s ease;}',
        '.reveal.revealed{opacity:1;transform:translateY(0);}',
        /* Stagger children inside grids */
        '.product-card.reveal:nth-child(2){transition-delay:0.1s}',
        '.product-card.reveal:nth-child(3){transition-delay:0.2s}',
        '.product-card.reveal:nth-child(4){transition-delay:0.3s}',
        '.testimonial-card.reveal:nth-child(2){transition-delay:0.15s}',
        '.testimonial-card.reveal:nth-child(3){transition-delay:0.3s}',
        '.speciality-item.reveal:nth-child(2){transition-delay:0.1s}',
        '.speciality-item.reveal:nth-child(3){transition-delay:0.2s}',
        '.speciality-item.reveal:nth-child(4){transition-delay:0.3s}'
    ].join('');
    document.head.appendChild(style);

    /* -- Add reveal class to target elements -- */
    var targets = [
        '.main-heading h1',
        '.service-card',
        '.shop-header',
        '.product-card',
        '.testimonial-card',
        '.speciality-item',
        '.newsletter h2',
        '.newsletter p',
        '.newsletter-form',
        '.promo-banner h2',
        '.promo-banner p',
        '#countdown-banner'
    ];
    targets.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
            el.classList.add('reveal');
        });
    });

    /* -- Observe and trigger -- */
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // animate once only
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll('.reveal').forEach(function (el) {
            observer.observe(el);
        });
    } else {
        /* Fallback for old browsers: show everything */
        document.querySelectorAll('.reveal').forEach(function (el) {
            el.classList.add('revealed');
        });
    }
}


/* ================================================================
   INIT — runs once the full DOM is ready
   ================================================================ */
document.addEventListener('DOMContentLoaded', function () {

    /* ── Existing 5 features ── */
    buildModal();
    initButtonInteractions();   // 1 — Order/Store modal
    initFormValidation();       // 2 — Newsletter validation
    initThemeToggle();          // 3 — Dark/Light theme
    initMobileNav();            // 4 — Hamburger menu
    initInteractiveNav();       // 5 — Smooth scroll + active link

    /* ── New 5 features ── */
    initImageSlider();          // 6 — Hero image auto-slider
    initBackToTop();            // 7 — Back to top button
    initProductTooltips();      // 8 — Product hover tooltips
    initCountdownTimer();       // 9 — Countdown to next sale
    initScrollReveal();         // 10 — Scroll reveal animations

    console.log('✅ Monginis script_v2.js — all 10 features loaded!');
});