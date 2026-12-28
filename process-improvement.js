(() => {
  const fr = document.documentElement.lang.startsWith('fr');
  const tr = (en, french) => fr ? french : en;
  // Match the portfolio's existing mobile navigation without loading a duplicate script.
  if (document.querySelector) {
    const navbar=document.querySelector('.navbar'),links=document.querySelector('.nav-links');
    if(navbar&&links){
      links.id='case-main-navigation';
      const button=document.createElement('button');button.type='button';button.className='mobile-menu-button';
      button.textContent='☰';button.setAttribute('aria-controls',links.id);button.setAttribute('aria-expanded','false');button.setAttribute('aria-label',tr('Open navigation menu','Ouvrir le menu de navigation'));
      navbar.insertBefore(button,links);
      const setOpen=open=>{links.classList.toggle('open',open);button.textContent=open?'✕':'☰';button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?tr('Close navigation menu','Fermer le menu de navigation'):tr('Open navigation menu','Ouvrir le menu de navigation'));};
      button.addEventListener('click',()=>setOpen(!links.classList.contains('open')));
      links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){setOpen(false);button.focus();}});
      window.addEventListener('resize',()=>{if(window.innerWidth>768)setOpen(false)});
    }
    const nav=[...document.querySelectorAll('.case-nav a')];
    function activeSection(){
      let active=nav[0];
      for(const a of nav){const s=document.querySelector(a.hash);if(s&&s.getBoundingClientRect().top<=160)active=a;}
      if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-5)active=nav.at(-1);
      nav.forEach(a=>{a.classList.toggle('active',a===active);if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    }
    if(nav.length){window.addEventListener('scroll',activeSection,{passive:true});activeSection();}
  }
})();
