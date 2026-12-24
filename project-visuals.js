/* Independent enhancement: keeps the current library, filters, and project content. */
(() => {
  if (window.__nicolasProjectVisuals) return;
  window.__nicolasProjectVisuals = true;
  const base = new URL('.', document.currentScript.src);
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('project-visuals.css', base);
  document.head.append(css);
  const covers = {
    P01: ['municipal-wastewater', 1, 0, 0, 'Illustrative municipal wastewater treatment plant'],
    P02: ['ammonia-transport', 1, 100, 0, 'Illustrative river and urban shoreline'],
    P03: ['wheeler-river-eia', 1, 0, 100, 'Illustrative industrial wellfield and prairie'],
    P04: ['methane-mitigation', 1, 100, 100, 'Illustrative landfill gas collection infrastructure'],
    P05: ['industrial-ventilation', null, 50, 50, 'AI-generated illustration of a generic industrial roof with turbine ventilators'],
    P06: ['montreal-extreme-heat', 2, 100, 0, 'Illustrative summer urban residential buildings'],
    P07: ['whitehorse-climate', 2, 0, 100, 'Illustrative northern river valley and mountains'],
    P08: ['bixi-optimization', 2, 100, 100, 'Illustrative urban bike-sharing station'],
    P09: ['bixi-demand-forecasting', 3, 0, 0, 'Illustrative urban cycling commuters'],
    P10: ['infrastructure-project-controls', 3, 100, 0, 'Illustrative bridge infrastructure inspection'],
    P11: ['fire-alarm-forecasting', 3, 0, 100, 'Illustrative municipal fire station and fire engine'],
    P12: ['wine-profitability', 3, 100, 100, 'Illustrative wine quality-testing laboratory'],
    P13: ['student-performance', 4, 0, 0, 'Illustrative university learning environment'],
    P14: ['industrial-flooring', null, 50, 50, 'Illustrative primary processing workshop with industrial flooring'],
    P15: ['industrial-compressed-air', null, 50, 50, 'Illustrative overhead compressed air distribution pipework'],
    P16: ['primary-plant-modernization', null, 50, 50, 'Illustrative industrial primary processing facility'],
    P17: ['industrial-steam-condensate', null, 50, 50, 'Illustrative insulated industrial steam and condensate piping'],
    library: ['library', null, 50, 50, 'AI-generated illustration of a professional research library with curved bookshelves and a world map']
  };
  const normalize = str => str.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const homeNames = [
    ['historical extreme heat','P06'],['bixi ridership optimization','P08'],
    ['historical future climate analytics','P07'],['infrastructure project controls','P10'],
    ['fire alarm workload','P11'],['wine profitability','P12'],['student performance','P13'],
    ['municipal wastewater','P01'],['ammonia fate','P02'],['environmental impact assessment','P03'],
    ['methane mitigation','P04'],['industrial ventilation','P05'],['industrial flooring rehabilitation','P14'],['industrial compressed air network','P15'],['primary tobacco processing plant modernization','P16'],['bixi demand forecasting','P09'],['industrial steam condensate network','P17']
  ];
  function photo(id, className) {
    const cover = covers[id];
    if (!cover) return null;
    const [,sheet,x,y,alt] = cover;
    const el = document.createElement('div');
    el.className = 'pv-photo ' + className;
    el.setAttribute('role','img');
    el.setAttribute('aria-label',alt);
    const filename = id === 'library' ? 'library-cover.png' : sheet === null ? cover[0] + '-cover.png' : 'covers-' + sheet + '.png';
    el.style.backgroundImage = 'url("' + new URL('assets/images/projects/' + filename,base).href + '")';
    if (id === 'library') el.classList.add('pv-library-photo');
    if (sheet === null && id !== 'library') { el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; }
    el.style.setProperty('--pv-x',x+'%');
    el.style.setProperty('--pv-y',y+'%');
    return el;
  }
  function addCaseHero(hero, id) {
    if (!hero || !covers[id] || hero.querySelector('.pv-case-backdrop')) return;
    const backdrop = document.createElement('div');
    backdrop.className = 'pv-case-backdrop';
    backdrop.append(photo(id, 'pv-case-image'));
    hero.classList.add('pv-case-hero');
    hero.prepend(backdrop);
  }
  function addCard(card,id) {
    if (!id || !covers[id] || card.querySelector('.pv-photo')) return;
    card.prepend(photo(id,'pv-tile'));
  }
  function enhanceCards() {
    document.querySelectorAll('.library-card').forEach(card => {
      const id = card.querySelector('.project-id')?.textContent.trim();
      addCard(card,id);
      // Updated academic evidence: do not change publication status or project links.
      if (id === 'P12' && card.querySelector('.library-metric strong')?.textContent.trim() === '87.3%') {
        const metric=card.querySelector('.library-metric strong');
        const label=card.querySelector('.library-metric span');
        const desc=card.querySelector('.library-description');
        if(metric) metric.textContent='90.6%';
        if(label) label.textContent='Test precision at 80% score threshold';
        if(desc) desc.textContent='End-to-end profitability classification using 5,320 wine records. Compared models with stratified cross-validation, achieving 83.5% final test ROC-AUC. Selected a conservative threshold that reduced false positives by 74.3% compared with the default cutoff.';
      }
    });
    document.querySelectorAll('#projects .project-card').forEach(card => {
      const heading=normalize(card.querySelector('h3')?.textContent || '');
      const match=homeNames.find(([prefix])=>heading.includes(prefix));
      if(match) addCard(card,match[1]);
    });
  }
  function init() {
    const slug = location.pathname.split('/').pop().replace(/\.html$/i,'');
    const id = Object.keys(covers).find(key => covers[key][0]===slug && key!=='library');
    if (id) addCaseHero(document.querySelector('.case-hero'),id);
    if (document.querySelector('.library-stats')) {
      const hero = document.querySelector('.page-hero');
      if (hero && !hero.querySelector('.pv-library-backdrop')) {
        hero.classList.add('pv-library-hero');
        hero.prepend(photo('library','pv-library-backdrop'));
      }
      const footer = document.querySelector('footer .container') || document.querySelector('footer');
      if (footer && !footer.querySelector('.pv-cover-disclosure')) {
        const note = document.createElement('p');
        note.className = 'pv-cover-disclosure';
        note.textContent = 'Cover images are AI-generated illustrations.';
        footer.append(note);
      }
    }
    enhanceCards();
    const grid = document.querySelector('#project-library-grid');
    if (grid) {
      // Filters/search replace the rendered articles. Enhance new cards as they appear.
      let queued=false;
      new MutationObserver(records=>{
        if (!records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1 && n.matches?.('.library-card')))) return;
        if (!queued) {
          queued=true;
          requestAnimationFrame(()=>{queued=false;enhanceCards();});
        }
      }).observe(grid,{childList:true});
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
