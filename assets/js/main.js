/**
 * ==========================================================================
 * PHÚC THỊNH KG - XƯỞNG SẢN XUẤT ỐNG GIÓ AN GIANG
 * Main JavaScript Engine: Multi-page Architecture & Pure Vanilla Modules
 * ==========================================================================
 */

// Multi-page routing context
const ROOT = document.body.dataset.root || '';
const PAGE = document.body.dataset.page || 'home';
const SECTION = document.body.dataset.section || 'home';
const HEADER_MODE = document.body.dataset.header || (PAGE === 'home' ? 'transparent' : 'solid');

// Master Site Data Dictionary
const SITE = {
  company: {
    name: 'CÔNG TY TNHH PHÚC THỊNH KG',
    brand: 'Xưởng sản xuất ống gió An Giang',
    hotline: '0903 995 595',
    hotlineTel: '0903995595',
    zaloUrl: 'https://zalo.me/0903995595',
    email: 'chờ xác nhận',
    factoryAddress: 'Chờ xác nhận - An Giang'
  },
  products: [
    { slug: 'ong-gio-vuong', name: 'Ống gió vuông bích TDC' },
    { slug: 'ong-gio-ton', name: 'Ống gió tôn tráng kẽm' },
    { slug: 'ong-gio-cach-nhiet', name: 'Ống gió dán cách nhiệt' },
    { slug: 'ong-gio-chong-chay', name: 'Ống gió chống cháy EI' },
    { slug: 'ong-gio-mem', name: 'Ống gió mềm nhôm' },
    { slug: 'van-gio', name: 'Van gió cơ điện VCD, FD' },
    { slug: 'mieng-gio', name: 'Miệng gió nhôm khuếch tán' },
    { slug: 'mang-cap', name: 'Máng cáp, Trunking' }
  ],
  services: [
    { slug: 'ong-gio-dieu-hoa', name: 'Thi công ống gió điều hòa trung tâm' },
    { slug: 'thong-gio-hut-khoi', name: 'Hệ thống thông gió & hút khói nhà xưởng' },
    { slug: 'chong-chay-tao-ap', name: 'Chống cháy tạo áp cầu thang thoát hiểm' },
    { slug: 'ong-gio-kho-lanh', name: 'Ống gió kho lạnh & chế biến thủy hải sản' },
    { slug: 'bao-tri-cai-tao', name: 'Bảo trì, cải tạo & cân chỉnh TAB hệ thống' }
  ],
  provinces: ['An Giang', 'Cần Thơ', 'Đồng Tháp', 'Vĩnh Long', 'Cà Mau', 'Rạch Giá', 'Phú Quốc'],
  provinceSlugs: {
    'an-giang': 'An Giang',
    'rach-gia': 'Kiên Giang',
    'phu-quoc': 'Kiên Giang',
    'kien-giang': 'Kiên Giang',
    'can-tho': 'Cần Thơ',
    'dong-thap': 'Đồng Tháp',
    'vinh-long': 'Vĩnh Long',
    'ca-mau': 'Cà Mau',
    'khac': 'Khác'
  }
};


document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules in designated order
  initOfflineFallback();
  initHeader();
  initDropdowns();
  initMobileMenu();
  initHeaderSearch();
  initScrollSpy();
  initSmoothAnchors();
  initReveal();
  initAirflowLine();
  initProductFilter();
  initProjectIndex();
  initCarousels();
  initCounters();
  initRegionMap();
  initQuoteTriggers();
  initQuoteForm();
  initFloatingUI();
  initCatalogMockup();
  initLightbox();
});

/* ==========================================================================
   MODULE 0: OFFLINE & FILE PROTOCOL COMPATIBILITY
   Enables seamless local browsing when opened directly via file:/// protocol
   ========================================================================== */
function initOfflineFallback() {
  if (window.location.protocol !== 'file:') return;

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href) return;

    // Ignore anchors, external links, protocols
    if (href.startsWith('#') || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('javascript:')) return;

    const [pathAndQuery, hash] = href.split('#');
    const [pathname, search] = pathAndQuery.split('?');
    const hashPart = hash !== undefined ? '#' + hash : '';
    const searchPart = search !== undefined ? '?' + search : '';

    if (pathname.endsWith('/')) {
      e.preventDefault();
      window.location.href = pathname + 'index.html' + searchPart + hashPart;
    } else if (pathname === '.' || pathname === './') {
      e.preventDefault();
      window.location.href = './index.html' + searchPart + hashPart;
    } else if (pathname === '..' || pathname === '../') {
      e.preventDefault();
      window.location.href = '../index.html' + searchPart + hashPart;
    }
  });
}

/* ==========================================================================
   MODULE 1: HEADER CONTROLLER
   Manages sticky states, solid/transparent modes, active nav, and dual logo swap
   ========================================================================== */
function initHeader() {
  const header = document.getElementById('main-header');
  if (!header) return;

  const logoWhite = document.querySelector('.header-logo-white') || document.getElementById('header-logo-white');
  const logoDark = document.querySelector('.header-logo-dark') || document.getElementById('header-logo-dark');
  const legacyLogo = document.getElementById('header-logo');
  const menuLinks = document.querySelectorAll('.desktop-nav-link');
  const mobileToggleIcon = document.getElementById('mobile-menu-toggle-icon');
  const searchToggleBtn = document.getElementById('header-search-toggle');
  const searchToggleIcon = searchToggleBtn ? searchToggleBtn.querySelector('svg') : null;

  const setHeaderSolid = () => {
    header.classList.remove('bg-transparent', 'border-transparent', 'py-5');
    header.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-ocean/10', 'py-3');
    header.classList.add('header-scrolled');

    if (logoWhite) logoWhite.classList.add('hidden');
    if (logoDark) logoDark.classList.remove('hidden');
    if (legacyLogo && !logoWhite && !logoDark) legacyLogo.src = `${ROOT}assets/images/logo.png`;

    const brandName = document.querySelector('.header-brand-name');
    const brandDesc = document.querySelector('.header-brand-desc');
    if (brandName) {
      brandName.classList.remove('text-white');
      brandName.classList.add('text-navy');
    }
    if (brandDesc) {
      brandDesc.classList.remove('text-slate-300');
      brandDesc.classList.add('text-ink/65');
    }

    if (mobileToggleIcon) {
      mobileToggleIcon.classList.remove('text-white');
      mobileToggleIcon.classList.add('text-navy');
    }
    if (searchToggleBtn) {
      searchToggleBtn.classList.remove('bg-white/10', 'hover:bg-white/20', 'text-white');
      searchToggleBtn.classList.add('bg-slate-100', 'hover:bg-slate-200', 'text-navy');
    }
    if (searchToggleIcon) {
      searchToggleIcon.classList.remove('text-white');
      searchToggleIcon.classList.add('text-navy');
    }
    menuLinks.forEach(link => {
      link.classList.remove('text-white/90', 'hover:text-white');
      link.classList.add('text-ink', 'hover:text-ocean');
    });
  };

  const setHeaderTransparent = () => {
    header.classList.add('bg-transparent', 'border-transparent', 'py-5');
    header.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-ocean/10', 'py-3');
    header.classList.remove('header-scrolled');

    if (logoWhite) logoWhite.classList.remove('hidden');
    if (logoDark) logoDark.classList.add('hidden');
    if (legacyLogo && !logoWhite && !logoDark) legacyLogo.src = `${ROOT}assets/images/logo-white.png`;

    const brandName = document.querySelector('.header-brand-name');
    const brandDesc = document.querySelector('.header-brand-desc');
    if (brandName) {
      brandName.classList.add('text-white');
      brandName.classList.remove('text-navy');
    }
    if (brandDesc) {
      brandDesc.classList.add('text-slate-300');
      brandDesc.classList.remove('text-ink/65');
    }

    if (mobileToggleIcon) {
      mobileToggleIcon.classList.add('text-white');
      mobileToggleIcon.classList.remove('text-navy');
    }
    if (searchToggleBtn) {
      searchToggleBtn.classList.add('bg-white/10', 'hover:bg-white/20', 'text-white');
      searchToggleBtn.classList.remove('bg-slate-100', 'hover:bg-slate-200', 'text-navy');
    }
    if (searchToggleIcon) {
      searchToggleIcon.classList.add('text-white');
      searchToggleIcon.classList.remove('text-navy');
    }
    menuLinks.forEach(link => {
      link.classList.add('text-white/90', 'hover:text-white');
      link.classList.remove('text-ink', 'hover:text-ocean');
    });
  };

  // Mark active navigation link
  menuLinks.forEach(link => {
    if (link.dataset.nav === SECTION) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('font-bold', 'text-ocean', 'active-nav-link');
    }
  });

  if (HEADER_MODE === 'solid') {
    setHeaderSolid();
    return;
  }

  const handleScroll = () => {
    if (window.scrollY > 40) {
      setHeaderSolid();
    } else {
      setHeaderTransparent();
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================================
   MODULE 1B: DESKTOP NAV DROPDOWNS & KEYBOARD ACCESSIBILITY
   ========================================================================== */
function initDropdowns() {
  const dropdownWrappers = document.querySelectorAll('.group\\/drop');
  dropdownWrappers.forEach(wrapper => {
    const toggle = wrapper.querySelector('a[aria-haspopup="true"]');
    const menu = wrapper.querySelector('.dropdown-menu-panel');
    if (!toggle || !menu) return;

    const openMenu = () => {
      menu.classList.remove('is-closed');
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = () => {
      menu.classList.remove('is-open');
      menu.classList.add('is-closed');
      toggle.setAttribute('aria-expanded', 'false');
    };

    wrapper.addEventListener('mouseenter', () => {
      menu.classList.remove('is-closed');
    });

    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
        const firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
      }
    });

    menu.addEventListener('keydown', (e) => {
      const items = Array.from(menu.querySelectorAll('a'));
      const currentIndex = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % items.length;
        items[nextIndex].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        items[prevIndex].focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        toggle.focus();
      }
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) {
        closeMenu();
      }
    });
  });
}

/* ==========================================================================
   MODULE 2: MOBILE DRAWER MENU (SLIDES IN FROM LEFT)
   Left slide-in drawer, backdrop blur, focus management, body scroll locking
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-backdrop');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.remove('-translate-x-full');
    drawer.classList.add('translate-x-0', 'is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) {
      backdrop.classList.add('is-open', 'opacity-100', 'pointer-events-auto');
      backdrop.classList.remove('opacity-0', 'pointer-events-none');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('translate-x-0', 'is-open');
    drawer.classList.add('-translate-x-full');
    drawer.setAttribute('aria-hidden', 'true');
    if (backdrop) {
      backdrop.classList.remove('is-open', 'opacity-100', 'pointer-events-auto');
      backdrop.classList.add('opacity-0', 'pointer-events-none');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

    // Mobile Accordions for Submenu Items
  const accordions = drawer.querySelectorAll('.mobile-accordion');
  accordions.forEach(acc => {
    const accBtn = acc.querySelector('.mobile-accordion-toggle');
    const accContent = acc.querySelector('.mobile-accordion-content');
    const accIcon = acc.querySelector('.mobile-accordion-icon');
    if (accBtn && accContent) {
      accBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = !accContent.classList.contains('hidden');
        if (isOpen) {
          accContent.classList.add('hidden');
          accBtn.setAttribute('aria-expanded', 'false');
          if (accIcon) accIcon.classList.remove('rotate-180');
        } else {
          accContent.classList.remove('hidden');
          accBtn.setAttribute('aria-expanded', 'true');
          if (accIcon) accIcon.classList.add('rotate-180');
        }
      });
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // ESC key to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   MODULE 2B: HEADER SEARCH MODAL & QUICK TAGS
   Opens interactive search dialog, filters products or jumps smoothly to #san-pham
   ========================================================================== */
function initHeaderSearch() {
  const searchToggle = document.getElementById('header-search-toggle');
  const searchModal = document.getElementById('search-modal');
  const searchClose = document.getElementById('search-modal-close');
  const searchInput = document.getElementById('header-search-input');
  const quickTags = document.querySelectorAll('.search-tag-btn');
  const productCards = document.querySelectorAll('#products-grid .product-card-modern');

  if (!searchToggle || !searchModal) return;

  const openSearch = () => {
    searchModal.classList.add('is-open', 'opacity-100', 'pointer-events-auto');
    searchModal.classList.remove('opacity-0', 'pointer-events-none');
    searchModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      if (searchInput) searchInput.focus();
    }, 120);
  };

  const closeSearch = () => {
    searchModal.classList.remove('is-open', 'opacity-100', 'pointer-events-auto');
    searchModal.classList.add('opacity-0', 'pointer-events-none');
    searchModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  searchToggle.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);

  // Close when clicking outside box
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) {
      closeSearch();
    }
  });

  // ESC key to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchModal.classList.contains('is-open')) {
      closeSearch();
    }
  });

    // Perform search & filter or redirect
  const executeSearch = (searchTerm) => {
    const term = searchTerm.trim().toLowerCase();
    closeSearch();

    const targetSection = document.getElementById('san-pham');
    const hasProductCards = productCards.length > 0;

    if (!hasProductCards) {
      // On subpages without product grid, redirect to catalog page
      window.location.href = `${ROOT}san-pham/?q=${encodeURIComponent(searchTerm.trim())}`;
      return;
    }

    // Scroll to products section if present
    if (targetSection) {
      const headerH = 70;
      const topOffset = targetSection.getBoundingClientRect().top + window.pageYOffset - headerH;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }

    if (!term) return;

    let matchCount = 0;
    productCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(term)) {
        card.style.display = '';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
        card.classList.add('ring-2', 'ring-ocean');
        setTimeout(() => card.classList.remove('ring-2', 'ring-ocean'), 2500);
        matchCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (window.showToast) {
      window.showToast(`Tìm thấy ${matchCount} sản phẩm phù hợp với "${searchTerm}"`);
    }

    // Reset after 8 seconds
    setTimeout(() => {
      productCards.forEach(card => {
        card.style.display = '';
        card.style.opacity = '1';
      });
    }, 8000);
  };

  // Auto-filter if 'q' parameter is present in URL
  const urlParams = new URLSearchParams(window.location.search);
  const qParam = urlParams.get('q') || urlParams.get('search');
  if (qParam && productCards.length) {
    if (searchInput) searchInput.value = qParam;
    setTimeout(() => executeSearch(qParam), 300);
  }

  // Quick tag buttons
  quickTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const searchWord = tag.getAttribute('data-search') || tag.textContent.trim();
      executeSearch(searchWord);
    });
  });

  // Enter key on input
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeSearch(searchInput.value);
      }
    });
  }
}

/* ==========================================================================
   MODULE 3: SCROLLSPY
   Highlights currently active navigation item corresponding to section in view
   ========================================================================== */
function initScrollSpy() {
  if (PAGE !== 'home') return;
  const sections = document.querySelectorAll('section[id], header[id]');
  const desktopLinks = document.querySelectorAll('.desktop-nav-link');

  if (!sections.length || !desktopLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        desktopLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('font-bold', 'text-ocean');
            link.classList.add('active-nav-link');
          } else {
            link.classList.remove('font-bold', 'text-ocean');
            link.classList.remove('active-nav-link');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));
}

/* ==========================================================================
   MODULE 4: SMOOTH SCROLL ANCHORS
   Compensates for fixed header height smoothly
   ========================================================================== */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const header = document.getElementById('main-header');
        const headerOffset = header ? header.offsetHeight + 16 : (window.innerWidth >= 1280 ? 80 : 64);
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Set focus for accessibility without jump
        targetEl.setAttribute('tabindex', '-1');
        targetEl.focus({ preventScroll: true });
      }
    });
  });
}

/* ==========================================================================
   MODULE 5: SCROLL REVEAL (IntersectionObserver)
   Triggers subtle fade-up transitions with staggered delays
   ========================================================================== */
function initReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = document.querySelectorAll('[data-reveal]');

  if (prefersReduced) {
    revealElements.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.getAttribute('data-reveal-delay');
        if (delay) {
          el.style.setProperty('--reveal-delay', `${delay}ms`);
        }
        el.classList.add('is-revealed');
        obs.unobserve(el);
      }
    });
  }, {
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   MODULE 6: AIRFLOW LINE ("DÒNG GIÓ" - SIGNATURE ELEMENT 1)
   Snakes from "Giới thiệu" to "Vì sao chọn chúng tôi", passes through
   "Năng lực" and "Thi công" (activating timeline steps), with glowing head dot.
   ========================================================================== */
function initAirflowLine() {
  const flowContainer = document.getElementById('airflow-zone');
  const path = document.getElementById('airflow-path');
  const headDot = document.getElementById('airflow-head-dot');
  const timelineNodes = document.querySelectorAll('.pipeline-station');

  if (!flowContainer || !path || !headDot) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let pathLength = 0;
  let isTicking = false;

  // Build the dynamic responsive SVG path coordinates
  const updatePathGeometry = () => {
    const w = flowContainer.offsetWidth;
    const h = flowContainer.offsetHeight;

    if (h < 500) return;

    // Mobile layout: straighter, anchored to left 16px, thinner stroke
    if (w < 768) {
      const leftX = 16;
      path.style.strokeWidth = '2px';
      const d = `M ${leftX},40 
                 C ${leftX + 18},${h * 0.15} ${leftX - 6},${h * 0.3} ${leftX + 14},${h * 0.45} 
                 C ${leftX + 20},${h * 0.6} ${leftX - 4},${h * 0.75} ${leftX + 16},${h * 0.9} 
                 L ${leftX + 8},${h - 40}`;
      path.setAttribute('d', d);
    } else {
      // Desktop: Elegant S-curves that flow through key content anchors
      path.style.strokeWidth = '3px';
      const startX = w * 0.25;
      const mid1X = w * 0.85;
      const mid2X = w * 0.15;
      const mid3X = w * 0.78;
      const endX = w * 0.50;

      const d = `M ${startX},50 
                 C ${w * 0.6},${h * 0.12} ${mid1X},${h * 0.18} ${w * 0.68},${h * 0.28}
                 C ${w * 0.4},${h * 0.38} ${mid2X},${h * 0.45} ${w * 0.35},${h * 0.56}
                 C ${w * 0.75},${h * 0.68} ${mid3X},${h * 0.78} ${w * 0.65},${h * 0.88}
                 C ${w * 0.55},${h * 0.94} ${endX + 30},${h * 0.97} ${endX},${h - 60}`;
      path.setAttribute('d', d);
    }

    pathLength = path.getTotalLength();
    path.style.strokeDasharray = `${pathLength} ${pathLength}`;
    path.style.strokeDashoffset = prefersReduced ? '0' : `${pathLength}`;
  };

  // Update line progress and head position based on viewport scroll
  const onScroll = () => {
    if (prefersReduced) return;

    const rect = flowContainer.getBoundingClientRect();
    const windowH = window.innerHeight;

    // Calculate progression inside airflow-zone
    const totalScrollable = rect.height + windowH * 0.5;
    const currentProgress = windowH * 0.6 - rect.top;
    let fraction = currentProgress / totalScrollable;
    fraction = Math.max(0, Math.min(1, fraction));

    const drawLength = fraction * pathLength;
    path.style.strokeDashoffset = `${pathLength - drawLength}`;

    // Position glowing head dot
    if (drawLength > 0 && drawLength <= pathLength) {
      const point = path.getPointAtLength(drawLength);
      headDot.setAttribute('cx', point.x);
      headDot.setAttribute('cy', point.y);
      headDot.style.opacity = '1';
    } else {
      headDot.style.opacity = fraction > 0 ? '1' : '0';
    }

    // Activate timeline nodes when scroll reaches their vertical offset
    timelineNodes.forEach((node) => {
      const nodeRect = node.getBoundingClientRect();
      if (nodeRect.top < windowH * 0.65) {
        node.classList.add('is-active');
      } else {
        node.classList.remove('is-active');
      }
    });

    isTicking = false;
  };

  const requestTick = () => {
    if (!isTicking) {
      requestAnimationFrame(onScroll);
      isTicking = true;
    }
  };

  window.addEventListener('scroll', requestTick, { passive: true });

  // Debounced resize handler (150ms)
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      updatePathGeometry();
      onScroll();
    }, 150);
  });

  // Initial geometry calculation after DOM paint
  setTimeout(() => {
    updatePathGeometry();
    onScroll();
  }, 100);
}

/* ==========================================================================
   MODULE 7: PRODUCT FILTERING
   Filters the 9 blueprint cards smoothly by category with fade animations
   ========================================================================== */
function initProductFilter() {
  const filterBtns = document.querySelectorAll('.product-filter-btn');
  const productCards = document.querySelectorAll('#products-grid .product-card-modern, #products-grid .blueprint-card');

  if (!filterBtns.length || !productCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');

      // Update button styles
      filterBtns.forEach(b => {
        b.classList.remove('bg-ocean', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-ink', 'border-slate-200');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('bg-ocean', 'text-white', 'shadow-md');
      btn.classList.remove('bg-white', 'text-ink', 'border-slate-200');
      btn.setAttribute('aria-selected', 'true');

      // Filter product cards with smooth transition
      productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const shouldShow = (category === 'all' || cardCategory === category);

        if (shouldShow) {
          card.style.display = '';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px) scale(0.96)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* ==========================================================================
   MODULE: PROJECT INDEX INTERACTIVE SHOWCASE (5 DỊCH VỤ)
   Motion Brew inspired editorial layout: gliding highlight, 3D tilt, auto-cycle
   ========================================================================== */
function initProjectIndex() {
  const indexContainer = document.getElementById('service-project-index');
  if (!indexContainer) return;

  const rows = indexContainer.querySelectorAll('.service-index-row');
  const glidingPill = document.getElementById('service-gliding-pill');
  const showcasePanel = document.getElementById('service-showcase-panel');
  const visualLayers = indexContainer.querySelectorAll('.service-visual-layer');
  const showcaseTag = document.getElementById('showcase-tag');
  const showcaseCounter = document.getElementById('showcase-counter');
  const showcaseTitle = document.getElementById('showcase-title');
  const showcaseDesc = document.getElementById('showcase-desc');
  const showcaseCtaBtn = document.getElementById('showcase-cta-btn');

  if (!rows.length) return;

  const SERVICES_DATA = [
    {
      num: "01",
      tag: "ĐIỀU HÒA TRUNG TÂM",
      heading: "Hệ thống điều hòa trung tâm VRV / VRF & Chiller",
      desc: "Thi công trọn gói đường ống gió cấp lạnh, hồi trần, tiêu âm giảm ồn và bọc bảo ôn chống đọng sương hoàn hảo cho các công trình yêu cầu thẩm mỹ và độ lạnh sâu.",
      productQuote: "Thi công: Điều hòa trung tâm VRV/VRF"
    },
    {
      num: "02",
      tag: "THÔNG GIÓ NHÀ XƯỞNG",
      heading: "Hệ thống thông gió & Hút khí nóng nhà xưởng",
      desc: "Cấp khí tươi áp suất dương lọc sạch bụi, kết hợp quạt hút khí nóng cưỡng bức trên mái giúp giảm nhiệt độ nhà xưởng từ 3 - 5°C, tạo môi trường làm việc thông thoáng.",
      productQuote: "Thi công: Thông gió nhà xưởng"
    },
    {
      num: "03",
      tag: "TIÊU CHUẨN PCCC",
      heading: "Ống gió chống cháy EI & Tạo áp buồng thang",
      desc: "Gia công và lắp đặt ống gió bọc thạch cao / sơn chống cháy EI 30 - EI 120, van chặn lửa cầu chì FD và hệ thống quạt tạo áp cầu thang bộ thoát hiểm được kiểm định chặt chẽ.",
      productQuote: "Thi công: Ống gió chống cháy EI"
    },
    {
      num: "04",
      tag: "KHO LẠNH & THỦY SẢN",
      heading: "Hệ thống ống gió kho lạnh & Chế biến thủy hải sản",
      desc: "Thi công ống gió Inox 304 và tôn mạ kẽm bọc cách nhiệt bảo ôn PE Foam kín khít, chịu môi trường độ ẩm cao và kháng ăn mòn muối mặn đặc thù tại các tỉnh ven biển miền Tây.",
      productQuote: "Thi công: Kho lạnh & Thủy sản"
    },
    {
      num: "05",
      tag: "BẢO TRÌ & CÂN CHỈNH",
      heading: "Cải tạo, xử lý rò rỉ & Cân chỉnh lưu lượng gió (TAB)",
      desc: "Kiểm tra rò rỉ áp suất bằng máy đo chuyên dụng, thay thế đoạn ống mục gỉ, chỉnh góc van VCD để cân bằng lưu lượng khí đồng đều tại tất cả các cửa gió của công trình.",
      productQuote: "Thi công: Cải tạo & Bảo trì hệ thống"
    }
  ];

  const count = rows.length;
  let currentIndex = 0;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Move Gliding Pill to active row
  const updateGlidingPill = (btn) => {
    if (!glidingPill || !btn) return;
    glidingPill.style.transform = `translateY(${btn.offsetTop}px)`;
    glidingPill.style.height = `${btn.offsetHeight}px`;
    glidingPill.style.opacity = '1';
  };

  // Set Active Service
  const setActiveService = (index) => {
    if (index < 0 || index >= count) return;
    currentIndex = index;

    // 1. Update row classes
    rows.forEach((row, idx) => {
      const isActive = idx === index;
      row.classList.toggle('is-active', isActive);
      row.setAttribute('aria-selected', isActive ? 'true' : 'false');

      const num = row.querySelector('.service-num');
      const title = row.querySelector('.service-title');
      const progressLine = row.querySelector('.service-progress-line');
      const progressFill = row.querySelector('.service-progress-fill');

      if (isActive) {
        updateGlidingPill(row);
        if (num) {
          num.classList.remove('text-ink/40');
          num.classList.add('text-ocean');
        }
        if (title) {
          title.classList.remove('text-navy/80');
          title.classList.add('text-navy');
        }
        if (progressLine) progressLine.classList.remove('opacity-0');
        if (progressFill) progressFill.style.width = '100%';
      } else {
        if (num) {
          num.classList.add('text-ink/40');
          num.classList.remove('text-ocean');
        }
        if (title) {
          title.classList.add('text-navy/80');
          title.classList.remove('text-navy');
        }
        if (progressLine) progressLine.classList.add('opacity-0');
        if (progressFill) progressFill.style.width = '0%';
      }
    });

    // 2. Update visual layers
    visualLayers.forEach((layer, idx) => {
      if (idx === index) {
        layer.classList.add('is-active');
        layer.classList.remove('opacity-0', 'scale-105', 'pointer-events-none');
        layer.classList.add('opacity-100', 'scale-100');
      } else {
        layer.classList.remove('is-active', 'opacity-100', 'scale-100');
        layer.classList.add('opacity-0', 'scale-105', 'pointer-events-none');
      }
    });

    // 3. Update Text with subtle kinetic fade
    const data = SERVICES_DATA[index];
    if (data) {
      if (showcaseTag) {
        showcaseTag.innerHTML = `<span class="w-2 h-2 rounded-full bg-aqua animate-ping"></span>${data.tag}`;
      }
      if (showcaseCounter) {
        showcaseCounter.textContent = `${data.num} / 05`;
      }
      if (showcaseTitle) {
        showcaseTitle.style.opacity = '0';
        showcaseTitle.style.transform = 'translateY(12px)';
        setTimeout(() => {
          showcaseTitle.textContent = data.heading;
          showcaseTitle.style.opacity = '1';
          showcaseTitle.style.transform = 'translateY(0)';
        }, 120);
      }
      if (showcaseDesc) {
        showcaseDesc.style.opacity = '0';
        showcaseDesc.style.transform = 'translateY(12px)';
        setTimeout(() => {
          showcaseDesc.textContent = data.desc;
          showcaseDesc.style.opacity = '1';
          showcaseDesc.style.transform = 'translateY(0)';
        }, 150);
      }
    }
  };

  // ------------------------------------------------------------------
  // SCROLL-PIN: ghim section "Giải pháp thi công" trên desktop, cuộn để chuyển 01 → 05
  // (CSS position: sticky + progress theo scroll, không preventDefault, không khóa body)
  // ------------------------------------------------------------------
  const pinWrap = document.getElementById('thi-cong-pin');
  const pinSec = document.getElementById('thi-cong');
  const pin = { active: false, step: 420, top: 88 };
  let lockUntil = 0;
  let lockTimer = 0;
  const desktopMQ = window.matchMedia('(min-width: 1024px)');
  const headerBottom = () => {
    const h = document.getElementById('main-header');
    return h ? Math.round(h.getBoundingClientRect().bottom) : 0;
  };

  // Tải trước toàn bộ ảnh để không bị khoảng trống khi chuyển
  visualLayers.forEach((layer) => {
    const img = layer.querySelector('img');
    if (img) { img.loading = 'eager'; if (img.decode) img.decode().catch(() => {}); }
  });

  const measurePin = () => {
    if (!pinWrap || !pinSec) return;
    pin.active = false;
    pinSec.classList.remove('is-pinned');
    pinSec.style.top = '';
    pinSec.style.minHeight = '';
    pinWrap.style.height = '';
    if (showcasePanel) { showcasePanel.style.height = ''; showcasePanel.style.minHeight = ''; }
    if (!desktopMQ.matches) return;

    pinSec.classList.add('is-pinned');
    const avail = window.innerHeight - Math.max(headerBottom(), 80);
    const natural = pinSec.offsetHeight;
    if (natural > avail && showcasePanel) {
      const panelH = showcasePanel.offsetHeight - (natural - avail);
      if (panelH < 360) { pinSec.classList.remove('is-pinned'); return; }
      showcasePanel.style.minHeight = '0px';
      showcasePanel.style.height = panelH + 'px';
    }
    if (pinSec.offsetHeight > avail + 1) { pinSec.classList.remove('is-pinned'); showcasePanel.style.height = ''; showcasePanel.style.minHeight = ''; return; }
    pinSec.style.minHeight = avail + 'px';
    pin.step = Math.max(340, Math.min(500, Math.round(window.innerHeight * 0.45)));
    pinWrap.style.height = (pinSec.offsetHeight + count * pin.step) + 'px';
    pin.active = true;
    updatePin(true);
  };

  const updatePin = (force) => {
    if (!pin.active) return;
    const top = headerBottom();
    if (top !== pin.top || force) { pin.top = top; pinSec.style.top = top + 'px'; }
    if (performance.now() < lockUntil) return; // đang cuộn tới giải pháp được bấm
    const y = pin.top - pinWrap.getBoundingClientRect().top;
    const idx = Math.max(0, Math.min(count - 1, Math.floor(y / pin.step)));
    if (idx !== currentIndex) setActiveService(idx);
  };

  const goToService = (idx) => {
    if (!pin.active) { setActiveService(idx); return; }
    const targetY = window.scrollY + pinWrap.getBoundingClientRect().top - pin.top + idx * pin.step + pin.step / 2;
    lockUntil = performance.now() + (prefersReduced ? 120 : 900);
    setActiveService(idx);
    window.scrollTo({ top: Math.round(targetY), behavior: prefersReduced ? 'auto' : 'smooth' });
    clearTimeout(lockTimer);
    lockTimer = setTimeout(() => updatePin(), (prefersReduced ? 150 : 950));
  };

  let pinRaf = 0;
  window.addEventListener('scroll', () => {
    if (!pin.active || pinRaf) return;
    pinRaf = requestAnimationFrame(() => { pinRaf = 0; updatePin(); });
  }, { passive: true });
  let pinResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(pinResizeTimer);
    pinResizeTimer = setTimeout(measurePin, 120);
  });
  window.addEventListener('load', measurePin);
  setTimeout(measurePin, 200);

  // Bind row events (hover/focus chỉ đổi giải pháp khi KHÔNG ghim, tránh giằng co với cuộn)
  rows.forEach((row, idx) => {
    row.addEventListener('pointerenter', (e) => {
      if (!pin.active && e.pointerType === 'mouse') setActiveService(idx);
    });
    row.addEventListener('click', () => {
      goToService(idx);
    });
    row.addEventListener('focus', () => {
      if (!pin.active) setActiveService(idx);
    });
  });

  // 3D Micro-Tilt Parallax on Showcase Panel
  if (showcasePanel && !prefersReduced) {
    let tiltTicking = false;

    showcasePanel.addEventListener('pointermove', (e) => {
      if (tiltTicking) return;
      tiltTicking = true;
      requestAnimationFrame(() => {
        const rect = showcasePanel.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        const tiltX = -y * 3;
        const tiltY = x * 3;
        showcasePanel.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
        tiltTicking = false;
      });
    });

    showcasePanel.addEventListener('pointerleave', () => {
      showcasePanel.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  }

  // CTA button click: smooth scroll & prefill quote form
  if (showcaseCtaBtn) {
    showcaseCtaBtn.addEventListener('click', () => {
      const data = SERVICES_DATA[currentIndex];
      if (window.prefillQuote) {
        window.prefillQuote({ product: data ? data.productQuote : 'Thi công trọn gói' });
      } else {
        const target = document.getElementById('bao-gia');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Đã tắt tự động chuyển giải pháp theo thời gian (chuyển bằng cuộn trang hoặc nhấn chọn)

  // Keyboard Navigation: Up/Down arrow keys
  indexContainer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (currentIndex + 1) % count;
      goToService(next);
      rows[next]?.focus({ preventScroll: true });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (currentIndex - 1 + count) % count;
      goToService(prev);
      rows[prev]?.focus({ preventScroll: true });
    }
  });

  // Reposition Gliding Pill on window resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const activeRow = rows[currentIndex];
      if (activeRow) updateGlidingPill(activeRow);
    }, 100);
  });

  // Initial positioning
  setTimeout(() => {
    const firstRow = rows[0];
    if (firstRow) updateGlidingPill(firstRow);
  }, 150);
}

/* ==========================================================================
   MODULE 8: MOBILE CAROUSEL CONTROLLER
   Scroll-snap pagination dots for product list & project showcase on mobile
   ========================================================================== */
function initCarousels() {
  const carousels = document.querySelectorAll('[data-carousel]');

  carousels.forEach(carousel => {
    const dotsContainer = document.querySelector(carousel.getAttribute('data-dots-target'));
    if (!dotsContainer) return;

    const cardNodes = carousel.querySelectorAll('.carousel-card');
    const items = cardNodes.length ? Array.from(cardNodes) : Array.from(carousel.children);
    if (!items.length) return;

    dotsContainer.innerHTML = '';
    let currentIdx = 0;

    const getStepWidth = () => {
      if (items.length > 1) {
        const diff = items[1].offsetLeft - items[0].offsetLeft;
        if (diff > 0) return diff;
      }
      return items[0] ? items[0].offsetWidth + 16 : 280;
    };

    const setActiveDot = (activeIdx) => {
      currentIdx = Math.max(0, Math.min(items.length - 1, activeIdx));
      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === currentIdx);
      });
    };

    const goToSlide = (idx) => {
      const targetItem = items[idx];
      if (!targetItem) return;
      carousel.scrollTo({
        left: targetItem.offsetLeft - carousel.offsetLeft,
        behavior: 'smooth'
      });
      setActiveDot(idx);
    };

    // Create pagination dots
    items.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot ${idx === 0 ? 'is-active' : ''}`;
      dot.setAttribute('aria-label', `Xem mục ${idx + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(idx);
        restartAutoplay();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    // Update active dot on scroll
    carousel.addEventListener('scroll', () => {
      const stepWidth = getStepWidth();
      if (stepWidth <= 0) return;
      const activeIdx = Math.round(carousel.scrollLeft / stepWidth);
      setActiveDot(activeIdx);
    }, { passive: true });

    // Optional autoplay (e.g. data-autoplay="3000")
    const autoplayMs = parseInt(carousel.getAttribute('data-autoplay'), 10);
    let autoplayTimer = null;
    let isPaused = false;

    const startAutoplay = () => {
      if (!autoplayMs || autoplayMs <= 0 || items.length <= 1) return;
      clearInterval(autoplayTimer);
      autoplayTimer = setInterval(() => {
        if (isPaused || document.hidden) return;
        // Only auto-advance when carousel is horizontally scrollable (e.g. mobile view)
        if (carousel.scrollWidth <= carousel.clientWidth + 4) return;
        const nextIdx = (currentIdx + 1) % items.length;
        goToSlide(nextIdx);
      }, autoplayMs);
    };

    const restartAutoplay = () => {
      clearInterval(autoplayTimer);
      startAutoplay();
    };

    carousel.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
    carousel.addEventListener('touchend', () => { isPaused = false; restartAutoplay(); }, { passive: true });
    carousel.addEventListener('mouseenter', () => { isPaused = true; });
    carousel.addEventListener('mouseleave', () => { isPaused = false; });

    startAutoplay();
  });
}

/* ==========================================================================
   MODULE 9: NUMERICAL STAT COUNTERS
   Animates numeric values (e.g. 5+ provinces); respects placeholders ('--')
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const targetValue = parseInt(counter.getAttribute('data-target'), 10);

        // If target is not numeric (e.g. placeholder '--'), skip
        if (isNaN(targetValue)) {
          obs.unobserve(counter);
          return;
        }

        const duration = 1600; // ms
        const startTime = performance.now();

        const updateCount = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out expo
          const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          const current = Math.floor(easeOut * targetValue);

          counter.textContent = current.toLocaleString('vi-VN') + (counter.getAttribute('data-suffix') || '');

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            counter.textContent = targetValue.toLocaleString('vi-VN') + (counter.getAttribute('data-suffix') || '');
          }
        };

        requestAnimationFrame(updateCount);
        obs.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ==========================================================================
   MODULE 10: INTERACTIVE WESTERN REGION MAP (SIGNATURE ELEMENT 4)
   Stylized network map connecting Central An Giang to provincial hubs
   ========================================================================== */
function initRegionMap() {
  const nodes = document.querySelectorAll('.map-province-node');
  const panel = document.getElementById('map-info-panel');
  const panelTitle = document.getElementById('map-panel-title');
  const panelStatus = document.getElementById('map-panel-status');
  const panelNote = document.getElementById('map-panel-note');
  const panelQuoteBtn = document.getElementById('map-panel-quote-btn');

  if (!nodes.length || !panel) return;

  const provinceData = {
    'An Giang': {
      title: 'Vùng Tây Nam Bộ (Xưởng Sản Xuất Trung Tâm An Giang)',
      status: 'Xưởng sản xuất trung tâm Phúc Thịnh KG',
      note: 'Trung tâm gia công cơ khí & phân phối ống gió trực tiếp cho toàn vùng: An Giang, Kiên Giang, Rạch Giá, Hà Tiên và Phú Quốc.',
      prefill: 'An Giang'
    },
    'Rạch Giá': {
      title: 'TP. Rạch Giá – Kiên Lương (Vùng Tây Nam Bộ)',
      status: 'Hạ tầng kết nối trực tiếp từ xưởng An Giang',
      note: 'Tuyến vận chuyển Quốc lộ 80 & cao tốc thông suốt. Cung cấp nhanh ống gió cho nhà hàng, khách sạn, nhà xưởng ven biển và KCN.',
      prefill: 'An Giang'
    },
    'Phú Quốc': {
      title: 'Đảo Phú Quốc (Vùng Tây Nam Bộ)',
      status: 'Vận chuyển hỏa tốc bằng tàu cao tốc & phà biển',
      note: 'Đóng gói kiện hàng chuyên dụng chống va đập bốc dỡ tàu biển. Cung ứng ống gió Inox 304, tôn mạ kẽm cho resort & khách sạn ven biển.',
      prefill: 'An Giang'
    },
    'Cần Thơ': {
      title: 'Cụm Đô Thị Trung Tâm (Cần Thơ – Hậu Giang – Sóc Trăng)',
      status: 'Đầu mối Logistics công nghiệp trung tâm Miền Tây',
      note: 'Tuyến Quốc lộ 91 thông suốt, giao hàng trong 2–3 giờ. Đội ngũ kỹ sư cơ động sẵn sàng khảo sát thực tế tại mọi công trình.',
      prefill: 'Cần Thơ'
    },
    'Đồng Tháp': {
      title: 'Cụm Cửa Ngõ Bắc Sông Tiền (Đồng Tháp – Tiền Giang – Long An)',
      status: 'Kết nối liên hoàn qua cầu Cao Lãnh & Vàm Cống',
      note: 'Vận chuyển nhanh chóng đến Sa Đéc, Cao Lãnh, Mỹ Tho, Tân An. Phù hợp cho nhà máy chế biến nông thủy sản, thực phẩm & kho lạnh.',
      prefill: 'Đồng Tháp'
    },
    'Vĩnh Long': {
      title: 'Cụm Vùng Giữa Hai Sông (Vĩnh Long – Bến Tre – Trà Vinh)',
      status: 'Cung cấp ống gió công nghiệp & dân dụng',
      note: 'Phục vụ các khu công nghiệp Hòa Phú, Bình Minh, KCN Cổ Chiên và các dự án bệnh viện, trung tâm thương mại cao tầng.',
      prefill: 'Vĩnh Long'
    },
    'Cà Mau': {
      title: 'Cụm Bán Đảo Cực Nam (Cà Mau – Bạc Liêu)',
      status: 'Tuyến xe tải lớn chở hàng tận chân công trình',
      note: 'Chuyên dụng ống gió bảo ôn chống đọng sương, kháng ẩm mặn chuyên biệt cho nhà máy thủy hải sản, kho lạnh & cụm năng lượng tái tạo.',
      prefill: 'Cà Mau'
    }
  };

  const selectProvince = (provName) => {
    const data = provinceData[provName];
    if (!data) return;

    // Highlight node
    nodes.forEach(n => {
      if (n.getAttribute('data-province') === provName) {
        n.classList.add('is-active');
        n.setAttribute('aria-pressed', 'true');
      } else {
        n.classList.remove('is-active');
        n.setAttribute('aria-pressed', 'false');
      }
    });

    // Highlight cluster shape
    document.querySelectorAll('.map-cluster-shape').forEach(c => {
      if (c.getAttribute('data-province') === provName) {
        c.classList.add('is-active-cluster');
      } else {
        c.classList.remove('is-active-cluster');
      }
    });

    // Update panel
    if (panelTitle) panelTitle.textContent = data.title;
    if (panelStatus) panelStatus.textContent = data.status;
    if (panelNote) panelNote.textContent = data.note;
    if (panelQuoteBtn) {
      panelQuoteBtn.textContent = `Báo giá cho công trình tại ${provName}`;
      panelQuoteBtn.onclick = () => {
        window.prefillQuote({ province: data.prefill });
      };
    }

    panel.classList.add('ring-2', 'ring-ocean/30');
    setTimeout(() => panel.classList.remove('ring-2', 'ring-ocean/30'), 500);
  };

  nodes.forEach(node => {
    const prov = node.getAttribute('data-province');
    // Support click, hover (mouseenter), and keyboard
    node.addEventListener('click', () => selectProvince(prov));
    node.addEventListener('mouseenter', () => selectProvince(prov));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectProvince(prov);
      }
    });
  });

  // Support interactive click/hover on cluster polygons
  document.querySelectorAll('.map-cluster-shape').forEach(shape => {
    const prov = shape.getAttribute('data-province');
    if (!prov) return;
    shape.addEventListener('click', () => selectProvince(prov));
    shape.addEventListener('mouseenter', () => selectProvince(prov));
    shape.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectProvince(prov);
      }
    });
  });

  const hub = document.querySelector('.map-central-hub');
  if (hub) {
    hub.addEventListener('click', () => selectProvince('An Giang'));
    hub.addEventListener('mouseenter', () => selectProvince('An Giang'));
    hub.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectProvince('An Giang');
      }
    });
  }
}

// Expose Global Prefill API
window.prefillQuote = function({ product, service, province, fromProvinceTrigger } = {}) {
  // 1. Build lookup tables dynamically from SITE
  const productMap = {};
  const productReverseMap = {};
  (SITE.products || []).forEach(p => {
    productMap[p.slug.toLowerCase()] = p.name;
    productReverseMap[p.name.toLowerCase()] = p.slug;
  });

  const serviceMap = {};
  const serviceReverseMap = {};
  (SITE.services || []).forEach(s => {
    serviceMap[s.slug.toLowerCase()] = s.name;
    serviceReverseMap[s.name.toLowerCase()] = s.slug;
  });

  const provinceSlugMap = SITE.provinceSlugs || {};
  const provinceReverseMap = {};
  Object.entries(provinceSlugMap).forEach(([slug, val]) => {
    provinceReverseMap[slug.toLowerCase()] = val;
    provinceReverseMap[val.toLowerCase()] = slug;
  });

  // Resolve Product
  let resolvedProductName = '';
  let resolvedProductSlug = '';
  if (product) {
    const rawP = String(product).trim();
    const lowerP = rawP.toLowerCase();
    if (productMap[lowerP]) {
      resolvedProductName = productMap[lowerP];
      resolvedProductSlug = lowerP;
    } else if (productReverseMap[lowerP]) {
      resolvedProductName = rawP;
      resolvedProductSlug = productReverseMap[lowerP];
    } else {
      const foundEntry = Object.entries(productMap).find(([k, v]) => v.toLowerCase().includes(lowerP) || lowerP.includes(k));
      if (foundEntry) {
        resolvedProductName = foundEntry[1];
        resolvedProductSlug = foundEntry[0];
      } else {
        resolvedProductName = rawP;
        resolvedProductSlug = '';
      }
    }
  }

  // Resolve Service
  let resolvedServiceName = '';
  let resolvedServiceSlug = '';
  if (service) {
    const rawS = String(service).trim();
    const lowerS = rawS.toLowerCase();
    if (serviceMap[lowerS]) {
      resolvedServiceName = serviceMap[lowerS];
      resolvedServiceSlug = lowerS;
    } else if (serviceReverseMap[lowerS]) {
      resolvedServiceName = rawS;
      resolvedServiceSlug = serviceReverseMap[lowerS];
    } else {
      const foundEntry = Object.entries(serviceMap).find(([k, v]) => v.toLowerCase().includes(lowerS) || lowerS.includes(k));
      if (foundEntry) {
        resolvedServiceName = foundEntry[1];
        resolvedServiceSlug = foundEntry[0];
      } else {
        resolvedServiceName = rawS;
        resolvedServiceSlug = '';
      }
    }
  }

  // Resolve Province
  let resolvedProvinceValue = '';
  let resolvedProvinceSlug = '';
  if (province) {
    const rawProv = String(province).trim();
    const lowerProv = rawProv.toLowerCase();
    if (provinceSlugMap[lowerProv]) {
      resolvedProvinceValue = provinceSlugMap[lowerProv];
      resolvedProvinceSlug = lowerProv;
    } else {
      const matchingSlug = Object.keys(provinceSlugMap).find(k => provinceSlugMap[k].toLowerCase() === lowerProv);
      if (matchingSlug) {
        resolvedProvinceValue = provinceSlugMap[matchingSlug];
        resolvedProvinceSlug = matchingSlug;
      } else {
        resolvedProvinceValue = rawProv;
        resolvedProvinceSlug = lowerProv.replace(/\s+/g, '-');
      }
    }
  }

  const chosenName = resolvedProductName || resolvedServiceName;
  const form = document.getElementById('quick-quote-form');
  const quoteSection = document.getElementById('bao-gia');

  if (!form || !quoteSection) {
    // Subpage -> Redirect to contact page using clean slugs
    const params = new URLSearchParams();
    if (resolvedProductSlug) {
      params.set('sp', resolvedProductSlug);
    } else if (resolvedProductName) {
      params.set('sp', resolvedProductName);
    }

    if (resolvedServiceSlug) {
      params.set('dv', resolvedServiceSlug);
    } else if (resolvedServiceName) {
      params.set('dv', resolvedServiceName);
    }

    if (resolvedProvinceSlug) {
      params.set('tinh', resolvedProvinceSlug);
    } else if (resolvedProvinceValue) {
      params.set('tinh', resolvedProvinceValue);
    }

    const query = params.toString() ? '?' + params.toString() : '';
    window.location.href = `${ROOT}lien-he/${query}#bao-gia`;
    return;
  }

  const successState = document.getElementById('quote-success-state');
  const btnReset = document.getElementById('btn-reset-quote');
  const volumeInput = document.getElementById('quote-volume');
  const provinceSelect = document.getElementById('quote-province');

  // If in success state, reset first
  if (successState && !successState.classList.contains('hidden')) {
    if (btnReset) btnReset.click();
  }

  // Prefill product or service name directly into Volume/Product input
  if (chosenName && volumeInput) {
    volumeInput.value = chosenName;
  }

  // Select matching province if supplied
  let selectedProvinceDisplayText = '';
  if (resolvedProvinceValue && provinceSelect) {
    for (let i = 0; i < provinceSelect.options.length; i++) {
      const opt = provinceSelect.options[i];
      if (opt.value.toLowerCase() === resolvedProvinceValue.toLowerCase() ||
          opt.text.toLowerCase().includes(resolvedProvinceValue.toLowerCase())) {
        provinceSelect.selectedIndex = i;
        selectedProvinceDisplayText = opt.text;
        break;
      }
    }
  }

  // Smooth scroll to quote section with header offset clearance
  const header = document.getElementById('main-header');
  const headerOffset = header ? header.offsetHeight + 16 : (window.innerWidth >= 1280 ? 80 : 64);
  const elementPosition = quoteSection.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });

  // Toast feedback
  if (fromProvinceTrigger) {
    const dispName = selectedProvinceDisplayText ? selectedProvinceDisplayText.split(' (')[0] : resolvedProvinceValue;
    showToast(`Đã chọn khu vực ${dispName} trong form báo giá`);
  } else if (chosenName) {
    showToast(`Đã tự động chọn "${chosenName}" vào biểu mẫu báo giá!`);
  } else if (resolvedProvinceValue) {
    const dispName = selectedProvinceDisplayText ? selectedProvinceDisplayText.split(' (')[0] : resolvedProvinceValue;
    showToast(`Đã chọn khu vực ${dispName} trong form báo giá`);
  }
};

/* ==========================================================================
   MODULE 10D: QUOTE TRIGGERS (DATA ATTRIBUTE DELEGATION)
   Delegated click handler for [data-quote-product], [data-quote-service], [data-quote-province]
   ========================================================================== */
function initQuoteTriggers() {
  document.addEventListener('click', (e) => {
    const productBtn = e.target.closest('[data-quote-product]');
    if (productBtn) {
      e.preventDefault();
      const slug = productBtn.getAttribute('data-quote-product');
      window.prefillQuote({ product: slug });
      return;
    }

    const serviceBtn = e.target.closest('[data-quote-service]');
    if (serviceBtn) {
      e.preventDefault();
      const slug = serviceBtn.getAttribute('data-quote-service');
      window.prefillQuote({ service: slug });
      return;
    }

    const provinceBtn = e.target.closest('[data-quote-province]');
    if (provinceBtn) {
      e.preventDefault();
      const prov = provinceBtn.getAttribute('data-quote-province');
      window.prefillQuote({ province: prov, fromProvinceTrigger: true });
      return;
    }
  });
}

/* ==========================================================================
   MODULE 11: 30-SECOND QUICK QUOTE FORM (SIGNATURE ELEMENT 5)
   Multi-step form wizard with progress bar, validation, Zalo copy & submit
   ========================================================================== */
function initQuoteForm() {
  const form = document.getElementById('quick-quote-form');
  if (!form) return;

  const successState = document.getElementById('quote-success-state');
  const btnSendZalo = document.getElementById('btn-send-zalo');
  const btnSubmitDirect = document.getElementById('btn-submit-quote');
  const btnReset = document.getElementById('btn-reset-quote');

  const chips = document.querySelectorAll('.chip-select-btn');
  const provinceSelect = document.getElementById('quote-province');
  const volumeInput = document.getElementById('quote-volume');
  const notesInput = document.getElementById('quote-notes');
  const fileInput = document.getElementById('quote-file');
  const fileNameDisplay = document.getElementById('quote-file-name');
  const nameInput = document.getElementById('quote-name');
  const phoneInput = document.getElementById('quote-phone');
  const companyInput = document.getElementById('quote-company');

  // Toggle selection on product chips
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
      const errorMsg = document.getElementById('step1-error');
      if (errorMsg) errorMsg.style.display = 'none';
    });
  });

  // Display chosen filename
  if (fileInput && fileNameDisplay) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        fileNameDisplay.textContent = `📎 Đã chọn: ${fileInput.files[0].name}`;
        fileNameDisplay.classList.remove('hidden');
      } else {
        fileNameDisplay.classList.add('hidden');
      }
    });
  }

  // Phone Validation helper for Vietnam: 10 digits starting with 0
  const validatePhone = (val) => {
    const clean = val.replace(/\s+/g, '');
    const regex = /^0\d{9}$/;
    return regex.test(clean);
  };

  // Comprehensive Form Validation for Single-Step Form
  const validateForm = () => {
    let isValid = true;
    let firstErrorField = null;

    // Validate Name
    if (nameInput) {
      if (!nameInput.value.trim()) {
        nameInput.classList.add('is-invalid');
        nameInput.setAttribute('aria-invalid', 'true');
        isValid = false;
        if (!firstErrorField) firstErrorField = nameInput;
      } else {
        nameInput.classList.remove('is-invalid');
        nameInput.removeAttribute('aria-invalid');
      }
    }

    // Validate Phone
    if (phoneInput) {
      if (!phoneInput.value.trim() || !validatePhone(phoneInput.value)) {
        phoneInput.classList.add('is-invalid');
        phoneInput.setAttribute('aria-invalid', 'true');
        isValid = false;
        if (!firstErrorField) firstErrorField = phoneInput;
      } else {
        phoneInput.classList.remove('is-invalid');
        phoneInput.removeAttribute('aria-invalid');
      }
    }

    if (firstErrorField) {
      firstErrorField.focus();
    }

    return isValid;
  };

  // Collect form summary
  const getFormData = () => {
    return {
      products: (volumeInput && volumeInput.value.trim()) ? volumeInput.value.trim() : 'Hệ thống ống gió & Phụ kiện HVAC',
      province: provinceSelect ? provinceSelect.value : 'An Giang',
      volume: volumeInput ? volumeInput.value.trim() : '',
      notes: notesInput ? notesInput.value.trim() : '',
      fileName: fileInput && fileInput.files.length > 0 ? fileInput.files[0].name : '',
      name: nameInput ? nameInput.value.trim() : '',
      phone: phoneInput ? phoneInput.value.trim() : '',
      company: companyInput ? companyInput.value.trim() : ''
    };
  };

  // Action 1: Send via Zalo
  if (btnSendZalo) {
    btnSendZalo.addEventListener('click', () => {
      if (!validateForm()) return;

      const data = getFormData();
      const messageText = 
`KÍNH GỬI PHÚC THỊNH KG - YÊU CẦU BÁO GIÁ
------------------------------------
• Sản phẩm cần: ${data.products}
• Tỉnh/Công trình: ${data.province}
• Khối lượng/Kích thước: ${data.volume || 'Theo bản vẽ'}
• Ghi chú: ${data.notes || 'Không'}
${data.fileName ? '• File bản vẽ đính kèm: ' + data.fileName : ''}
• Người liên hệ: ${data.name}
• Số điện thoại: ${data.phone}
------------------------------------
(Yêu cầu gửi từ website phucthinhkg)`;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(messageText).then(() => {
          showToast('Đã sao chép nội dung báo giá! Đang mở Zalo Phúc Thịnh KG...');
        }).catch(() => {
          showToast('Đang chuyển hướng tới Zalo Phúc Thịnh KG...');
        });
      } else {
        showToast('Đang mở Zalo Phúc Thịnh KG...');
      }

      setTimeout(() => {
        window.open('https://zalo.me/0903995595', '_blank');
      }, 700);
    });
  }

  // Action 2: Direct Submit (Show Success State in Form)
  if (btnSubmitDirect) {
    btnSubmitDirect.addEventListener('click', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const data = getFormData();
      console.log('--- DỮ LIỆU YÊU CẦU BÁO GIÁ PHÚC THỊNH KG ---', data);

      const successClientName = document.getElementById('success-client-name');
      const successClientPhone = document.getElementById('success-client-phone');
      if (successClientName) successClientName.textContent = data.name;
      if (successClientPhone) successClientPhone.textContent = data.phone;

      // Hide form input fields, show success state
      Array.from(form.children).forEach(child => {
        if (child.id !== 'quote-success-state') {
          child.style.display = 'none';
        }
      });

      if (successState) {
        successState.classList.remove('hidden');
        successState.style.display = 'block';
      }

      const text = `YÊU CẦU BÁO GIÁ - PHÚC THỊNH KG\n• Sản phẩm: ${data.products}\n• Tỉnh/Công trình: ${data.province}\n• Khối lượng: ${data.volume || 'Theo bản vẽ'}\n• Ghi chú: ${data.notes || 'Không'}\n${data.fileName ? '• File bản vẽ: ' + data.fileName + ' (gửi kèm qua Zalo)\n' : ''}• Người liên hệ: ${data.name} - ${data.phone}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Đã sao chép nội dung. Hãy dán vào Zalo hoặc gọi xưởng để gửi yêu cầu.')).catch(() => showToast('Chưa gửi được tự động. Vui lòng gửi qua Zalo hoặc gọi xưởng.'));
      } else {
        showToast('Chưa gửi được tự động. Vui lòng gửi qua Zalo hoặc gọi xưởng.');
      }
    });
  }

  // Reset form
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      form.reset();
      if (fileNameDisplay) fileNameDisplay.classList.add('hidden');

      if (successState) {
        successState.classList.add('hidden');
        successState.style.display = 'none';
      }

      Array.from(form.children).forEach(child => {
        if (child.id !== 'quote-success-state') {
          child.style.display = '';
        }
      });
    });
  }

  // Read URL parameters on load for pre-filling quote form
  const urlParams = new URLSearchParams(window.location.search);
  const spParam = urlParams.get('sp') || urlParams.get('product');
  const dvParam = urlParams.get('dv') || urlParams.get('service');
  const tinhParam = urlParams.get('tinh') || urlParams.get('province');
  if (spParam || dvParam || tinhParam) {
    setTimeout(() => {
      window.prefillQuote({ product: spParam, service: dvParam, province: tinhParam });
    }, 250);
  }
}

/* ==========================================================================
   MODULE 12: FLOATING UI & GLOBAL TOAST
   Scroll progress indicator, Back to Top button, and toast message queue
   ========================================================================== */
function initFloatingUI() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  const onScroll = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && progressBar) {
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${progress}%`;
    }

    if (backToTopBtn) {
      if (window.scrollY > 350) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   MODULE 13: 3D CATALOG MOCKUP INTERACTION & TOAST NOTIFICATION
   ========================================================================== */
function initCatalogMockup() {
  const downloadPdfBtn = document.getElementById('btn-download-catalog-pdf');
  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Show required notification
      showToast('Hồ sơ năng lực đang được cập nhật. Vui lòng liên hệ Zalo để nhận bản thảo!');
    });
  }
}

/**
 * Global Toast Notification Utility
 * @param {string} message Text to display
 */
function showToast(message) {
  let toast = document.getElementById('global-toast');
  let toastMsg = document.getElementById('global-toast-message');

  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'glass-dark text-white text-sm px-5 py-3 rounded-full flex items-center gap-3 shadow-2xl';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full bg-aqua animate-ping"></span>
      <span id="global-toast-message"></span>
    `;
    document.body.appendChild(toast);
    toastMsg = document.getElementById('global-toast-message');
  }

  if (toastMsg) toastMsg.textContent = message;

  toast.classList.add('show');

  // Clear previous timer if exists
  if (window.toastTimer) clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ==========================================================================
   MODULE: LIGHTBOX CONTROLLER
   Accessible image viewer with keyboard navigation, focus trap, swipe & counter
   ========================================================================== */
function initLightbox() {
  const triggerItems = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (!triggerItems.length) return;

  let modal = document.getElementById('lightbox-modal');
  let lastActiveElement = null;
  let currentIndex = 0;

  // Build modal DOM if not already present
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'lightbox-modal';
    modal.className = 'lightbox-modal fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Xem ảnh phóng to');
    modal.innerHTML = `
      <button id="lightbox-close" class="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua z-10" aria-label="Đóng (Esc)">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
      <button id="lightbox-prev" class="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua z-10 text-xl" aria-label="Ảnh trước (Mũi tên trái)">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>
      <button id="lightbox-next" class="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua z-10 text-xl" aria-label="Ảnh tiếp theo (Mũi tên phải)">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>
      <div class="relative max-w-[92vw] max-h-[82vh] flex items-center justify-center">
        <img id="lightbox-img" class="max-w-[92vw] max-h-[82vh] object-contain rounded-lg shadow-2xl select-none" src="" alt="">
      </div>
      <div class="absolute bottom-4 left-0 right-0 flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-white/90 px-6 z-10 pointer-events-none">
        <span id="lightbox-counter" class="bg-black/60 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider text-aqua pointer-events-auto"></span>
        <p id="lightbox-caption" class="text-sm text-white/90 bg-black/50 px-4 py-1.5 rounded-full max-w-xl truncate pointer-events-auto"></p>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const imgEl = document.getElementById('lightbox-img');
  const counterEl = document.getElementById('lightbox-counter');
  const captionEl = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  function updateSlide(index) {
    if (index < 0) index = triggerItems.length - 1;
    if (index >= triggerItems.length) index = 0;
    currentIndex = index;

    const item = triggerItems[currentIndex];
    const imgInside = item.tagName === 'IMG' ? item : item.querySelector('img');
    const src = item.getAttribute('data-src') || (imgInside ? imgInside.currentSrc || imgInside.src : item.getAttribute('href'));
    const alt = (imgInside ? imgInside.alt : '') || item.getAttribute('data-caption') || 'Ảnh nhà xưởng';
    const caption = item.getAttribute('data-caption') || alt;

    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = alt;
    }
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${triggerItems.length}`;
    }
    if (captionEl) {
      captionEl.textContent = caption;
      captionEl.style.display = caption ? 'inline-block' : 'none';
    }
  }

  function openLightbox(index) {
    lastActiveElement = document.activeElement;
    updateSlide(index);
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
    document.addEventListener('keydown', handleKeydown);
  }

  function closeLightbox() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', handleKeydown);
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus();
    }
  }

  function handleKeydown(e) {
    if (!modal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      updateSlide(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      updateSlide(currentIndex + 1);
    } else if (e.key === 'Tab') {
      const focusable = [closeBtn, prevBtn, nextBtn].filter(Boolean);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }

  // Trigger clicks
  triggerItems.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(idx);
    });
    if (!item.hasAttribute('tabindex') && item.tagName !== 'BUTTON' && item.tagName !== 'A') {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    }
  });

  // Modal controls
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => updateSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateSlide(currentIndex + 1));

  // Click outside image to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.id === 'lightbox-modal') {
      closeLightbox();
    }
  });

  // Touch swipe support for mobile
  let touchStartX = 0;
  let touchStartY = 0;
  modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  modal.addEventListener('touchend', (e) => {
    const diffX = e.changedTouches[0].screenX - touchStartX;
    const diffY = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX < 0) {
        updateSlide(currentIndex + 1);
      } else {
        updateSlide(currentIndex - 1);
      }
    }
  }, { passive: true });
}

