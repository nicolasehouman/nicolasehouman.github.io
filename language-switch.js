/* Bilingual portfolio navigation — homepages and project libraries, phase 2. */
(() => {
  const script = document.currentScript;
  if (!script) return;
  const root = new URL('.', script.src);
  const isFrench = document.documentElement.lang.toLowerCase().startsWith('fr');
  const translatedCaseStudies = new Set(["fire-alarm-forecasting", "bixi-optimization", "bixi-demand-forecasting", "wine-profitability", "student-performance", "municipal-wastewater", "ammonia-transport", "wheeler-river-eia", "methane-mitigation", "montreal-extreme-heat", "whitehorse-climate", "industrial-ventilation", "industrial-flooring", "industrial-compressed-air", "industrial-steam-condensate", "primary-plant-modernization", "infrastructure-project-controls"]);
  const caseMatch = location.pathname.match(/\/projects\/([^/]+)\.html$/);
  const caseSlug = caseMatch?.[1];
  if (caseSlug && !translatedCaseStudies.has(caseSlug)) return;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('language-switch.css?v=20261228-1', root).href;
  document.head.appendChild(css);

  function init() {
    const navbar = document.querySelector('.header .navbar');
    if (!navbar || navbar.querySelector('.portfolio-language-switch')) return;
    navbar.classList.add('has-language-switch');
    const group = document.createElement('div');
    group.className = 'portfolio-language-switch';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', isFrench ? 'Langue du site' : 'Website language');

    const isLibrary = /(?:^|\/)projects\.html$/.test(location.pathname);
    const entries = [
      ['en', 'EN', 'English', caseSlug ? 'projects/' + caseSlug + '.html' : isLibrary ? 'projects.html' : 'index.html'],
      ['fr-CA', 'FR', 'Français', caseSlug ? 'fr/projects/' + caseSlug + '.html' : isLibrary ? 'fr/projects.html' : 'fr/index.html']
    ];
    const links = [];
    for (const [lang, short, name, path] of entries) {
      const active = lang === (isFrench ? 'fr-CA' : 'en');
      const item = document.createElement(active ? 'span' : 'a');
      item.className = 'portfolio-language-option' + (active ? ' is-current' : '');
      item.lang = lang;
      item.textContent = short;
      item.setAttribute('aria-label', name);
      if (active) item.setAttribute('aria-current', 'page');
      else {
        item.hreflang = lang;
        links.push([item, path]);
      }
      group.appendChild(item);
    }

    function syncLinks() {
      // Keep a section anchor when the equivalent exists on both homepages.
      const hash = caseSlug && /^#[a-z0-9-]+$/i.test(location.hash) ? location.hash : !isLibrary && /^#(home|about|experience|expertise|projects|competencies|credentials|contact)$/.test(location.hash) ? location.hash : '';
      for (const [a, path] of links) {
        const url = new URL(path, root);
        url.hash = hash;
        a.href = url.href;
      }
    }
    syncLinks();
    window.addEventListener('hashchange', syncLinks);
    navbar.appendChild(group);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
