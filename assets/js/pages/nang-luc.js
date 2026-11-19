/**
 * JavaScript riêng cho trang Năng Lực Sản Xuất (nang-luc)
 * Dự án: Xưởng Sản Xuất Ống Gió An Giang - Phúc Thịnh KG
 */
(function () {
  'use strict';

  // Tự thoát nếu không thuộc trang năng lực sản xuất
  const pageRoot = document.querySelector('[data-page="nang-luc-san-xuat"]');
  if (!pageRoot) return;

  /**
   * Hiển thị thông báo Toast với thời gian 3.5 giây
   * @param {string} message 
   */
  function triggerProfileToast(message) {
    let toast = document.getElementById('global-toast');
    let toastMsg = document.getElementById('global-toast-message');

    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'glass-dark text-white text-xs sm:text-sm px-5 py-3 rounded-full flex items-center gap-3 shadow-2xl';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.innerHTML = '<span class="w-2.5 h-2.5 rounded-full bg-aqua animate-ping shrink-0"></span><span id="global-toast-message"></span>';
      document.body.appendChild(toast);
      toastMsg = document.getElementById('global-toast-message');
    }

    if (toastMsg) {
      toastMsg.textContent = message;
    }

    toast.classList.add('show');

    if (window.toastTimer) {
      clearTimeout(window.toastTimer);
    }

    window.toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 3500);
  }

  // Khởi tạo sự kiện nút tải hồ sơ năng lực
  function initProfileDownload() {
    const btnDownload = document.getElementById('btn-download-profile');
    const toastNotice = 'Hồ sơ đang được cập nhật, vui lòng liên hệ Zalo để nhận bản mới nhất.';

    if (btnDownload) {
      btnDownload.addEventListener('click', function (e) {
        e.preventDefault();
        triggerProfileToast(toastNotice);
      });
    }

    // Tương tác khi click hoặc nhấn Enter trên sách 3D
    const book3d = document.querySelector('.book-3d');
    if (book3d) {
      book3d.addEventListener('click', function () {
        triggerProfileToast(toastNotice);
      });
      book3d.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerProfileToast(toastNotice);
        }
      });
    }
  }

  // Chạy khi DOM sẵn sàng
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProfileDownload);
  } else {
    initProfileDownload();
  }
})();
