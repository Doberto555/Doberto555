(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- i18n (English lives in the HTML) ---------- */
  const fr = {
    skip: 'Aller au contenu',
    navAbout: 'À propos', navStack: 'Stack', navWork: 'Projets', navProcess: 'Méthode', navContact: 'Contact',
    heroBadge: 'Disponible pour de nouveaux projets',
    heroL1: 'Développeur full-stack', heroL2: 'qui livre de vrais produits.',
    heroLead: 'Je suis Doberto, développeur basé en Haïti. Je conçois, développe et déploie des plateformes web, des applications Android natives et des systèmes d’automatisation, du premier écran jusqu’au serveur de production.',
    ctaWork: 'Voir mes projets', ctaContact: 'Me contacter',
    metaLoc: 'Basé en Haïti', metaWeb: 'Web', metaOps: 'API &amp; VPS',
    editorFoot: 'Construit depuis Haïti, pour tous',
    aboutKicker: '01 · À propos', aboutTitle: 'Je crée des produits utiles que les gens utilisent vraiment.',
    about1: 'Je suis un <strong>développeur full-stack autodidacte</strong> basé en Haïti. J’aime prendre en charge un produit de bout en bout : l’interface, l’API, la base de données, l’application Android et le serveur qui fait tout tourner.',
    about2: 'Mon plus grand projet est <strong>Ayiti Market</strong>, une plateforme de petites annonces pour Haïti, avec une application web et une application Android native, des paiements mobiles locaux et une messagerie en temps réel.',
    about3: 'Je tiens à des interfaces pensées pour le mobile, des pages rapides sur de vrais réseaux et des systèmes qui continuent de fonctionner après le lancement.',
    f1t: 'Plateformes web', f1d: 'Applications web responsives et PWA, avec une interface claire et un chargement rapide.',
    f2t: 'Android natif', f2d: 'Applications Kotlin et Jetpack Compose qui partagent le même backend que le web.',
    f3t: 'Backend &amp; API', f3d: 'API Node.js et Express sur Supabase, avec authentification, stockage et paiements.',
    f4t: 'Automatisation &amp; ops', f4d: 'Bots, tâches planifiées et services auto-hébergés sur mon propre VPS.',
    stackKicker: '02 · Stack', stackTitle: 'Les outils que j’utilise pour livrer.',
    stackDesc: 'Une stack pragmatique, choisie pour la rapidité, le faible coût et la fiabilité sur de vrais appareils.',
    sFront: 'Frontend', sBack: 'Backend &amp; données', sOps: 'Infra &amp; workflow', tPush: 'Notifications push',
    workKicker: '03 · Projets', workTitle: 'Projet phare et produits en ligne.',
    workDesc: 'Des produits que j’ai conçus, développés et déployés moi-même. La plupart sont en production aujourd’hui.',
    chipFeatured: 'À la une', amKey: 'Fonctionnalités clés', amEyebrow: 'Marketplace · Haïti',
    amDesc: 'Une plateforme de petites annonces conçue pour Haïti, où l’on peut acheter, vendre et discuter sur le web ou depuis une application Android native.',
    am1: 'Annonces avec photos et vidéo', am2: 'Messagerie en temps réel et offres', am3: 'Suivi des vendeurs, alertes de baisse de prix',
    am4: 'Pages boutique avec QR codes', am5: 'Boost &amp; Boutik Pro via MonCash / NatCash', am6: 'PWA avec notifications push',
    amWeb: 'Application web', amApp: 'Application Android', amAppD: 'Kotlin natif · Jetpack Compose',
    visit: 'Visiter le site', case: 'Étude de cas', live: 'Site en ligne',
    fAll: 'Tous', fAuto: 'Automatisation', fInfra: 'Infrastructure',
    selfHosted: 'Auto-hébergé · VPS', privSrc: 'Code privé', inDev: 'En développement', soon: 'Bientôt disponible', tCheckout: 'Paiement',
    pFlix: 'Plateforme de streaming pour films, séries et TV en direct, avec une expérience web pensée pour le mobile et une application Android.',
    pHost: 'Boutique et tableau de bord d’hébergement de bots, avec provisionnement Pterodactyl, contrôles client et backend protégé.',
    pMd: 'Plateforme d’automatisation multi-appareils avec appairage, gestion des sessions, commandes et intégrations.',
    pVcf: 'Plateforme utilitaire de contacts autour des fichiers VCF et de la croissance des communautés WhatsApp.',
    pFf: 'Tableau de bord proxy gaming avec connexion Google, inscription au premier accès, espace protégé et état des serveurs.',
    pMini: 'Bot d’automatisation WhatsApp multi-sessions avec appairage, gestion des sessions et commandes.',
    pApk: 'Plateforme Web-to-APK qui transforme des sites web en applications Android configurables, avec comptes, historique des projets et builds.',
    pMh: 'Utilitaire média avec support Android pour enregistrer des fichiers de réseaux sociaux compatibles via des traitements côté serveur.',
    pNova: 'Plateforme de recharge gaming axée sur des transactions rapides, un parcours d’achat clair et une excellente ergonomie mobile.',
    osKicker: 'Open source', osTitle: 'Dépôts publics sur GitHub', osAll: 'Tous les dépôts',
    rXdv2: 'Deuxième version du projet d’automatisation DOBERTO XD, avec une interface React.',
    rXd: 'Bot WhatsApp écrit en JavaScript, première version de DOBERTO XD.',
    rQv: 'Bot d’automatisation WhatsApp avec une page web associée sur Vercel.',
    rScr: 'Outil de développement utilisé avec la plateforme DOBERTO FLIX.',
    rPulse: 'Outil de test de sites web, déployé sur Vercel.',
    rDiamond: 'Projet web statique avec un déploiement en ligne sur Vercel.',
    procKicker: '04 · Méthode', procTitle: 'De l’idée à la production.',
    procDesc: 'Comment je mène un projet, de la première discussion à un produit qui tourne durablement.',
    p1t: 'Découvrir', p1d: 'Définir l’objectif, les utilisateurs et les fonctions essentielles.',
    p2t: 'Concevoir', p2d: 'Planifier des écrans et des parcours clairs, mobile d’abord.',
    p3t: 'Développer', p3d: 'Front-end, API, base de données et application dans une stack cohérente.',
    p4t: 'Tester', p4d: 'Vérifier sur de vrais téléphones et de vrais réseaux avant le lancement.',
    p5t: 'Déployer', p5d: 'Mettre en production, puis surveiller, maintenir et améliorer.',
    ctKicker: '05 · Contact', ctTitle: 'Un projet en tête ?',
    ctDesc: 'Dites-moi ce que vous voulez créer. Le plus rapide pour me joindre, c’est WhatsApp.',
    chan: 'Chaîne WhatsApp', chanD: 'Actualités et nouvelles versions',
    fTitle: 'Envoyer un brief de projet', fDesc: 'Une courte description suffit pour commencer.',
    fName: 'Nom', fType: 'Type de projet',
    o1: 'Site / application web', o2: 'Application Android', o3: 'Bot / automatisation', o4: 'Backend / API', o5: 'VPS / déploiement', o6: 'Autre',
    fMsg: 'Détails du projet', fMsgPh: 'Objectif, plateforme et fonctions essentielles…',
    fSend: 'Envoyer via WhatsApp', fMail: 'Ou envoyer par e-mail',
    fNote: 'Ouvre WhatsApp ou votre messagerie avec le message prêt. Rien n’est enregistré sur ce site.',
    footRole: 'Développeur Full-Stack · Haïti', top: 'Haut de page ↑'
  };
  const meta = {
    en: { title: 'DOBERTO MRLIT DEV | Full-Stack Developer', menuOpen: 'Open menu', menuClose: 'Close menu', theme: 'Toggle theme', brief: ['Hello Doberto,', 'Name', 'Project type', 'Details', 'New project'] },
    fr: { title: 'DOBERTO MRLIT DEV | Développeur Full-Stack', menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu', theme: 'Changer de thème', brief: ['Bonjour Doberto,', 'Nom', 'Type de projet', 'Détails', 'Nouveau projet'] }
  };

  const i18nEls = $$('[data-i18n]');
  const phEls = $$('[data-i18n-ph]');
  const en = {};
  i18nEls.forEach(el => { en[el.dataset.i18n] = el.innerHTML; });
  phEls.forEach(el => { en[el.dataset.i18nPh] = el.getAttribute('placeholder'); });
  let lang = 'en';

  function setLang(next, save = true) {
    lang = next === 'fr' ? 'fr' : 'en';
    const dict = lang === 'fr' ? fr : en;
    i18nEls.forEach(el => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    phEls.forEach(el => { const v = dict[el.dataset.i18nPh]; if (v != null) el.setAttribute('placeholder', v); });
    root.lang = lang;
    document.title = meta[lang].title;
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#themeBtn')?.setAttribute('aria-label', meta[lang].theme);
    syncMenuLabel();
    if (save) try { localStorage.setItem('doberto-lang', lang); } catch (e) {}
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- theme ---------- */
  $('#themeBtn')?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('doberto-theme', next); } catch (e) {}
  });

  /* ---------- mobile menu ---------- */
  const menuBtn = $('#menuBtn'), mobileNav = $('#mobileNav');
  function syncMenuLabel() {
    if (!menuBtn) return;
    const open = mobileNav.classList.contains('open');
    menuBtn.setAttribute('aria-label', open ? meta[lang].menuClose : meta[lang].menuOpen);
  }
  function setMenu(open) {
    mobileNav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    syncMenuLabel();
  }
  menuBtn?.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
  $$('a', mobileNav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- nav state ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const links = $$('.nav-links a');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(s => spy.observe(s));
  }

  /* ---------- reveal ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add('in'));

  /* ---------- project filter ---------- */
  const filterBtns = $$('[data-filter]');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    $$('.product').forEach(p => {
      const show = f === 'all' || p.dataset.cat.split(' ').includes(f);
      p.hidden = !show;
      if (show) p.classList.add('in');
    });
  }));

  /* ---------- contact brief ---------- */
  const form = $('#briefForm');
  function briefText() {
    const d = new FormData(form), t = meta[lang].brief;
    return `${t[0]}\n\n${t[1]}: ${d.get('name') || '-'}\n${t[2]}: ${d.get('type')}\n${t[3]}: ${d.get('msg') || '-'}`;
  }
  form?.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.msg.value.trim()) { form.msg.focus(); return; }
    window.open('https://wa.me/16728942985?text=' + encodeURIComponent(briefText()), '_blank', 'noopener');
  });
  $('#mailBtn')?.addEventListener('click', e => {
    e.preventDefault();
    const t = meta[lang].brief;
    location.href = 'mailto:jeandoberto55@gmail.com?subject=' + encodeURIComponent(`${t[4]} - ${new FormData(form).get('type')}`) + '&body=' + encodeURIComponent(briefText());
  });

  $('#year').textContent = new Date().getFullYear();

  /* ---------- initial language ---------- */
  let saved = null;
  try { saved = localStorage.getItem('doberto-lang'); } catch (e) {}
  const q = new URLSearchParams(location.search).get('lang');
  setLang(q || saved || ((navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'), !!q);
})();
