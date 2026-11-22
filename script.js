/* ==========================================================
   PORTFOLIO · Maëlys Chauvet - Fichier JavaScript principal
   ========================================================== */

/* ----------------------------------------------------------
   1. APPARITION PROGRESSIVE AU SCROLL (IntersectionObserver)
   ---------------------------------------------------------- */
(function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal');

  // Petit décalage entre les éléments d'un même groupe (cartes, étapes…)
  document.querySelectorAll('.cartes, .parcours__frise').forEach(groupe => {
    groupe.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.setProperty('--delai', `${i * 140}ms`);
    });
  });

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // une seule fois
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  elements.forEach(el => observer.observe(el));
})();


/* ----------------------------------------------------------
   2. BENTO : GESTION DU DÉFILEMENT (Souris & Tactile)
   ---------------------------------------------------------- */
(function bentoDrag() {
  const wrap = document.querySelector('.bento-wrap');
  if (!wrap) return;

  let enCours = false;
  let aBouge = false;
  let departX = 0;
  let departScroll = 0;
  let pointerId = null;

  function centrer() {
    wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2;
  }
  window.addEventListener('load', centrer);
  window.addEventListener('resize', centrer);

  wrap.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    enCours = true;
    aBouge = false;
    pointerId = e.pointerId;
    departX = e.clientX;
    departScroll = wrap.scrollLeft;
  });

  wrap.addEventListener('pointermove', (e) => {
    if (!enCours) return;
    const delta = e.clientX - departX;

    // On ne capture qu'à partir d'un vrai glissement (> 4px)
    if (!aBouge && Math.abs(delta) > 4) {
      aBouge = true;
      wrap.classList.add('is-drag');
      wrap.setPointerCapture(e.pointerId);
    }

    if (aBouge) wrap.scrollLeft = departScroll - delta;
  });

  function stop(e) {
    if (!enCours) return;
    enCours = false;
    wrap.classList.remove('is-drag');
    if (aBouge && wrap.hasPointerCapture(e.pointerId)) {
      wrap.releasePointerCapture(e.pointerId);
    }
  }
  wrap.addEventListener('pointerup', stop);
  wrap.addEventListener('pointercancel', stop);

  // Évite d'ouvrir un projet quand on vient juste de glisser
  wrap.addEventListener('click', (e) => {
    if (aBouge) { e.preventDefault(); e.stopPropagation(); aBouge = false; }
  }, true);

  wrap.querySelector('.bento').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') wrap.scrollBy({ left: 280, behavior: 'smooth' });
    if (e.key === 'ArrowLeft')  wrap.scrollBy({ left: -280, behavior: 'smooth' });
  });
})();
/* ----------------------------------------------------------
   3. FILTRES DES PROJETS (Par catégorie)
   ---------------------------------------------------------- */
(function filtresProjets() {
  const boutons = document.querySelectorAll('.filtre');
  const tuiles = document.querySelectorAll('.tuile');
  const wrap = document.querySelector('.bento-wrap');

  boutons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filtre = btn.dataset.filtre;

      boutons.forEach(b => b.classList.toggle('is-actif', b === btn));
      tuiles.forEach(t => {
        const visible = filtre === 'tous' || t.dataset.type === filtre;
        t.classList.toggle('is-cache', !visible);
      });

      // Recentre après le filtre
      wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2;
    });
  });
})();

/* ----------------------------------------------------------
   4. MENU BURGER (mobile)
   ---------------------------------------------------------- */
(function menuBurger() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (!burger || !nav) return;

  function basculer(ouvert) {
    nav.classList.toggle('active', ouvert);
    burger.classList.toggle('active', ouvert);
    burger.setAttribute('aria-expanded', ouvert);
    burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  burger.addEventListener('click', () => basculer(!nav.classList.contains('active')));

  // Ferme le menu après un clic sur un lien
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => basculer(false));
  });

  // Ferme avec Échap ou en touchant en dehors du menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      basculer(false);
      burger.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav')) basculer(false);
  });

  // Referme si on repasse en affichage bureau
  window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => {
    if (e.matches) basculer(false);
  });
})();