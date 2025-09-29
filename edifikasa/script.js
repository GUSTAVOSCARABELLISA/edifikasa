// Sistema de Orçamentos Edifikasa - Versão Profissional
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar funcionalidades
  initNavigation();
  initOrcamentoForm();
  initSmoothScrolling();
  initAnimations();
  initTestimonialsSlider();
  initProjectsSlider();
  initServicesAccordion();
  initMobileOptimizations();
  initAutoHideHeader();

  // Abrir primeiro item do acordeão por padrão
  openFirstServiceByDefault();
});

// Navegação suave
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}
// Auto-hide header on scroll down, show on scroll up
function initAutoHideHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  function update() {
    const currentY = window.scrollY;
    const isScrollingDown = currentY > lastScrollY;
    const passedThreshold = currentY > 80; // evita esconder no topo

    if (isScrollingDown && passedThreshold) {
      header.classList.add('header--hidden');
    } else {
      header.classList.remove('header--hidden');
    }

    lastScrollY = currentY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  });
}

// Navegação ativa
function initNavigation() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

// Sistema de Orçamentos
function initOrcamentoForm() {
  const form = document.getElementById("orcamentoForm");
  const modal = document.getElementById("modalConfirmacao");

  if (form) {
    form.addEventListener("submit", handleOrcamentoSubmit);
  }

  // Fechar modal
  const closeBtn = document.querySelector(".close");
  if (closeBtn) {
    closeBtn.addEventListener("click", fecharModal);
  }

  // Fechar modal clicando fora
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        fecharModal();
      }
    });
  }

  // Validação em tempo real
  initFormValidation();
}

function handleOrcamentoSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const orcamentoData = Object.fromEntries(formData.entries());

  // Validação adicional
  if (!validateForm(orcamentoData)) {
    return;
  }

  // Simular envio
  showLoading();

  setTimeout(() => {
    hideLoading();
    saveOrcamento(orcamentoData);
    showModal();
    resetForm();
  }, 2000);
}

function validateForm(data) {
  const requiredFields = [
    "nome",
    "email",
    "telefone",
    "tipoServico",
    "descricao",
  ];
  let isValid = true;

  requiredFields.forEach((field) => {
    const input = document.getElementById(field);
    if (!data[field] || data[field].trim() === "") {
      showFieldError(input, "Este campo é obrigatório");
      isValid = false;
    } else {
      clearFieldError(input);
    }
  });

  // Validação de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (data.email && !emailRegex.test(data.email)) {
    const emailInput = document.getElementById("email");
    showFieldError(emailInput, "Email inválido");
    isValid = false;
  }

  // Validação de telefone
  const phoneRegex = /^[\d\s\(\)\-\+]+$/;
  if (data.telefone && !phoneRegex.test(data.telefone)) {
    const phoneInput = document.getElementById("telefone");
    showFieldError(phoneInput, "Telefone inválido");
    isValid = false;
  }

  return isValid;
}

function initFormValidation() {
  const inputs = document.querySelectorAll(
    "#orcamentoForm input, #orcamentoForm select, #orcamentoForm textarea"
  );

  inputs.forEach((input) => {
    input.addEventListener("blur", () => {
      validateField(input);
    });

    input.addEventListener("input", () => {
      clearFieldError(input);
    });
  });
}

function validateField(input) {
  const value = input.value.trim();
  const fieldName = input.name;

  if (input.hasAttribute("required") && !value) {
    showFieldError(input, "Este campo é obrigatório");
    return false;
  }

  if (fieldName === "email" && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      showFieldError(input, "Email inválido");
      return false;
    }
  }

  if (fieldName === "telefone" && value) {
    const phoneRegex = /^[\d\s\(\)\-\+]+$/;
    if (!phoneRegex.test(value)) {
      showFieldError(input, "Telefone inválido");
      return false;
    }
  }

  clearFieldError(input);
  return true;
}

function showFieldError(input, message) {
  clearFieldError(input);

  const errorDiv = document.createElement("div");
  errorDiv.className = "field-error";
  errorDiv.textContent = message;

  input.classList.add("error");
  input.parentNode.appendChild(errorDiv);
}

function clearFieldError(input) {
  input.classList.remove("error");
  const existingError = input.parentNode.querySelector(".field-error");
  if (existingError) {
    existingError.remove();
  }
}

function showLoading() {
  const submitBtn = document.querySelector(".btn-orcamento, .btn-primary");
  if (submitBtn) {
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Enviando...';
    submitBtn.disabled = true;
  }
}

function hideLoading() {
  const submitBtn = document.querySelector(".btn-orcamento, .btn-primary");
  if (submitBtn) {
    submitBtn.innerHTML = "Solicitar Orçamento";
    submitBtn.disabled = false;
  }
}

function saveOrcamento(data) {
  // Simular salvamento no localStorage
  const orcamentos = JSON.parse(localStorage.getItem("orcamentos") || "[]");

  const novoOrcamento = {
    id: Date.now(),
    ...data,
    dataSolicitacao: new Date().toISOString(),
    status: "pendente",
  };

  orcamentos.push(novoOrcamento);
  localStorage.setItem("orcamentos", JSON.stringify(orcamentos));

  console.log("Orçamento salvo:", novoOrcamento);
}

function showModal() {
  const modal = document.getElementById("modalConfirmacao");
  if (modal) {
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }
}

function fecharModal() {
  const modal = document.getElementById("modalConfirmacao");
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

function resetForm() {
  const form = document.getElementById("orcamentoForm");
  if (form) {
    form.reset();
    // Limpar erros visuais
    const errorInputs = form.querySelectorAll(".error");
    errorInputs.forEach((input) => {
      clearFieldError(input);
    });
  }
}

// Animações e efeitos visuais
function initAnimations() {
  // Animação de entrada para elementos
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-viewport");
      }
    });
  }, observerOptions);

  // Observar elementos para animação
  const animateElements = document.querySelectorAll(
    ".service-card, .project-card, .testimonial-card, .stat"
  );
  animateElements.forEach((el) => {
    el.classList.add("will-animate");
    observer.observe(el);
  });
}

// Função para calcular estimativa de orçamento
function calcularEstimativa() {
  const tipoServico = document.getElementById("tipoServico");
  const area = document.getElementById("area");

  if (!tipoServico || !area) return;

  const tipo = tipoServico.value;
  const areaValue = parseFloat(area.value) || 0;

  if (!tipo || !areaValue) return;

  const precosPorMetro = {
    "construcao-residencial": 1200,
    "construcao-comercial": 1500,
    reformas: 800,
    "design-interiores": 300,
  };

  const precoBase = precosPorMetro[tipo] || 1000;
  const estimativa = areaValue * precoBase;

  // Mostrar estimativa no console (pode ser expandido para mostrar na tela)
  console.log(
    `Estimativa aproximada: R$ ${estimativa.toLocaleString("pt-BR")}`
  );
}

// Event listeners para cálculo automático
document.addEventListener("DOMContentLoaded", () => {
  const tipoServico = document.getElementById("tipoServico");
  const area = document.getElementById("area");

  if (tipoServico && area) {
    tipoServico.addEventListener("change", calcularEstimativa);
    area.addEventListener("input", calcularEstimativa);
  }
});

// Função para enviar orçamento via WhatsApp
function enviarParaWhatsApp() {
  const form = document.getElementById("orcamentoForm");
  const formData = new FormData(form);
  const orcamentoData = Object.fromEntries(formData.entries());

  // Validação básica
  if (
    !orcamentoData.nome ||
    !orcamentoData.telefone ||
    !orcamentoData.descricao
  ) {
    alert(
      "Por favor, preencha pelo menos os campos obrigatórios: Nome, Telefone e Descrição do Projeto."
    );
    return;
  }

  // Formatar mensagem para WhatsApp
  const mensagem = formatarMensagemWhatsApp(orcamentoData);

  // Número do WhatsApp da empresa (substitua pelo número real)
  const numeroWhatsApp = "5511999999999"; // Formato: 55 (Brasil) + DDD + número

  // Criar URL do WhatsApp
  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
    mensagem
  )}`;

  // Abrir WhatsApp
  window.open(urlWhatsApp, "_blank");
}

function formatarMensagemWhatsApp(data) {
  const dataAtual = new Date().toLocaleDateString("pt-BR");

  let mensagem = `🏗️ *SOLICITAÇÃO DE ORÇAMENTO - EDIFIKASA*\n\n`;
  mensagem += `📅 Data: ${dataAtual}\n\n`;
  mensagem += `👤 *DADOS DO CLIENTE:*\n`;
  mensagem += `Nome: ${data.nome}\n`;
  mensagem += `Telefone: ${data.telefone}\n`;
  mensagem += `E-mail: ${data.email || "Não informado"}\n\n`;

  mensagem += `🏗️ *DETALHES DO PROJETO:*\n`;
  mensagem += `Tipo de Serviço: ${getTipoServicoTexto(data.tipoServico)}\n`;
  mensagem += `Área: ${data.area ? data.area + " m²" : "Não informada"}\n`;
  mensagem += `Orçamento Estimado: ${getOrcamentoTexto(data.orcamento)}\n`;
  mensagem += `Endereço: ${data.endereco || "Não informado"}\n\n`;

  mensagem += `📝 *DESCRIÇÃO:*\n${data.descricao}\n\n`;
  mensagem += `✅ *Solicito um orçamento detalhado para este projeto.*\n\n`;
  mensagem += `_Mensagem enviada através do site da Edifikasa_`;

  return mensagem;
}

function getTipoServicoTexto(tipo) {
  const tipos = {
    "construcao-residencial": "Construção Residencial",
    "construcao-comercial": "Construção Comercial",
    reformas: "Reformas e Ampliações",
    "design-interiores": "Design de Interiores",
  };
  return tipos[tipo] || tipo;
}

function getOrcamentoTexto(orcamento) {
  const orcamentos = {
    "ate-50k": "Até R$ 50.000",
    "50k-100k": "R$ 50.000 - R$ 100.000",
    "100k-200k": "R$ 100.000 - R$ 200.000",
    "200k-500k": "R$ 200.000 - R$ 500.000",
    "acima-500k": "Acima de R$ 500.000",
  };
  return orcamentos[orcamento] || "Não informado";
}

// Função global para fechar modal (chamada pelo HTML)
window.fecharModal = fecharModal;

// Funcionalidades Mobile
function initMobileOptimizations() {
  // Melhorar experiência touch
  addTouchFeedback();
  
  // Detectar orientação do dispositivo
  handleOrientationChange();
  
  // Otimizar scroll em dispositivos móveis
  optimizeMobileScroll();
}

// Inicialização do slider de depoimentos
function initTestimonialsSlider() {
  initSlider('.testimonials-slider', '.testimonial-card');
}

// Inicialização do slider de projetos
function initProjectsSlider() {
  initSlider('.projects-slider', '.project-card');
}

// Acordeão de Serviços
function initServicesAccordion() {
  const accordion = document.querySelector('.services-accordion');
  if (!accordion) return;

  const buttons = accordion.querySelectorAll('.accordion-button');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // Fechar todos
      buttons.forEach((b) => {
        b.setAttribute('aria-expanded', 'false');
        const panelId = b.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        if (panel) panel.hidden = true;
      });

      // Abrir o atual se estava fechado
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.hidden = false;

        // Preview fixo: não alteramos a imagem
      }
    });

    // Acessibilidade: toggle com Enter/Espaço quando focado
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });
}

function openFirstServiceByDefault() {
  const accordion = document.querySelector('.services-accordion');
  if (!accordion) return;
  const firstBtn = accordion.querySelector('.accordion-button');
  if (!firstBtn) return;
  if (firstBtn.getAttribute('aria-expanded') !== 'true') {
    firstBtn.click();
  }
}

// Função genérica para inicializar sliders
function initSlider(sliderSelector, cardSelector) {
  const sliderContainer = document.querySelector(sliderSelector);
  if (!sliderContainer) return;
  
  const sliderTrack = sliderContainer.querySelector('.slider-track');
  const cards = sliderContainer.querySelectorAll(cardSelector);
  const prevBtn = sliderContainer.querySelector('.prev-btn');
  const nextBtn = sliderContainer.querySelector('.next-btn');
  const dotsContainer = sliderContainer.querySelector('.slider-dots');
  
  if (!sliderTrack || cards.length === 0 || !prevBtn || !nextBtn || !dotsContainer) {
    console.error('Elementos do slider não encontrados:', sliderSelector);
    return;
  }
  
  let currentIndex = 0; // índice do primeiro card visível
  let cardWidth;
  let visibleCards = 1; // quantos cards por página
  let totalPages = 1;
  let currentPage = 0;

  // Função para criar/atualizar dots baseados em páginas
  function updateDots() {
    const expectedPages = Math.ceil(cards.length / visibleCards) || 1;
    if (expectedPages !== totalPages || dotsContainer.childElementCount !== expectedPages) {
      dotsContainer.innerHTML = '';
      totalPages = expectedPages;
      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (i === currentPage) dot.classList.add('active');
        dot.addEventListener('click', () => goToPage(i));
        dotsContainer.appendChild(dot);
      }
    }
    // Atualizar estado ativo
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentPage));
  }
  
  // Função para atualizar o slider
  function updateSlider() {
    // Determinar quantos cards são visíveis com base na largura da tela
    if (window.innerWidth >= 1200) {
      visibleCards = 3; // Desktop
    } else if (window.innerWidth >= 768) {
      visibleCards = 2; // Tablet
    } else {
      visibleCards = 1; // Mobile
    }
    
    // Calcular a largura do card com base no número de cards visíveis
    const containerWidth = sliderTrack.parentElement.clientWidth;
    cardWidth = containerWidth / visibleCards;
    
    // Definir a largura dos cards
    cards.forEach(card => {
      card.style.flex = `0 0 ${cardWidth}px`;
      card.style.maxWidth = `${cardWidth}px`;
    });
    
    // Recalcular páginas e alinhar índice na página atual
    totalPages = Math.ceil(cards.length / visibleCards) || 1;
    currentPage = Math.max(0, Math.min(currentPage, totalPages - 1));
    currentIndex = currentPage * visibleCards;
    
    // Atualizar a posição do slider
    sliderTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    
    // Atualizar os dots
    updateDots();
    
    // Habilitar/desabilitar botões de navegação
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= cards.length - visibleCards;
    
    // Atualizar a opacidade dos botões com base no estado de desabilitado
    prevBtn.style.opacity = prevBtn.disabled ? '0.5' : '1';
    nextBtn.style.opacity = nextBtn.disabled ? '0.5' : '1';
  }

  // ===== Autoplay =====
  let autoplayTimer = null;
  const AUTOPLAY_MS = 4000;

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (totalPages <= 1) return; // nada a fazer
    autoplayTimer = setInterval(() => {
      goToNextPage();
    }, AUTOPLAY_MS);
  }
  
  // Ir para página específica
  function goToPage(pageIndex) {
    currentPage = Math.max(0, Math.min(pageIndex, totalPages - 1));
    currentIndex = currentPage * visibleCards;
    updateSlider();
    // Reiniciar autoplay após interação
    startAutoplay();
  }

  // Ir para a próxima página (cíclico)
  function goToNextPage() {
    if (totalPages <= 1) return;
    const next = (currentPage + 1) % totalPages;
    currentPage = next;
    currentIndex = currentPage * visibleCards;
    updateSlider();
  }
  
  // Event listeners para os botões de navegação
  prevBtn.addEventListener('click', () => {
    if (totalPages <= 1) return;
    const target = currentPage > 0 ? currentPage - 1 : totalPages - 1;
    goToPage(target);
  });

  nextBtn.addEventListener('click', () => {
    goToNextPage();
    // Reiniciar autoplay após interação
    startAutoplay();
  });
  
  // Atualizar o slider quando a janela for redimensionada
  window.addEventListener('resize', () => {
    updateSlider();
  });

  // Inicializar o slider
  updateSlider();

  // Iniciar autoplay
  startAutoplay();

  // Pausar autoplay durante interação do usuário
  sliderContainer.addEventListener('mouseenter', stopAutoplay);
  sliderContainer.addEventListener('mouseleave', startAutoplay);
  sliderContainer.addEventListener('touchstart', stopAutoplay, { passive: true });
  sliderContainer.addEventListener('touchend', () => setTimeout(startAutoplay, 1200), { passive: true });

  // Pausar quando a aba não estiver visível
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });
  window.addEventListener('blur', stopAutoplay);
  window.addEventListener('focus', startAutoplay);

  // Adicionar evento para reinicializar o slider quando as imagens carregarem
  window.addEventListener('load', () => {
    updateSlider();
    startAutoplay();
  });
}

// Menu Mobile
function toggleMobileMenu() {
  const nav = document.getElementById('mobileNav');
  const toggle = document.querySelector('.mobile-menu-toggle');

  nav.classList.toggle('active');
  toggle.setAttribute('aria-expanded', nav.classList.contains('active') ? 'true' : 'false');

  // Prevenir scroll do body quando menu está aberto
  document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : 'auto';
}

function closeMobileMenu() {
  const nav = document.getElementById('mobileNav');
  const toggle = document.querySelector('.mobile-menu-toggle');

  nav.classList.remove('active');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = 'auto';
}

// Feedback visual para touch
function addTouchFeedback() {
  const touchElements = document.querySelectorAll('.btn, .service-card, .project-card, .testimonial-card');
  
  touchElements.forEach(element => {
    element.addEventListener('touchstart', function() {
      this.classList.add('touch-pressed');
    });

    element.addEventListener('touchend', function() {
      this.classList.remove('touch-pressed');
    });

    element.addEventListener('touchcancel', function() {
      this.classList.remove('touch-pressed');
    });
  });
}

// Otimizar scroll em mobile
function optimizeMobileScroll() {
  let ticking = false;
  
  function updateScrollPosition() {
    // Adicionar classe quando scrolling
    document.body.classList.add('scrolling');
    
    // Remover classe após scroll parar
    clearTimeout(window.scrollTimeout);
    window.scrollTimeout = setTimeout(() => {
      document.body.classList.remove('scrolling');
    }, 150);
    
    ticking = false;
  }
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollPosition);
      ticking = true;
    }
  });
}

// Detectar mudança de orientação
function handleOrientationChange() {
  window.addEventListener('orientationchange', () => {
    // Fechar menu mobile se estiver aberto
    setTimeout(() => {
      closeMobileMenu();
      
      // Recalcular dimensões
      window.scrollTo(0, window.scrollY);
    }, 100);
  });
}

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
  const nav = document.getElementById('mobileNav');
  const toggle = document.querySelector('.mobile-menu-toggle');
  
  if (nav && nav.classList.contains('active') && 
      !nav.contains(e.target) && 
      !toggle.contains(e.target)) {
    closeMobileMenu();
  }
});

// Adicionar classe ativa ao link de navegação
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});

// Tornar funções globais para uso no HTML
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;
