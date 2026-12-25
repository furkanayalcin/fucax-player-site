// Deneme sürümünün ekranları. Bütün içerik sahne.js'ten gelir, seçimler yalnızca
// sayfa açıkken durur: hiçbir şey saklanmaz, hiçbir yere gönderilmez.
'use strict';
const $ = id => document.getElementById(id), app = $('app'), view = $('view'), player = $('player');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ICON = { home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4Z', live: 'M3 7h18v12H3ZM8 3l4 4 4-4M10 10.500v5l4.500-2.500Z', film: 'M3 6h18v13H3ZM3 10h18M8 6 6 10m8-4-2 4m7-4-2 4', show: 'M7 3h14v14H7ZM3 7v14h14M12 7l5 3-5 3Z', heart: 'M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3.500-2 6.500-9 11.500Z', down: 'M12 4v10m-4-4 4 4 4-4M5 19h14', me: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 20c0-4 4-5 8-5s8 1 8 5', gear: 'M4 7h9m5 0h2M4 17h2m5 0h9M13 4.500v5M11 14.500v5', find: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5', back: 'M20 12H4m7-7-7 7 7 7', next: 'm9 5 7 7-7 7', play: 'M7 4v16l13-8Z', pause: 'M8 5v14M16 5v14', guide: 'M3 5h18v14H3ZM3 10h18M9 10v9M15 10v9', four: 'M3 4h8v7H3ZM13 4h8v7h-8ZM3 13h8v7H3ZM13 13h8v7h-8Z', ball: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5 4 3-1.500 4.500h-5L8 11Z', check: 'm5 12 5 5 9-10', bin: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13', sub: 'M3 5h18v14H3ZM7 14h4m3 0h3M7 10h2m3 0h5', speed: 'M4 18a9 9 0 1 1 16 0M12 14l4-5', vol: 'M4 9v6h4l5 4V5L8 9Zm13 0a4 4 0 0 1 0 6', mute: 'M4 9v6h4l5 4V5L8 9Zm13 1 4 4m0-4-4 4', bf: 'M12 5V2L7 6l5 4V7a6 6 0 1 1-6 6', ff: 'M12 5V2l5 4-5 4V7a6 6 0 1 0 6 6', prev: 'M6 5v14M19 5v14L9 12Z', skip: 'M18 5v14M5 5v14l10-7Z', list: 'M4 6h16M4 12h16M4 18h16', look: 'M12 3a9 9 0 1 0 0 18c2 0 2-2 1-3s0-3 2-3h3a3 3 0 0 0 3-3c0-5-4-9-9-9ZM7.500 11h.01M10 7.500h.01M15 7.500h.01', more: 'M5 7h14M5 12h14M5 17h14', plus: 'M12 5v14M5 12h14', net: 'M2 9a15 15 0 0 1 20 0M5.500 13a10 10 0 0 1 13 0M9 16.500a5 5 0 0 1 6 0M12 20h.01', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 8v5m0-9h.01' };
const ic = (n, f) => `<svg class="i${f ? ' f' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
const ACCENTS = [['Turkuaz', '#00b8a9'], ['Beyaz', '#f5eee6'], ['Kızıl', '#e53935'], ['Okyanus', '#3d8bff'], ['Mor', '#8e6cff'], ['Zümrüt', '#3dcb6c'], ['Kehribar', '#f5b83d'], ['Gül', '#ff2d55']];
const GROUNDS = { night: ['Gece mavisi', '#222a47', '#151a2d', '#2b3453', '#384268', '#a9b2d0'], plum: ['Mürdüm', '#33264a', '#1e172d', '#3d3056', '#4c3d69', '#bdb0d3'], petrol: ['Petrol', '#1a393c', '#102426', '#25474a', '#31585b', '#a3c3c4'], smoke: ['Füme', '#3a312d', '#231e1c', '#463c37', '#564a44', '#cabbb2'], dark: ['Koyu gri', '#101013', '#101013', '#1c1c20', '#2a2a2f', '#a9a9b2'], amoled: ['Siyah', '#000000', '#000000', '#121214', '#232327', '#a9a9b2'], light: ['Açık', '#f3f5fc', '#e9ecf6', '#ffffff', '#dde2f0', '#545b70'] };
const MENU = { home: ['Ana Ekran', 'home'], live: ['Canlı TV', 'live'], films: ['Filmler', 'film'], shows: ['Diziler', 'show'], guide: ['Rehber', 'guide'], matches: ['Maçlar', 'ball'], four: ['Çoklu izleme', 'four'], favorites: ['Favoriler', 'heart'], downloads: ['İndirilenler', 'down'], account: ['Hesabım', 'me'], settings: ['Ayarlar', 'gear'] };
const FREE = ['guide', 'matches', 'four', 'favorites', 'downloads', 'account'];
const START = { accent: '#00b8a9', ground: 'night', size: 1, poster: 118, font: 'nunito', badges: true, menu: ['favorites', 'downloads', 'account'], rows: ['matches', 'going', 'favs', 'new', 'channels'], subs: true, subSize: 24, subColor: '#ffffff', subBg: false, step: 15, next: true, clock: true, tiles: false, scores: true };
let set = structuredClone(START);
const PEOPLE = { deniz: { name: 'Deniz', face: '🌙', fav: new Set(['f0', 'f1', 'f2', 'f3', 'f4', 's3', 'c0', 'c3']), seen: { f6: 74, 's0-2': 60 } }, cocuk: { name: 'Çocuk', face: '🦊', kids: true, fav: new Set(['f7', 's1', 'c5']), seen: {} } };
let who = 'deniz', offline = false, down = {}, tab = 'home', pages = [], hero = 0, group = { live: 'Tümü', films: 'Tümü', shows: 'Tümü' }, query = '', chosen = 'c0', setTab = 'look', loops = [], quad = ['c3', 'c0', 'c6', 'c4'], heard = 0;
const me = () => PEOPLE[who], ok = x => !me().kids || x.kid, films = () => FILMS.filter(ok), shows = () => SHOWS.filter(ok), channels = () => CHANNELS.filter(ok);
// Bölümün kimliği: s0-2.
function find(id) {
  const [a, e] = id.split('-'), x = [...FILMS, ...SHOWS, ...CHANNELS].find(x => x.id === a);
  return e ? { ...x, id, kind: 'ep', show: a, ep: +e, len: 120, title: x.name + ', ' + e + '. Bölüm' } : x;
}
const poster = x => `img/dene/${x.id.split('-')[0]}.webp`;
const hm = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
const ms = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
// Yayın akışı: her kanalda saat başı ya da buçuklarda değişir.
function programme(c, at = Date.now()) {
  const i = +c.id.slice(1), names = PROGRAMMES[{ c3: 3, c5: 5, c6: 6, c2: 2 }[c.id] ?? [0, 1, 4][i % 3]], len = i === 3 ? 120 : i % 2 ? 60 : 90, slot = Math.floor(at / (len * 6e4));
  const day = new Date(at); day.setHours(0, 0, 0, 0); const n = Math.floor((at - day) / (len * 6e4)), from = new Date(+day + n * len * 6e4), to = new Date(+from + len * 6e4);
  return { name: names[i !== 3 ? slot % 4 : from <= Date.now() && Date.now() < to ? 0 : 1 + slot % 3], from, to, part: (at - from) / (to - from) };
}

// ---- görünüş ----
const lum = h => [1, 3, 5].reduce((a, k, i) => a + parseInt(h.slice(k, k + 2), 16) / 255 * [.2126, .7152, .0722][i], 0);
function paint() {
  const g = GROUNDS[set.ground], s = app.style, light = set.ground === 'light';
  for (const [k, v] of Object.entries({ '--a': set.accent, '--on': lum(set.accent) > .55 ? '#0b1022' : '#fff', '--top': g[1], '--bot': g[2], '--card': g[3], '--up': g[4], '--q': g[5], '--ink': light ? '#171b2a' : '#fff', '--poster': set.poster + 'px', '--sz': set.subSize, '--sc': set.subColor })) s.setProperty(k, v);
  s.fontFamily = { nunito: 'Nunito,sans-serif', system: 'system-ui,sans-serif', michroma: 'Michroma,sans-serif' }[set.font];
  fit();
}
// Tabletin içi hep aynı genişlikte düzenlenir, sonra küçültülür ya da büyütülür.
function fit() {
  const w = app.parentNode.clientWidth, tall = w < 700 && innerHeight > innerWidth, z = (tall ? 1 : Math.max(.45, w / 1080)) * set.size;
  app.classList.toggle('tall', tall); app.style.zoom = z;
}
function nav() {
  const items = ['home', 'live', 'films', 'shows', ...FREE.filter(x => set.menu.includes(x) && (x !== 'matches' || set.scores)), 'settings'];
  $('nav').innerHTML = `<img src="img/logo.webp" alt=""><div class="pill">${items.map(k => `<button type="button" data-tab="${k}" aria-current="${tab === k ? 'page' : 'false'}">${ic(MENU[k][1], tab === k && (k === 'home' || k === 'favorites'))}${MENU[k][0]}</button>`).join('')}</div>`;
  $('nav').querySelector('[aria-current=page]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
const heart = x => { const on = me().fav.has(x.id); return `<button type="button" class="h${on ? ' on' : ''}" data-fav="${x.id}" aria-pressed="${on}" aria-label="${esc(x.name)}: favori">${ic('heart', on)}</button>`; };
function card(x) {
  const key = Object.keys(me().seen).find(k => k.split('-')[0] === x.id), at = key && me().seen[key] / (find(key).len || 1);
  return `<div class="p"><button type="button" data-open="${x.id}"><img src="${poster(x)}" alt="" loading="lazy"><b>${esc(x.name)}</b></button>${heart(x)}${at ? `<span class="d"><i style="width:${at * 100}%"></i></span>` : set.badges ? `<span class="r">${String(x.rate).replace('.', ',')}</span>` : ''}</div>`;
}
const line = (title, list, dot) => list.length ? `<h2>${dot ? '<i></i>' : ''}${title}</h2><div class="line">${list.join('')}</div>` : '';
const logo = c => `<span class="logo" style="--c:${c.color}">${c.tag}</span>`;
const channelRow = (c, on) => { const p = programme(c); return `<button type="button" class="c${on ? ' on' : ''}" data-channel="${c.id}">${logo(c)}<div><b>${esc(c.name)}</b><span class="q s">${hm(p.from)} ${esc(p.name)}</span><div class="bar"><i style="width:${p.part * 100}%"></i></div></div></button>`; };
const top_ = hint => `<div class="top"><label class="find">${ic('find')}<input id="q" type="search" placeholder="${hint}" aria-label="${hint}" value="${esc(query)}" autocomplete="off"></label></div>${offline ? `<div class="off">${ic('net')}<div>İnternet yok. İndirdiklerini izleyebilirsin.</div><button type="button" class="btn" data-net="1">Bağlan</button></div>` : ''}`;
const chips = (key, names) => `<div class="chips">${names.map(n => `<button type="button" class="chip" data-group="${key}|${n}" aria-pressed="${group[key] === n}">${n}</button>`).join('')}</div>`;
const matches = () => MATCHES.map(([l, a, b, x, y]) => `<button type="button" class="m" data-watch="c3"><span><em>CANLI</em><small class="q">${l}</small></span><span>${a}<b>${x ?? ''}</b></span><span>${b}<b>${y ?? ''}</b></span></button>`);

// ---- ekranlar ----
const found = list => { const q = query.trim().toLocaleLowerCase('tr'); return list.filter(x => x.name.toLocaleLowerCase('tr').includes(q)); };
function results(list) {
  const r = found(list), f = r.filter(x => x.kind !== 'live'), c = r.filter(x => x.kind === 'live');
  return r.length ? (f.length ? `<div class="wrap">${f.map(card).join('')}</div>` : '') + (c.length ? `<div>${c.map(x => channelRow(x)).join('')}</div>` : '') : `<div class="empty">${ic('find')}<p>Sonuç bulunamadı. “ay”, “kuzey” ya da “spor” yazmayı dene.</p></div>`;
}
const SCREENS = {
  home() {
    const fan = [...shows().slice().reverse(), ...films()], going = Object.keys(me().seen).map(find), rows = {
      matches: set.scores && !me().kids ? line('Canlı maçlar', matches(), 1) : '', going: line('İzlemeye devam et', going.map(x => card(x.show ? find(x.show) : x))),
      favs: line('Favoriler', [...films(), ...shows()].filter(x => me().fav.has(x.id)).map(card)), new: line('Son eklenenler', [...films().slice().reverse(), ...shows()].slice(0, 12).map(card)),
      channels: line('Kanallar', channels().map(c => `<button type="button" class="m" style="width:170px" data-watch="${c.id}">${logo(c)}<b>${esc(c.name)}</b><small class="q">${esc(programme(c).name)}</small></button>`)),
    };
    if (query) return top_('Film, dizi veya kanal ara') + `<div id="found">${results([...films(), ...shows(), ...channels()])}</div>`;
    return top_('Film, dizi veya kanal ara') + `<div id="found"><div class="fan" id="fan">${fan.map((x, i) => `<button type="button" data-hero="${i}" aria-label="${esc(x.name)}"><img src="${poster(x)}" alt="" draggable="false"></button>`).join('')}</div><div class="now" id="now"></div>${set.rows.map(r => rows[r]).join('')}</div>`;
  },
  live() {
    const names = ['Tümü', 'Favoriler', ...new Set(channels().map(c => c.group))], list = (query ? found(channels()) : channels()).filter(c => group.live === 'Tümü' || (group.live === 'Favoriler' ? me().fav.has(c.id) : c.group === group.live));
    if (!channels().some(c => c.id === chosen)) chosen = channels()[0].id;
    const c = find(chosen), p = programme(c), n = programme(c, +p.to + 1000);
    return top_('Kanal ara') + chips('live', names) + `<div class="livegrid"><div id="found" class="${set.tiles ? 'tiles' : ''}">${list.map(x => channelRow(x, x.id === chosen)).join('') || '<div class="empty">Burada kanal yok.</div>'}</div>
      <div class="pre"><button type="button" class="screen" data-watch="${c.id}" aria-label="${esc(c.name)}, tam ekran izle"><canvas id="pre" width="800" height="450"></canvas></button>
      <div class="head" style="margin:12px 0 4px">${logo(c)}<div style="flex:1"><b>${esc(c.name)}</b><p class="q s">${hm(p.from)} - ${hm(p.to)} ${esc(p.name)}</p><p class="q s">Sonra: ${hm(n.from)} ${esc(n.name)}</p></div>${`<button type="button" class="round${me().fav.has(c.id) ? ' on' : ''}" data-fav="${c.id}" aria-label="Favori" aria-pressed="${me().fav.has(c.id)}">${ic('heart', me().fav.has(c.id))}</button>`}</div>
      <div class="act"><button type="button" class="btn main" data-watch="${c.id}">${ic('play', 1)}Tam ekran izle</button><button type="button" class="btn" data-go="guide">${ic('guide')}Rehber</button><button type="button" class="btn" data-go="four">${ic('four')}Çoklu izleme</button></div></div></div>`;
  },
  films() { return library('films', films(), 'Film ara'); },
  shows() { return library('shows', shows(), 'Dizi ara'); },
  favorites() {
    const all = [...films(), ...shows()].filter(x => me().fav.has(x.id)), c = channels().filter(x => me().fav.has(x.id));
    return title('Favoriler') + (all.length + c.length ? (c.length ? `<h2>Kanallar</h2>${c.map(x => channelRow(x)).join('')}` : '') + (all.length ? `<h2>Filmler ve diziler</h2><div class="wrap">${all.map(card).join('')}</div>` : '') : `<div class="empty">${ic('heart')}<p>Henüz favorin yok. Bir afişin üstündeki kalbe dokun.</p></div>`);
  },
  downloads() {
    const list = Object.entries(down).filter(([id]) => ok(find(id)));
    return title('İndirilenler') + `<div class="card"><button type="button" class="o" data-net="1" role="switch" aria-checked="${offline}"><span>Uçak modunu dene<small>İnterneti kesilmiş gibi yapar: yalnızca indirdiklerin oynar.</small></span><i class="sw"></i></button></div><h2>${list.length ? 'Bu cihazdakiler' : ''}</h2>`
      + (list.map(([id, d]) => { const x = find(id); return `<div class="item"><img src="${poster(x)}" alt=""><div><b>${esc(x.title || x.name)}</b><p class="q s" data-dl="${id}">${d.done ? 'İndirildi · ' + d.mb + ' MB' : 'İndiriliyor · %' + Math.floor(d.p)}</p>${d.done ? '' : `<div class="bar"><i data-bar="${id}" style="width:${d.p}%"></i></div>`}</div>${d.done ? `<button type="button" class="btn main" data-play="${id}">${ic('play', 1)}Oynat</button>` : ''}<button type="button" class="round" data-drop="${id}" aria-label="Sil">${ic('bin')}</button></div>`; }).join('')
      || `<div class="empty">${ic('down')}<p>Burası boş. Bir film aç, indirme düğmesine dokun; sonra uçak modunda izle.</p><button type="button" class="btn a" data-open="${films()[0].id}">${esc(films()[0].name)} filmini aç</button></div>`);
  },
  account() {
    return title('Hesabım') + `<div class="set"><div><div class="card"><b>Kim izliyor?</b><div class="who" style="margin-top:14px">${Object.entries(PEOPLE).map(([k, p]) => `<button type="button" data-who="${k}" aria-pressed="${k === who}"><i>${p.face}</i>${p.name}</button>`).join('')}</div><p class="q s" style="margin-top:14px">Her profilin favorisi ve geçmişi ayrıdır. Çocuk profilinde yalnızca çocuklara uygun içerik görünür.</p></div>
      <div class="card"><b>Deneme hesabı</b><p class="q s">Gerçek uygulamada e-postayla ya da Google ile girersin.</p></div></div>
      <div><div class="card"><b>Cihazların</b>${[['Telefon', 'Az önce eşitlendi'], ['Televizyon', '2 dakika önce'], ['Bilgisayar', 'Dün']].map(([a, b]) => `<div class="o"><span>${a}</span><span class="q s">${b}</span></div>`).join('')}</div>
      <div class="card"><button type="button" class="o" data-say="Yedek alındı (deneme)."><span>Şimdi yedekle<small>Ayarların, listelerin ve favorilerin</small></span>${ic('next')}</button><button type="button" class="o" data-go="history"><span>İzleme geçmişi<small>${Object.keys(me().seen).length} içerik</small></span>${ic('next')}</button></div></div></div>`;
  },
  history() {
    const s = Object.entries(me().seen);
    return title('Geçmiş', 1) + (s.length ? s.map(([id, t]) => { const x = find(id); return `<div class="item"><img src="${poster(x)}" alt=""><div><b>${esc(x.title || x.name)}</b><p class="q s">${ms(t)} / ${ms(x.len)}</p></div><button type="button" class="btn main" data-play="${id}">${ic('play', 1)}Sürdür</button><button type="button" class="round" data-forget="${id}" aria-label="Geçmişten sil">${ic('bin')}</button></div>`; }).join('') : `<div class="empty"><p>Geçmişin boş.</p></div>`);
  },
  matches() { return title('Maç skorları') + (me().kids || !set.scores ? '<div class="empty">Maç skorları kapalı.</div>' : `<p class="q">Maça dokun, onu veren kanal açılsın.</p><h2><i></i>Şu an</h2><div class="wrap">${matches().join('')}</div>`); },
  four() {
    return title('Çoklu izleme') + `<div class="four">${quad.map((id, i) => `<button type="button" data-quad="${i}" class="${heard === i ? 'on' : ''}"><span>${esc(find(id).name)}${heard === i ? ' · ses burada' : ''}</span><div class="screen"><canvas width="640" height="360" data-cv="${id}"></canvas></div></button>`).join('')}</div><p class="q s" style="margin-top:12px">Sesini duymak istediğin kanala dokun. Kanalı değiştirmek için yeniden dokun.</p>`;
  },
  guide() {
    const t0 = new Date(); t0.setMinutes(0, 0, 0); const a = +t0, span = 5 * 36e5, px = d => Math.max(0, d / span * 1070 - 5);
    const hours = Array.from({ length: 5 }, (_, i) => `<span style="width:${px(36e5)}px">${hm(new Date(a + i * 36e5))}</span>`).join('');
    return title('TV rehberi') + `<div class="guide"><div><span class="ch"></span><div class="t hours">${hours}</div></div>${channels().map(c => { let at = a, out = ''; while (at < a + span) { const p = programme(c, at + 1000), end = Math.min(+p.to, a + span), on = p.from <= Date.now() && Date.now() < p.to; out += `<button type="button" class="${on ? 'on' : ''}" style="width:${px(end - at)}px" data-prog="${c.id}|${+p.from}">${esc(p.name)}<small>${hm(p.from)} - ${hm(p.to)}</small></button>`; at = end; } return `<div><button type="button" class="ch" data-watch="${c.id}">${logo(c)}${esc(c.name)}</button><div class="t">${out}</div></div>`; }).join('')}</div>`;
  },
  film(id) {
    const x = find(id), d = down[id], at = me().seen[id], eps = x.kind === 'show';
    const last = eps && Object.keys(me().seen).filter(k => k.startsWith(id + '-')).pop(), play = eps ? last || id + '-1' : id, t = me().seen[play];
    return `<div class="film"><canvas id="still" width="1280" height="720"></canvas><button type="button" class="round" data-back="1" aria-label="Geri">${ic('back')}</button><div class="info"><img src="${poster(x)}" alt=""><div><h1>${esc(x.name)}</h1><p class="q">${x.year} · ${x.genre} · ★ ${String(x.rate).replace('.', ',')} · ${eps ? '6 bölüm' : '3 dk'} · ${x.kid ? '7+' : '13+'}</p></div></div></div>
      <div class="body"><div class="act"><button type="button" class="btn main" data-play="${play}">${ic('play', 1)}${t ? 'Sürdür (' + ms(t) + ')' : 'Oynat'}${eps ? ', ' + play.split('-')[1] + '. Bölüm' : ''}</button><button type="button" class="round${me().fav.has(id) ? ' on' : ''}" data-fav="${id}" aria-label="Favori" aria-pressed="${me().fav.has(id)}">${ic('heart', me().fav.has(id))}</button>${eps ? '' : getter(id)}</div><p>${esc(x.about)}</p>
      ${eps ? `<div class="eps">${Array.from({ length: 6 }, (_, i) => { const e = id + '-' + (i + 1); return `<div class="ep"><button type="button" data-play="${e}"><canvas width="240" height="135" data-ep="${i}"></canvas><span><b>${i + 1}. Bölüm</b><br><span class="q s">${me().seen[e] ? ms(me().seen[e]) + ' / 2:00' : '2 dk'}</span></span></button>${getter(e)}</div>`; }).join('')}</div>` : ''}
      <div>${line('Benzerleri', (eps ? shows() : films()).filter(y => y.id !== id && (y.scene === x.scene || y.genre.split(', ').some(g => x.genre.includes(g)))).map(card))}</div></div>`;
  },
  settings() { return title('Ayarlar') + `<div class="top"><label class="find">${ic('find')}<input id="q" type="search" placeholder="Ne değiştirmek istiyorsun?" aria-label="Ayarlarda ara" value="${esc(query)}" autocomplete="off"></label></div><div id="found">${options()}</div>`; },
};
const title = (t, back) => `<div class="head">${back || pages.length ? `<button type="button" class="round plain" data-back="1" aria-label="Geri">${ic('back')}</button>` : ''}<h1>${t}</h1></div>`;
function getter(id) { const d = down[id]; return `<button type="button" class="round${d && !d.done ? ' ring' : ''}" data-get="${id}" style="--p:${d?.p || 0}" aria-label="${d ? d.done ? 'İndirildi' : 'İndiriliyor' : 'İndir'}">${d && !d.done ? `<span>${Math.floor(d.p)}</span>` : ic(d ? 'check' : 'down')}</button>`; }
function library(key, list, hint) {
  if (query) return top_(hint) + `<div id="found">${results(list)}</div>`;
  const genres = [...new Set(list.flatMap(x => x.genre.split(', ')))], of = g => list.filter(x => x.genre.includes(g));
  if (group[key] !== 'Tümü' && !genres.includes(group[key])) group[key] = 'Tümü';
  return top_(hint) + `<div id="found">${chips(key, ['Tümü', ...genres])}${group[key] === 'Tümü' ? genres.map(g => `<h2>${g}</h2><div class="wrap">${of(g).map(card).join('')}</div>`).join('') : `<div class="wrap">${of(group[key]).map(card).join('')}</div>`}</div>`;
}

// ---- ayarlar ----
const sw = (k, t, s = '') => [t + ' ' + s, `<button type="button" class="o" role="switch" aria-checked="${set[k]}" data-sw="${k}"><span>${t}${s ? `<small>${s}</small>` : ''}</span><i class="sw"></i></button>`];
const seg = (k, t, list) => [t, `<div class="v"><b>${t}</b><div class="seg">${list.map(([v, n]) => `<button type="button" data-set="${k}|${v}" aria-pressed="${String(set[k]) === String(v)}">${n}</button>`).join('')}</div></div>`];
const dots = (k, t, list, extra = '') => [t + ' renk', `<div class="v"><b>${t}<span>${list.find(x => x[1] === set[k])?.[0] || 'Kendi rengin'}</span></b><div class="dots">${list.map(([n, v, c]) => `<button type="button" style="--c:${c || v}" data-set="${k}|${v}" aria-label="${n}" aria-pressed="${set[k] === v}"></button>`).join('')}${extra}</div></div>`];
const act = (attr, t, s = '', v = '') => [t + ' ' + s, `<button type="button" class="o" ${attr}><span>${t}${s ? `<small>${s}</small>` : ''}</span><span class="q">${v}</span>${ic('next')}</button>`];
const inList = (k, id, t) => [t + (k === 'menu' ? ' menü düğme' : ' ana sayfa satır'), `<button type="button" class="o" role="switch" aria-checked="${set[k].includes(id)}" data-in="${k}|${id}"><span>${t}</span><i class="sw"></i></button>`];
const ROWS = { matches: 'Canlı maçlar', going: 'İzlemeye devam et', favs: 'Favoriler', new: 'Son eklenenler', channels: 'Kanallar' };
const TABS = { look: ['Görünüm', 'look'], playing: ['Oynatma', 'play'], lists: ['Listeler', 'list'], other: ['Diğer', 'more'] };
const cards = () => ({
  look: [
    [null, dots('accent', 'Vurgu rengi', ACCENTS, `<label style="--c:conic-gradient(red,#ff0,lime,cyan,blue,#f0f,red);background:var(--c)"><input type="color" id="own" value="${set.accent}" aria-label="Kendi rengin"></label>`), dots('ground', 'Arka plan', Object.entries(GROUNDS).map(([k, g]) => [g[0], k, g[1]])), seg('size', 'Yazı ve düğme boyutu', [[.88, 'Küçük'], [1, 'Normal'], [1.15, 'Büyük']]), seg('poster', 'Poster boyutu', [[96, 'Küçük'], [118, 'Orta'], [148, 'Büyük']]), seg('font', 'Yazı tipi', [['nunito', 'Nunito'], ['system', 'Cihazın'], ['michroma', 'Michroma']]), sw('badges', 'Posterde puan')],
    ['Menüdeki düğmeler', ...FREE.map(k => inList('menu', k, MENU[k][0]))], ['Ana sayfadaki satırlar', ...Object.entries(ROWS).map(([k, n]) => inList('rows', k, n))]],
  playing: [
    ['Altyazı', ['altyazı önizleme', '<div class="look"><canvas id="subs" width="800" height="350"></canvas><div class="sub' + (set.subBg ? ' bg' : '') + '">' + (set.subs ? '<span>Bak, dağın arkasında bir ışık var.</span>' : '') + '</div></div>'], sw('subs', 'Altyazıyı göster'), seg('subSize', 'Altyazı boyutu', [[18, 'Küçük'], [24, 'Orta'], [32, 'Büyük'], [42, 'Çok büyük']]), dots('subColor', 'Altyazı rengi', [['Beyaz', '#ffffff'], ['Sarı', '#ffe14d'], ['Yeşil', '#7dff9a'], ['Mavi', '#8fd0ff']]), sw('subBg', 'Altyazı arka planı')],
    ['Oynatıcı', seg('step', 'Sarma adımı', [[5, '5 sn'], [10, '10 sn'], [15, '15 sn'], [30, '30 sn']]), sw('next', 'Sıradaki bölüme kendiliğinden geç'), sw('clock', 'Oynatıcıda saat', 'Filmin kaçta biteceğini de yazar')]],
  lists: [
    ['Oynatma listeleri', act('data-say="Denemede hazır liste var. Uygulamada M3U, Xtream ya da Stalker listeni eklersin."', 'Deneme listesi', '14 kanal, 16 film, 6 dizi', 'Çalışıyor'), act('data-say="Denemede liste eklenmez. Uygulamada bağlantıyı yazarsın ya da QR kodla telefonundan eklersin."', 'Kaynak ekle', 'M3U, Xtream, Stalker')],
    ['Canlı TV', sw('scores', 'Maç skorları', 'Maça dokununca kanalı açılır'), seg('tiles', 'Kanal görünümü', [[false, 'Liste'], [true, 'Döşemeler']]), act('data-go="guide"', 'TV rehberi')]],
  other: [
    [null, act('data-go="account"', 'Hesabım ve profiller', '', me().name), act('data-go="downloads"', 'İndirilenler', '', Object.keys(down).length || ''), act('data-go="history"', 'İzleme geçmişi')],
    [null, act('data-say="Denemede yalnızca Türkçe var. Uygulama 14 dilde."', 'Dil', '', 'Türkçe'), act('data-say="Bu bir deneme, her zaman günceldir."', 'Güncellemeleri kontrol et'), act('data-reset="1"', 'Varsayılan ayarlara dön', 'Favorilerin ve indirdiklerin kalır')]],
});
function options() {
  const all = cards(), box = ([h, ...rows]) => `<div class="card">${h ? `<b class="q">${h}</b>` : ''}${rows.map(r => r[1]).join('')}</div>`, q = query.trim().toLocaleLowerCase('tr');
  if (q) { const hit = Object.values(all).flat().flatMap(([, ...rows]) => rows).filter(r => r[0].toLocaleLowerCase('tr').includes(q)); return hit.length ? box([null, ...hit]) : `<div class="empty"><p>Sonuç bulunamadı. “renk”, “altyazı” ya da “menü” yazmayı dene.</p></div>`; }
  const c = all[setTab]; return `<div class="chips">${Object.entries(TABS).map(([k, [n]]) => `<button type="button" class="chip" data-settab="${k}" aria-pressed="${setTab === k}">${n}</button>`).join('')}</div><div class="set"><div>${box(c[0])}</div><div>${c.slice(1).map(box).join('')}</div></div>`;
}

// ---- çizim ----
function run(cv, item, fps, get) { let last = 0, on = true; const step = n => { if (!on || !cv.isConnected) return; if (n - last > 1000 / fps && !document.hidden) { last = n; Sahne.draw(cv, item, get()); } requestAnimationFrame(step); }; requestAnimationFrame(step); loops.push(() => { on = false; }); }
const liveAt = () => Date.now() / 1000 % 36000;
function render(keep) {
  const y = keep ? view.scrollTop : 0, f = keep && document.activeElement?.closest?.('#view') && signature(document.activeElement);
  for (const s of loops) s(); loops = [];
  const p = pages.at(-1), [name, id] = p ? p.split(':') : [tab];
  app.style.setProperty('--glow', p && name === 'film' ? find(id).c[1] : set.accent);
  view.innerHTML = SCREENS[name](id); view.scrollTop = y; nav();
  if (f) [...view.querySelectorAll('button,input')].find(b => signature(b) === f)?.focus({ preventScroll: true });
  if (name === 'home' && !query) { fan(0); const f = $('fan'); requestAnimationFrame(() => requestAnimationFrame(() => f.classList.add('set'))); }
  if ($('pre')) run($('pre'), find(chosen), 24, liveAt);
  if ($('still')) Sahne.draw($('still'), find(id), 22, { still: true });
  if ($('subs')) Sahne.draw($('subs'), FILMS[0], 22, { still: true });
  view.querySelectorAll('[data-ep]').forEach(c => Sahne.draw(c, find(id), 20 + c.dataset.ep * 17, { still: true }));
  view.querySelectorAll('[data-cv]').forEach(c => run(c, find(c.dataset.cv), 20, liveAt));
  if (name === 'four') Sahne.sound(find(quad[heard]), volume); else if (player.hidden) Sahne.hush();
}
const signature = e => e.id || JSON.stringify(e.dataset);
function go(name) { query = ''; if (name in MENU && (!FREE.includes(name) || set.menu.includes(name))) { tab = name; pages = []; } else pages.push(name); render(); }
function back() { if (!$('sheet').hidden) return closeSheet(); if (!player.hidden) return stop(); if (query) { query = ''; return render(); } if (pages.length) { pages.pop(); render(); } else if (tab !== 'home') go('home'); }
let toastTimer;
function toast(t, undo) { const b = $('toast'); b.textContent = t; if (undo) { const u = document.createElement('button'); u.type = 'button'; u.textContent = 'Geri al'; u.onclick = () => { undo(); b.classList.remove('on'); }; b.append(u); } b.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => b.classList.remove('on'), 4200); }
let sheetDone, before;
function sheet(t, list, done) { before = document.activeElement; sheetDone = done; $('sheet').innerHTML = `<div role="dialog" aria-label="${esc(t)}"><h3>${esc(t)}</h3>${list.map(([v, n, s, on]) => `<button type="button" class="o" data-pick="${esc(v)}" aria-pressed="${!!on}"><span>${esc(n)}${s ? `<small>${esc(s)}</small>` : ''}</span>${on ? ic('check') : ''}</button>`).join('')}<button type="button" class="btn" data-pick="">Kapat</button></div>`; $('sheet').hidden = false; $('sheet').querySelector('button').focus(); }
function closeSheet() { $('sheet').hidden = true; sheetDone = null; before?.isConnected && before.focus(); }

// ---- vitrin ----
const fanList = () => [...shows().slice().reverse(), ...films()];
function fan(d) {
  const list = fanList(), b = [...$('fan').children]; hero = Math.max(0, Math.min(list.length - 1, hero + d));
  b.forEach((e, i) => { const k = i - hero, a = Math.abs(k); e.style.transform = `translateX(${Math.sign(k) * (a ? 62 + a * 58 : 0)}px) scale(${a ? .86 - a * .045 : 1})`; e.style.zIndex = 20 - a; e.style.opacity = a > 5 ? 0 : a ? .62 - a * .09 : 1; e.style.pointerEvents = a > 5 ? 'none' : ''; e.tabIndex = a ? -1 : 0; });
  const x = list[hero]; app.style.setProperty('--glow', x.c[1]);
  $('now').innerHTML = `<div><strong>${esc(x.name)}</strong><span class="q s">${x.year} · ${x.genre} · ★ ${String(x.rate).replace('.', ',')}</span></div><button type="button" class="btn main" data-play="${x.kind === 'show' ? x.id + '-1' : x.id}">${ic('play', 1)}Oynat</button><button type="button" class="btn" data-open="${x.id}">${ic('info')}Bilgi</button>`;
}
let drag = null, dragged = false;
view.addEventListener('pointerdown', e => { dragged = false; if (e.target.closest('#fan')) drag = e.clientX; });
addEventListener('pointermove', e => { if (drag === null || !$('fan')) return; const d = e.clientX - drag; if (Math.abs(d) > 42) { fan(d < 0 ? 1 : -1); drag = e.clientX; dragged = true; } });
addEventListener('pointerup', () => { drag = null; }); addEventListener('pointercancel', () => { drag = null; });

// ---- indirme ----
function get(id) {
  const d = down[id];
  if (d?.done) return toast('Bu cihazda var. İndirilenler’den silebilirsin.'); if (d) { delete down[id]; toast('İndirme iptal edildi.'); return render(1); }
  if (offline) return toast('İnternet yok. İndirmek için bağlan.');
  down[id] = { p: 0, mb: id.includes('-') ? 412 : 1240 }; toast(find(id).name + ' indiriliyor (deneme: cihazına dosya inmez).'); render(1);
}
setInterval(() => {
  for (const [id, d] of Object.entries(down)) {
    if (d.done || offline) continue; d.p = Math.min(100, d.p + 1.6 + Math.random() * 3);
    if (d.p >= 100) { d.done = true; toast((find(id).title || find(id).name) + ' indirildi.'); if (player.hidden) render(1); continue; }
    const r = view.querySelector(`[data-get="${id}"]`); if (r) { r.style.setProperty('--p', d.p); r.textContent = ''; r.insertAdjacentHTML('beforeend', `<span>${Math.floor(d.p)}</span>`); }
    const b = view.querySelector(`[data-bar="${id}"]`); if (b) { b.style.width = d.p + '%'; view.querySelector(`[data-dl="${id}"]`).textContent = 'İndiriliyor · %' + Math.floor(d.p); }
  }
}, 180);

// ---- oynatıcı ----
let P = null, volume = 45, muted = false, idle, opener;
function play(id) {
  const x = find(id); if (!x) return;
  if (offline && !down[id]?.done) return toast('İnternet yok. Yalnızca indirdiklerin oynar.');
  opener = opener && P ? opener : document.activeElement; for (const s of loops) s(); loops = [];
  P = { x, live: x.kind === 'live', t: x.kind === 'live' ? 0 : me().seen[id] || 0, on: true, speed: 1, last: performance.now() };
  if (P.t > (x.len || 0) - 9 && !P.live) P.t = 0;
  player.hidden = false; $('nav').inert = view.inert = true;
  player.innerHTML = `<canvas width="1280" height="720"></canvas><div class="sub"></div><div class="ui"><div class="r"><button type="button" class="round plain" data-k="stop" aria-label="Geri">${ic('back')}</button><div class="t">${esc(x.title || x.name)}<small id="under"></small></div><div class="clock"></div></div>
    <div class="r mid"><button type="button" data-k="prev" aria-label="Önceki">${ic('prev', 1)}</button><button type="button" data-k="bf" aria-label="Geri sar">${ic('bf')}<small>${set.step}</small></button><button type="button" class="play" data-k="toggle" aria-label="Duraklat ya da oynat"></button><button type="button" data-k="ff" aria-label="İleri sar">${ic('ff')}<small>${set.step}</small></button><button type="button" data-k="skip" aria-label="Sonraki">${ic('skip', 1)}</button></div>
    <div><div class="r"><span class="time" id="at"></span><input type="range" id="seek" min="${P.live ? -1800 : 0}" max="${P.live ? 0 : x.len}" step="1" aria-label="Süre">${P.live ? '<button type="button" class="lv" data-k="now">CANLI</button>' : `<span class="time">${ms(x.len)}</span>`}</div>
    <div class="r tools">${P.live ? `<button type="button" data-k="channels">${ic('list')}<span>Kanallar</span></button>` : `<button type="button" data-k="subs">${ic('sub')}<span>Altyazı</span></button><button type="button" data-k="speed">${ic('speed')}<span>Hız</span></button>${x.show ? `<button type="button" data-k="eps">${ic('list')}<span>Bölümler</span></button>` : ''}`}<button type="button" data-k="fav">${ic('heart')}<span>Favori</span></button><div class="vol"><button type="button" data-k="mute" aria-label="Sesi kapat"></button><input type="range" id="vol" min="0" max="100" value="${volume}" aria-label="Ses"></div></div></div></div>`;
  Sahne.sound(x, muted ? 0 : volume); buttons(); wake(); const cv = player.querySelector('canvas'), mine = P; size(cv); let drawn = 0;
  const step = n => {
    if (P !== mine) return; const dt = Math.min(2, (n - P.last) / 1000); P.last = n;
    if (P.live) { if (!P.on) P.t = Math.max(-1800, P.t - dt); } else if (P.on && !P.wait) { P.t += dt * P.speed; if (P.t >= x.len) return ended(); }
    if (n - drawn > 30 && !document.hidden) { drawn = n; Sahne.draw(cv, x, P.live ? liveAt() + P.t : P.t, { sub: x.ep ? x.ep + '. Bölüm' : '' }); if (n - (P.ui || 0) > 250) { P.ui = n; tick(); } }
    requestAnimationFrame(step);
  }; requestAnimationFrame(step); player.querySelector('.play').focus({ preventScroll: true });
}
const size = cv => { const w = Math.min(1600, Math.round(player.getBoundingClientRect().width * Math.min(2, devicePixelRatio))), h = Math.round(w * player.clientHeight / player.clientWidth); if (Math.abs(cv.width - w) > 2 || Math.abs(cv.height - h) > 2) { cv.width = w; cv.height = Math.max(1, h); } };
function tick() {
  const x = P.x, now = new Date(), s = player.querySelector('.sub'), text = P.live || !set.subs ? '' : Sahne.line(x, P.t); size(player.querySelector('canvas'));
  if (s.textContent !== text) { s.textContent = ''; if (text) { const e = document.createElement('span'); e.textContent = text; s.append(e); } } s.classList.toggle('bg', set.subBg);
  const c = P.live && programme(x); $('under').textContent = P.live ? hm(c.from) + ' - ' + hm(c.to) + ' ' + c.name : x.genre;
  player.querySelector('.clock').innerHTML = set.clock ? `${hm(now)}<small>Bitiş ${hm(P.live ? c.to : new Date(+now + (x.len - P.t) / P.speed * 1000))}</small>` : '';
  if (!P.seeking) $('seek').value = P.t; $('at').textContent = P.live ? (P.t < -2 ? '-' + ms(-P.t) : 'Canlı') : ms(P.t);
}
const buttons = () => { player.querySelector('.play').innerHTML = ic(P.on ? 'pause' : 'play', !P.on); player.querySelector('[data-k=mute]').innerHTML = ic(muted || !volume ? 'mute' : 'vol'); player.querySelector('[data-k=fav] svg').classList.toggle('f', me().fav.has(P.x.show || P.x.id)); };
const wake = () => { player.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => { if (P?.on && $('sheet').hidden && !player.querySelector('.count')) player.classList.add('idle'); }, 3000); };
const remember = () => { if (!P || P.live) return; const s = me().seen, id = P.x.id; delete s[id]; if (P.t > 5 && P.t < P.x.len - 9) PEOPLE[who].seen = { [id]: P.t, ...s }; };
function stop() { remember(); P = null; Sahne.hush(); player.hidden = true; player.innerHTML = ''; $('nav').inert = view.inert = false; const f = opener && signature(opener); render(1); opener = null; [...view.querySelectorAll('button')].find(b => signature(b) === f)?.focus({ preventScroll: true }); }
const near = d => { const x = P.x; if (P.live) { const l = channels(), i = l.findIndex(c => c.id === x.id); return l[(i + d + l.length) % l.length].id; } if (x.show) { const e = x.ep + d; return e > 0 && e < 7 ? x.show + '-' + e : null; } const l = films(), i = l.findIndex(f => f.id === x.id); return l[(i + d + l.length) % l.length].id; };
const change = id => { if (!id) return toast('Başka bölüm yok.'); if (offline && !down[id]?.done) return toast('İnternet yok. Yalnızca indirdiklerin oynar.'); remember(); if (P.live) chosen = id; play(id); };
function ended() {
  const id = near(1), x = P.x; P.t = x.len; remember();
  if (!x.show || !set.next || !id || (offline && !down[id]?.done)) return stop();
  P.wait = true; wake(); let n = 5; const b = document.createElement('div'), mine = P; b.className = 'count'; b.innerHTML = `<b></b><button type="button" class="btn main" data-k="skip">Şimdi oynat</button><button type="button" class="btn" data-k="stop">Vazgeç</button>`; player.append(b);
  const say = () => { b.firstChild.textContent = `Sıradaki: ${id.split('-')[1]}. Bölüm (${n})`; }; say(); const t = setInterval(() => { if (P !== mine) return clearInterval(t); if (--n) return say(); clearInterval(t); change(id); }, 1000);
}
const seek = d => { P.t = Math.max(P.live ? -1800 : 0, Math.min(P.live ? 0 : P.x.len - .5, P.t + d)); tick(); };
const KEYS = {
  stop, toggle() { P.on = !P.on; Sahne.level(P.on && !muted ? volume : 0); buttons(); }, bf: () => seek(-set.step), ff: () => seek(set.step), prev: () => change(near(-1)), skip: () => change(near(1)), now() { P.t = 0; if (!P.on) KEYS.toggle(); tick(); },
  mute() { muted = !muted; Sahne.level(muted || !P.on ? 0 : volume); buttons(); }, fav() { fav(P.x.show || P.x.id, 1); buttons(); },
  subs() { sheet('Altyazı', [['off', 'Kapalı', '', !set.subs], ...[[18, 'Küçük'], [24, 'Orta'], [32, 'Büyük'], [42, 'Çok büyük']].map(([v, n]) => [v, 'Türkçe, ' + n.toLocaleLowerCase('tr'), '', set.subs && set.subSize === v])], v => { set.subs = v !== 'off'; if (set.subs) set.subSize = +v; paint(); }); },
  speed() { sheet('Oynatma hızı', [.5, 1, 1.25, 1.5, 2].map(v => [v, String(v).replace('.', ',') + 'x', '', P.speed === v]), v => { P.speed = +v; }); },
  eps() { sheet('Bölümler', Array.from({ length: 6 }, (_, i) => [P.x.show + '-' + (i + 1), (i + 1) + '. Bölüm', '', P.x.ep === i + 1]), change); },
  channels() { sheet('Kanallar', channels().map(c => [c.id, c.name, programme(c).name, c.id === P.x.id]), change); },
};
function fav(id, quiet) { const f = me().fav, on = !f.has(id); on ? f.add(id) : f.delete(id); toast(find(id).name + (on ? ' favorilere eklendi.' : ' favorilerden çıkarıldı.')); if (!quiet) render(1); }

// ---- dokunma ve tuşlar ----
const DO = {
  tab: go, go, back, open: id => { query = ''; pages.push('film:' + id); render(); }, play, watch: id => { chosen = id; play(id); }, fav, get,
  channel: id => { if (pages.at(-1) || tab !== 'live' || (chosen === id)) return DO.watch(id); chosen = id; render(1); if (app.classList.contains('tall')) view.scrollTo({ top: 0, behavior: 'smooth' }); },
  hero: i => { if (dragged) return; if (+i === hero) DO.open(fanList()[hero].id); else fan(i - hero); }, group: v => { const [k, n] = v.split('|'); group[k] = n; render(1); }, say: t => toast(t),
  net() { offline = !offline; toast(offline ? 'İnternet kesildi (deneme).' : 'Yeniden bağlandın.'); render(1); }, drop: id => { const d = down[id]; delete down[id]; render(1); toast('Silindi.', () => { down[id] = d; render(1); }); }, forget: id => { delete me().seen[id]; render(1); },
  who: k => { who = k; hero = fanList().findIndex(x => x.kind === 'film'); group = { live: 'Tümü', films: 'Tümü', shows: 'Tümü' }; toast('Profil: ' + me().name); render(1); }, settab: k => { setTab = k; render(); },
  sw: k => { set[k] = !set[k]; render(1); }, in: v => { const [k, id] = v.split('|'), l = set[k], order = k === 'menu' ? FREE : Object.keys(ROWS); set[k] = order.filter(x => x === id ? !l.includes(id) : l.includes(x)); render(1); },
  set: v => { const [k, x] = v.split('|'); set[k] = typeof START[k] === 'number' ? +x : typeof START[k] === 'boolean' ? x === 'true' : x; paint(); render(1); },
  reset() { const old = set; set = structuredClone(START); paint(); render(1); toast('Varsayılan ayarlara dönüldü.', () => { set = old; paint(); render(1); }); },
  quad: i => { if (heard === +i) sheet('Kanal seç', channels().map(c => [c.id, c.name, programme(c).name, quad[i] === c.id]), id => { quad[i] = id; render(1); }); else { heard = +i; render(1); } },
  prog: v => { const [id, at] = v.split('|'), p = programme(find(id), +at + 1000), on = p.from <= Date.now(); sheet(p.name, [...(on ? [['watch', 'İzle', find(id).name]] : [['r', 'Hatırlat', 'Başlamadan haber verir']]), ['k', 'Kaydet', 'Saatinde kendiliğinden kaydeder']], x => x === 'watch' ? DO.watch(id) : toast(x === 'r' ? 'Hatırlatıcı kuruldu (deneme).' : 'Kayıt planlandı (deneme).')); },
  k: k => { KEYS[k](); if (P) wake(); }, pick: v => { const f = sheetDone; closeSheet(); if (v !== '' && f) f(v); },
};
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (b) { for (const [k, v] of Object.entries(b.dataset)) if (DO[k]) return void DO[k](v); return; }
  if (e.target.id === 'sheet') return closeSheet();
  if (P && player.contains(e.target) && !e.target.closest('input,.count')) { if (player.classList.contains('idle')) wake(); else { clearTimeout(idle); player.classList.add('idle'); } }
});
player.addEventListener('pointermove', e => { if (P && e.pointerType === 'mouse') wake(); });
app.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { query = t.value; const y = t.selectionStart; render(); const q = $('q'); q.focus(); try { q.setSelectionRange(y, y); } catch {} }
  if (t.id === 'own') { set.accent = t.value; paint(); }
  if (t.id === 'seek') { P.seeking = true; P.t = +t.value; tick(); wake(); } if (t.id === 'vol') { volume = +t.value; muted = false; Sahne.level(P.on ? volume : 0); buttons(); wake(); }
});
app.addEventListener('change', e => { if (e.target.id === 'seek' && P) P.seeking = false; if (e.target.id === 'own') render(1); });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') { e.preventDefault(); return back(); }
  if (P && $('sheet').hidden) { wake(); const free = !/INPUT|BUTTON/.test(document.activeElement.tagName) || document.activeElement.matches('.play'); if (e.key === ' ' && free) { e.preventDefault(); KEYS.toggle(); } else if (document.activeElement.type !== 'range') { if (e.key === 'ArrowLeft') KEYS.bf(); if (e.key === 'ArrowRight') KEYS.ff(); if (e.key === 'm') KEYS.mute(); if (e.key === 'PageDown') KEYS.skip(); if (e.key === 'PageUp') KEYS.prev(); } return; }
  if ($('fan') && document.activeElement.closest?.('#fan') && /Arrow(Left|Right)/.test(e.key)) { fan(e.key === 'ArrowRight' ? 1 : -1); $('fan').children[hero].focus({ preventScroll: true }); }
});
document.addEventListener('visibilitychange', () => { if (P) { P.last = performance.now(); Sahne.level(document.hidden || !P.on || muted ? 0 : volume); } else if (pages.at(-1) === 'four' || tab === 'four') Sahne.level(document.hidden ? 0 : volume); });
addEventListener('resize', fit); document.addEventListener('fullscreenchange', () => { fit(); $('full').textContent = document.fullscreenElement ? 'Küçült' : 'Tam ekran'; });
$('full').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : app.parentNode.requestFullscreen?.(); };
if (!document.fullscreenEnabled) $('full').hidden = true;
hero = fanList().findIndex(x => x.id === 'f0'); paint(); render(); setTimeout(() => $('splash').classList.add('off'), 1700); setTimeout(() => $('splash').remove(), 2400);
