/* MAIN.JS — contrôleur du portfolio.
   Contenu éditorial : data.js. Aucun texte ici. */

import {
  profileData, aboutData, resumeData,
  stageData,
  outilsData, certificationsData,
  veilleTopics, veilleSources, portfolioData
} from './data.js';

// Utilitaires DOM
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => root.querySelectorAll(sel);

const ICON_NAME = /^[a-z0-9_-]+$/i;
const _icon = (name, tool = false) => {
  const icon = ICON_NAME.test(String(name)) ? name : 'wrench';
  return `<svg class="icon${tool ? ' tool-svg' : ''}" aria-hidden="true"><use href="./assets/icons/sprite.svg#bx-${icon}"/></svg>`;
};

// Sécurité
function escapeHTML(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function safeUrl(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return '';
  if (/^#[\w-]+$/.test(raw)) return raw;
  if (raw.startsWith('//')) return '';
  if (/^(https?:|mailto:)/i.test(raw)) return raw;
  if (/^[./\w-][\w./-]*$/.test(raw)) return raw;
  return '';
}

const setHTML = (sel, html) => {
  const el = $(sel);
  if (el) el.innerHTML = html;
  else console.warn(`[main.js] setHTML — sélecteur introuvable : "${sel}"`);
};

// Configuration des sections
const SECTIONS = [
  { id: 'about',          label: 'À propos',       icon: 'user',           group: 'primary'  },
  { id: 'resume',         label: 'Parcours',       icon: 'formation',      group: 'primary'  },
  { id: 'stage',          label: 'Stage',          icon: 'experience',     group: 'primary'  },
  { id: 'certifications', label: 'Certifications', icon: 'certifications', group: 'primary'  },
  { id: 'veille',         label: 'Veille',         icon: 'rss',            group: 'overflow' },
  { id: 'outils',         label: 'Outils',         icon: 'wrench',         group: 'overflow' },
  { id: 'portfolio',      label: 'Portfolio',      icon: 'logo-github',    group: 'overflow' }
];

const BASE_TITLE = `${profileData.name} · Portfolio BTS SIO SISR`;

const SECTION_TITLES = Object.fromEntries(
  SECTIONS.map((section) => [
    section.id,
    section.id === 'about' ? BASE_TITLE : `${section.label} · ${profileData.name}`
  ])
);

function isKnownSection(id) {
  return SECTIONS.some((section) => section.id === id);
}

function resolveSectionFromHash(hash) {
  const id = String(hash || '').replace(/^#/, '');
  return isKnownSection(id) ? id : 'about';
}

function shouldPreloadAbout(hash) {
  return resolveSectionFromHash(hash) !== 'about';
}

function shouldPushSectionHash(target, hash) {
  return hash !== `#${target}`;
}

function persistTheme(theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch (error) {
    console.warn('[main.js] Impossible de mémoriser le thème :', error);
  }
}

const TAB_BAR_PRIMARY = SECTIONS.filter((section) => section.group === 'primary');
const TAB_BAR_OVERFLOW = SECTIONS.filter((section) => section.group === 'overflow');

// Shell
function buildNavbarHTML() {
  return SECTIONS.map((section, index) => `
    <li class="navbar-item">
      <button
        class="navbar-link ${index === 0 ? 'active' : ''}"
        data-nav-link="${section.id}"
      >
        ${escapeHTML(section.label)}
      </button>
    </li>
  `).join('');
}

function buildTabBarHTML() {
  const tabHTML = (section, menu = false) => `
    <button class="tab-item" data-nav-link="${section.id}"${menu ? ' role="menuitem"' : ''}>
      <div class="tab-icon">${_icon(section.icon)}</div>
      <span class="tab-label">${escapeHTML(section.label)}</span>
    </button>`;

  return `
    ${TAB_BAR_PRIMARY.map((section) => tabHTML(section)).join('')}
    <div class="tab-item tab-more">
      <button class="tab-more-trigger" aria-expanded="false" aria-haspopup="true" aria-controls="tab-more-menu">
        <span class="tab-icon tab-more-trigger-icon" aria-hidden="true">
          ${_icon('chevron-down')}${_icon('x')}
        </span>
        <span class="tab-label">Plus</span>
      </button>
      <div class="tab-more-menu" id="tab-more-menu" role="menu">
        ${TAB_BAR_OVERFLOW.map((section) => tabHTML(section, true)).join('')}
      </div>
    </div>`;
}

function buildProfileHTML(profile = profileData) {
  const email = String(profile.email || '').trim();
  const contactsHtml = email ? `
    <div class="separator"></div>
    <ul class="contacts-list">
      <li class="contact-item">
        <div class="icon-box">${_icon('logo_mail')}</div>
        <div class="contact-info">
          <p class="contact-title">Email</p>
          <a href="mailto:${escapeHTML(email)}" class="contact-link">${escapeHTML(email)}</a>
        </div>
      </li>
    </ul>
  ` : '';

  const socials = (profile.socials || [])
    .map((social) => {
      const link = safeUrl(social.link);
      if (!link) return '';
      const label = escapeHTML(social.label || social.icon);
      return `
        <li class="social-item">
          <a href="${escapeHTML(link)}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${label}">
            ${_icon(social.icon)}
          </a>
        </li>`;
    })
    .filter(Boolean);

  const socialsHtml = socials.length ? `
    <div class="separator"></div>
    <ul class="social-list">
      ${socials.join('')}
    </ul>
  ` : '';

  return contactsHtml + socialsHtml;
}

function buildAboutHTML(about = aboutData, profile = profileData) {
  const stack = (about.stack || [])
    .map((item) => `<li class="tech-pill">${escapeHTML(item)}</li>`)
    .join('');

  const ctas = (about.ctas || [])
    .map((cta) => {
      let href = safeUrl(cta.href);
      if (!href && cta.download) href = safeUrl(profile.cv);
      if (!href) return '';
      const external = cta.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const download = cta.download ? ' download' : '';
      const variant = cta.variant === 'ghost' ? 'ghost' : 'primary';
      return `<a class="btn-cta btn-cta--${variant}" href="${escapeHTML(href)}"${external}${download}>${cta.icon ? _icon(cta.icon) : ''} ${escapeHTML(cta.label)}</a>`;
    })
    .filter(Boolean)
    .join('');

  const cards = (about.cards || [])
    .map((card) => `
      <article class="hero-card">
        <div class="hero-card-icon">${_icon(card.icon)}</div>
        <div class="hero-card-body">
          <h3 class="hero-card-title">${escapeHTML(card.title)}</h3>
          <p class="hero-card-text">${escapeHTML(card.text)}</p>
        </div>
      </article>
    `)
    .join('');

  return `
    <div class="hero">
      <div class="hero-left">
        <p class="hero-tagline">${escapeHTML(about.tagline)}</p>
        <ul class="hero-stack">${stack}</ul>
        <div class="cta-group">${ctas}</div>
      </div>
      <div class="hero-bento">${cards}</div>
    </div>
  `;
}

function renderNavbar() {
  setHTML('.navbar-list', buildNavbarHTML());
}

function renderTabBar() {
  setHTML('.tab-bar-list', buildTabBarHTML());
  const bar = $('.tab-bar');
  if (bar && !bar.querySelector('.tab-bar-backdrop')) {
    bar.insertAdjacentHTML?.('afterbegin', '<div class="tab-bar-backdrop" aria-hidden="true"></div>');
  }
}

function renderProfile() {
  const name = $('.info-content .name');
  const role = $('.info-content .title');
  if (name) name.textContent = profileData.name;
  if (role) role.textContent = profileData.role;

  const avatar = $('.avatar-box img');
  if (avatar && profileData.avatar) avatar.src = profileData.avatar;

  setHTML('.sidebar-info_more', buildProfileHTML());
}

function renderAbout() {
  setHTML('.about-text', buildAboutHTML());
}

function setupTabBar() {
  const trigger = $('.tab-more-trigger');
  const wrap = $('.tab-more');
  const menu = $('.tab-more-menu');
  const triggerIcon = $('.tab-more-trigger-icon');
  if (!trigger || !wrap || !menu) return;

  const setOpen = (open) => {
    wrap.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', String(open));
    triggerIcon?.classList.toggle('open', open);
  };

  trigger.addEventListener('click', (event) => {
    event.stopPropagation();
    setOpen(!wrap.classList.contains('open'));
  });

  document.addEventListener('pointerdown', (event) => {
    if (!wrap.contains?.(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  menu.addEventListener('click', () => setOpen(false));
}

function setTabMoreState(target) {
  const more = $('.tab-more');
  const trigger = $('.tab-more-trigger');
  const icon = $('.tab-more-trigger-icon');
  if (!more || !trigger) return;

  more.classList.remove('open');
  trigger.setAttribute('aria-expanded', 'false');
  icon?.classList.remove('open');

  const inOverflow = TAB_BAR_OVERFLOW.some((section) => section.id === target);
  more.classList.toggle('active', inOverflow);
  trigger.classList.toggle('active', inOverflow);
}

function showSection(target, scroll = true) {
  if (!isKnownSection(target)) target = 'about';

  $$('[data-nav-link]').forEach((link) => {
    const isActive = link.dataset.navLink === target;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  setTabMoreState(target);

  $$('[data-page]').forEach((page) => {
    page.classList.toggle('active', page.dataset.page === target);
  });

  renderSection(target);
  document.title = SECTION_TITLES[target] || BASE_TITLE;

  if (scroll) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

function setupNavigation() {
  $$('[data-nav-link]').forEach((link) => {
    link.addEventListener('click', function () {
      const target = this.dataset.navLink;
      showSection(target);
      if (shouldPushSectionHash(target, location.hash)) {
        history.pushState({ section: target }, '', `#${target}`);
      }
    });
  });

  window.addEventListener('popstate', () => {
    showSection(resolveSectionFromHash(location.hash), false);
  });

  window.addEventListener('hashchange', () => {
    showSection(resolveSectionFromHash(location.hash), false);
  });
}

// Renderers de sections
function buildResumeHTML(data = resumeData) {
  const tagsHtml = (tags = []) => tags.length
    ? `<div class="card-tags">${tags.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join('')}</div>`
    : '';

  const education = (data.education || []).map((item) => `
    <li class="timeline-item">
      <div class="timeline-icon">${_icon('formation')}</div>
      <div class="timeline-card">
        <div class="card-header">
          <span class="badge-type">Formation</span>
          <span class="badge-date">${escapeHTML(item.date)}</span>
        </div>
        <h4 class="h4 card-title">${escapeHTML(item.school)}</h4>
        <p class="card-subtitle">${escapeHTML(item.subtitle)}${item.location ? ` · ${escapeHTML(item.location)}` : ''}</p>
        <p class="timeline-text">${escapeHTML(item.desc)}</p>
        ${tagsHtml(item.tags)}
      </div>
    </li>
  `).join('');

  const experience = (data.experience || []).map((item) => `
    <li class="timeline-item">
      <div class="timeline-icon experience">${_icon('experience')}</div>
      <div class="timeline-card">
        <div class="card-header">
          <span class="badge-type experience">Stage</span>
          <span class="badge-date">${escapeHTML(item.date)}</span>
        </div>
        <h4 class="h4 card-title">${escapeHTML(item.title)}</h4>
        <p class="card-subtitle">${escapeHTML(item.subtitle)}</p>
        <p class="timeline-text">${escapeHTML(item.desc)}</p>
        ${tagsHtml(item.tags)}
      </div>
    </li>
  `).join('');

  const skills = (data.skills || []).map((category) => `
    <div class="skill-category skill-category--${escapeHTML(category.key)}">
      <h4 class="h4 skill-category-title">${escapeHTML(category.label)}</h4>
      <div class="pills-wrapper">
        ${(category.items || []).map((skill) => `
          <span class="skill-pill">
            ${skill.icon ? _icon(skill.icon) : ''}
            <span class="pill-label">${escapeHTML(skill.name)}</span>
            ${skill.level ? `<span class="pill-level">${escapeHTML(skill.level)}</span>` : ''}
          </span>
        `).join('')}
      </div>
    </div>
  `).join('');

  return { education, experience, skills };
}

function renderResume(data = resumeData) {
  const html = buildResumeHTML(data);
  setHTML('.education-list', html.education);
  setHTML('.experience-list', html.experience);
  setHTML('.skills-grid', html.skills);
}

function buildStageCards(data = stageData) {
  return (data || []).filter(Boolean).map((stage) => {
    const missions = (stage.missions || []).map((group) => {
      if (typeof group === 'string') {
        return `<ul class="mission-list"><li class="mission-item">${escapeHTML(group)}</li></ul>`;
      }
      if (!group || typeof group !== 'object') return '';
      return `
        <div class="mission-group">
          <div class="mission-group-header">
            ${group.icon ? `<span class="mission-group-icon">${_icon(group.icon)}</span>` : ''}
            <h5 class="h5 mission-group-title">${escapeHTML(group.category)}</h5>
          </div>
          <ul class="mission-list">
            ${(group.items || []).map((item) => `<li class="mission-item">${escapeHTML(item)}</li>`).join('')}
          </ul>
        </div>
      `;
    }).join('');

    const techStack = (stage.techStack || []).map((tech) => `<span class="tech-badge">${escapeHTML(tech)}</span>`).join('');
    const techBlock = techStack ? `
      <aside class="internship-sidebar">
        <div class="sidebar-block">
          <h4 class="h4 sidebar-block-title">Environnement Technique</h4>
          <div class="tech-badges">${techStack}</div>
        </div>
      </aside>
    ` : '';

    return `
      <li class="internship-card">
        <div class="internship-header">
          <div class="internship-header-left">
            <h3 class="h3 internship-company">${escapeHTML(stage.company)}</h3>
            <p class="internship-role">${escapeHTML(stage.role)}</p>
          </div>
          <div class="internship-header-right">
            ${stage.badge ? `<span class="badge-stage-extra">${escapeHTML(stage.badge)}</span>` : ''}
            <span class="badge-date">${escapeHTML(stage.date)}</span>
            ${stage.diploma ? `<span class="badge-diploma">${escapeHTML(stage.diploma)}</span>` : ''}
          </div>
        </div>
        <div class="internship-grid">
          <div class="internship-main">
            <h4 class="h4 internship-section-title">Missions &amp; Réalisations</h4>
            ${missions}
          </div>
          ${techBlock}
        </div>
      </li>
    `;
  }).join('');
}

function renderStage() {
  setHTML('.stage-list', buildStageCards());
}

function buildToolsHTML(data = outilsData) {
  const byName = (a, b) => String(a.name).localeCompare(String(b.name), 'fr');

  return data.map((category) => {
    const items = [...(category.items || [])].sort(byName);
    return `
      <section class="tools-section">
        <div class="title-wrapper">
          <div class="icon-box">${_icon(category.icon || 'wrench')}</div>
          <h3 class="h3">${escapeHTML(category.title)}</h3>
          <span class="category-count">${items.length}</span>
        </div>
        <ul class="tool-grid">
          ${items.map((item) => {
            const image = safeUrl(item.image);
            const link = safeUrl(item.link);
            const banner = image
              ? `<img src="${escapeHTML(image)}" alt="" loading="lazy" width="800" height="450">`
              : `<span class="tool-icon-wrapper">${_icon(item.icon || 'wrench', true)}</span>`;
            return `
              <li class="tool-card">
                <div class="tool-card-banner">${banner}</div>
                <div class="tool-card-content">
                  <div class="tool-card-header">
                    <h4 class="tool-name">${escapeHTML(item.name)}</h4>
                    ${item.badge ? `<span class="tool-badge">${escapeHTML(item.badge)}</span>` : ''}
                  </div>
                  <p class="tool-card-desc">${escapeHTML(item.description)}</p>
                  <div class="tool-footer">
                    ${link ? `<a href="${escapeHTML(link)}" class="tool-link" target="_blank" rel="noopener noreferrer">Visiter le site ${_icon('open-outline')}</a>` : ''}
                  </div>
                </div>
              </li>
            `;
          }).join('')}
        </ul>
      </section>
    `;
  }).join('');
}

function renderOutils(data = outilsData) {
  setHTML('.outils-target', buildToolsHTML(data));
}

function buildCertificationsHTML(data = certificationsData) {
  const typeOf = (item) => (item.kind === 'badge' ? 'badge' : 'certification');

  const sections = [
    {
      title: 'Certifications obtenues',
      icon: 'certifications',
      match: (item) => item.status === 'obtenu' && typeOf(item) === 'certification'
    },
    {
      title: 'Badges obtenus',
      icon: 'certifications',
      match: (item) => item.status === 'obtenu' && typeOf(item) === 'badge'
    },
    {
      title: 'En cours de préparation',
      icon: 'en_cours',
      match: (item) => item.status === 'en_cours'
    }
  ];

  const cardHTML = (item) => {
    const logo = item.logo?.type === 'tool'
      ? _icon(item.logo.icon || 'certifications')
      : item.logo?.type === 'icon'
        ? _icon(item.logo.icon || 'certifications')
        : item.logo?.type === 'text'
          ? `<span class="cert-logo-mark" aria-hidden="true">${escapeHTML(item.logo.label)}</span>`
          : _icon('certifications');

    const statusLabel = item.status === 'obtenu'
      ? (typeOf(item) === 'badge' ? 'Badge obtenu' : 'Validé')
      : 'En cours';

    const badgeLink = safeUrl(item.badgeLink);
    const courseLink = safeUrl(item.link);

    const badgeAction = badgeLink
      ? `<a href="${escapeHTML(badgeLink)}" class="cert-btn" target="_blank" rel="noopener noreferrer">${escapeHTML(item.badgeLinkLabel || 'Voir le badge')} ${_icon('certifications')}</a>`
      : '';

    const courseAction = courseLink
      ? `<a href="${escapeHTML(courseLink)}" class="cert-btn${badgeAction ? ' cert-btn--secondary' : ''}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.linkLabel || 'Voir')} ${_icon('open-outline')}</a>`
      : (item.linkLabel && !badgeAction
        ? `<button class="cert-btn" type="button" disabled>${escapeHTML(item.linkLabel)}</button>`
        : '');

    return `
      <li class="cert-card">
        <div class="cert-header">
          <div class="cert-logo">${logo}</div>
          <span class="cert-status cert-status--${escapeHTML(item.status)}">${statusLabel}</span>
        </div>
        <div class="cert-body">
          <h3 class="cert-title">${escapeHTML(item.name)}</h3>
          <p class="cert-issuer">${escapeHTML(item.issuer)}</p>
          <p class="cert-date">${escapeHTML(item.date)}</p>
          <p class="cert-desc">${escapeHTML(item.description)}</p>
          ${(item.tags || []).length ? `
            <ul class="cert-tags">
              ${item.tags.map((tag) => `<li class="cert-tag">${escapeHTML(tag)}</li>`).join('')}
            </ul>` : ''}
        </div>
        <div class="cert-footer">${badgeAction}${courseAction}</div>
      </li>
    `;
  };

  return sections
    .map((section) => ({ ...section, items: data.filter(section.match) }))
    .filter((section) => section.items.length)
    .map((section) => `
      <section class="cert-section">
        <div class="title-wrapper">
          <div class="icon-box">${_icon(section.icon)}</div>
          <h3 class="h3">${section.title}</h3>
          <span class="category-count">${section.items.length}</span>
        </div>
        <ul class="cert-list">
          ${section.items.map(cardHTML).join('')}
        </ul>
      </section>
    `).join('');
}

function renderCertifications(data = certificationsData) {
  setHTML('.certifications-target', buildCertificationsHTML(data));
}

function buildVeilleHTML({ veilleTopics: topics = [], veilleSources: sources = [] } = {}) {
  const topicsHtml = topics.length ? `
    <section class="veille-section">
      <div class="title-wrapper">
        <div class="icon-box">${_icon('cpu')}</div>
        <h3 class="h3">Dossiers de veille</h3>
        <span class="category-count">${topics.length}</span>
      </div>
      <ul class="topic-grid">
        ${topics.map((topic) => {
          const link = safeUrl(topic.link);
          return `
            <li class="topic-card">
              <div class="topic-top">
                <span class="topic-tag">#${escapeHTML(topic.tag)}</span>
                <span class="topic-date">${escapeHTML(topic.date)}</span>
              </div>
              <h4 class="topic-title">${escapeHTML(topic.name)}</h4>
              <p class="topic-tech">${escapeHTML(topic.tech)}</p>
              <p class="topic-desc">${escapeHTML(topic.description)}</p>
              ${link ? `<div class="topic-footer"><a href="${escapeHTML(link)}" class="tool-link" target="_blank" rel="noopener noreferrer">Voir la source ${_icon('open-outline')}</a></div>` : ''}
            </li>
          `;
        }).join('')}
      </ul>
    </section>
  ` : '';

  const sourcesHtml = sources.length ? `
    <section class="veille-section">
      <div class="title-wrapper">
        <div class="icon-box">${_icon('youtube')}</div>
        <h3 class="h3">Centrale de sources</h3>
        <span class="category-count">${sources.length}</span>
      </div>
      <ul class="source-grid">
        ${sources.map((source) => {
          const favicon = safeUrl(source.favicon);
          const link = safeUrl(source.link);
          const media = favicon
            ? `<img class="source-favicon" src="${escapeHTML(favicon)}" alt="" width="40" height="40" loading="lazy">`
            : `<span class="source-icon">${_icon('rss')}</span>`;
          return `
            <li class="source-card">
              ${media}
              <div class="source-content">
                <h4 class="source-name">${escapeHTML(source.name)}</h4>
                <p class="source-desc">${escapeHTML(source.description)}</p>
                ${link ? `<a href="${escapeHTML(link)}" class="tool-link source-link" target="_blank" rel="noopener noreferrer">Accéder ${_icon('open-outline')}</a>` : ''}
              </div>
            </li>
          `;
        }).join('')}
      </ul>
    </section>
  ` : '';

  return topicsHtml + sourcesHtml;
}

function renderVeille({ veilleTopics: topics = veilleTopics, veilleSources: sources = veilleSources } = {}) {
  setHTML('.veille-list', buildVeilleHTML({ veilleTopics: topics, veilleSources: sources }));
}

function buildProjectFilters(data = portfolioData) {
  const categories = ['Tout', ...new Set(data.map((project) => project.category).filter(Boolean))];

  return categories.map((category, index) => `
    <li class="filter-item">
      <button
        class="${index === 0 ? 'active' : ''}"
        data-filter="${escapeHTML(category)}"
        aria-pressed="${index === 0}"
      >
        ${escapeHTML(category)}
      </button>
    </li>
  `).join('');
}

function buildProjectCards(data = portfolioData) {
  return data.map((project) => {
    const image = safeUrl(project.image);
    const link = safeUrl(project.link);
    const media = image
      ? `<img src="${escapeHTML(image)}" alt="" loading="lazy" width="600" height="400">`
      : _icon(project.icon || 'logo-github');
    const tags = (project.tags || []).map((tag) => `<li class="tech-pill">${escapeHTML(tag)}</li>`).join('');

    return `
      <li class="project-item active" data-category="${escapeHTML(project.category)}">
        <article class="project-card">
          <div class="project-media" aria-hidden="true">${media}</div>
          <div class="project-body">
            <h3 class="project-title">${escapeHTML(project.title)}</h3>
            <p class="project-desc">${escapeHTML(project.desc)}</p>
            ${tags ? `<ul class="tech-pills">${tags}</ul>` : ''}
          </div>
          ${link ? `<div class="project-footer"><a href="${escapeHTML(link)}" class="tool-link" target="_blank" rel="noopener noreferrer">Voir sur GitHub ${_icon('open-outline')}</a></div>` : ''}
        </article>
      </li>
    `;
  }).join('');
}

function setupFilters() {
  const buttons = $$('[data-filter]');
  const projects = $$('.project-item');

  buttons.forEach((button) => {
    button.addEventListener('click', function () {
      buttons.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-pressed', 'true');

      const category = this.dataset.filter;
      projects.forEach((project) => {
        project.classList.toggle('active', category === 'Tout' || project.dataset.category === category);
      });
    });
  });
}

function renderPortfolio(data = portfolioData) {
  setHTML('.filter-list', buildProjectFilters(data));
  setHTML('.project-list', buildProjectCards(data));
  setupFilters();
}

// Thème
function setupThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  if (!toggle) return;

  const lightAvatar = profileData.avatar || './assets/images/avatar.webp';
  const lightFavicon = profileData.favicon || './assets/images/favicon.ico';

  const sync = () => {
    const dark = root.classList.contains('dark-mode');
    toggle.setAttribute('aria-pressed', String(dark));

    if (profileData.avatarDark) {
      const avatar = document.querySelector('.avatar-box img');
      if (avatar) avatar.src = dark ? profileData.avatarDark : lightAvatar;
    }
    if (profileData.faviconDark) {
      const favicon = document.getElementById('favicon');
      if (favicon) favicon.href = dark ? profileData.faviconDark : lightFavicon;
    }
  };
  sync();

  toggle.addEventListener('click', () => {
    root.classList.add('no-anim');
    root.classList.toggle('dark-mode');
    const dark = root.classList.contains('dark-mode');
    persistTheme(dark ? 'dark' : 'light');
    toggle.setAttribute('aria-pressed', String(dark));
    sync();
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => root.classList.remove('no-anim'));
    } else {
      root.classList.remove('no-anim');
    }
  });
}

function setupImageFallback() {
  const applyFallback = (img) => {
    if (img?.tagName !== 'IMG') return;
    if (img.dataset.fallbackApplied === '1') return;
    img.dataset.fallbackApplied = '1';
    img.src = './assets/images/placeholder.svg';
  };

  document.addEventListener('error', (event) => applyFallback(event.target), true);

  for (const img of Array.from(document.images || [])) {
    if (img.complete && img.naturalWidth === 0) applyFallback(img);
  }
}

const SECTION_RENDERERS = {};
SECTION_RENDERERS.about = renderAbout;
SECTION_RENDERERS.resume = renderResume;
SECTION_RENDERERS.stage = renderStage;
SECTION_RENDERERS.outils = renderOutils;
SECTION_RENDERERS.certifications = renderCertifications;
SECTION_RENDERERS.veille = renderVeille;
SECTION_RENDERERS.portfolio = renderPortfolio;
const RENDERED = new Set();
const RENDERING = new Set();

const RENDER_FADE_GRACE = 700;

// Rendu lazy
function renderSection(id) {
  if (RENDERED.has(id) || RENDERING.has(id)) return;

  if (!Object.prototype.hasOwnProperty.call(SECTION_RENDERERS, id)) return;
  const renderer = SECTION_RENDERERS[id];
  if (typeof renderer !== 'function') return;

  const page = $(`article[data-page="${id}"]`);
  RENDERING.add(id);
  page?.classList.add('rendering');

  let fadeScheduled = false;
  const clearRendering = (immediate = false) => {
    RENDERING.delete(id);
    if (!page) return;
    if (immediate) {
      page.classList.remove('rendering');
      return;
    }
    if (fadeScheduled) return;
    fadeScheduled = true;
    setTimeout(() => page.classList.remove('rendering'), RENDER_FADE_GRACE);
  };

  const showError = (error, isAsync = false) => {
    console.warn(`[main.js] Échec du rendu de la section "${id}" :`, error);
    if (!page) return;

    let box = page.querySelector('.section-error');
    if (!box) {
      box = document.createElement('div');
      box.classList.add('section-error');
      box.setAttribute('role', 'alert');
      page.append(box);
    } else {
      box.replaceChildren?.();
    }

    const title = document.createElement('p');
    title.className = 'section-error-title';
    title.textContent = isAsync
      ? 'Impossible de charger cette section.'
      : 'Contenu invalide.';

    const detail = document.createElement('p');
    detail.className = 'section-error-detail';
    detail.textContent = isAsync
      ? 'Vérifiez votre connexion, puis réessayez.'
      : 'Vérifiez les données de cette section dans data.js, puis rechargez la page.';

    if (!isAsync) {
      box.append(title, detail);
      return;
    }

    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'section-error-retry';
    retry.textContent = 'Réessayer';
    retry.addEventListener('click', () => {
      box.remove();
      renderSection(id);
    });

    box.append(title, detail, retry);
    retry.focus?.();
  };

  const succeed = () => {
    page?.querySelector('.section-error')?.remove();
    RENDERED.add(id);
    clearRendering();
  };

  const fail = (error, isAsync = false) => {
    clearRendering(true);
    showError(error, isAsync);
  };

  try {
    const task = renderer();
    if (task && typeof task.then === 'function') task.then(succeed, (error) => fail(error, true));
    else succeed();
  } catch (error) {
    fail(error, false);
  }
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderTabBar();
  renderProfile();
  showSection(resolveSectionFromHash(location.hash));
  setupNavigation();
  setupTabBar();
  setupThemeToggle();
  setupImageFallback();
  if (shouldPreloadAbout(location.hash)) renderSection('about');
});
