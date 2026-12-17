/* ============================================================
   Fuffaflix — app TMDB + player VixSrc
   Interfaccia in stile watched.cx
   ============================================================ */
(() => {
    'use strict';

    const API_KEY = '19a3e7d1a5356e8daa2323dabc5e1a2d';
    const TMDB = 'https://api.themoviedb.org/3';
    const IMG = 'https://image.tmdb.org/t/p/';
    const VIX = 'https://vixsrc.to';
    const LS_LIST = 'fuffaflix_watchlist';
    const LS_PROGRESS = 'fuffaflix_progress';

    const PROVIDERS = [
        { id: 8,    name: 'Netflix',     logo: 'wwemzKWzjKYJFfCeiB57q3r4Bcm.png' },
        { id: 119,  name: 'Prime Video', logo: 'ifhbNuuVnlwYy5oXA5VIb2YR8AZ.png' },
        { id: 337,  name: 'Disney+',     logo: '1edZOYAfoyZyZ3rklNSiUpXX30Q.png' },
        { id: 1899, name: 'HBO Max',     logo: 'nmU0UMDJB3dRRQSTUqawzF2Od1a.png' },
        { id: 15,   name: 'Hulu',        logo: 'pqUTCleNUiTLAVlelGxUgWn1ELh.png' },
        { id: 531,  name: 'Paramount+',  logo: 'fi83B1oztoS47xxcemFdPMhIzK.png' },
        { id: 2,    name: 'Apple TV+',   logo: '4KAy34EHvRM25Ih8wb82AuGU7zJ.png' },
        { id: 386,  name: 'Peacock',     logo: 'gIAcGTjKKr0KOHL5s4O36roJ8p7.png' },
        { id: 330,  name: 'Starz',       logo: 'qx3Y9LCaK4mq1ykFuDIfjshlo3U.png' },
        { id: 525,  name: 'AMC+',        logo: 'hECpNxPnJowi91GQ1uAXevmk2g1.png' },
        { id: 309,  name: 'Discovery+',  logo: 'iKvdFk5lpbvs4g0vd6yVUcV36i3.png' },
        { id: 354,  name: 'Crunchyroll', logo: 'qqyXcZlJQKlRmAD1TCKV7mGLQlt.png' }
    ];

    const GENRES = {
        movie: [
            [28, 'Azione'], [12, 'Avventura'], [16, 'Animazione'], [35, 'Commedia'],
            [80, 'Crime'], [99, 'Documentario'], [18, 'Drammatico'], [10751, 'Famiglia'],
            [14, 'Fantasy'], [36, 'Storico'], [10402, 'Musica'], [9648, 'Mistero'],
            [10749, 'Romantico'], [878, 'Fantascienza'], [53, 'Thriller'], [10752, 'Guerra'], [37, 'Western']
        ],
        tv: [
            [10759, 'Azione e avventura'], [16, 'Animazione'], [35, 'Commedia'], [80, 'Crime'],
            [99, 'Documentario'], [18, 'Drammatico'], [10751, 'Famiglia'], [10762, 'Bambini'],
            [9648, 'Mistero'], [10764, 'Reality'], [10765, 'Fantascienza e fantasy'],
            [10766, 'Soap'], [10768, 'Guerra e politica'], [37, 'Western']
        ]
    };

    const HOME_ROWS = [
        { title: 'Film di Natale', type: 'movie', path: '/discover/movie', params: { with_keywords: '207317', sort_by: 'popularity.desc', 'vote_count.gte': '20' }, href: '#/movies' },
        { title: 'I più votati', type: 'movie', path: '/discover/movie', params: { sort_by: 'vote_average.desc', 'vote_count.gte': '1000' } },
        { title: 'Migliori serie della settimana', type: 'tv', path: '/trending/tv/week' },
        { title: 'Migliori film della settimana', type: 'movie', path: '/trending/movie/week' },
        { title: 'Su Disney+', type: 'movie', path: '/discover/movie', params: { with_watch_providers: '337', watch_region: 'IT', sort_by: 'popularity.desc' } },
        { title: 'Serie TV più votate', type: 'tv', path: '/discover/tv', params: { sort_by: 'vote_average.desc', 'vote_count.gte': '500' } }
    ];

    const ANIME_ROWS = [
        { title: 'In tendenza', type: 'tv', path: '/discover/tv', params: { with_genres: '16', with_original_language: 'ja', sort_by: 'popularity.desc' } },
        { title: 'Popolari questa stagione', type: 'tv', path: '/discover/tv', params: { with_genres: '16', with_original_language: 'ja', sort_by: 'popularity.desc', 'first_air_date.gte': '2025-01-01' } },
        { title: 'I più amati', type: 'tv', path: '/discover/tv', params: { with_genres: '16', with_original_language: 'ja', sort_by: 'vote_average.desc', 'vote_count.gte': '100' } },
        { title: 'Film d’animazione', type: 'movie', path: '/discover/movie', params: { with_genres: '16', sort_by: 'popularity.desc' } }
    ];

    const ICON = {
        play:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19Z"/></svg>',
        plus:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
        check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>',
        star:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7Z"/></svg>',
        chevL: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
        chevR: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
        chevD: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
        random:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
        info:  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
        video: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 8 6 4-6 4Z"/><rect x="2" y="5" width="20" height="14" rx="2"/></svg>',
        list:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
        pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>'
    };

    const main = document.getElementById('main');
    const state = {
        view: 'home',
        type: 'movie',
        detailId: null,
        hero: [],
        heroIndex: 0,
        heroTimer: null,
        heroPaused: false,
        browse: {
            movie: { genre: '', year: '', sort: 'popularity.desc', provider: '', page: 1, total: 1, items: [] },
            tv:    { genre: '', year: '', sort: 'popularity.desc', provider: '', page: 1, total: 1, items: [] }
        },
        searchTimer: null,
        openFilter: null,
        renderToken: 0
    };

    /* ------------------------- utilità ------------------------- */

    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

    function readLS(key) {
        try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
    }

    function itemFrom(node) {
        const raw = node?.closest('[data-item]')?.dataset.item;
        if (!raw) return null;
        try { return JSON.parse(raw); } catch { return null; }
    }
    function writeLS(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* spazio esaurito */ }
    }

    function toast(msg) {
        const t = $('#toast');
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(toast._t);
        toast._t = setTimeout(() => t.classList.remove('show'), 2400);
    }

    async function api(path, params = {}) {
        const url = new URL(TMDB + path);
        url.searchParams.set('api_key', API_KEY);
        url.searchParams.set('language', 'it-IT');
        Object.entries(params).forEach(([k, v]) => {
            if (v !== '' && v != null) url.searchParams.set(k, v);
        });
        const res = await fetch(url);
        if (!res.ok) throw new Error('TMDB ' + res.status);
        return res.json();
    }

    const poster = (item, size = 'w500') => item?.poster_path ? IMG + size + item.poster_path : '';
    const backdrop = (item, size = 'w1280') => item?.backdrop_path ? IMG + size + item.backdrop_path : poster(item, 'w780');
    const itemType = (item) => item.media_type === 'tv' || item.first_air_date ? 'tv' : 'movie';
    const typeOf = (item) => (item?.type === 'movie' || item?.type === 'tv') ? item.type : itemType(item);
    const itemTitle = (item) => item.title || item.name || 'Senza titolo';
    const itemYear = (item) => {
        const d = item.release_date || item.first_air_date || '';
        return d.slice(0, 4) || '—';
    };
    const itemRating = (item) => Number(item.vote_average || 0).toFixed(1);

    function formatDate(raw) {
        if (!raw) return '—';
        const d = new Date(raw);
        if (Number.isNaN(d.getTime())) return '—';
        return d.toLocaleDateString('it-IT', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    function formatRuntime(min) {
        if (!min) return '—';
        const h = Math.floor(min / 60), m = min % 60;
        return h ? `${h}h ${m}m` : `${m}m`;
    }

    const genreName = (type, id) => (GENRES[type] || []).find(g => g[0] === Number(id))?.[1] || '';
    const providerName = (id) => PROVIDERS.find(p => p.id === Number(id))?.name || '';

    function normalize(item, forcedType) {
        const type = forcedType || itemType(item);
        return {
            id: item.id, type, title: itemTitle(item), poster_path: item.poster_path,
            backdrop_path: item.backdrop_path, vote_average: item.vote_average,
            release_date: item.release_date || item.first_air_date, genre_ids: item.genre_ids || [],
            overview: item.overview || '', runtime: item.runtime || 0
        };
    }

    function favKey(item) { return `${typeOf(item)}:${item.id}`; }
    function getList() { return readLS(LS_LIST); }
    function getProgress() { return readLS(LS_PROGRESS).filter(x => (x.progress || 0) < 100); }

    function inList(item) { return getList().some(x => favKey(x) === favKey(item)); }

    function toggleList(item) {
        const list = getList();
        const key = favKey(item);
        const i = list.findIndex(x => favKey(x) === key);
        const data = normalize(item, typeOf(item));
        if (i >= 0) { list.splice(i, 1); toast('Rimosso dalla mia lista'); }
        else { list.unshift(data); toast('Aggiunto alla mia lista'); }
        writeLS(LS_LIST, list);
        $$(`[data-fav="${key}"]`).forEach(b => {
            const on = i < 0;
            const withLabel = !!b.querySelector('span');
            b.classList.toggle('is-on', on);
            b.setAttribute('aria-label', on ? `Rimuovi ${data.title} dalla lista` : `Aggiungi ${data.title} alla lista`);
            b.innerHTML = (on ? ICON.check : ICON.plus) + (withLabel ? `<span>${on ? 'Nella lista' : 'La mia lista'}</span>` : '');
        });
        if (state.view === 'list' || state.view === 'continue') renderRoute();
    }

    function upsertProgress(item, progress) {
        const all = readLS(LS_PROGRESS).filter(x => favKey(x) !== favKey(item));
        all.unshift({ ...normalize(item, typeOf(item)), progress, updatedAt: Date.now(), runtime: item.runtime || 0 });
        writeLS(LS_PROGRESS, all.slice(0, 60));
    }

    function markWatched(item) {
        const all = readLS(LS_PROGRESS).filter(x => favKey(x) !== favKey(item));
        writeLS(LS_PROGRESS, all);
        toast('Segnato come visto');
        if (state.view === 'continue') renderRoute();
    }

    /* ------------------------- riproduzione ------------------------- */

    function playVix(item, season = 1, episode = 1) {
        const type = typeOf(item);
        let url = type === 'tv'
            ? `${VIX}/tv/${item.id}/${season}/${episode}/`
            : `${VIX}/movie/${item.id}/`;
        const p = readLS(LS_PROGRESS).find(x => favKey(x) === `${type}:${item.id}`);
        if (p && p.progress > 0 && p.progress < 100) {
            const seconds = Math.round((p.progress / 100) * (p.runtime || 90) * 60);
            if (seconds > 30) url += `?startAt=${seconds}&lang=it`;
        }
        upsertProgress({ ...item, type }, 0);
        window.open(url, '_blank', 'noopener,noreferrer');
        toast(type === 'tv' ? `Avvio S${season} E${episode} su VixSrc` : 'Avvio su VixSrc');
    }

    async function openTrailer(item) {
        try {
            const data = await api(`/${typeOf(item)}/${item.id}/videos`);
            const vid = (data.results || []).find(v => v.site === 'YouTube' && v.type === 'Trailer')
                     || (data.results || []).find(v => v.site === 'YouTube');
            if (!vid) return toast('Trailer non disponibile');
            window.open(`https://www.youtube.com/watch?v=${vid.key}`, '_blank', 'noopener,noreferrer');
        } catch { toast('Trailer non disponibile'); }
    }

    /* ------------------------- componenti ------------------------- */

    function posterCard(item, opts = {}) {
        const type = typeOf(item);
        const key = `${type}:${item.id}`;
        const on = inList(item);
        const title = itemTitle(item);
        return `
        <div class="poster-card" data-card="${key}" data-item="${esc(JSON.stringify(normalize(item, type)))}">
            <img src="${esc(poster(item))}" alt="${esc(title)}" loading="lazy" decoding="async"
                 onerror="this.style.opacity='0'">
            <span class="poster-edge" aria-hidden="true"></span>
            <a class="poster-link" href="#/title/${type}/${item.id}" aria-label="Dettagli di ${esc(title)}"></a>
            <button class="poster-add ${on ? 'is-on' : ''}" type="button" data-fav="${key}"
                    aria-label="${on ? 'Rimuovi' : 'Aggiungi'} ${esc(title)} ${on ? 'dalla' : 'alla'} lista">${on ? ICON.check : ICON.plus}</button>
            <div class="poster-overlay">
                <button class="poster-play" type="button" data-play="${key}" aria-label="Guarda ${esc(title)}">${ICON.play}</button>
                <span class="poster-meta"><span>${esc(itemYear(item))}</span><span class="eyebrow-sep"></span><span class="rating">${ICON.star}${esc(itemRating(item))}</span></span>
            </div>
        </div>`;
    }

    function castCard(person) {
        const img = person.profile_path ? IMG + 'w342' + person.profile_path : '';
        return `<div class="cast-card">
            <div class="poster-card">
                ${img ? `<img src="${esc(img)}" alt="${esc(person.name)}" loading="lazy" onerror="this.style.opacity='0'">` : '<div style="display:grid;place-items:center;height:100%;color:#6f6f6f">—</div>'}
                <span class="poster-edge" aria-hidden="true"></span>
            </div>
            <strong>${esc(person.name)}</strong>
            <span>${esc(person.character || '')}</span>
        </div>`;
    }

    function carousel(title, items, opts = {}) {
        if (!items || !items.length) return '';
        const cards = items.map(it => opts.cast ? castCard(it) : posterCard(it, opts)).join('');
        return `<section class="carousel" aria-label="${esc(title)}">
            <div class="carousel-head">
                <h2>${esc(title)}</h2>
                ${opts.href ? `<a href="${opts.href}">Vedi tutti</a>` : ''}
            </div>
            <div class="carousel-wrap" data-carousel>
                <button class="carousel-arrow prev" type="button" data-scroll="-1" aria-label="Titoli precedenti">${ICON.chevL}</button>
                <div class="track">${cards}</div>
                <button class="carousel-arrow next" type="button" data-scroll="1" aria-label="Titoli successivi">${ICON.chevR}</button>
            </div>
        </section>`;
    }

    function providerRail() {
        const tiles = PROVIDERS.map(p => `
            <a class="rail-tile" href="#/movies" data-provider="${p.id}" aria-label="${esc(p.name)}" title="${esc(p.name)}">
                <img src="${IMG}w500/${p.logo}" alt="" loading="lazy">
            </a>`).join('');
        return `<section class="rail-section" aria-label="Servizi di streaming">
            <div class="rail-wrap">
                <button class="rail-arrow prev" type="button" data-rail="-1" aria-label="Servizi precedenti">${ICON.chevL}</button>
                <div class="rail" id="serviceRail">${tiles}</div>
                <button class="rail-arrow next" type="button" data-rail="1" aria-label="Altri servizi">${ICON.chevR}</button>
            </div>
        </section>`;
    }

    function heroMarkup(item, sub, opts = {}) {
        const type = typeOf(item);
        const key = `${type}:${item.id}`;
        const on = inList(item);
        const title = itemTitle(item);
        const payload = esc(JSON.stringify(normalize(item, type)));
        const logo = opts.logo ? `<img class="hero-logo" src="${esc(IMG + 'w500' + opts.logo)}" alt="${esc(title)}" onerror="this.remove()">` : '';
        const genres = (item.genre_ids || []).slice(0, 1).map(id => genreName(type, id)).filter(Boolean).join('');
        return `<section class="hero ${opts.detail ? 'detail-hero' : ''}" aria-label="Titolo in evidenza">
            <div class="hero-bg" aria-hidden="true"><img src="${esc(backdrop(item, 'original'))}" alt=""></div>
            <div class="hero-inner">
                <div class="hero-eyebrow">
                    <span class="star">${ICON.star}${esc(itemRating(item))}</span>
                    <span class="eyebrow-sep"></span>
                    <span class="muted ${opts.detail ? 'detail-date' : ''}">${esc(opts.date || itemYear(item))}</span>
                    ${genres ? `<span class="eyebrow-sep"></span><span class="muted">${esc(genres)}</span>` : ''}
                </div>
                ${logo}
                <h1 class="hero-title" ${logo ? 'style="position:absolute;left:-9999px"' : ''}>${esc(title)}</h1>
                <p class="hero-overview">${esc(item.overview || '')}</p>
                <div class="hero-actions">
                    <button class="btn-primary" type="button" data-play="${key}" data-item="${payload}">${ICON.play} Riproduci</button>
                    <button class="btn-glass ${on ? 'is-on' : ''}" type="button" data-fav="${key}" data-item="${payload}" aria-label="${on ? 'Rimuovi' : 'Aggiungi'} ${esc(title)} ${on ? 'dalla' : 'alla'} lista">${on ? ICON.check : ICON.plus}<span>${on ? 'Nella lista' : 'La mia lista'}</span></button>
                    <button class="btn-glass" type="button" data-trailer="${key}" data-item="${payload}" aria-label="Guarda il trailer di ${esc(title)}">${ICON.video}<span>Trailer</span></button>
                    ${opts.detail ? `<button class="btn-glass" type="button" data-watched="${key}" data-item="${payload}" aria-label="Segna ${esc(title)} come visto">${ICON.check}<span>Segna come visto</span></button>` : `<a class="btn-glass" href="#/title/${type}/${item.id}" aria-label="Dettagli di ${esc(title)}">${ICON.info}<span>Dettagli</span></a>`}
                </div>
                ${opts.episodes || ''}
                ${opts.dots ? `<div class="hero-dots" id="heroDots" role="group" aria-label="Titoli in evidenza">
                    <button class="dot-btn pause" type="button" id="heroPause" aria-label="Metti in pausa la rotazione" aria-pressed="false">${ICON.pause}<span class="dot-track"></span></button>
                    ${state.hero.map((_, i) => `<button class="dot-btn ${i === 0 ? 'is-active' : ''}" type="button" data-hero-dot="${i}" aria-label="Vai al titolo ${i + 1}"><span class="dot-track"></span></button>`).join('')}
                </div>` : ''}
            </div>
        </section>`;
    }

    function skeleton(count = 10) {
        return `<div class="skeleton-grid">${Array.from({ length: count }, () => '<div class="skeleton"></div>').join('')}</div>`;
    }

    function emptyState(title, text, icon = ICON.list) {
        return `<div class="empty-state">${icon}<h2>${esc(title)}</h2><p>${esc(text)}</p></div>`;
    }

    /* ------------------------- hero rotante ------------------------- */

    function startHeroRotation() {
        clearInterval(state.heroTimer);
        if (state.heroPaused || state.hero.length < 2) return;
        state.heroTimer = setInterval(() => setHeroIndex((state.heroIndex + 1) % state.hero.length), 7000);
    }

    function setHeroIndex(i) {
        if (!state.hero.length || i === state.heroIndex) return;
        state.heroIndex = i;
        const item = state.hero[i];
        const hero = $('.hero');
        if (!hero) return;
        hero.outerHTML = heroMarkup(item, null, { dots: true });
        $$('[data-hero-dot]').forEach(b => b.classList.toggle('is-active', Number(b.dataset.heroDot) === i));
        const pause = $('#heroPause');
        if (pause && state.heroPaused) {
            pause.classList.add('is-active');
            pause.innerHTML = ICON.play + '<span class="dot-track"></span>';
            pause.setAttribute('aria-label', 'Riprendi la rotazione');
        }
        startHeroRotation();
    }

    /* ------------------------- home / anime ------------------------- */

    async function renderHome() {
        document.title = 'Home · Fuffaflix';
        state.hero = [];
        state.heroIndex = 0;
        main.innerHTML = `<div class="hero" style="min-height:clamp(440px,62vh,660px)"></div>${providerRail()}${skeleton()}`;
        startHeroRotation();

        const token = state.renderToken;
        const list = getList(), progress = getProgress();
        if (progress.length) {
            main.insertAdjacentHTML('beforeend', carousel('Continua a guardare', progress.slice(0, 20), { type: 'tv' }));
        }
        if (list.length) {
            main.insertAdjacentHTML('beforeend', carousel('La mia lista', list.slice(0, 20)));
        }

        try {
            const [movies, shows] = await Promise.all([
                api('/trending/movie/week'),
                api('/trending/tv/week')
            ]);
            if (token !== state.renderToken) return;
            const mixed = [];
            const m = movies.results || [], s = shows.results || [];
            for (let i = 0; i < Math.max(m.length, s.length) && mixed.length < 7; i++) {
                if (m[i]) mixed.push(normalize(m[i], 'movie'));
                if (s[i] && mixed.length < 7) mixed.push(normalize(s[i], 'tv'));
            }
            state.hero = mixed;
            const old = $('.hero');
            if (old) old.outerHTML = heroMarkup(mixed[0], null, { dots: true });
        } catch { /* gestito dalle righe sottostanti */ }

        for (const row of HOME_ROWS) {
            try {
                const data = await api(row.path, { page: 1, ...row.params });
                if (token !== state.renderToken) return;
                const items = (data.results || []).slice(0, 20).map(x => normalize(x, row.type));
                const html = carousel(row.title, items, { href: row.href });
                main.insertAdjacentHTML('beforeend', html);
                $('.skeleton-grid')?.remove();
            } catch { /* riga non disponibile */ }
        }
        $('.skeleton-grid')?.remove();
    }

    async function renderAnime() {
        document.title = 'Anime · Fuffaflix';
        state.hero = [];
        state.heroIndex = 0;
        main.innerHTML = `<div class="hero" style="min-height:clamp(440px,62vh,660px)"></div>${skeleton()}`;
        const token = state.renderToken;
        try {
            const data = await api('/discover/tv', { with_genres: '16', with_original_language: 'ja', sort_by: 'popularity.desc', page: 1 });
            if (token !== state.renderToken) return;
            state.hero = (data.results || []).slice(0, 6).map(x => normalize(x, 'tv'));
            const old = $('.hero');
            if (old) old.outerHTML = heroMarkup(state.hero[0], null, { dots: true });
        } catch { /* nessun hero */ }

        for (const row of ANIME_ROWS) {
            try {
                const data = await api(row.path, { page: 1, ...row.params });
                if (token !== state.renderToken) return;
                main.insertAdjacentHTML('beforeend', carousel(row.title, (data.results || []).slice(0, 20).map(x => normalize(x, row.type))));
                $('.skeleton-grid')?.remove();
            } catch { /* riga non disponibile */ }
        }
        $('.skeleton-grid')?.remove();
    }

    /* ------------------------- browse ------------------------- */

    function sortOptions(type) {
        return [
            ['popularity.desc', 'Popolari'],
            ['vote_average.desc', 'Più votati'],
            [type === 'movie' ? 'release_date.desc' : 'first_air_date.desc', 'Più recenti']
        ];
    }

    function yearsOptions() {
        const out = [['', 'Tutti gli anni']];
        for (let y = new Date().getFullYear(); y >= 1950; y--) out.push([String(y), String(y)]);
        return out;
    }

    function filterPill(key, label, options, value) {
        const current = options.find(o => String(o[0]) === String(value));
        return `<div class="filter-pill ${value ? 'has-value' : ''}" data-pill="${key}">
            <button type="button" data-filter-toggle="${key}" aria-expanded="false">
                ${esc(current ? current[1] : label)} ${ICON.chevD}
            </button>
            <div class="filter-menu" hidden>
                ${options.map(([v, text]) => `<button type="button" data-filter-value="${key}" data-value="${esc(v)}" class="${String(v) === String(value) ? 'is-selected' : ''}">${esc(text)}</button>`).join('')}
            </div>
        </div>`;
    }

    async function renderBrowse(type) {
        state.type = type;
        const isMovie = type === 'movie';
        document.title = isMovie ? 'Film · Fuffaflix' : 'Serie TV · Fuffaflix';
        main.innerHTML = `
            <div class="page-head"><h1>${isMovie ? 'Film' : 'Serie TV'}</h1><p>Scopri nuovi titoli da guardare</p></div>
            <div class="browse-toolbar" id="browseToolbar">
                <button class="random-btn" type="button" id="randomBtn" title="Titolo casuale">${ICON.random}<span>Casuale</span></button>
                <div id="filterPills"></div>
            </div>
            <div id="browseContent">${skeleton()}</div>`;
        drawFilters(type);
        await loadBrowse(type, true);
    }

    function drawFilters(type) {
        const f = state.browse[type];
        const pillHost = $('#filterPills');
        if (!pillHost) return;
        pillHost.style.display = 'flex';
        pillHost.style.gap = '8px';
        pillHost.innerHTML =
            filterPill('genre', 'Tutti i generi', [['', 'Tutti i generi'], ...GENRES[type]], f.genre) +
            filterPill('year', 'Tutti gli anni', yearsOptions(), f.year) +
            filterPill('sort', 'Popolari', sortOptions(type), f.sort) +
            filterPill('provider', 'Tutte le piattaforme', [['', 'Tutte le piattaforme'], ...PROVIDERS.map(p => [p.id, p.name])], f.provider);
    }

    function browseParams(type, page) {
        const f = state.browse[type];
        const p = { page, sort_by: f.sort, include_adult: 'false' };
        if (f.genre) p.with_genres = f.genre;
        if (f.provider) { p.with_watch_providers = f.provider; p.watch_region = 'IT'; p.with_watch_monetization_types = 'flatrate'; }
        if (f.year) {
            if (type === 'movie') { p['primary_release_date.gte'] = `${f.year}-01-01`; p['primary_release_date.lte'] = `${f.year}-12-31`; }
            else { p['first_air_date.gte'] = `${f.year}-01-01`; p['first_air_date.lte'] = `${f.year}-12-31`; }
        }
        if (f.sort === 'vote_average.desc') p['vote_count.gte'] = type === 'movie' ? '500' : '200';
        return p;
    }

    async function loadBrowse(type, reset = false) {
        const f = state.browse[type];
        const token = state.renderToken;
        if (reset) { f.page = 1; f.items = []; }
        const host = $('#browseContent');
        if (!host) return;
        if (reset) host.innerHTML = skeleton();
        try {
            const data = await api(`/discover/${type}`, browseParams(type, f.page));
            if (token !== state.renderToken) return;
            f.total = Math.min(data.total_pages || 1, 500);
            f.items.push(...(data.results || []).map(x => normalize(x, type)));
            renderBrowseGrid(type);
        } catch {
            host.innerHTML = emptyState('Nessun risultato', 'Impossibile caricare il catalogo. Controlla la connessione e riprova.');
        }
    }

    function renderBrowseGrid(type) {
        const host = $('#browseContent');
        if (!host) return;
        const f = state.browse[type];
        if (!f.items.length) {
            host.innerHTML = emptyState('Nessun titolo trovato', 'Prova a modificare i filtri selezionati.');
            return;
        }
        host.innerHTML = `<div class="results-grid">${f.items.map(it => posterCard(it)).join('')}</div>
            ${f.page < f.total ? '<div class="load-more-wrap"><button class="btn-load" type="button" id="loadMore">Carica altri</button></div>' : ''}`;
    }

    async function randomTitle(type) {
        try {
            const first = await api(`/discover/${type}`, { page: 1, sort_by: 'popularity.desc' });
            const pages = Math.min(first.total_pages || 1, 500);
            const page = 1 + Math.floor(Math.random() * pages);
            const data = page === 1 ? first : await api(`/discover/${type}`, { page, sort_by: 'popularity.desc' });
            const items = (data.results || []).filter(x => x.poster_path);
            if (!items.length) return toast('Nessun titolo casuale trovato');
            const pick = items[Math.floor(Math.random() * items.length)];
            location.hash = `#/title/${type}/${pick.id}`;
        } catch { toast('Impossibile scegliere un titolo casuale'); }
    }

    /* ------------------------- lista / continua ------------------------- */

    function renderCollection(which) {
        const items = which === 'list' ? getList() : getProgress();
        const isList = which === 'list';
        document.title = (isList ? 'La mia lista' : 'Continua a guardare') + ' · Fuffaflix';
        main.innerHTML = `<div class="page-head"><h1>${isList ? 'La mia lista' : 'Continua a guardare'}</h1>
            <p>${isList ? 'I titoli che hai salvato' : 'Riprendi da dove avevi lasciato'}</p></div>
            ${items.length ? `<div class="results-grid">${items.map(it => posterCard(it)).join('')}</div>`
            : emptyState(isList ? 'La tua lista è vuota' : 'Nessun titolo in corso',
                isList ? 'Aggiungi film e serie con il pulsante + per ritrovarli qui.' : 'Avvia un titolo per vederlo comparire qui.',
                isList ? ICON.plus : ICON.video)}`;
    }

    /* ------------------------- dettaglio ------------------------- */

    async function renderDetail(type, id) {
        state.detailId = id;
        document.title = 'Dettagli · Fuffaflix';
        main.innerHTML = `<div class="hero detail-hero" style="min-height:clamp(500px,72vh,760px)"></div>${skeleton(6)}`;
        const token = state.renderToken;
        try {
            const item = await api(`/${type}/${id}`, { append_to_response: 'credits,recommendations,videos,images' });
            if (token !== state.renderToken) return;
            const logos = item.images?.logos || [];
            const logo = (logos.find(l => l.iso_639_1 === 'it') || logos.find(l => l.iso_639_1 === 'en') || {}).file_path;

            const seasons = type === 'tv' ? (item.seasons || []).filter(s => s.season_number > 0) : [];
            const episodesHtml = seasons.length ? `<div class="episode-controls">
                <label>Stagione <select id="seasonSelect" aria-label="Stagione">${seasons.map(s => `<option value="${s.season_number}">${s.season_number}</option>`).join('')}</select></label>
                <label>Episodio <select id="episodeSelect" aria-label="Episodio"></select></label>
            </div>` : '';

            const synopsis = item.overview || 'Trama non disponibile.';
            const dateLabel = type === 'movie' ? formatDate(item.release_date) : formatDate(item.first_air_date);
            const genres = (item.genres || []).map(g => g.name).join(', ') || '—';
            const cast = (item.credits?.cast || []).slice(0, 20);
            const recs = (item.recommendations?.results || []).slice(0, 20).map(x => normalize(x, type));

            main.innerHTML = heroMarkup(item, null, {
                detail: true, logo, date: dateLabel, episodes: episodesHtml,
                sub: '', // mantenuto per compatibilità
            })
            + `<div class="detail-meta-grid">
                <div><span class="label">Tipo</span><span class="value">${type === 'movie' ? 'Film' : 'Serie TV'}</span></div>
                <div><span class="label">Uscita</span><span class="value">${esc(dateLabel)}</span></div>
                <div><span class="label">Durata</span><span class="value">${type === 'movie' ? esc(formatRuntime(item.runtime)) : `${seasons.length} stagioni`}</span></div>
                <div><span class="label">Generi</span><span class="value">${esc(genres)}</span></div>
                <div><span class="label">Valutazione</span><span class="value">${esc(itemRating(item))} / 10</span></div>
                <div><span class="label">Cast</span><span class="value">${esc(cast.slice(0, 3).map(c => c.name).join(', ') || '—')}</span></div>
            </div>`
            + carousel('Cast', cast, { cast: true })
            + carousel('Simili a questo', recs);

            document.title = `${itemTitle(item)} · Fuffaflix`;
            if (seasons.length) updateEpisodes(seasons);
        } catch {
            main.innerHTML = emptyState('Titolo non disponibile', 'Impossibile caricare i dettagli di questo titolo.', ICON.info);
        }
    }

    function updateEpisodes(seasons) {
        const sSel = $('#seasonSelect'), eSel = $('#episodeSelect');
        if (!sSel || !eSel) return;
        const fill = () => {
            const s = seasons.find(x => x.season_number === Number(sSel.value)) || seasons[0];
            const count = Math.max(1, s.episode_count || 1);
            eSel.innerHTML = Array.from({ length: count }, (_, i) => `<option value="${i + 1}">Episodio ${i + 1}</option>`).join('');
        };
        sSel.addEventListener('change', fill);
        fill();
    }

    /* ------------------------- ricerca ------------------------- */

    function openSearch() {
        $('#searchOverlay').hidden = false;
        document.body.classList.add('is-locked');
        $('#searchResults').innerHTML = `<div class="search-hint">Cerca un film, una serie TV o un anime.</div>`;
        setTimeout(() => $('#searchInput').focus(), 30);
    }

    function closeSearch() {
        $('#searchOverlay').hidden = true;
        if ($('#menuOverlay').hidden) document.body.classList.remove('is-locked');
        $('#searchInput').value = '';
    }

    async function doSearch(q) {
        const host = $('#searchResults');
        if (!q.trim()) {
            host.innerHTML = `<div class="search-hint">Cerca un film, una serie TV o un anime.</div>`;
            return;
        }
        try {
            const data = await api('/search/multi', { query: q, include_adult: 'false', page: 1 });
            const items = (data.results || []).filter(x => (x.media_type === 'movie' || x.media_type === 'tv') && x.poster_path);
            host.innerHTML = items.length
                ? `<p class="search-count">${items.length} risultati per “${esc(q)}”</p><div class="results-grid">${items.map(x => posterCard(normalize(x, x.media_type))).join('')}</div>`
                : emptyState('Nessun risultato', 'Prova con un altro titolo.', ICON.search || ICON.info);
        } catch {
            host.innerHTML = emptyState('Ricerca non disponibile', 'Riprova tra qualche istante.', ICON.info);
        }
    }

    function openMenu() {
        $('#menuOverlay').hidden = false;
        $('#menuOpen').setAttribute('aria-expanded', 'true');
        document.body.classList.add('is-locked');
        $$('[data-menu-link]').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === location.hash));
    }

    function closeMenu() {
        $('#menuOverlay').hidden = true;
        $('#menuOpen').setAttribute('aria-expanded', 'false');
        if ($('#searchOverlay').hidden) document.body.classList.remove('is-locked');
    }

    /* ------------------------- routing ------------------------- */

    function parseRoute() {
        const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
        if (parts[0] === 'title' && parts[2]) return { view: 'title', type: parts[1] === 'tv' ? 'tv' : 'movie', id: parts[2] };
        const known = ['home', 'movies', 'shows', 'anime', 'list', 'continue'];
        return { view: known.includes(parts[0]) ? parts[0] : 'home' };
    }

    function renderRoute() {
        state.renderToken++;
        clearInterval(state.heroTimer);
        closeMenu();
        if (!$('#searchOverlay').hidden) closeSearch();
        window.scrollTo({ top: 0, behavior: 'auto' });

        const route = parseRoute();
        state.view = route.view;
        const active = { home: 'home', movies: 'movies', shows: 'shows', anime: 'anime', list: '', continue: '', title: '' }[route.view];
        $$('.nav-tab').forEach(a => a.classList.toggle('is-active', a.dataset.route === active));

        switch (route.view) {
            case 'movies': renderBrowse('movie'); break;
            case 'shows': renderBrowse('tv'); break;
            case 'anime': renderAnime(); break;
            case 'list': renderCollection('list'); break;
            case 'continue': renderCollection('continue'); break;
            case 'title': renderDetail(route.type, route.id); break;
            default: renderHome();
        }
    }

    /* ------------------------- eventi globali ------------------------- */

    document.addEventListener('click', (ev) => {
        const t = ev.target;

        const fav = t.closest('[data-fav]');
        if (fav) {
            ev.preventDefault(); ev.stopPropagation();
            const [type, id] = fav.dataset.fav.split(':');
            toggleList(itemFrom(fav) || { id: Number(id), type });
            return;
        }

        const play = t.closest('[data-play]');
        if (play) {
            ev.preventDefault();
            const [type, id] = play.dataset.play.split(':');
            const item = { ...(itemFrom(play) || {}), id: Number(id), type };
            const season = Number($('#seasonSelect')?.value || 1);
            const episode = Number($('#episodeSelect')?.value || 1);
            playVix(item, season, episode);
            return;
        }

        const trailer = t.closest('[data-trailer]');
        if (trailer) {
            ev.preventDefault();
            const [type, id] = trailer.dataset.trailer.split(':');
            openTrailer(itemFrom(trailer) || { id: Number(id), type });
            return;
        }

        const watched = t.closest('[data-watched]');
        if (watched) {
            ev.preventDefault();
            const [type, id] = watched.dataset.watched.split(':');
            markWatched(itemFrom(watched) || { id: Number(id), type });
            return;
        }

        const dot = t.closest('[data-hero-dot]');
        if (dot) { setHeroIndex(Number(dot.dataset.heroDot)); return; }

        if (t.closest('#heroPause')) {
            state.heroPaused = !state.heroPaused;
            const b = $('#heroPause');
            b.innerHTML = state.heroPaused ? ICON.play + '<span class="dot-track"></span>' : ICON.pause + '<span class="dot-track"></span>';
            b.setAttribute('aria-pressed', String(state.heroPaused));
            b.setAttribute('aria-label', state.heroPaused ? 'Riprendi la rotazione' : 'Metti in pausa la rotazione');
            b.classList.toggle('is-active', state.heroPaused);
            startHeroRotation();
            return;
        }

        const scroll = t.closest('[data-scroll]');
        if (scroll) {
            const track = scroll.closest('.carousel-wrap').querySelector('.track');
            track.scrollBy({ left: Number(scroll.dataset.scroll) * track.clientWidth * .82, behavior: 'smooth' });
            return;
        }

        const rail = t.closest('[data-rail]');
        if (rail) {
            $('#serviceRail').scrollBy({ left: Number(rail.dataset.rail) * 460, behavior: 'smooth' });
            return;
        }

        const provider = t.closest('[data-provider]');
        if (provider) {
            state.browse.movie.provider = String(provider.dataset.provider);
            return;
        }

        const toggle = t.closest('[data-filter-toggle]');
        if (toggle) {
            const pill = toggle.closest('.filter-pill');
            const menu = $('.filter-menu', pill);
            const willOpen = menu.hidden;
            if (state.openFilter) {
                state.openFilter.menu.hidden = true;
                state.openFilter.toggle.setAttribute('aria-expanded', 'false');
                state.openFilter.pill.classList.remove('is-open');
            }
            menu.hidden = !willOpen;
            toggle.setAttribute('aria-expanded', String(willOpen));
            pill.classList.toggle('is-open', willOpen);
            state.openFilter = willOpen ? { menu, toggle, pill } : null;
            return;
        }

        const fv = t.closest('[data-filter-value]');
        if (fv) {
            const key = fv.dataset.filterValue;
            const type = state.view === 'shows' ? 'tv' : 'movie';
            state.browse[type][key] = fv.dataset.value;
            drawFilters(type);
            loadBrowse(type, true);
            return;
        }

        if (t.closest('#loadMore')) {
            const type = state.view === 'shows' ? 'tv' : 'movie';
            state.browse[type].page++;
            loadBrowse(type, false);
            return;
        }

        if (t.closest('#randomBtn')) { randomTitle(state.view === 'shows' ? 'tv' : 'movie'); return; }

        if (t.closest('#searchOpen') || t.closest('#dockSearch')) { openSearch(); return; }
        if (t.closest('#searchClose')) { closeSearch(); return; }
        if (t.closest('#menuOpen') || t.closest('#dockMenu')) { openMenu(); return; }
        if (t.closest('#menuClose') || t.closest('#menuBackdrop') || t.closest('[data-menu-link]')) { closeMenu(); return; }

        if (state.openFilter && !t.closest('.filter-pill')) {
            state.openFilter.menu.hidden = true;
            state.openFilter.toggle.setAttribute('aria-expanded', 'false');
            state.openFilter.pill.classList.remove('is-open');
            state.openFilter = null;
        }
    });

    $('#searchInput').addEventListener('input', (e) => {
        clearTimeout(state.searchTimer);
        const q = e.target.value;
        state.searchTimer = setTimeout(() => doSearch(q), 260);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!$('#menuOverlay').hidden) closeMenu();
            else if (!$('#searchOverlay').hidden) closeSearch();
        }
        if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && $('#searchOverlay').hidden) {
            e.preventDefault(); openSearch();
        }
    });

    window.addEventListener('hashchange', renderRoute);

    if (!location.hash) location.replace('#/home');
    renderRoute();
})();
