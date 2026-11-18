/**
 * CTY TNHH PHÚC THỊNH KG - XƯỞNG SẢN XUẤT ỐNG GIÓ AN GIANG
 * Shared Tailwind CSS Configuration (Client-side CDN & CLI compatibility)
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        navy:   '#03045E', // Nền tối: hero, năng lực, footer
        ocean:  '#0277B6', // Màu chính: nút, link, icon
        aqua:   '#48CBE4', // Điểm nhấn: dòng gió, glow
        ice:    '#CBF0F8', // Nền thẻ blueprint, section sáng
        brand:  { dark: '#1D54A6', light: '#1B8FE5' }, // Màu nhận diện logo
        ink:    '#0B1B33', // Chữ chính trên nền sáng
        mist:   '#F4FAFD', // Nền trắng ngả xanh rất nhẹ
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
    }
  }
};

