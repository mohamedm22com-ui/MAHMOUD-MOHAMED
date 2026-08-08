const glow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
});

const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.15 });

reveals.forEach(element => {
    revealObserver.observe(element);
});

/* ===== Mobile Menu Toggle ===== */
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });
}

/* ===== Light / Dark Mode Toggle ===== */
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

/* ===== Live Database Viewer ===== */
/* لما تجهز بيانات حقيقية، حطها هنا في هذا الشكل: */
/* window.DB_DATA = { columns: ["Player","Team","Goals"], rows: [["Ahmed","Team A","5"], ...] }; */

function renderDbTable(data) {
    const emptyEl = document.getElementById('dbEmpty');
    const wrapEl = document.querySelector('.db-table-wrap');
    const headEl = document.getElementById('dbTableHead');
    const bodyEl = document.getElementById('dbTableBody');
    if (!emptyEl || !wrapEl || !headEl || !bodyEl) return;

    if (!data || !data.rows || !data.rows.length) return;

    emptyEl.style.display = 'none';
    wrapEl.style.display = 'block';

    headEl.innerHTML = data.columns.map(c => `<th>${c}</th>`).join('');
    bodyEl.innerHTML = data.rows.map(row =>
            `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`
    ).join('');

    const searchInput = document.getElementById('dbSearch');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.trim().toLowerCase();
            bodyEl.querySelectorAll('tr').forEach(tr => {
                const text = tr.textContent.toLowerCase();
                tr.style.display = text.includes(q) ? '' : 'none';
            });
        });
    }
}

if (window.DB_DATA) {
    renderDbTable(window.DB_DATA);
}

/* ===== Screenshot Gallery Lightbox ===== */
const galleryThumbs = Array.from(document.querySelectorAll('.gallery-thumb'));
const lightbox = document.getElementById('lightbox');

if (galleryThumbs.length && lightbox) {
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        const thumb = galleryThumbs[currentIndex];
        lightboxImg.src = thumb.dataset.full;
        lightboxImg.alt = thumb.dataset.caption || '';
        lightboxCaption.textContent = thumb.dataset.caption || '';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    function showRelative(step) {
        currentIndex = (currentIndex + step + galleryThumbs.length) % galleryThumbs.length;
        openLightbox(currentIndex);
    }

    galleryThumbs.forEach((thumb, i) => {
        thumb.addEventListener('click', () => openLightbox(i));
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => showRelative(-1));
    nextBtn.addEventListener('click', () => showRelative(1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showRelative(-1);
        if (e.key === 'ArrowRight') showRelative(1);
    });
}