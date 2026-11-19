/**
 * CTY TNHH PHÚC THỊNH KG - XƯỞNG SẢN XUẤT ỐNG GIÓ AN GIANG
 * Trang Dự án (Danh sách) - JS riêng: assets/js/pages/du-an.js
 * Chức năng: Lọc theo loại công trình, phân trang D5, cập nhật URL (replaceState), scroll bù header.
 */

/* == COMPONENT: pager == */
(function() {
  'use strict';

  // 1. Kiểm tra phần tử gốc
  const root = document.getElementById('danh-sach');
  if (!root) return;

  const dataScript = document.getElementById('du-an-data');
  if (!dataScript) return;

  let projects = [];
  try {
    projects = JSON.parse(dataScript.textContent);
  } catch (err) {
    console.error('[du-an] Lỗi phân tích dữ liệu JSON dự án:', err);
    return;
  }

  // 2. DOM elements
  const gridEl = document.getElementById('du-an-grid');
  const pagerEl = document.getElementById('du-an-pager');
  const emptyEl = document.getElementById('du-an-empty');
  const countNumEl = document.getElementById('count-number');
  const chipsWrap = root.querySelector('.filter-chips-wrap');
  const chips = chipsWrap ? chipsWrap.querySelectorAll('.filter-chip') : [];
  const resetBtn = document.getElementById('btn-reset-filter');

  const PER_PAGE = 6;
  const VALID_CATEGORIES = [
    'all',
    'nha-xuong',
    'kho-lanh',
    'van-phong-toa-nha',
    'nha-hang-khach-san',
    'benh-vien-truong-hoc'
  ];

  // 3. Trạng thái hiện tại
  const state = {
    loai: 'all',
    page: 1
  };

  /**
   * Đọc tham số từ URL
   */
  function readParamsFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const loaiParam = params.get('loai');
    const pParam = parseInt(params.get('p'), 10);

    if (loaiParam && VALID_CATEGORIES.includes(loaiParam)) {
      state.loai = loaiParam;
    } else {
      state.loai = 'all';
    }

    if (pParam && !isNaN(pParam) && pParam > 0) {
      state.page = pParam;
    } else {
      state.page = 1;
    }
  }

  /**
   * Đồng bộ trạng thái vào URL qua replaceState
   */
  function syncStateToUrl() {
    const url = new URL(window.location.href);
    if (state.loai !== 'all') {
      url.searchParams.set('loai', state.loai);
    } else {
      url.searchParams.delete('loai');
    }

    if (state.page > 1) {
      url.searchParams.set('p', state.page.toString());
    } else {
      url.searchParams.delete('p');
    }

    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  /**
   * Cập nhật giao diện chip lọc
   */
  function updateChipsUI() {
    chips.forEach(chip => {
      const chipLoai = chip.getAttribute('data-loai');
      const isActive = chipLoai === state.loai;
      if (isActive) {
        chip.classList.add('active-chip');
        chip.setAttribute('aria-selected', 'true');
      } else {
        chip.classList.remove('active-chip');
        chip.setAttribute('aria-selected', 'false');
      }
    });
  }

  /**
   * Tạo markup HTML cho 1 thẻ dự án
   */
  function createProjectCardHtml(item) {
    return `
      <a href="${item.url}" class="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/40 rounded-2xl" aria-label="Xem chi tiết ${item.tieuDe}">
        <article class="h-full flex flex-col">
          <div class="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-50 relative">
            <img src="${item.anh}" alt="${item.tieuDe} - Phúc Thịnh KG" width="600" height="450" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]">
          </div>
          <div class="pt-4 flex flex-col flex-1 min-w-0">
            <span class="text-xs font-bold uppercase tracking-[.16em] text-ink/55">${item.loaiNhan || 'Dự án'}</span>
            <h3 class="mt-2 text-[17px] font-bold text-navy line-clamp-2 transition-colors group-hover:text-ocean leading-snug">
              ${item.tieuDe}
            </h3>
            <p class="mt-2 text-sm text-ink/70 line-clamp-2 leading-relaxed flex-1">
              ${item.moTa}
            </p>
            <div class="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ocean group-hover:underline">
              <span>Xem dự án</span>
              <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>
          </div>
        </article>
      </a>
    `;
  }

  /**
   * Dựng component Phân trang D5
   */
  function renderPagerD5(totalPages, currentPage) {
    if (!pagerEl) return;

    if (totalPages <= 1) {
      pagerEl.innerHTML = '';
      pagerEl.classList.add('hidden');
      return;
    }

    pagerEl.classList.remove('hidden');

    let html = '';

    // Nút Đầu « (ẩn trên mobile <400px bằng class .pager-btn-jump)
    const isFirstDisabled = currentPage === 1;
    html += `
      <button type="button" class="pager-btn pager-btn-jump" data-page="1" ${isFirstDisabled ? 'disabled' : ''} aria-label="Trang đầu">
        «
      </button>
    `;

    // Nút Trước ‹
    html += `
      <button type="button" class="pager-btn" data-page="${currentPage - 1}" ${isFirstDisabled ? 'disabled' : ''} aria-label="Trang trước">
        ‹
      </button>
    `;

    // Tính toán các trang cần hiển thị: luôn gồm 1, totalPages, và [currentPage-1, currentPage, currentPage+1]
    const pagesToShow = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
        pagesToShow.push(i);
      }
    }

    let prevPageNum = 0;
    pagesToShow.forEach(pageNum => {
      if (prevPageNum && pageNum - prevPageNum > 1) {
        html += `<span class="pager-ellipsis" aria-hidden="true">…</span>`;
      }

      const isActive = pageNum === currentPage;
      if (isActive) {
        html += `
          <button type="button" class="pager-btn active" data-page="${pageNum}" aria-current="page">
            ${pageNum}
          </button>
        `;
      } else {
        html += `
          <button type="button" class="pager-btn" data-page="${pageNum}" aria-label="Đến trang ${pageNum}">
            ${pageNum}
          </button>
        `;
      }

      prevPageNum = pageNum;
    });

    // Nút Sau ›
    const isLastDisabled = currentPage === totalPages;
    html += `
      <button type="button" class="pager-btn" data-page="${currentPage + 1}" ${isLastDisabled ? 'disabled' : ''} aria-label="Trang sau">
        ›
      </button>
    `;

    // Nút Cuối » (ẩn trên mobile <400px bằng class .pager-btn-jump)
    html += `
      <button type="button" class="pager-btn pager-btn-jump" data-page="${totalPages}" ${isLastDisabled ? 'disabled' : ''} aria-label="Trang cuối">
        »
      </button>
    `;

    pagerEl.innerHTML = html;
  }

  /**
   * Cuộn mượt đến đầu section #danh-sach có bù header
   */
  function scrollToSection() {
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /**
   * Render chính: lọc, phân trang, vẽ HTML
   */
  function render(shouldScroll) {
    // 1. Lọc danh sách
    const filtered = state.loai === 'all'
      ? projects
      : projects.filter(item => item.loai === state.loai);

    // 2. Cập nhật số kết quả
    if (countNumEl) {
      countNumEl.textContent = filtered.length;
    }

    // 3. Cập nhật chips UI
    updateChipsUI();

    // 4. Kiểm tra danh sách rỗng
    if (filtered.length === 0) {
      if (gridEl) gridEl.innerHTML = '';
      if (gridEl) gridEl.classList.add('hidden');
      if (emptyEl) emptyEl.classList.remove('hidden');
      if (pagerEl) {
        pagerEl.innerHTML = '';
        pagerEl.classList.add('hidden');
      }
      syncStateToUrl();
      if (shouldScroll) scrollToSection();
      return;
    }

    if (emptyEl) emptyEl.classList.add('hidden');
    if (gridEl) gridEl.classList.remove('hidden');

    // 5. Tính toán phân trang
    const totalPages = Math.ceil(filtered.length / PER_PAGE);
    if (state.page > totalPages) {
      state.page = 1;
    }

    const startIndex = (state.page - 1) * PER_PAGE;
    const pagedItems = filtered.slice(startIndex, startIndex + PER_PAGE);

    // 6. Vẽ danh sách thẻ
    if (gridEl) {
      gridEl.innerHTML = pagedItems.map(createProjectCardHtml).join('');
    }

    // 7. Vẽ phân trang D5
    renderPagerD5(totalPages, state.page);

    // 8. Cập nhật URL
    syncStateToUrl();

    // 9. Cuộn mượt nếu có yêu cầu
    if (shouldScroll) {
      scrollToSection();
    }
  }

  // 4. Lắng nghe sự kiện chip lọc
  if (chipsWrap) {
    chipsWrap.addEventListener('click', function(e) {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;

      const newLoai = chip.getAttribute('data-loai');
      if (!newLoai) return;

      if (newLoai === state.loai && state.page === 1) return;

      state.loai = newLoai;
      state.page = 1;
      render(true);
    });
  }

  // 5. Lắng nghe sự kiện phân trang
  if (pagerEl) {
    pagerEl.addEventListener('click', function(e) {
      const btn = e.target.closest('.pager-btn');
      if (!btn || btn.disabled || btn.classList.contains('active')) return;

      const targetPage = parseInt(btn.getAttribute('data-page'), 10);
      if (targetPage && !isNaN(targetPage) && targetPage !== state.page) {
        state.page = targetPage;
        render(true);
      }
    });
  }

  // 6. Nút reset khi rỗng
  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      state.loai = 'all';
      state.page = 1;
      render(true);
    });
  }

  // 7. Hỗ trợ popstate (nút Back/Forward của trình duyệt)
  window.addEventListener('popstate', function() {
    readParamsFromUrl();
    render(false);
  });

  // 8. Khởi chạy lần đầu
  readParamsFromUrl();
  render(false);

})();
/* == END == */
