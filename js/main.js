import { profile, projects, stackGroups, experience, credentials } from './projects.js';

const CATEGORIES = ['All', 'Web Apps', 'Frontend', 'C# / OOP', 'Python'];

let activeCategory = 'All';
let activeView = 'grid';
let activeProjectId = null;

function setText(el, value) {
  if (el) el.textContent = value;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(showToast.timerId);
  showToast.timerId = window.setTimeout(() => {
    toast.classList.remove('visible');
  }, 2400);
}

/* ---------- Navigation ---------- */
function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* ---------- Stack Grid ---------- */
function renderStack() {
  const container = document.getElementById('stack-grid');
  if (!container) return;
  container.textContent = '';

  stackGroups.forEach((group) => {
    const row = document.createElement('div');
    row.className = 'stack-row';

    const label = document.createElement('span');
    label.className = 'stack-label';
    label.textContent = group.label;

    const list = document.createElement('ul');
    list.className = 'stack-items';
    group.items.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    });

    row.append(label, list);
    container.appendChild(row);
  });
}

/* ---------- Filters & View Toggle ---------- */
function getFilteredProjects() {
  if (activeCategory === 'All') return projects;
  return projects.filter((p) => p.category === activeCategory);
}

function renderFilters() {
  const container = document.getElementById('filter-bar');
  if (!container) return;
  container.textContent = '';

  CATEGORIES.forEach((cat) => {
    const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${activeCategory === cat ? ' active' : ''}`;
    btn.setAttribute('aria-pressed', String(activeCategory === cat));
    btn.textContent = `${cat} (${count})`;
    btn.addEventListener('click', () => {
      activeCategory = cat;
      renderFilters();
      renderProjects();
    });
    container.appendChild(btn);
  });
}

function initViewToggle() {
  const gridBtn = document.getElementById('view-grid');
  const listBtn = document.getElementById('view-list');
  const grid = document.getElementById('projects-grid');
  if (!gridBtn || !listBtn || !grid) return;

  const setView = (view) => {
    activeView = view;
    grid.classList.toggle('is-list', view === 'list');
    gridBtn.classList.toggle('active', view === 'grid');
    listBtn.classList.toggle('active', view === 'list');
    gridBtn.setAttribute('aria-pressed', String(view === 'grid'));
    listBtn.setAttribute('aria-pressed', String(view === 'list'));
  };

  gridBtn.addEventListener('click', () => setView('grid'));
  listBtn.addEventListener('click', () => setView('list'));
}

/* ---------- Projects Grid ---------- */
function renderProjects() {
  const container = document.getElementById('projects-grid');
  const countEl = document.getElementById('project-count');
  if (!container) return;

  const list = getFilteredProjects();
  setText(countEl, `Showing ${list.length} of ${projects.length} selected projects`);
  container.textContent = '';

  list.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'project-card';

    const mediaBtn = document.createElement('button');
    mediaBtn.type = 'button';
    mediaBtn.className = 'project-media';
    mediaBtn.setAttribute('aria-label', `Open case study for ${project.title}`);
    mediaBtn.addEventListener('click', () => openProjectModal(project.id));

    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.alt;
    img.decoding = 'async';
    img.width = 640;
    img.height = 360;

    const index = document.createElement('span');
    index.className = 'project-index';
    index.textContent = project.index;

    mediaBtn.append(img, index);

    const body = document.createElement('div');
    body.className = 'project-body';

    const meta = document.createElement('div');
    meta.className = 'project-meta';
    const cat = document.createElement('span');
    cat.textContent = project.category;
    const yr = document.createElement('span');
    yr.textContent = project.year;
    meta.append(cat, yr);

    const title = document.createElement('h3');
    title.textContent = project.title;

    const tagline = document.createElement('p');
    tagline.textContent = project.tagline;

    const stack = document.createElement('ul');
    stack.className = 'project-tags';
    project.stack.slice(0, 4).forEach((tech) => {
      const li = document.createElement('li');
      li.textContent = tech;
      stack.appendChild(li);
    });

    const footer = document.createElement('div');
    footer.className = 'project-actions';

    const caseBtn = document.createElement('button');
    caseBtn.type = 'button';
    caseBtn.className = 'link-btn primary-link';
    caseBtn.textContent = 'Case Study →';
    caseBtn.addEventListener('click', () => openProjectModal(project.id));
    footer.appendChild(caseBtn);

    if (project.live) {
      const liveLink = document.createElement('a');
      liveLink.href = project.live;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.className = 'link-btn';
      liveLink.textContent = 'Live ↗';
      footer.appendChild(liveLink);
    }

    const repoLink = document.createElement('a');
    repoLink.href = project.repo;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'link-btn';
    repoLink.textContent = 'Code ↗';
    footer.appendChild(repoLink);

    body.append(meta, title, tagline, stack, footer);
    card.append(mediaBtn, body);
    container.appendChild(card);
  });
}

/* ---------- Case Study Dialog ---------- */
function openProjectModal(id) {
  const modal = document.getElementById('case-study-modal');
  const content = document.getElementById('modal-content');
  const project = projects.find((p) => p.id === id);
  if (!modal || !content || !project) return;

  activeProjectId = id;
  content.textContent = '';

  const hero = document.createElement('div');
  hero.className = 'modal-hero';
  const img = document.createElement('img');
  img.src = project.image;
  img.alt = project.alt;
  hero.appendChild(img);

  const body = document.createElement('div');
  body.className = 'modal-body';

  const kicker = document.createElement('p');
  kicker.className = 'modal-kicker';
  kicker.textContent = `${project.index} / ${project.category.toUpperCase()} · ${project.year}`;

  const title = document.createElement('h2');
  title.id = 'modal-title';
  title.textContent = project.title;

  const summary = document.createElement('p');
  summary.className = 'modal-lead';
  summary.textContent = project.summary;

  const metricsRow = document.createElement('div');
  metricsRow.className = 'modal-metrics';
  project.metrics.forEach((m) => {
    const box = document.createElement('div');
    const val = document.createElement('strong');
    val.textContent = m.value;
    const lbl = document.createElement('span');
    lbl.textContent = m.label;
    box.append(val, lbl);
    metricsRow.appendChild(box);
  });

  const detailGrid = document.createElement('div');
  detailGrid.className = 'modal-detail-grid';

  const problemBox = document.createElement('div');
  const probTitle = document.createElement('h3');
  probTitle.textContent = 'Problem';
  const probText = document.createElement('p');
  probText.textContent = project.problem;
  problemBox.append(probTitle, probText);

  const solBox = document.createElement('div');
  const solTitle = document.createElement('h3');
  solTitle.textContent = 'Solution';
  const solText = document.createElement('p');
  solText.textContent = project.solution;
  solBox.append(solTitle, solText);

  detailGrid.append(problemBox, solBox);

  const highlightsTitle = document.createElement('h3');
  highlightsTitle.className = 'modal-subtitle';
  highlightsTitle.textContent = 'Engineering Highlights & Code Review Fixes';

  const highlightsList = document.createElement('ul');
  highlightsList.className = 'modal-list';
  project.highlights.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    highlightsList.appendChild(li);
  });

  body.append(kicker, title, summary, metricsRow, detailGrid, highlightsTitle, highlightsList);

  if (project.subRepos && project.subRepos.length > 0) {
    const subTitle = document.createElement('h3');
    subTitle.className = 'modal-subtitle';
    subTitle.textContent = 'Included Projects & Folders';
    const subWrap = document.createElement('div');
    subWrap.className = 'subrepo-links';
    project.subRepos.forEach((sr) => {
      const a = document.createElement('a');
      a.href = sr.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = `${sr.label} ↗`;
      subWrap.appendChild(a);
    });
    body.append(subTitle, subWrap);
  }

  const stackRow = document.createElement('ul');
  stackRow.className = 'project-tags modal-tags';
  project.stack.forEach((tech) => {
    const li = document.createElement('li');
    li.textContent = tech;
    stackRow.appendChild(li);
  });

  const actionRow = document.createElement('div');
  actionRow.className = 'modal-actions';

  if (project.live) {
    const liveBtn = document.createElement('a');
    liveBtn.href = project.live;
    liveBtn.target = '_blank';
    liveBtn.rel = 'noopener noreferrer';
    liveBtn.className = 'btn btn-primary';
    liveBtn.textContent = 'Open Live Demo ↗';
    actionRow.appendChild(liveBtn);
  }

  const repoBtn = document.createElement('a');
  repoBtn.href = project.repo;
  repoBtn.target = '_blank';
  repoBtn.rel = 'noopener noreferrer';
  repoBtn.className = project.live ? 'btn btn-ghost' : 'btn btn-primary';
  repoBtn.textContent = 'Inspect Source on GitHub ↗';
  actionRow.appendChild(repoBtn);

  const navRow = document.createElement('div');
  navRow.className = 'modal-pager';
  const currentIdx = projects.findIndex((p) => p.id === id);
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'link-btn';
  prevBtn.textContent = `← ${prevProject.title}`;
  prevBtn.addEventListener('click', () => openProjectModal(prevProject.id));

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'link-btn';
  nextBtn.textContent = `${nextProject.title} →`;
  nextBtn.addEventListener('click', () => openProjectModal(nextProject.id));

  navRow.append(prevBtn, nextBtn);
  body.append(stackRow, actionRow, navRow);
  content.append(hero, body);

  if (!modal.open) {
    modal.showModal();
  }
  document.body.style.overflow = 'hidden';
}

function initModal() {
  const modal = document.getElementById('case-study-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    document.body.style.overflow = '';
    activeProjectId = null;
  });
}

/* ---------- Experience & Credentials ---------- */
function renderExperience() {
  const list = document.getElementById('experience-list');
  if (!list) return;
  list.textContent = '';

  experience.forEach((item, idx) => {
    const article = document.createElement('article');
    article.className = 'timeline-item';

    const marker = document.createElement('span');
    marker.className = 'timeline-num';
    marker.textContent = `0${idx + 1}`;

    const body = document.createElement('div');
    const dates = document.createElement('p');
    dates.className = 'timeline-dates';
    dates.textContent = item.dates;

    const role = document.createElement('h3');
    role.textContent = item.role;

    const company = document.createElement('p');
    company.className = 'timeline-company';
    company.textContent = item.company;

    const summary = document.createElement('p');
    summary.className = 'timeline-summary';
    summary.textContent = item.summary;

    const tags = document.createElement('ul');
    tags.className = 'project-tags';
    item.highlights.forEach((h) => {
      const li = document.createElement('li');
      li.textContent = h;
      tags.appendChild(li);
    });

    body.append(dates, role, company, summary, tags);
    article.append(marker, body);
    list.appendChild(article);
  });
}

function renderCredentials() {
  const list = document.getElementById('credentials-list');
  if (!list) return;
  list.textContent = '';

  credentials.forEach((cred) => {
    const li = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = cred.title;
    const detail = document.createElement('span');
    detail.textContent = cred.detail;
    li.append(title, detail);
    list.appendChild(li);
  });
}

/* ---------- Interactive Terminal Explorer ---------- */
function initTerminal() {
  const output = document.getElementById('cli-output');
  const form = document.getElementById('cli-form');
  const input = document.getElementById('cli-input');
  const quickBtns = document.querySelectorAll('[data-cli-cmd]');
  if (!output || !form || !input) return;

  const commands = {
    help: [
      'Available commands:',
      '  stack    — core languages, frameworks & cloud tools',
      '  repos    — quick index of verified GitHub repositories',
      '  edu      — education & training credentials',
      '  contact  — email, phone, GitHub & LinkedIn',
      '  va       — link to the Executive VA Portfolio',
      '  clear    — clear terminal output',
    ],
    stack: stackGroups.map((g) => `${g.label.padEnd(18)} ${g.items.join(', ')}`),
    repos: [
      'pica-employee-portal     React + Vite expense voucher & approval app',
      'Donation-Site            Next.js 16 + Stripe USD/NGN giving portal',
      'wdd231                   Abuja Chamber of Commerce + Restaurant Guide',
      'cse210-projects          17 C# / .NET 10 OOP applications',
      'wdd131                   Dynamic JS gallery, forms & web portfolio',
      'wdd130                   Multi-page White Water Rafting site',
      'Python CLI Suite         7 validated Python 3 utilities & scripts',
    ],
    edu: credentials.map((c) => `• ${c.title} — ${c.detail}`),
    contact: [
      `Email     : ${profile.email}`,
      `Phone     : ${profile.phone}`,
      `GitHub    : ${profile.github}`,
      `LinkedIn  : ${profile.linkedin}`,
      `Location  : ${profile.location}`,
    ],
    va: [
      `Executive VA Portfolio: ${profile.vaPortfolio}`,
      'Focus: Executive support, digital operations, CRM & AI automation.',
    ],
  };

  const appendBlock = (cmd, lines) => {
    const entry = document.createElement('div');
    entry.className = 'cli-entry';

    const promptLine = document.createElement('div');
    promptLine.className = 'cli-prompt-line';
    const prompt = document.createElement('span');
    prompt.className = 'cli-prompt';
    prompt.textContent = 'isaac@dev:~$';
    const typed = document.createElement('span');
    typed.textContent = ` ${cmd}`;
    promptLine.append(prompt, typed);

    const res = document.createElement('pre');
    res.className = 'cli-response';
    res.textContent = lines.join('\n');

    entry.append(promptLine, res);
    output.appendChild(entry);
    output.scrollTop = output.scrollHeight;
  };

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      output.textContent = '';
      return;
    }
    const result = commands[cmd] || [
      `Command not found: "${cmd}". Type "help" to see available commands.`,
    ];
    appendBlock(cmd, result);
  };

  appendBlock('repos', commands.repos);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = '';
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      runCommand(btn.dataset.cliCmd || 'help');
    });
  });
}

/* ---------- Copy Email ---------- */
function initCopyEmail() {
  const btn = document.getElementById('copy-email-btn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast(`Copied ${profile.email}`);
    } catch {
      showToast(`Email: ${profile.email}`);
    }
  });
}

/* ---------- Footer Year ---------- */
setText(document.getElementById('year'), String(new Date().getFullYear()));

/* ---------- Initialize ---------- */
initNav();
renderStack();
renderFilters();
initViewToggle();
renderProjects();
initModal();
renderExperience();
renderCredentials();
initTerminal();
initCopyEmail();
