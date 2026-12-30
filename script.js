/**
 * PORTFÓLIO PROFISSIONAL - KAUAN RAFAEL SILVA DOS SANTOS BRITO
 * JavaScript Autoral: Lightbox em Tela Cheia, Menu Mobile e Integração WhatsApp
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. SCROLL SUAVE NO HEADER
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. MENU MOBILE RESPONSIVO
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isExpanded = navMenu.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Fechar menu mobile ao clicar em qualquer item de navegação
    const navItems = navMenu.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Fechar ao clicar fora do menu
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. INDICADOR ATIVO DE NAVEGAÇÃO AO ROLAR A PÁGINA
  const sections = document.querySelectorAll('section[id]');
  const navItemsList = document.querySelectorAll('.nav-item');

  function updateActiveSection() {
    const scrollPos = window.pageYOffset + 140;
    const isAtBottom = (window.innerHeight + window.pageYOffset) >= (document.body.offsetHeight - 60);

    if (isAtBottom) {
      navItemsList.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#contato') {
          item.classList.add('active');
        }
      });
      return;
    }

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navItemsList.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveSection);

  // 4. LIGHTBOX MODAL PARA TODAS AS FOTOS EM ALTA RESOLUÇÃO
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  // Coleta todos os elementos interativos de foto
  const triggers = Array.from(document.querySelectorAll('.lightbox-trigger'));
  const gallery = triggers.map(el => {
    return {
      src: el.getAttribute('data-full') || el.querySelector('img')?.getAttribute('src'),
      caption: el.getAttribute('data-caption') || el.querySelector('img')?.getAttribute('alt') || ''
    };
  });

  let currentIndex = 0;

  function openLightbox(index) {
    if (index < 0 || index >= gallery.length) return;
    currentIndex = index;
    const current = gallery[currentIndex];

    lightboxImg.src = current.src;
    lightboxImg.alt = current.caption;
    lightboxCaption.textContent = current.caption;

    lightboxModal.classList.add('active');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // trava rolagem de fundo
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    lightboxModal.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  function nextPhoto() {
    currentIndex = (currentIndex + 1) % gallery.length;
    openLightbox(currentIndex);
  }

  function prevPhoto() {
    currentIndex = (currentIndex - 1 + gallery.length) % gallery.length;
    openLightbox(currentIndex);
  }

  // Vincula evento de clique aos cards de fotos
  triggers.forEach((trigger, idx) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', nextPhoto);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevPhoto);

  // Navegação por teclado (ESC para fechar, setas ← e → para passar)
  document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      nextPhoto();
    } else if (e.key === 'ArrowLeft') {
      prevPhoto();
    }
  });

  // 5. ENVIO DIRETO DE MENSAGEM DO FORMULÁRIO PARA O WHATSAPP
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName').value.trim();
      const subject = document.getElementById('formSubject').value;
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !message) {
        alert('Por favor, preencha o seu nome e sua mensagem.');
        return;
      }

      const text = `Olá, Kauan!\n\nMeu nome é *${name}*.\n*Motivo:* ${subject}\n\n*Mensagem:*\n${message}`;
      const encoded = encodeURIComponent(text);
      const url = `https://wa.me/5511946357723?text=${encoded}`;

      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
});
