{
  // ---- Content: edit these arrays to make the site yours ----
  const EMAIL = 'jimtresballes0506@gmail.com';
  const GH = 'https://github.com/jimtresballes0506/';

  const projects = [
    { title: 'AI tool-calling operations agent', year: '2026', art: 'rings',
      desc: 'A Gemini function-calling agent written from scratch, with parameterized SQLite tools, a human approval gate before any write, a step cap and a live tool-trace UI.',
      tags: ['Python', 'FastAPI', 'SQLite', 'Gemini', 'pytest'], code: GH + 'ai-tool-calling-agent', live: null },
    { title: 'AI email triage and draft assistant', year: '2026', art: 'bars',
      desc: 'Sorts an inbox with structured AI output and a keyword urgent filter, drafts replies, retries on failure and holds every draft for human review before it is sent.',
      tags: ['Make.com', 'Gemini API', 'Google Sheets', 'Slack'], code: GH + 'ai-email-triage', live: null },
    { title: 'Website health checker', year: '2026', art: 'grid',
      desc: 'Free website audit that scores a page for security, SEO, speed, broken links and accessibility, with a plain-English fix for every issue. SSRF-safe.',
      tags: ['Python', 'FastAPI', 'SEO', 'Accessibility'], code: GH + 'website-health-checker', live: null },
    { title: "La' Reginas hotel booking and management", year: '2023', art: 'wave',
      desc: 'Guest portal with online booking and GCash payment reference, an admin panel for rooms, add-ons and walk-ins, statements of account with 12% VAT and sales reports.',
      tags: ['PHP 8', 'MySQL', 'Bootstrap', 'jQuery'], code: GH + 'lareginas-hotel-management-system', live: null },
    { title: 'Document tracking with blockchain hashing', year: '2025', art: 'rings',
      desc: 'Ordered multi-department approval routing with a time-stamped timeline; each upload’s SHA-256 hash is recorded on an Ethereum smart contract. Lead developer on a two-person team.',
      tags: ['PHP 8', 'MySQL', 'Solidity', 'web3.js'], code: GH + 'dts-blockchain', live: null },
    { title: 'RE:THREAD Studio', year: '2026', art: 'grid',
      desc: 'Vintage clothing storefront with a multi-filter catalog, size-measurement modal, 1-of-1 thrift bag, SQLite checkout and an admin studio.',
      tags: ['Next.js 15', 'React 19', 'Tailwind CSS', 'Prisma'], code: GH + 'portfolio-index/tree/main/thrift-store', live: 'https://jimtresballes0506.github.io/portfolio-index/thrift-store/' }
  ];

  const skills = [
    ['AI and workflow automation', 'Make.com, n8n, agents and function calling, grounded RAG with citations, Gemini API, webhooks, retries'],
    ['Development and APIs', 'Python (FastAPI, pytest), JavaScript (Node.js), PHP, MySQL, SQLite, REST APIs'],
    ['Web and mobile', 'React, Next.js, Tailwind CSS, Bootstrap, jQuery, React Native (Expo), Flutter, Solidity'],
    ['Business systems', 'Notion, Google Sheets, Slack, PII safeguards, SOP writing for nontechnical teams']
  ];

  const jobs = [
    { when: '2026', role: 'AI workflows and agents', org: 'Email triage, meeting notes to Notion, briefing API, SOP Q&A, tool-calling agent',
      text: 'Five automation projects built around one rule: mask personal data before the AI sees it and keep a person in the loop for anything that gets sent or written.' },
    { when: '2026', role: 'Web and mobile apps', org: 'RE:THREAD Studio, Aura Roastery, Savings Tracker, website health checker',
      text: 'Next.js and React storefronts with live demos, an offline-first React Native savings app with transactional updates, and a FastAPI site audit tool.' },
    { when: '2025', role: 'Systems with hardware and chains', org: 'Document tracking system, Tap In / Tap Out, VerseAid',
      text: 'Blockchain-hashed document approvals, RFID room access driven by class schedules, and a Flutter app that matches a Bible verse to how you feel.' },
    { when: '2023', role: 'PHP foundations', org: "La' Reginas hotel system, SOLID principles, Mother Tongue lessons",
      text: 'A full hotel booking and management system with prepared statements and role-based admin access, plus PHP examples of SOLID design.' }
  ];

  // ---- Helpers ----
  const $ = s => document.querySelector(s);
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NS = 'http://www.w3.org/2000/svg';

  // ---- Projects with generated one-ink plates ----
  const rand = seed => { let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; };

  const plate = (kind, seed) => {
    const r = rand(seed); let g = '';
    if (kind === 'bars') {
      for (let i = 0; i < 14; i++) {
        const h = 30 + r() * 120, x = 24 + i * 20;
        g += `<rect class="${i === 10 ? 'y' : 'fill'}" x="${x}" y="${176 - h}" width="12" height="${h}"/>`;
      }
      g += '<line class="ink" x1="16" y1="176" x2="304" y2="176"/>';
    } else if (kind === 'wave') {
      for (let k = 0; k < 9; k++) {
        let d = `M0 ${40 + k * 16}`;
        for (let x = 0; x <= 320; x += 10) d += ` L${x} ${(40 + k * 16 + Math.sin(x / 34 + k * .7) * (8 + k * 1.6)).toFixed(1)}`;
        g += `<path class="ink" d="${d}"/>`;
      }
      g += '<circle class="y" cx="226" cy="98" r="10"/><circle class="ink" cx="226" cy="98" r="10"/>';
    } else if (kind === 'grid') {
      for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++) {
        const w = 18 + r() * 6, h = 14 + r() * 12, px = 22 + x * 28, py = 26 + y * 26;
        const cls = x === 6 && y === 2 ? 'y' : (r() > .55 ? 'fill' : 'ink');
        g += `<rect class="${cls}" x="${px}" y="${py + (24 - h)}" width="${w}" height="${h}"/>`;
      }
    } else {
      for (let i = 1; i < 12; i++) g += `<circle class="ink" cx="${110}" cy="100" r="${i * 9}"/>`;
      for (let i = 1; i < 7; i++) g += `<circle class="ink" cx="${232}" cy="112" r="${i * 8}"/>`;
      g += '<circle class="y" cx="232" cy="112" r="8"/>';
    }
    return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
  };

  $('#projects').innerHTML = projects.map((p, i) => `
    <article class="proj">
      <div>
        <div class="proj-top"><h3>${esc(p.title)}</h3><span>${esc(p.year)}</span></div>
        <div class="plate">${plate(p.art, 7 + i * 131)}</div>
        <p>${esc(p.desc)}</p>
        <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
      <div class="links">
        <a class="link" href="${esc(p.code)}">Code</a>
        ${p.live ? `<a class="link" href="${esc(p.live)}">Live site</a>` : ''}
      </div>
    </article>`).join('');

  $('#skills').innerHTML = skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

  $('#jobs').innerHTML = jobs.map(j => `
    <li class="job">
      <div class="when">${esc(j.when)}</div>
      <h3>${esc(j.role)}<span>${esc(j.org)}</span></h3>
      <p>${esc(j.text)}</p>
    </li>`).join('');

  // ---- Header diagram: drawn at real pixel size ----
  const nodes = {
    web:    { c: 0, r: 1, t: 'Inbox' },
    api:    { c: 1, r: 1, t: 'Redact PII', s: 'Redact' },
    auth:   { c: 2, r: 0, t: 'Classify' },
    orders: { c: 2, r: 1, t: 'Draft reply', s: 'Draft' },
    search: { c: 2, r: 2, t: 'Retry + log', s: 'Retry' },
    pg:     { c: 3, r: 0, t: 'Slack alert', s: 'Slack' },
    queue:  { c: 3, r: 1, t: 'Human review', s: 'Review', hi: true },
    index:  { c: 3, r: 2, t: 'Notion task', s: 'Notion' }
  };
  const wires = [['web','api'],['api','auth'],['api','orders'],['api','search'],['auth','pg'],['auth','index'],['orders','queue'],['search','pg']];
  const zones = [[2, 'AI steps'], [3, 'Outputs']];

  const fig = $('#diagram');
  const draw = () => {
    const W = fig.clientWidth, H = fig.clientHeight;
    if (!W || !H) return;
    const vert = W < 600;
    fig.classList.toggle('tall', vert);
    const pad = vert ? 14 : 28, top = vert ? 40 : 56, bot = vert ? 22 : 28;
    const bw = vert ? Math.min(120, (W - 2 * pad) / 3 - 12) : Math.min(160, (W - 2 * pad) / 4 - 36), bh = 44;
    const pos = {};
    for (const [k, n] of Object.entries(nodes)) {
      const a = n.c, b = n.r;
      pos[k] = vert
        ? { x: pad + bw / 2 + b * (W - 2 * pad - bw) / 2, y: top + bh / 2 + a * (H - top - bot - bh) / 3 }
        : { x: pad + bw / 2 + a * (W - 2 * pad - bw) / 3, y: top + bh / 2 + b * (H - top - bot - bh) / 2 };
    }
    let s = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9z" fill="currentColor"/></marker></defs>';
    for (let x = 12; x < W; x += 24) s += `<line class="grid" x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
    for (let y = 12; y < H; y += 24) s += `<line class="grid" x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    for (const [c, label] of zones) {
      const ks = Object.keys(nodes).filter(k => nodes[k].c === c).map(k => pos[k]);
      const x0 = Math.min(...ks.map(p => p.x)) - bw / 2 - 10, x1 = Math.max(...ks.map(p => p.x)) + bw / 2 + 10;
      const y0 = Math.min(...ks.map(p => p.y)) - bh / 2 - 30, y1 = Math.max(...ks.map(p => p.y)) + bh / 2 + 10;
      s += `<rect class="zone" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/><text class="zl" x="${x0 + 10}" y="${y0 + 19}">${label}</text>`;
    }
    const route = (a, b) => {
      const p = pos[a], q = pos[b];
      if (vert) { const y1 = p.y + bh / 2, y2 = q.y - bh / 2, m = (y1 + y2) / 2; return `M${p.x} ${y1} V${m} H${q.x} V${y2}`; }
      const x1 = p.x + bw / 2, x2 = q.x - bw / 2, m = (x1 + x2) / 2; return `M${x1} ${p.y} H${m} V${q.y} H${x2}`;
    };
    for (const [a, b] of wires) s += `<path class="wire" style="color:var(--ink)" marker-end="url(#ah)" d="${route(a, b)}"/>`;
    for (const [k, n] of Object.entries(nodes)) {
      const p = pos[k];
      s += `<rect class="box${n.hi ? ' hi' : ''}" x="${p.x - bw / 2}" y="${p.y - bh / 2}" width="${bw}" height="${bh}"/>`;
      s += `<text x="${p.x}" y="${p.y + 5}" text-anchor="middle"${vert ? ' style="font-size:13px"' : ''}>${vert && n.s ? n.s : n.t}</text>`;
    }
    const trip = route('web', 'api') + ' ' + route('api', 'orders').replace('M', 'L') + ' ' + route('orders', 'queue').replace('M', 'L');
    s += `<circle class="pulse" r="6" fill="#ffe600" stroke="currentColor" stroke-width="1.5" style="color:var(--ink)"><animateMotion dur="4s" repeatCount="indefinite" path="${trip}"/></circle>`;
    const svg = document.createElementNS(NS, 'svg');
    svg.innerHTML = s;
    fig.replaceChildren(svg);
  };
  const figObs = new ResizeObserver(draw);
  figObs.observe(fig);

  // ---- Highlight the nav link for the section in view ----
  const links = [...document.querySelectorAll('nav a')];
  const navObs = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['work', 'about', 'timeline', 'contact'].forEach(id => navObs.observe(document.getElementById(id)));

  // ---- Contact form ----
  // On Netlify the message is stored by Netlify Forms and emailed to you.
  // Anywhere else (GitHub Pages, local files) the POST fails, so it falls back
  // to opening the visitor's email app with the message filled in.
  $('#form').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, el = f.elements, status = $('#status'), btn = $('#send');
    const name = el['name'].value.trim(), email = el['email'].value.trim(), msg = el['message'].value.trim();
    if (!name || !msg || !email || !el['email'].checkValidity()) {
      status.textContent = 'Please fill in your name, a valid email and a message.';
      return;
    }
    btn.disabled = true;
    status.textContent = 'Sending…';
    let sent = false;
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(f)).toString()
      });
      sent = res.ok && location.protocol.startsWith('http');
    } catch (err) { sent = false; }
    btn.disabled = false;
    if (sent) {
      f.reset();
      status.textContent = 'Thanks, your message was sent. I’ll reply by email.';
      return;
    }
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from ' + name)}&body=${encodeURIComponent(msg + '\n\n' + name + ' (' + email + ')')}`;
    status.innerHTML = `Opening your email app with this message. If nothing opens, write to <a href="${href}">${EMAIL}</a>.`;
    location.href = href;
  });

  $('#year').textContent = new Date().getFullYear();
}
