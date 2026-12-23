/**
 * ============================================================================
 * PORTFOLIO PERSONNEL — ADNANE AARAB
 * Étudiant M1 Intelligence Artificielle & Big Data - HETIC
 * Fichier Script Vanilla JS (Performant, Accessible & Épuré)
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. GESTION DU HEADER (RÉDUCTION AU SCROLL) & SCROLLSPY
  // --------------------------------------------------------------------------
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link, .drawer-link');
  const sections = document.querySelectorAll('section[id]');

  function handleHeaderScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  function handleScrollSpy() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleHeaderScroll();
    handleScrollSpy();
  }, { passive: true });

  handleHeaderScroll();
  handleScrollSpy();

  // --------------------------------------------------------------------------
  // 2. MENU MOBILE (HAMBURGER & DRAWER)
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-footer a');

  function openDrawer() {
    hamburgerBtn.classList.add('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    hamburgerBtn.classList.remove('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      isOpen ? closeDrawer() : openDrawer();
    });
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // --------------------------------------------------------------------------
  // 3. ANIMATION AU DÉFILEMENT (INTERSECTION OBSERVER)
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal-item');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // --------------------------------------------------------------------------
  // 4. FILTRAGE DES PROJETS
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 5. DONNÉES DU MODAL DE PROJETS (AUTHENTIQUES AU CV)
  // --------------------------------------------------------------------------
  const projectsData = {
    bibliotheque: {
      title: "Système de gestion de bibliothèque",
      badge: "Langage C & SQL",
      desc: "Développement d'une application informatique en langage C connectée à une base de données relationnelle SQL pour l'automatisation complète de la gestion d'une bibliothèque.",
      features: [
        "Gestion modulaire des ouvrages : ajout, modification, consultation et archivage des livres.",
        "Gestion des adhérents et profils utilisateurs avec contrôles d'accès.",
        "Automatisation du suivi des emprunts, retours et alertes de dépassement de délais.",
        "Modélisation relationnelle avec intégrité référentielle et allocation dynamique rigoureuse de la mémoire."
      ],
      tags: ["Langage C", "SQL", "Base Relationnelle", "Gestion de Mémoire", "Structures de Données"]
    },
    tickets: {
      title: "Application de réservation de tickets",
      badge: "C++ & SQL",
      desc: "Conception logicielle orientée objet (POO) pour la réservation et l'émission de billets, reliée à un système de base de données SQL pour la persistance des transactions.",
      features: [
        "Architecture orientée objet : classes métier pour les tickets, passagers, trajets et réservations.",
        "Vérification des disponibilités en temps réel et traitement des transactions.",
        "Persistance des états de réservation et historique complet via base de données relationnelle.",
        "Gestion robuste des exceptions et validation stricte des données utilisateurs."
      ],
      tags: ["C++", "Programmation Orientée Objet", "SQL", "Transactions", "Architecture Logicielle"]
    },
    etudiants: {
      title: "Application de gestion d'étudiants",
      badge: "C# / Windows Forms / SQL",
      desc: "Application de bureau développée en C# sous l'environnement .NET avec interface graphique Windows Forms pour l'administration académique des dossiers étudiants.",
      features: [
        "Interface graphique utilisateur (IHM) intuitive avec formulaires de saisie assistée.",
        "Opérations CRUD complètes (Create, Read, Update, Delete) sur les dossiers des étudiants.",
        "Exécution de requêtes SQL paramétrées assurant l'intégrité et la sécurité des données.",
        "Affichage tabulaire dynamique, tris multicritères et filtres de recherche instantanés."
      ],
      tags: ["C#", ".NET", "Windows Forms", "SQL", "CRUD", "Interface Graphique"]
    },
    webdynamique: {
      title: "Mini-site web dynamique",
      badge: "HTML / CSS / JavaScript",
      desc: "Développement d'une plateforme web responsive intégrant un système d'authentification et un rendu dynamique du contenu côté client.",
      features: [
        "Système d'authentification utilisateur avec validation côté client des formulaires.",
        "Manipulation directe et optimisée du Document Object Model (DOM) en JavaScript vanilla.",
        "Génération et affichage de vues interactives adaptées aux interactions de l'utilisateur.",
        "Design responsive moderne garantissant une ergonomie optimale sur tout écran."
      ],
      tags: ["HTML5", "CSS3", "JavaScript Vanilla", "DOM", "Authentification", "Responsive Design"]
    },
    uml: {
      title: "Modélisation d'un système d'information",
      badge: "Modélisation UML",
      desc: "Analyse conceptuelle et spécification architecturale formelle d'un système d'information complet selon les standards UML.",
      features: [
        "Élaboration des diagrammes de cas d'utilisation pour identifier les acteurs et fonctionnalités.",
        "Conception des diagrammes de classes métier avec relations, cardinalités et encapsulation.",
        "Modélisation dynamique des processus via les diagrammes de séquences.",
        "Dossier technique d'architecture logicielle préalable à la phase de développement."
      ],
      tags: ["UML", "Cas d'utilisation", "Diagrammes de classes", "Diagrammes de séquences", "Génie Logiciel"]
    },
    cisco: {
      title: "Projet Réseaux Cisco",
      badge: "Cisco / VLAN / DHCP / Routage",
      desc: "Configuration et sécurisation d'une infrastructure réseau sous simulateur Cisco Packet Tracer avec segmentation et routage.",
      features: [
        "Segmentation logique du réseau local par création et attribution de VLANs dédiés.",
        "Configuration de protocoles de routage statique pour l'interconnexion inter-VLAN et réseau distant.",
        "Mise en service d'un service d'attribution automatique d'adresses IP via DHCP.",
        "Campagnes de tests de connectivité (ping, traceroute), vérification des tables de routage et audit."
      ],
      tags: ["Cisco", "Packet Tracer", "VLAN", "DHCP", "Routage Statique", "Infrastructure Réseau"]
    }
  };

  // --------------------------------------------------------------------------
  // 6. MODAL INTERACTIF
  // --------------------------------------------------------------------------
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalBadge = document.getElementById('modalProjectBadge');
  const modalTitle = document.getElementById('modalProjectTitle');
  const modalDesc = document.getElementById('modalProjectDesc');
  const modalFeatures = document.getElementById('modalProjectFeatures');
  const modalTags = document.getElementById('modalProjectTags');
  const modalTriggers = document.querySelectorAll('.project-modal-trigger');

  function openProjectModal(projectId) {
    const data = projectsData[projectId];
    if (!data) return;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    // Remplissage des caractéristiques
    modalFeatures.innerHTML = '';
    data.features.forEach(feat => {
      const li = document.createElement('li');
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    // Remplissage des badges tech
    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'ptag';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      openProjectModal(projId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  // --------------------------------------------------------------------------
  // 7. COPIE DE L'EMAIL & TOAST NOTIFICATION
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'adnane1aarab@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Adresse email copiée dans le presse-papiers !');
      }).catch(() => {
        showToast('Email : adnane1aarab@gmail.com');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 8. FORMULAIRE DE CONTACT (VALIDATION & FEEDBACK DYNAMIQUE)
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let hasError = false;

      // Validation Nom
      if (!nameInput.value.trim()) {
        nameInput.classList.add('error');
        hasError = true;
      } else {
        nameInput.classList.remove('error');
      }

      // Validation Email
      if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
        emailInput.classList.add('error');
        hasError = true;
      } else {
        emailInput.classList.remove('error');
      }

      // Validation Message
      if (!messageInput.value.trim()) {
        messageInput.classList.add('error');
        hasError = true;
      } else {
        messageInput.classList.remove('error');
      }

      if (hasError) return;

      // Simulation d'envoi réussi avec feedback immédiat
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Envoi en cours...</span>';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span class="btn-text">Envoyer le message</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-arrow">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        `;

        formStatus.className = 'form-status success';
        formStatus.textContent = 'Merci pour votre message ! Je vous répondrai dans les plus brefs délais.';
        
        showToast('Message envoyé avec succès !');
        contactForm.reset();

        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 6000);
      }, 700);
    });

    // Suppression de l'erreur lors de la saisie
    [nameInput, emailInput, messageInput].forEach(input => {
      if (input) {
        input.addEventListener('input', () => {
          input.classList.remove('error');
        });
      }
    });
  }

  // --------------------------------------------------------------------------
  // 9. ANIMATION CANVAS NEURAL / DATA NETWORK (LÉGÈRE & FLUIDE)
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('neuralCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrameId = null;

    // Respect de la préférence utilisateur 'prefers-reduced-motion'
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 1.6 + 0.8;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        else if (this.x > width) this.x = 0;

        if (this.y < 0) this.y = height;
        else if (this.y > height) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      // Quantité ajustée pour rester ultra-fluide sur tous les processeurs
      const count = Math.min(Math.floor((width * height) / 22000), 55);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function connectParticles() {
      const maxDistance = 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.18;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      connectParticles();
      animationFrameId = requestAnimationFrame(animate);
    }

    if (!prefersReducedMotion) {
      window.addEventListener('resize', resizeCanvas);
      resizeCanvas();
      animate();
    } else {
      // Si motion réduite : rendu statique sans boucle d'animation
      resizeCanvas();
      particles.forEach(p => p.draw());
      connectParticles();
    }
  }

});
