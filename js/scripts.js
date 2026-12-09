/* Mahmoud Mohamed, portfolio. Plain JavaScript, no dependencies. */
(function () {
    'use strict';

    /* ---------- mobile menu ---------- */
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('navMenu');

    function closeMenu() {
        if (!menu || !toggle) return;
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
    }

    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            var open = menu.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        });

        menu.addEventListener('click', function (e) {
            if (e.target.closest('a')) closeMenu();
        });

        document.addEventListener('click', function (e) {
            if (!menu.classList.contains('open')) return;
            if (e.target.closest('.header-inner')) return;
            closeMenu();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeMenu();
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth >= 900) closeMenu();
        });
    }

    /* ---------- reveal on scroll ---------- */
    var targets = document.querySelectorAll(
        '.section-head, .card, .skill-group, .edu, .contact-grid, .facts'
    );

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
        targets.forEach(function (el) { el.classList.add('in'); });
    } else {
        targets.forEach(function (el) { el.classList.add('reveal'); });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        targets.forEach(function (el) { observer.observe(el); });
    }

    /* ---------- screenshot lightbox ---------- */
    var box = document.getElementById('lightbox');
    var boxImg = document.getElementById('lbImg');
    var boxCaption = document.getElementById('lbCaption');
    var btnClose = document.getElementById('lbClose');
    var btnPrev = document.getElementById('lbPrev');
    var btnNext = document.getElementById('lbNext');
    var thumbs = Array.prototype.slice.call(document.querySelectorAll('.thumb'));
    var index = 0;
    var lastFocus = null;

    function show(i) {
        if (!thumbs.length) return;
        index = (i + thumbs.length) % thumbs.length;
        var thumb = thumbs[index];
        var img = thumb.querySelector('img');
        boxImg.src = thumb.getAttribute('data-full');
        boxImg.alt = img ? img.alt : '';
        boxCaption.textContent = thumb.getAttribute('data-caption') || '';
    }

    function openBox(i) {
        if (!box) return;
        lastFocus = document.activeElement;
        show(i);
        box.hidden = false;
        document.body.style.overflow = 'hidden';
        if (btnClose) btnClose.focus();
    }

    function closeBox() {
        if (!box) return;
        box.hidden = true;
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    }

    thumbs.forEach(function (thumb, i) {
        thumb.addEventListener('click', function () { openBox(i); });
    });

    if (box) {
        btnClose.addEventListener('click', closeBox);
        btnPrev.addEventListener('click', function () { show(index - 1); });
        btnNext.addEventListener('click', function () { show(index + 1); });

        box.addEventListener('click', function (e) {
            if (e.target === box) closeBox();
        });

        document.addEventListener('keydown', function (e) {
            if (box.hidden) return;
            if (e.key === 'Escape') closeBox();
            if (e.key === 'ArrowLeft') show(index - 1);
            if (e.key === 'ArrowRight') show(index + 1);
        });
    }

    /* ---------- footer year ---------- */
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
})();
