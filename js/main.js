/**
 * BOLSAS DE LUXO - JAVASCRIPT CORE
 * High-Converting Interactions, Real Countdown Timer, FAQ, Sticky CTA, Profit Calculator
 */

document.addEventListener('DOMContentLoaded', () => {
  initCountdownTimer();
  initFaqAccordion();
  initStickyMobileCta();
  initSmoothScroll();
  initSocialProofToasts();
  initProfitCalculator();
  initModals();
  initCatalogFilters();
});

/* ========================================================
   1. REALISTIC EVERGREEN COUNTDOWN TIMER
   ======================================================== */
function initCountdownTimer() {
  const STORAGE_KEY = 'bolsas_luxo_timer_end';
  const DURATION_SECONDS = 14 * 60 + 43; // 14min 43s

  let endTime = localStorage.getItem(STORAGE_KEY);
  const now = Math.floor(Date.now() / 1000);

  if (!endTime || parseInt(endTime, 10) <= now) {
    endTime = now + DURATION_SECONDS;
    localStorage.setItem(STORAGE_KEY, endTime.toString());
  } else {
    endTime = parseInt(endTime, 10);
  }

  function updateDisplay() {
    const currentNow = Math.floor(Date.now() / 1000);
    let remaining = endTime - currentNow;

    if (remaining <= 0) {
      // Reset evergreen timer cycle
      endTime = Math.floor(Date.now() / 1000) + DURATION_SECONDS;
      localStorage.setItem(STORAGE_KEY, endTime.toString());
      remaining = DURATION_SECONDS;
    }

    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;

    const pad = (n) => String(n).padStart(2, '0');

    // Update full format (00h : 14min : 43s)
    const hoursElements = document.querySelectorAll('.timer-hours');
    const minutesElements = document.querySelectorAll('.timer-minutes');
    const secondsElements = document.querySelectorAll('.timer-seconds');
    const compactElements = document.querySelectorAll('.timer-compact');

    hoursElements.forEach(el => el.textContent = pad(hours) + 'h');
    minutesElements.forEach(el => el.textContent = pad(minutes) + 'min');
    secondsElements.forEach(el => el.textContent = pad(seconds) + 's');

    compactElements.forEach(el => {
      el.textContent = `${pad(minutes)}:${pad(seconds)}`;
    });
  }

  updateDisplay();
  setInterval(updateDisplay, 1000);
}

/* ========================================================
   2. FAQ ACCORDION
   ======================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const content = item.querySelector('.faq-content');

    if (!header || !content) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherContent = otherItem.querySelector('.faq-content');
          if (otherContent) otherContent.style.maxHeight = null;
        }
      });

      // Toggle clicked item
      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 30 + 'px';
      } else {
        item.classList.remove('active');
        content.style.maxHeight = null;
      }
    });
  });
}

/* ========================================================
   3. MOBILE STICKY BOTTOM CTA
   ======================================================== */
function initStickyMobileCta() {
  const stickyBar = document.getElementById('stickyMobileCta');
  const hero = document.getElementById('hero');
  const planosSection = document.getElementById('planos');

  if (!stickyBar || !hero) return;

  window.addEventListener('scroll', () => {
    const heroBottom = hero.getBoundingClientRect().bottom;
    const isHeroPassed = heroBottom < 100;

    let isNearOffer = false;
    if (planosSection) {
      const planosRect = planosSection.getBoundingClientRect();
      // Hide sticky bar when user is directly looking at the offer to avoid redundancy
      if (planosRect.top < window.innerHeight && planosRect.bottom > 200) {
        isNearOffer = true;
      }
    }

    if (isHeroPassed && !isNearOffer) {
      stickyBar.classList.add('visible');
    } else {
      stickyBar.classList.remove('visible');
    }
  }, { passive: true });
}

/* ========================================================
   4. SMOOTH SCROLL FOR ALL CTAS
   ======================================================== */
function initSmoothScroll() {
  const scrollTriggers = document.querySelectorAll('a[href^="#"]');

  scrollTriggers.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId.startsWith('#')) return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 30;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ========================================================
   5. LIVE SOCIAL PROOF TOASTS
   ======================================================== */
function initSocialProofToasts() {
  const toast = document.getElementById('socialProofToast');
  if (!toast) return;

  const purchases = [
    { name: 'Patrícia M.', city: 'São Paulo - SP', plan: 'Plano Completo Vitalício', time: 'há 2 minutos' },
    { name: 'Mariana B.', city: 'Rio de Janeiro - RJ', plan: 'Plano Completo + Bônus', time: 'há 4 minutos' },
    { name: 'Camila R.', city: 'Belo Horizonte - MG', plan: 'Plano Completo Vitalício', time: 'há 6 minutos' },
    { name: 'Luciana S.', city: 'Curitiba - PR', plan: 'Plano Completo + Fornecedores', time: 'há 9 minutos' },
    { name: 'Renata F.', city: 'Salvador - BA', plan: 'Plano Completo Vitalício', time: 'há 11 minutos' },
    { name: 'Juliana C.', city: 'Campinas - SP', plan: 'Plano Completo Vitalício', time: 'há 15 minutos' },
    { name: 'Fernanda A.', city: 'Porto Alegre - RS', plan: 'Plano Completo + Bônus', time: 'há 18 minutos' },
  ];

  let index = 0;

  function showToast() {
    const item = purchases[index % purchases.length];
    index++;

    const textEl = toast.querySelector('.toast-text');
    const timeEl = toast.querySelector('.toast-time');

    if (textEl && timeEl) {
      textEl.innerHTML = `<strong>${item.name}</strong> (${item.city}) garantiu o <strong>${item.plan}</strong>`;
      timeEl.textContent = item.time;
    }

    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  // Initial delay 6s, then show every 18s
  setTimeout(() => {
    showToast();
    setInterval(showToast, 19000);
  }, 6000);

  // Close toast on click
  toast.addEventListener('click', () => {
    toast.classList.remove('show');
  });
}

/* ========================================================
   6. INTERACTIVE PROFIT CALCULATOR MODAL & TOOL
   ======================================================== */
function initProfitCalculator() {
  const calcBtn = document.querySelectorAll('.trigger-calculator');
  const materialInput = document.getElementById('calcMaterialCost');
  const hoursInput = document.getElementById('calcHoursSpent');
  const hourRateInput = document.getElementById('calcHourRate');
  const salePriceInput = document.getElementById('calcSalePrice');

  const totalCostDisplay = document.getElementById('calcTotalCost');
  const netProfitDisplay = document.getElementById('calcNetProfit');
  const marginDisplay = document.getElementById('calcMargin');
  const coursePayoffDisplay = document.getElementById('calcCoursePayoff');

  function calculate() {
    if (!materialInput || !hoursInput || !hourRateInput || !salePriceInput) return;

    const materialCost = parseFloat(materialInput.value) || 0;
    const hours = parseFloat(hoursInput.value) || 0;
    const hourRate = parseFloat(hourRateInput.value) || 0;
    const salePrice = parseFloat(salePriceInput.value) || 0;

    const laborCost = hours * hourRate;
    const totalCost = materialCost + laborCost;
    const netProfit = salePrice - totalCost;
    const margin = salePrice > 0 ? (netProfit / salePrice) * 100 : 0;

    const courseCost = 49.90;
    const piecesToPayCourse = netProfit > 0 ? (courseCost / netProfit).toFixed(1) : '∞';

    if (totalCostDisplay) totalCostDisplay.textContent = `R$ ${totalCost.toFixed(2).replace('.', ',')}`;
    if (netProfitDisplay) {
      netProfitDisplay.textContent = `R$ ${netProfit.toFixed(2).replace('.', ',')}`;
      if (netProfit > 0) {
        netProfitDisplay.className = 'text-2xl font-bold text-emerald-600';
      } else {
        netProfitDisplay.className = 'text-2xl font-bold text-red-600';
      }
    }
    if (marginDisplay) marginDisplay.textContent = `${margin.toFixed(0)}%`;
    if (coursePayoffDisplay) {
      if (netProfit >= courseCost) {
        coursePayoffDisplay.innerHTML = `<span class="text-emerald-700 font-semibold">🎉 Apenas 1 bolsa vendida já paga o curso inteiro e ainda sobra lucro de R$ ${(netProfit - courseCost).toFixed(2).replace('.', ',')}!</span>`;
      } else if (netProfit > 0) {
        coursePayoffDisplay.innerHTML = `<span class="text-amber-800 font-semibold">💡 Com cerca de ${piecesToPayCourse} bolsas você recupera 100% do seu investimento no curso!</span>`;
      } else {
        coursePayoffDisplay.innerHTML = `<span class="text-gray-500">Ajuste os valores para ver seu retorno.</span>`;
      }
    }
  }

  [materialInput, hoursInput, hourRateInput, salePriceInput].forEach(inp => {
    if (inp) inp.addEventListener('input', calculate);
  });

  calculate();
}

/* ========================================================
   7. MODALS CONTROLLER (Terms, Privacy, Calculator)
   ======================================================== */
function initModals() {
  const openButtons = document.querySelectorAll('[data-modal-target]');
  const closeButtons = document.querySelectorAll('[data-modal-close]');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-modal-target');
      const modal = document.getElementById(targetId);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

/* ========================================================
   8. CATALOG CATEGORY FILTER
   ======================================================== */
function initCatalogFilters() {
  const filterBtns = document.querySelectorAll('.catalog-filter-btn');
  const catalogCards = document.querySelectorAll('.catalog-item-card');

  if (!filterBtns.length || !catalogCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-[#2C1F16]', 'text-white', 'border-[#2C1F16]');
        b.classList.add('bg-white', 'text-[#423023]', 'border-amber-200');
      });

      btn.classList.remove('bg-white', 'text-[#423023]', 'border-amber-200');
      btn.classList.add('bg-[#2C1F16]', 'text-white', 'border-[#2C1F16]');

      const filter = btn.getAttribute('data-filter');

      catalogCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}
