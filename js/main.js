/**
 * КАПСУЛА ВРЕМЕНИ МГУПИ — 90 ЛЕТ ИСТОРИИ
 * Three.js 3D-капсула, временная шкала, валидация форм
 */

// ==========================================
// DATA
// ==========================================

const ERA_ICONS = {
    foundation: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/></svg>`,
    growth: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V12"/><path d="M12 12C12 7 7 3 2 3c0 5 4 10 10 10z"/><path d="M12 12c0-5 5-9 10-9 0 5-4 9-10 9z"/></svg>`,
    books: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8M8 11h6"/></svg>`,
    computer: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 8h.01M12 8h5"/></svg>`,
    graduation: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10l-10-5L2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 10v6"/></svg>`,
    rocket: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`
};

function eraIconSvg(key, size = 24) {
    const icon = ERA_ICONS[key] || ERA_ICONS.foundation;
    return icon.replace(/width="\d+"/, `width="${size}"`).replace(/height="\d+"/, `height="${size}"`);
}

const ERAS = [
    { id: '1936-1945', years: '1936–1945', title: 'Основание', desc: 'Создание Московского института приборостроения. Первые студенты, первые преподаватели, заложены традиции.', event: 'Основание вуза', icon: 'foundation' },
    { id: '1946-1960', years: '1946–1960', title: 'Послевоенные годы', desc: 'Восстановление и развитие после войны. Открытие новых факультетов, укрепление материальной базы.', event: 'Восстановление', icon: 'growth' },
    { id: '1961-1980', years: '1961–1980', title: 'Расцвет', desc: 'Золотой век МГУПИ. Выпуск тысяч инженеров, научные открытия, международное сотрудничество.', event: 'Расцвет вуза', icon: 'books' },
    { id: '1981-2000', years: '1981–2000', title: 'Технологии', desc: 'Внедрение компьютерных технологий в образование. Создание кафедры компьютерного дизайна.', event: 'Цифровизация', icon: 'computer' },
    { id: '2001-2010', years: '2001–2010', title: 'Новый век', desc: 'Модернизация программ, вхождение в рейтинги лучших вузов, новый статус университета.', event: 'Статус университета', icon: 'graduation' },
    { id: '2011-2026', years: '2011–2026', title: 'Цифровая эра', desc: 'Полная цифровая трансформация, онлайн-образование, подготовка к 90-летнему юбилею.', event: '90 лет МГУПИ', icon: 'rocket' }
];

const CATEGORIES = {
    memory:    { label: 'Воспоминание', color: '#ff9800', class: 'category-memory' },
    wish:      { label: 'Пожелание',    color: '#4caf50', class: 'category-wish' },
    story:     { label: 'История',      color: '#2196f3', class: 'category-story' },
    gratitude: { label: 'Благодарность',color: '#e91b75', class: 'category-gratitude' }
};

const INITIAL_MESSAGES = [
    { id: 1, author: 'Анна К.', category: 'memory', era: '2011-2026', text: 'Помню свой первый день в МГУПИ — как вчера. Волнение, новые друзья, первые лекции. За 4 года универ стал вторым домом. Спасибо, МГУПИ!', date: '2024-03-15' },
    { id: 2, author: 'Сергей Петров', category: 'gratitude', era: '1981-2000', text: 'В 1995 году я пришел в МГУПИ юным техником, а ушел инженером. Кафедра приборостроения дала мне все для карьеры. Вечная благодарность моим учителям!', date: '2023-11-20' },
    { id: 3, author: 'Мария С.', category: 'wish', era: '2011-2026', text: 'Желаю МГУПИ процветания и новых достижений! Пусть каждый выпускник несет в мир знания и инновации. С юбилеем!', date: '2025-01-10' },
    { id: 4, author: 'Иван Д.', category: 'story', era: '1961-1980', text: 'В 70-х мы проводили ночи в лабораториях, но это были лучшие годы. Дружба, наука, первые успехи. МГУПИ — ты в моем сердце навсегда.', date: '2022-09-05' },
    { id: 5, author: 'Елена Козлова', category: 'memory', era: '2001-2010', text: 'Выпускница 2008 года. Студенческие годы пролетели незаметно, но воспоминания останутся на всю жизнь. Спасибо за знания!', date: '2024-06-18' },
    { id: 6, author: 'Дмитрий В.', category: 'wish', era: '2011-2026', text: 'МГУПИ, оставайся таким же крутым! Желаю новых высот, больше грантов и самых талантливых студентов!', date: '2025-02-28' },
];

// ==========================================
// STATE
// ==========================================

const state = {
    messages: [],
    filter: 'all',
    selectedEra: null,
    isMobile: window.innerWidth < 768
};

// ==========================================
// LOCAL STORAGE
// ==========================================

function loadMessages() {
    try {
        const stored = localStorage.getItem('mgupi_messages');
        if (stored) {
            state.messages = JSON.parse(stored);
        } else {
            state.messages = [...INITIAL_MESSAGES];
            saveMessages();
        }
    } catch (e) {
        state.messages = [...INITIAL_MESSAGES];
    }
}

function saveMessages() {
    try {
        localStorage.setItem('mgupi_messages', JSON.stringify(state.messages));
    } catch (e) {
        console.warn('localStorage недоступен');
    }
}

function getMessagesByEra(eraId) {
    return state.messages.filter(m => m.era === eraId).length;
}

// ==========================================
// THREE.JS 3D CAPSULE
// ==========================================

class Capsule3D {
    constructor(canvas) {
        this.canvas = canvas;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.particles = null;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.mouseWorld = new THREE.Vector3();
        this.isHovering = false;
        this.hoveredIndex = -1;
        this.animationId = null;
        this.clock = new THREE.Clock();
        this.messageCount = state.messages.length;
        this.init();
    }

    init() {
        const w = this.canvas.clientWidth;
        const h = this.canvas.clientHeight;

        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
        this.camera.position.z = 5;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(w, h);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Particles
        this.createParticles();

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xc9a84c, 1, 100);
        pointLight.position.set(5, 5, 5);
        this.scene.add(pointLight);

        // Events
        this.onMouseMove = this.onMouseMove.bind(this);
        this.onClick = this.onClick.bind(this);
        this.onResize = this.onResize.bind(this);

        this.canvas.addEventListener('mousemove', this.onMouseMove);
        this.canvas.addEventListener('click', this.onClick);
        this.canvas.addEventListener('touchmove', this.onTouchMove.bind(this), { passive: true });
        this.canvas.addEventListener('touchend', this.onTouchEnd.bind(this), { passive: true });
        window.addEventListener('resize', this.onResize);

        // Start
        this.animate();
    }

    createParticles() {
        const count = state.isMobile ? 300 : 700;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        const velocities = new Float32Array(count * 3);
        const originalPositions = new Float32Array(count * 3);

        const color1 = new THREE.Color(0xc9a84c);
        const color2 = new THREE.Color(0xf0ece0);

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            // Fibonacci sphere distribution
            const phi = Math.acos(1 - 2 * (i + 0.5) / count);
            const theta = Math.PI * (1 + Math.sqrt(5)) * i;

            const r = 2 + (Math.random() - 0.5) * 0.3;
            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            positions[i3] = x;
            positions[i3 + 1] = y;
            positions[i3 + 2] = z;

            originalPositions[i3] = x;
            originalPositions[i3 + 1] = y;
            originalPositions[i3 + 2] = z;

            velocities[i3] = (Math.random() - 0.5) * 0.002;
            velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
            velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;

            const mixRatio = Math.random();
            const c = color1.clone().lerp(color2, mixRatio);
            colors[i3] = c.r;
            colors[i3 + 1] = c.g;
            colors[i3 + 2] = c.b;

            sizes[i] = Math.random() * 0.04 + 0.02;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            size: 0.04,
            vertexColors: true,
            transparent: true,
            opacity: 0.45,
            blending: THREE.NormalBlending,
            depthWrite: false,
            sizeAttenuation: true
        });

        this.particles = new THREE.Points(geometry, material);
        this.particles.userData = { velocities, originalPositions, count };
        this.scene.add(this.particles);
    }

    onMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.mouseWorld.set(this.mouse.x * 5, this.mouse.y * 5, 0);
    }

    onTouchMove(e) {
        if (e.touches.length > 0) {
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouse.y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
            this.mouseWorld.set(this.mouse.x * 5, this.mouse.y * 5, 0);
        }
    }

    onTouchEnd(e) {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObject(this.particles);
        if (intersects.length > 0) {
            const idx = intersects[0].index;
            const msgIndex = idx % state.messages.length;
            if (state.messages[msgIndex]) {
                openDetailModal(state.messages[msgIndex]);
            }
        }
    }

    onClick() {
        if (this.hoveredIndex >= 0 && state.messages[this.hoveredIndex]) {
            openDetailModal(state.messages[this.hoveredIndex % state.messages.length]);
        }
    }

    onResize() {
        const w = this.canvas.clientWidth;
        const h = this.canvas.clientHeight;
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());

        const time = this.clock.getElapsedTime();
        const positions = this.particles.geometry.attributes.position.array;
        const sizes = this.particles.geometry.attributes.size.array;
        const { velocities, originalPositions, count } = this.particles.userData;

        // Gentle rotation
        this.particles.rotation.y += 0.0004;
        this.particles.rotation.x = Math.sin(time * 0.15) * 0.05;

        // Raycasting for hover
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObject(this.particles);

        if (intersects.length > 0) {
            this.hoveredIndex = intersects[0].index % state.messages.length;
            this.canvas.style.cursor = 'pointer';
        } else {
            this.hoveredIndex = -1;
            this.canvas.style.cursor = 'default';
        }

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;

            // Gentle floating animation
            positions[i3] += velocities[i3] + Math.sin(time + i) * 0.0002;
            positions[i3 + 1] += velocities[i3 + 1] + Math.cos(time + i * 0.5) * 0.0002;
            positions[i3 + 2] += velocities[i3 + 2];

            // Mouse repulsion
            if (!state.isMobile) {
                const dx = positions[i3] - this.mouseWorld.x;
                const dy = positions[i3 + 1] - this.mouseWorld.y;
                const dz = positions[i3 + 2] - this.mouseWorld.z;
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < 0.8 && dist > 0.01) {
                    const force = (0.8 - dist) * 0.01;
                    positions[i3] += (dx / dist) * force;
                    positions[i3 + 1] += (dy / dist) * force;
                    positions[i3 + 2] += (dz / dist) * force;
                }
            }

            // Hover effect
            if (i === this.hoveredIndex || (this.hoveredIndex >= 0 && i % state.messages.length === this.hoveredIndex)) {
                sizes[i] = THREE.MathUtils.lerp(sizes[i], 0.1, 0.1);
            } else {
                sizes[i] = THREE.MathUtils.lerp(sizes[i], 0.025 + Math.sin(time * 2 + i) * 0.005, 0.05);
            }

            // Spring back to original position
            const spring = 0.02;
            positions[i3] += (originalPositions[i3] - positions[i3]) * spring;
            positions[i3 + 1] += (originalPositions[i3 + 1] - positions[i3 + 1]) * spring;
            positions[i3 + 2] += (originalPositions[i3 + 2] - positions[i3 + 2]) * spring;
        }

        this.particles.geometry.attributes.position.needsUpdate = true;
        this.particles.geometry.attributes.size.needsUpdate = true;

        this.renderer.render(this.scene, this.camera);
    }

    destroy() {
        if (this.animationId) cancelAnimationFrame(this.animationId);
        this.canvas.removeEventListener('mousemove', this.onMouseMove);
        this.canvas.removeEventListener('click', this.onClick);
        window.removeEventListener('resize', this.onResize);
        this.renderer.dispose();
    }

    addParticleAnimation() {
        // Brief speedup on new message
        const originalSpeed = 0.001;
        let speed = 0.005;
        const decay = () => {
            speed *= 0.95;
            if (speed > originalSpeed) {
                requestAnimationFrame(decay);
            }
        };
        decay();
    }
}

// ==========================================
// NAVIGATION
// ==========================================

function initNav() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Smooth scroll + active link
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // Active section on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                links.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.nav-link[href="#${id}"]`);
                if (active) active.classList.add('active');
            }
        });
    });
}

// ==========================================
// TIMELINE
// ==========================================

function initTimeline() {
    const container = document.getElementById('timelineEras');
    const progress = document.getElementById('timelineProgress');

    // Create era items
    ERAS.forEach((era, index) => {
        const item = document.createElement('div');
        item.className = 'era-item';
        item.dataset.era = era.id;
        item.innerHTML = `
            <div class="era-icon">${eraIconSvg(era.icon, 28)}</div>
            <div class="era-title">${era.title}</div>
            <div class="era-years">${era.years}</div>
            <div class="era-desc">${era.event}</div>
            <div class="era-dot" data-messages="${getMessagesByEra(era.id)} посланий"></div>
        `;

        item.addEventListener('click', () => selectEra(era, item));
        container.appendChild(item);
    });

    // Animate progress bar
    setTimeout(() => {
        progress.style.width = '100%';
    }, 500);

    // Animate era items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.era-item');
                items.forEach((item, i) => {
                    setTimeout(() => item.classList.add('visible'), i * 150);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(container);
}

function selectEra(era, element) {
    // Update active state
    document.querySelectorAll('.era-item').forEach(el => el.classList.remove('active'));
    element.classList.add('active');

    // Remove existing card
    const existing = document.querySelector('.era-card');
    if (existing) existing.remove();

    // Create era detail card
    const card = document.createElement('div');
    card.className = 'era-card glass';
    const messages = state.messages.filter(m => m.era === era.id);
    card.innerHTML = `
        <h3 class="era-card-title">
            <span class="era-card-icon">${eraIconSvg(era.icon, 32)}</span>
            <span>${era.title} (${era.years})</span>
        </h3>
        <p>${era.desc}</p>
        <p style="margin-top: 12px; color: var(--accent-gold);">
            <strong>${messages.length}</strong> посланий оставлено за эту эпоху
        </p>
        ${messages.length > 0 ? `
            <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 8px;">
                ${messages.slice(0, 3).map(m => `
                    <div style="padding: 12px; background: rgba(10,22,40,0.4); border-radius: 8px; font-size: 0.8125rem; cursor: pointer;" onclick="openDetailModalById(${m.id})">
                        <strong style="color: var(--text-cream);">${m.author}</strong>: ${m.text.substring(0, 80)}...
                    </div>
                `).join('')}
                ${messages.length > 3 ? `<p style="font-size: 0.75rem; color: var(--text-dim);">и еще ${messages.length - 3}...</p>` : ''}
            </div>
        ` : '<p style="margin-top: 12px; font-size: 0.8125rem; color: var(--text-dim);">Будь первым, кто оставит послание!</p>'}
    `;

    document.querySelector('.timeline-wrapper').appendChild(card);
    requestAnimationFrame(() => card.classList.add('visible'));
}

// ==========================================
// MESSAGES
// ==========================================

function renderMessages() {
    const grid = document.getElementById('messagesGrid');
    const filtered = state.filter === 'all'
        ? state.messages
        : state.messages.filter(m => m.category === state.filter);

    grid.innerHTML = '';

    filtered.forEach((msg, i) => {
        const cat = CATEGORIES[msg.category];
        const era = ERAS.find(e => e.id === msg.era);
        const card = document.createElement('div');
        card.className = 'message-card';
        card.innerHTML = `
            <div class="message-header">
                <div class="message-avatar">${msg.author.charAt(0)}</div>
                <div class="message-meta">
                    <div class="message-author">${msg.author}</div>
                    <div class="message-date">${formatDate(msg.date)}</div>
                </div>
                <span class="message-category ${cat.class}">${cat.label}</span>
            </div>
            <div class="message-text">${msg.text}</div>
            <div class="message-era-tag">${era ? era.title : ''}</div>
        `;
        card.addEventListener('click', () => openDetailModal(msg));
        grid.appendChild(card);

        // Stagger animation
        setTimeout(() => card.classList.add('visible'), i * 80);
    });
}

function initFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.filter = btn.dataset.filter;
            renderMessages();
        });
    });
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ==========================================
// MODALS
// ==========================================

function initModals() {
    const modal = document.getElementById('messageModal');
    const openBtn = document.getElementById('openFormBtn');
    const closeBtn = document.getElementById('closeModal');

    openBtn.addEventListener('click', () => openModal(modal));
    closeBtn.addEventListener('click', () => closeModal(modal));

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
    });

    // Detail modal
    const detailModal = document.getElementById('detailModal');
    document.getElementById('closeDetailModal').addEventListener('click', () => closeModal(detailModal));
    detailModal.addEventListener('click', (e) => {
        if (e.target === detailModal) closeModal(detailModal);
    });
}

function openModal(modal) {
    modal.classList.add('open');
    modal.style.opacity = '1';
    modal.style.visibility = 'visible';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('open');
    modal.style.opacity = '0';
    modal.style.visibility = 'hidden';
    document.body.style.overflow = '';
}

function openDetailModal(msg) {
    const modal = document.getElementById('detailModal');
    const content = document.getElementById('detailContent');
    const cat = CATEGORIES[msg.category];
    const era = ERAS.find(e => e.id === msg.era);

    content.innerHTML = `
        <div class="detail-header">
            <div class="message-avatar" style="width:48px;height:48px;font-size:1.2rem;">${msg.author.charAt(0)}</div>
            <div>
                <div class="message-author" style="font-size:1rem;">${msg.author}</div>
                <div class="message-date">${formatDate(msg.date)}</div>
            </div>
        </div>
        <span class="message-category ${cat.class}" style="margin-bottom: 16px; display: inline-block;">${cat.label}</span>
        <div class="detail-text">${msg.text}</div>
        <div class="detail-meta">
            <span style="display: flex; align-items: center; gap: 6px;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                ${era ? era.title : ''}
            </span>
            <span>${msg.era}</span>
        </div>
    `;

    openModal(modal);
}

function openDetailModalById(id) {
    const msg = state.messages.find(m => m.id === id);
    if (msg) openDetailModal(msg);
}

// ==========================================
// FORM VALIDATION
// ==========================================

function initForm() {
    const form = document.getElementById('messageForm');
    const nameInput = document.getElementById('authorName');
    const categoryInput = document.getElementById('category');
    const eraInput = document.getElementById('era');
    const messageInput = document.getElementById('message');
    const photoInput = document.getElementById('photo');
    const fileUpload = document.getElementById('fileUpload');
    const filePreview = document.getElementById('filePreview');
    const charCount = document.getElementById('charCount');

    // Character count
    messageInput.addEventListener('input', () => {
        const len = messageInput.value.length;
        charCount.textContent = `${len} / 500`;
        charCount.classList.toggle('warning', len > 450);
        validateField(messageInput);
    });

    // Real-time validation
    nameInput.addEventListener('blur', () => validateField(nameInput));
    categoryInput.addEventListener('change', () => validateField(categoryInput));
    eraInput.addEventListener('change', () => validateField(eraInput));

    // File upload
    fileUpload.addEventListener('click', () => photoInput.click());
    fileUpload.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUpload.style.borderColor = 'var(--accent-gold)';
    });
    fileUpload.addEventListener('dragleave', () => {
        fileUpload.style.borderColor = '';
    });
    fileUpload.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUpload.style.borderColor = '';
        const files = e.dataTransfer.files;
        if (files.length > 0) handleFile(files[0]);
    });
    photoInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) handleFile(e.target.files[0]);
    });

    function handleFile(file) {
        const errorEl = document.getElementById('photoError');

        if (!['image/jpeg', 'image/png'].includes(file.type)) {
            errorEl.textContent = 'Допустимы только JPEG и PNG';
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            errorEl.textContent = 'Файл не должен превышать 2 МБ';
            return;
        }

        errorEl.textContent = '';
        const reader = new FileReader();
        reader.onload = (e) => {
            filePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            filePreview.classList.add('active');
        };
        reader.readAsDataURL(file);
    }

    // Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateField(nameInput);
        const isCategoryValid = validateField(categoryInput);
        const isEraValid = validateField(eraInput);
        const isMessageValid = validateField(messageInput);

        if (!isNameValid || !isCategoryValid || !isEraValid || !isMessageValid) {
            showToast('Пожалуйста, исправьте ошибки в форме', 'error');
            return;
        }

        // Create message
        const newMessage = {
            id: Date.now(),
            author: nameInput.value.trim(),
            category: categoryInput.value,
            era: eraInput.value,
            text: messageInput.value.trim(),
            date: new Date().toISOString().split('T')[0]
        };

        state.messages.unshift(newMessage);
        saveMessages();

        // Update UI
        renderMessages();
        updateStats();
        updateTimelineDots();

        // Close modal and reset
        closeModal(document.getElementById('messageModal'));
        form.reset();
        filePreview.classList.remove('active');
        filePreview.innerHTML = '';
        charCount.textContent = '0 / 500';

        showToast('Послание добавлено в капсулу!');
    });
}

function validateField(field) {
    const errorEl = document.getElementById(`${field.id}Error`);
    let isValid = true;
    let errorMsg = '';

    field.classList.remove('error');

    if (!field.value || !field.value.trim()) {
        isValid = false;
        errorMsg = 'Это поле обязательно';
    } else {
        switch (field.id) {
            case 'authorName':
                if (field.value.trim().length < 2) {
                    isValid = false;
                    errorMsg = 'Минимум 2 символа';
                } else if (!/^[\s\S]*$/.test(field.value)) {
                    isValid = false;
                    errorMsg = 'Некорректное имя';
                }
                break;
            case 'message':
                if (field.value.trim().length < 10) {
                    isValid = false;
                    errorMsg = 'Минимум 10 символов';
                } else if (field.value.trim().length > 500) {
                    isValid = false;
                    errorMsg = 'Максимум 500 символов';
                }
                break;
        }
    }

    if (!isValid) {
        field.classList.add('error');
        if (errorEl) errorEl.textContent = errorMsg;
    } else {
        if (errorEl) errorEl.textContent = '';
    }

    return isValid;
}

// ==========================================
// TOAST
// ==========================================

function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');
    toastMsg.textContent = msg;

    if (type === 'error') {
        toast.querySelector('svg').style.color = 'var(--error)';
    } else {
        toast.querySelector('svg').style.color = 'var(--success)';
    }

    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ==========================================
// STATS
// ==========================================

function updateStats() {
    const msgCount = document.getElementById('msgCount');
    const daysLeft = document.getElementById('daysLeft');

    // Animate counter
    animateCounter(msgCount, 0, state.messages.length, 1500);

    // Days until October 1, 2026
    const target = new Date('2026-10-01');
    const now = new Date();
    const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    animateCounter(daysLeft, 0, Math.max(0, diff), 1500);
}

function animateCounter(el, start, end, duration) {
    const startTime = performance.now();
    const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(start + (end - start) * eased);
        if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
}

function updateTimelineDots() {
    document.querySelectorAll('.era-item').forEach(item => {
        const eraId = item.dataset.era;
        const count = getMessagesByEra(eraId);
        const dot = item.querySelector('.era-dot');
        dot.dataset.messages = `${count} посланий`;
    });
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.section-header, .message-card').forEach(el => {
        observer.observe(el);
    });
}

// ==========================================
// LOADING
// ==========================================

function hideLoading() {
    const loading = document.getElementById('loading');
    loading.classList.add('hidden');
}

// ==========================================
// INIT
// ==========================================

let capsule3D = null;

document.addEventListener('DOMContentLoaded', () => {
    loadMessages();
    initNav();
    initTimeline();
    initFilters();
    initModals();
    initForm();
    initScrollAnimations();

    // Three.js
    const canvas = document.getElementById('capsuleCanvas');
    if (canvas) {
        try {
            capsule3D = new Capsule3D(canvas);
        } catch (e) {
            console.warn('WebGL не поддерживается:', e);
            canvas.style.display = 'none';
        }
    }

    renderMessages();
    updateStats();

    // Hide loading after everything
    setTimeout(hideLoading, 1000);
});

// Expose for inline onclick handlers
window.openDetailModalById = openDetailModalById;
