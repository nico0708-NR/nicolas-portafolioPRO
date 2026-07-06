/* ═══════════════════════════════════════════════════════════════
   Nicolás — script.js
   • Scroll reveal · Navbar scroll · Mobile menu
   • Bilingual i18n (EN default / ES)
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var i18n = {
    en: {
      'nav.home':'Home', 'nav.services':'Services', 'nav.projects':'Projects', 'nav.about':'About', 'nav.contact':'Contact',
      'hero.badge':'Available for new projects',
      'hero.headline':'Helping Businesses Grow Through <em>Custom Software &amp; AI</em>',
      'hero.sub':'I build modern websites, web applications, automation systems, and AI-powered solutions that help businesses save time, improve operations, and generate more customers.',
      'hero.cta1':'Get a Free Consultation', 'hero.cta2':'View My Work',
      'hero.stat1':'Projects delivered', 'hero.stat2':'Certifications', 'hero.stat3':'Business English',
      'hero.scroll':'scroll',
      'about.label':'About',
      'about.title':'A development partner focused on business outcomes',
      'about.p1':"I help small and medium businesses replace manual processes and outdated systems with custom software that actually fits how they operate — from internal management platforms to customer-facing web applications.",
      'about.p2':"Every project starts with a business problem, not a piece of technology. I'm a Software Programming Technician (SENA) with Cisco certifications in Python and Cybersecurity, and I combine clean, production-ready code with practical AI and automation to help teams save time, cut costs, and make better decisions — working comfortably with international, English-speaking teams and clients.",
      'tag.clean':'Clean Code', 'tag.automation':'Business Automation', 'tag.ai':'AI Integration',
      'tag.remote':'Remote Collaboration', 'tag.english':'English B2–C1', 'tag.cisco':'Cisco Certified',
      'services.label':'Services', 'services.title':'How I help your business',
      'services.desc':'Practical solutions built around outcomes, not just technology.',
      'service.web.title':'Custom Business Websites',
      'service.web.desc':'A fast, professional website that builds trust from the first visit and turns visitors into leads — not just a digital brochure.',
      'service.app.title':'Custom Web Applications',
      'service.app.desc':"Tailor-made platforms — inventory, CRM, internal dashboards — built around your workflow instead of forcing you into someone else's.",
      'service.auto.title':'Business Automation',
      'service.auto.desc':'Automate repetitive tasks like reporting, data entry, and notifications, so your team spends time on what actually grows the business.',
      'service.ai.title':'AI Integration',
      'service.ai.desc':'Practical AI features — forecasting, anomaly detection, smart scoring — that give your business an edge without adding complexity.',
      'service.consult.title':'Software Consulting',
      'service.consult.desc':'An honest technical assessment of what to build, what to fix, and what to leave alone — before you spend a dollar.',
      'service.support.title':'Maintenance &amp; Support',
      'service.support.desc':'Ongoing updates, monitoring, and improvements, so your software keeps working as your business grows.',
      'why.label':'Why Work With Me', 'why.title':'Built for businesses that need to trust their developer',
      'why.comm.title':'Fast Communication', 'why.comm.desc':'Clear updates and quick responses — no chasing for status.',
      'why.biz.title':'Business-Oriented Solutions', 'why.biz.desc':'Every technical decision is judged by its return, not its novelty.',
      'why.scale.title':'Scalable Architecture', 'why.scale.desc':'Built to handle more users and features without a rewrite.',
      'why.code.title':'High-Quality Code', 'why.code.desc':'Clean and documented, so any future developer can pick it up easily.',
      'why.support.title':'Long-Term Support', 'why.support.desc':"I don't disappear after launch — ongoing support is part of the deal.",
      'why.perf.title':'Performance Optimization', 'why.perf.desc':'Fast load times and smooth interactions, on any device.',
      'why.sec.title':'Security Best Practices', 'why.sec.desc':"Your data and your customers' data protected from day one.",
      'why.intl.title':'Remote-Ready, English-Fluent', 'why.intl.desc':'Comfortable working directly with international teams and clients.',
      'process.label':'My Process', 'process.title':'A clear path from idea to launch',
      'process.discovery.title':'Discovery', 'process.discovery.desc':'We talk through your goals, constraints, and current pain points before any code is written.',
      'process.design.title':'Design', 'process.design.desc':'I map out the right architecture and user experience for your specific business.',
      'process.dev.title':'Development', 'process.dev.desc':'I build in focused, testable increments, with regular check-ins so there are no surprises.',
      'process.launch.title':'Launch &amp; Support', 'process.launch.desc':'I deploy your project and stay involved with fixes, updates, and improvements.',
      'ctamid.title':'Need Software That Actually Solves Problems?', 'ctamid.btn':"Let's Build Something Great",
      'projects.label':'Projects', 'projects.title':'Real problems, real solutions',
      'projects.desc':'Selected projects built end-to-end, with business impact behind every technical decision.',
      'projects.featured':'✦ Featured Projects', 'projects.other':'Other projects',
      'badge.featured':'Featured',
      'label.problem':'Problem', 'label.solution':'Solution', 'label.impact':'Impact',
      'proj.ind.cat':'Business Intelligence &amp; ERP Platform',
      'proj.ind.problem':'Growing businesses often run finance, inventory, HR, and operations in disconnected spreadsheets, making it hard to see the full picture or make fast decisions.',
      'proj.ind.solution':'NicoIND centralizes inventory, finance, HR, projects, and industrial engineering (OEE) into a single dashboard, with a built-in Business Intelligence module.',
      'proj.ind.impact':'Predictive models for sales forecasting, demand planning, and anomaly detection built with scikit-learn — decision-support tools larger companies pay agencies for.',
      'proj.shield.cat':'Cybersecurity &amp; Risk Monitoring Platform',
      'proj.shield.problem':'Many small businesses have no visibility into basic security risks — weak passwords, phishing exposure, open ports — until something goes wrong.',
      'proj.shield.solution':'NicoShield gives teams a real-time security dashboard with password analysis, phishing detection, port scanning, and hash analysis, behind proper authentication.',
      'proj.shield.impact':'Turns security from a blind spot into something a non-technical team can monitor and act on daily.',
      'proj.shop.cat':'E-Commerce Platform',
      'proj.shop.problem':"Off-the-shelf store builders are fast to launch but expensive to customize, often locking businesses into someone else's limitations.",
      'proj.shop.solution':'ShopForge is a fully custom e-commerce platform with dynamic catalog management, cart, user authentication, and an admin panel for products and orders.',
      'proj.shop.impact':'Gives a business full ownership of its storefront and checkout experience, with no monthly platform fees or plugin lock-in.',
      'proj.inv.cat':'Inventory Management — Food Sector',
      'proj.inv.desc':'Stock control, low-stock alerts, and reporting built specifically for food businesses, where expiration and waste tracking matter.',
      'proj.inr.cat':'Sales Analytics Dashboard',
      'proj.inr.desc':'Interactive KPI dashboards and exportable reports that turn raw sales data into decisions, without needing a data analyst on staff.',
      'proj.viewdemo':'View live demo',
      'skills.label':'Tech Stack', 'skills.title':'Technologies I work with',
      'skill.advanced':'Advanced', 'skill.intermediate':'Intermediate',
      'testi.label':'Testimonials', 'testi.title':'What clients are saying',
      'testi.desc':"I'm currently onboarding my first pilot clients — real testimonials will replace these shortly.",
      'testi.placeholder':'Client testimonial coming soon.',
      'testi.name1':'[Client Name]', 'testi.role1':'Pilot Program · [Company]',
      'testi.name2':'[Client Name]', 'testi.role2':'Pilot Program · [Company]',
      'testi.name3':'[Client Name]', 'testi.role3':'Pilot Program · [Company]',
      'certs.label':'Education & Certificates', 'certs.title':'Verified credentials',
      'certs.desc':'Official credentials issued by internationally recognized institutions.',
      'cert.sena.issuer':'National Learning Service (SENA) · Colombia',
      'cert.sena.title':'Software Programming Technician',
      'cert.cyber.title':'Introduction to Cybersecurity',
      'cert.admin.title':'Customer Service in Administrative Processes',
      'cert.verified':'Verified',
      'contact.label':'Contact', 'contact.title':'Ready to Modernize Your Business?',
      'contact.desc':"Tell me about your business and what's slowing it down. I'll reply within 24 hours with practical next steps — no obligation.",
      'contact.cta':'Book a Free Consultation',
      'footer.logo':'Nicolás Rodríguez · Custom Software &amp; AI Solutions',
    },
    es: {
      'nav.home':'Inicio', 'nav.services':'Servicios', 'nav.projects':'Proyectos', 'nav.about':'Sobre mí', 'nav.contact':'Contacto',
      'hero.badge':'Disponible para nuevos proyectos',
      'hero.headline':'Ayudo a las Empresas a Crecer con <em>Software a la Medida e IA</em>',
      'hero.sub':'Construyo sitios web modernos, aplicaciones web, sistemas de automatización y soluciones con inteligencia artificial que ayudan a las empresas a ahorrar tiempo, mejorar sus operaciones y conseguir más clientes.',
      'hero.cta1':'Solicita una Consultoría Gratis', 'hero.cta2':'Ver mi Trabajo',
      'hero.stat1':'Proyectos entregados', 'hero.stat2':'Certificados', 'hero.stat3':'Inglés de negocios',
      'hero.scroll':'scroll',
      'about.label':'Sobre mí',
      'about.title':'Un socio de desarrollo enfocado en resultados de negocio',
      'about.p1':'Ayudo a pequeñas y medianas empresas a reemplazar procesos manuales y sistemas obsoletos con software a la medida que realmente se ajusta a su forma de operar — desde plataformas internas de gestión hasta aplicaciones web para sus clientes.',
      'about.p2':'Cada proyecto empieza con un problema de negocio, no con una tecnología. Soy Técnico en Programación de Software (SENA) con certificaciones de Cisco en Python y Ciberseguridad, y combino código limpio y listo para producción con IA y automatización prácticas para ayudar a los equipos a ahorrar tiempo, reducir costos y tomar mejores decisiones — trabajando con comodidad con equipos y clientes internacionales de habla inglesa.',
      'tag.clean':'Código limpio', 'tag.automation':'Automatización de negocios', 'tag.ai':'Integración de IA',
      'tag.remote':'Trabajo remoto', 'tag.english':'Inglés B2–C1', 'tag.cisco':'Certificado Cisco',
      'services.label':'Servicios', 'services.title':'Cómo ayudo a tu empresa',
      'services.desc':'Soluciones prácticas enfocadas en resultados, no solo en tecnología.',
      'service.web.title':'Sitios Web para Empresas',
      'service.web.desc':'Un sitio web rápido y profesional que genera confianza desde la primera visita y convierte visitantes en clientes potenciales — no solo un folleto digital.',
      'service.app.title':'Aplicaciones Web a la Medida',
      'service.app.desc':'Plataformas hechas a la medida — inventarios, CRM, paneles internos — construidas alrededor de tu forma de trabajar, en lugar de obligarte a adaptarte a otra.',
      'service.auto.title':'Automatización de Procesos',
      'service.auto.desc':'Automatizo tareas repetitivas como reportes, captura de datos y notificaciones, para que tu equipo dedique tiempo a lo que realmente hace crecer el negocio.',
      'service.ai.title':'Integración de IA',
      'service.ai.desc':'Funciones prácticas de IA — pronósticos, detección de anomalías, puntuación inteligente — que le dan una ventaja a tu negocio sin añadir complejidad.',
      'service.consult.title':'Consultoría de Software',
      'service.consult.desc':'Una evaluación técnica honesta de qué construir, qué corregir y qué dejar como está, antes de invertir un solo peso.',
      'service.support.title':'Mantenimiento y Soporte',
      'service.support.desc':'Actualizaciones, monitoreo y mejoras continuas, para que tu software siga funcionando a medida que tu empresa crece.',
      'why.label':'Por Qué Trabajar Conmigo', 'why.title':'Pensado para empresas que necesitan confiar en su desarrollador',
      'why.comm.title':'Comunicación Rápida', 'why.comm.desc':'Actualizaciones claras y respuestas rápidas — sin tener que perseguir el estado del proyecto.',
      'why.biz.title':'Soluciones Orientadas al Negocio', 'why.biz.desc':'Cada decisión técnica se evalúa por su retorno, no por su novedad.',
      'why.scale.title':'Arquitectura Escalable', 'why.scale.desc':'Construida para soportar más usuarios y funciones sin tener que reescribirla.',
      'why.code.title':'Código de Alta Calidad', 'why.code.desc':'Limpio y documentado, para que cualquier futuro desarrollador pueda continuarlo fácilmente.',
      'why.support.title':'Soporte a Largo Plazo', 'why.support.desc':'No desaparezco después del lanzamiento — el soporte continuo es parte del trato.',
      'why.perf.title':'Optimización de Rendimiento', 'why.perf.desc':'Tiempos de carga rápidos e interacciones fluidas, en cualquier dispositivo.',
      'why.sec.title':'Buenas Prácticas de Seguridad', 'why.sec.desc':'Tus datos y los de tus clientes protegidos desde el primer día.',
      'why.intl.title':'Listo para Trabajo Remoto e Inglés Fluido', 'why.intl.desc':'Cómodo trabajando directamente con equipos y clientes internacionales.',
      'process.label':'Mi Proceso', 'process.title':'Un camino claro desde la idea hasta el lanzamiento',
      'process.discovery.title':'Descubrimiento', 'process.discovery.desc':'Conversamos sobre tus objetivos, restricciones y problemas actuales antes de escribir una sola línea de código.',
      'process.design.title':'Diseño', 'process.design.desc':'Defino la arquitectura y la experiencia de usuario adecuadas para tu negocio en particular.',
      'process.dev.title':'Desarrollo', 'process.dev.desc':'Construyo en incrementos enfocados y verificables, con revisiones frecuentes para que no haya sorpresas.',
      'process.launch.title':'Lanzamiento y Soporte', 'process.launch.desc':'Despliego tu proyecto y me mantengo involucrado con correcciones, actualizaciones y mejoras.',
      'ctamid.title':'¿Necesitas un Software que Realmente Resuelva Problemas?', 'ctamid.btn':'Construyamos Algo Grande',
      'projects.label':'Proyectos', 'projects.title':'Problemas reales, soluciones reales',
      'projects.desc':'Proyectos seleccionados, desarrollados de principio a fin, con impacto de negocio detrás de cada decisión técnica.',
      'projects.featured':'✦ Proyectos Destacados', 'projects.other':'Otros proyectos',
      'badge.featured':'Destacado',
      'label.problem':'Problema', 'label.solution':'Solución', 'label.impact':'Impacto',
      'proj.ind.cat':'Plataforma de Inteligencia Empresarial y ERP',
      'proj.ind.problem':'Las empresas en crecimiento suelen manejar finanzas, inventario, RR. HH. y operaciones en hojas de cálculo desconectadas, lo que dificulta ver el panorama completo o tomar decisiones rápidas.',
      'proj.ind.solution':'NicoIND centraliza inventario, finanzas, RR. HH., proyectos e ingeniería industrial (OEE) en un solo panel, con un módulo de Business Intelligence incorporado.',
      'proj.ind.impact':'Modelos predictivos para pronóstico de ventas, demanda y detección de anomalías con scikit-learn — el tipo de herramientas que empresas grandes pagan a agencias por desarrollar.',
      'proj.shield.cat':'Plataforma de Ciberseguridad y Monitoreo de Riesgos',
      'proj.shield.problem':'Muchas pequeñas empresas no tienen visibilidad de riesgos básicos de seguridad — contraseñas débiles, exposición a phishing, puertos abiertos — hasta que algo sale mal.',
      'proj.shield.solution':'NicoShield ofrece a los equipos un panel de seguridad en tiempo real con análisis de contraseñas, detección de phishing, escaneo de puertos y análisis de hashes, con autenticación adecuada.',
      'proj.shield.impact':'Convierte la seguridad de un punto ciego en algo que un equipo no técnico puede monitorear y gestionar día a día.',
      'proj.shop.cat':'Plataforma de Comercio Electrónico',
      'proj.shop.problem':'Los constructores de tiendas prediseñados son rápidos de lanzar pero costosos de personalizar, y suelen limitar a las empresas a las reglas de otra plataforma.',
      'proj.shop.solution':'ShopForge es una plataforma de comercio electrónico totalmente personalizada, con catálogo dinámico, carrito, autenticación de usuarios y un panel de administración para productos y pedidos.',
      'proj.shop.impact':'Le da a una empresa control total sobre su tienda y su proceso de pago, sin cuotas mensuales de plataforma ni dependencia de plugins.',
      'proj.inv.cat':'Gestión de Inventario — Sector Alimentario',
      'proj.inv.desc':'Control de stock, alertas de bajo inventario y reportes diseñados específicamente para negocios de alimentos, donde el control de vencimientos y mermas es clave.',
      'proj.inr.cat':'Dashboard de Analítica de Ventas',
      'proj.inr.desc':'Paneles de KPI interactivos y reportes exportables que convierten datos de ventas en decisiones, sin necesidad de un analista de datos en el equipo.',
      'proj.viewdemo':'Ver demo en vivo',
      'skills.label':'Stack Técnico', 'skills.title':'Tecnologías que domino',
      'skill.advanced':'Avanzado', 'skill.intermediate':'Intermedio',
      'testi.label':'Testimonios', 'testi.title':'Lo que dicen los clientes',
      'testi.desc':'Actualmente estoy incorporando a mis primeros clientes piloto — pronto estos espacios tendrán testimonios reales.',
      'testi.placeholder':'Testimonio de cliente próximamente.',
      'testi.name1':'[Nombre del cliente]', 'testi.role1':'Programa piloto · [Empresa]',
      'testi.name2':'[Nombre del cliente]', 'testi.role2':'Programa piloto · [Empresa]',
      'testi.name3':'[Nombre del cliente]', 'testi.role3':'Programa piloto · [Empresa]',
      'certs.label':'Educación y Certificados', 'certs.title':'Formación verificada',
      'certs.desc':'Credenciales oficiales emitidas por instituciones reconocidas internacionalmente.',
      'cert.sena.issuer':'Servicio Nacional de Aprendizaje (SENA) · Colombia',
      'cert.sena.title':'Técnico en Programación de Software',
      'cert.cyber.title':'Introducción a la Ciberseguridad',
      'cert.admin.title':'Atención al Cliente en Procesos Administrativos',
      'cert.verified':'Verificado',
      'contact.label':'Contacto', 'contact.title':'¿Listo para Modernizar tu Empresa?',
      'contact.desc':'Cuéntame sobre tu empresa y qué la está frenando. Te responderé en menos de 24 horas con próximos pasos concretos — sin compromiso.',
      'contact.cta':'Agenda una Consultoría Gratis',
      'footer.logo':'Nicolás Rodríguez · Software a la Medida y Soluciones con IA',
    }
  };

  function applyLang(lang) {
    if (!i18n[lang]) return;
    document.documentElement.setAttribute('lang', lang === 'es' ? 'es' : 'en');
    document.documentElement.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var key = el.getAttribute('data-i18n');
      var val = i18n[lang][key];
      if (val !== undefined) { el.innerHTML = val; }
    });
    document.querySelectorAll('.lang-btn').forEach(function(btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem('ns-lang', lang); } catch(e) {}
  }

  function bindLangBtns() {
    document.querySelectorAll('.lang-btn').forEach(function(btn) {
      btn.addEventListener('click', function() { applyLang(this.getAttribute('data-lang')); });
    });
  }

  var navbar = document.getElementById('navbar');
  function handleScroll() { if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30); }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  var revealEls = document.querySelectorAll('.reveal');
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(function(el) { observer.observe(el); });

  window.addEventListener('load', function() {
    setTimeout(function() {
      document.querySelectorAll('.hero .reveal').forEach(function(el) { el.classList.add('visible'); });
    }, 100);
  });

  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  var menuOpen = false;
  function openMenu() {
    menuOpen = true; mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden';
    var s = hamburger.querySelectorAll('span');
    s[0].style.transform = 'translateY(7px) rotate(45deg)'; s[1].style.opacity = '0';
    s[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  }
  function closeMenu() {
    menuOpen = false; mobileMenu.classList.remove('open'); document.body.style.overflow = '';
    var s = hamburger.querySelectorAll('span');
    s[0].style.transform = ''; s[1].style.opacity = ''; s[2].style.transform = '';
  }
  if (hamburger) hamburger.addEventListener('click', function() { menuOpen ? closeMenu() : openMenu(); });
  document.querySelectorAll('.mobile-link').forEach(function(l) { l.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape' && menuOpen) closeMenu(); });

  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.project-card, .contact-card, .cert-card, .service-card, .testimonial-card').forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var r = card.getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
      var y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
      card.style.background = 'radial-gradient(circle at ' + x + '% ' + y + '%, rgba(59,130,246,0.05) 0%, var(--bg-surface) 60%)';
    });
    card.addEventListener('mouseleave', function() { card.style.background = ''; });
  });

  bindLangBtns();
  var saved = '';
  try { saved = localStorage.getItem('ns-lang') || ''; } catch(e) {}
  applyLang(saved && i18n[saved] ? saved : 'en');

})();
