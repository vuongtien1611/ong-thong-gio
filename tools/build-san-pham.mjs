/**
 * SCRIPT: tools/build-san-pham.mjs
 * Sinh 9 trang chi tiết sản phẩm: san-pham/<slug>/index.html
 * Công ty TNHH Phúc Thịnh KG – Xưởng sản xuất ống gió An Giang
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// 9 Product Data Definitions
const PRODUCTS = [
  {
    slug: 'ong-gio-vuong',
    ten: 'Ống gió vuông bích TDC',
    nhom: 'Ống gió',
    thuTu: 1,
    anhChinh: 'assets/images/ong-gio-vuong.webp',
    gallery: [
      { src: 'assets/images/ong-gio-vuong.webp', caption: 'Ống gió vuông bích TDC - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/ong-gio-vuong-bich-tdc.webp', caption: 'Ống gió vuông gia công thực tế tại xưởng An Giang' },
      { src: 'assets/images/thuc-te/ong-gio-ton-ma-kem-phuc-thinh.webp', caption: 'Phôi tôn mạ kẽm tiêu chuẩn cơ điện' },
      { src: 'assets/images/nang-luc-day-chuyen.webp', caption: 'Dây chuyền bẻ bích TDC cơ khí tự động' },
      { src: 'assets/images/nang-luc-may-cat.webp', caption: 'Cắt CNC bóc tách theo bản vẽ' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Kho tập kết ống gió thành phẩm giao công trình' }
    ],
    moTaNgan: 'Ống gió vuông bích TDC gia công từ tôn mạ kẽm độ dày chuẩn kỹ thuật theo bản vẽ. Kết nối kín khít, giảm tổn thất áp suất cho hệ thống cấp hồi điều hòa trung tâm.',
    diemNoiBat: [
      'Bích TDC đúc liền mép tôn tạo độ cứng vững cơ học cao, hạn chế rung lắc đường ống.',
      'Liên kết kín khít bằng kẹp bích và bulong góc, ngăn ngừa thất thoát áp suất dòng khí.',
      'Sản xuất linh hoạt quy cách theo bản vẽ thiết kế, lắp đặt nhanh tại công trình.',
      'Phù hợp trục kỹ thuật, hành lang trần thạch cao và không gian có cao độ hạn chế.'
    ],
    moTaChiTietHtml: `
      <h3>Cấu tạo và đặc điểm kỹ thuật</h3>
      <p>
        Ống gió vuông bích TDC (Transverse Duct Connector) là giải pháp ống thông gió tiêu chuẩn phổ biến nhất trong các công trình cơ điện HVAC hiện đại. Khác với phương pháp ghép bích vê (bích V) truyền thống phải hàn đính tốn nhiều nhân công, bích TDC được tạo hình trực tiếp từ thân ống tôn thông qua máy chạy bích con lăn tự động.
      </p>
      <p>
        Mỗi góc ống được gia cố bằng góc bích đúc mạ kẽm dày 1.0mm - 1.2mm, kết hợp kẹp bích TDC siết chặt ở giữa giúp tuyến ống đạt độ phẳng và độ cứng vững vượt trội. Mối ghép mí thân ống được dập mí pittsburgh hoặc mí snaplock kín khít, đảm bảo độ rò rỉ khí ở mức tối thiểu theo tiêu chuẩn SMACNA.
      </p>
      <h3>Ứng dụng thực tế trong công trình</h3>
      <p>
        Ống gió vuông bích TDC được ứng dụng rộng rãi trong các hệ thống:
      </p>
      <ul>
        <li>Hệ thống cấp và hồi khí lạnh cho điều hòa không khí trung tâm (Chiller, VRV, AHU).</li>
        <li>Hệ thống cấp khí tươi giàu oxy cho các tòa nhà văn phòng, khách sạn, trung tâm thương mại.</li>
        <li>Hệ thống hút khí thải, thông gió trục vệ sinh và thông gió tầng hầm nhà xưởng.</li>
      </ul>
      <h3>Lưu ý kỹ thuật khi bóc tách &amp; lắp đặt</h3>
      <p>
        Độ dày phôi tôn mạ kẽm (0.48mm đến 1.15mm) được tính toán tương ứng với kích thước cạnh lớn nhất của tiết diện ống. Giữa hai mặt bích ghép nối cần chèn gioăng cao su non hoặc keo silicon làm kín để tránh hiện tượng rò rỉ áp suất và chống rung truyền động từ quạt gió vào hệ trần.
      </p>
    `,
    thongSo: [
      { key: 'Vật liệu chế tạo', val: 'Tôn mạ kẽm / Inox (SUS 304, 201) theo yêu cầu bản vẽ' },
      { key: 'Độ dày tôn', val: '0.48mm – 1.15mm (tùy kích thước cạnh lớn nhất của ống)' },
      { key: 'Quy cách tiết diện', val: 'Gia công theo kích thước bản vẽ thiết kế công trình' },
      { key: 'Chiều dài đoạn ống', val: 'Chuẩn 1.120mm – 1.180mm hoặc theo yêu cầu vận chuyển' },
      { key: 'Kiểu kết nối bích', val: 'Bích TDC đúc liền, bích TDF, bích C hoặc bích V' },
      { key: 'Bề mặt hoàn thiện', val: 'Mạ kẽm cuộn Z8 – Z18 chống oxy hóa bề mặt' },
      { key: 'Ứng dụng chính', val: 'Cấp gió tươi, hồi gió lạnh, hút khí thải, thông gió tổng thể' }
    ],
    related: ['ong-gio-tron', 'ong-gio-ton', 'ong-gio-chong-chay', 'ong-gio-cach-nhiet']
  },
  {
    slug: 'ong-gio-tron',
    ten: 'Ống gió tròn xoắn',
    nhom: 'Ống gió',
    thuTu: 2,
    anhChinh: 'assets/images/ong-gio-tron.webp',
    gallery: [
      { src: 'assets/images/ong-gio-tron.webp', caption: 'Ống gió tròn xoắn - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/ong-gio-tron-xoan-spiral.webp', caption: 'Gân xoắn ống gió tròn gia công thực tế tại xưởng' },
      { src: 'assets/images/thuc-te/ong-gio-ton-ma-kem-phuc-thinh.webp', caption: 'Nguyên liệu tôn mạ kẽm cuộn tiêu chuẩn' },
      { src: 'assets/images/nang-luc-day-chuyen.webp', caption: 'Máy lốc ống tròn xoắn spiral tự động' },
      { src: 'assets/images/bento-day-chuyen.webp', caption: 'Kiểm tra đường mí ghép xoắn kín khít' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Kho tập kết ống tròn xoắn sẵn sàng vận chuyển' }
    ],
    moTaNgan: 'Ống gió tròn xoắn mạ kẽm tổn thất áp suất thấp, giảm ồn khí động học, tính thẩm mỹ cao cho không gian lộ trần nhà xưởng, trung tâm thương mại và nhà hàng.',
    diemNoiBat: [
      'Tiết diện tròn khí động học tối ưu, giảm thiểu ma sát và tổn thất áp suất tĩnh.',
      'Gân xoắn cơ học tăng cứng chạy dọc thân, độ bền uốn cao, cho phép đoạn dài đến 3m – 4m.',
      'Giảm thiểu số lượng mối nối trên tuyến ống, tiết kiệm phụ kiện treo đỡ và nhân công.',
      'Tính thẩm mỹ công nghiệp hiện đại, phù hợp tuyệt đối cho không gian kiến trúc để lộ trần.'
    ],
    moTaChiTietHtml: `
      <h3>Hiệu quả khí động học vượt trội</h3>
      <p>
        Ống gió tròn xoắn (Spiral Duct) sở hữu chu vi nhỏ nhất cho cùng một diện tích mặt cắt ngang khi so sánh với ống chữ nhật. Nhờ đó, diện tích ma sát tiếp xúc giữa dòng khí và thành ống giảm đáng kể, giúp luồng không khí di chuyển êm ái, hạn chế tiếng ồn xoáy khí và giảm tải điện năng tiêu thụ cho quạt thông gió.
      </p>
      <h3>Công nghệ lốc xoắn tăng cứng Lockseam</h3>
      <p>
        Ống được cán cuộn liên tục từ dải băng tôn mạ kẽm qua khuôn lốc xoắn 4 lớp mí (4-ply lockseam). Cấu trúc gân xoắn kép này tạo ra một khung xương cơ học bao quanh thân ống, giúp ống có khả năng chịu áp suất âm và áp suất dương lớn mà không bị biến dạng, móp méo ngay cả với đường kính lên tới D1000 - D1200mm.
      </p>
      <h3>Ứng dụng kiến trúc lộ trần</h3>
      <p>
        Nhờ hình thức tròn trịa gọn gàng và bề mặt tôn mạ kẽm sáng ánh kim, ống tròn xoắn là lựa chọn hàng đầu cho các công trình không làm trần giả (Exposed Ductwork) như trung tâm thương mại, showroom ô tô, chuỗi cà phê, nhà thi đấu và nhà máy sản xuất hiện đại.
      </p>
    `,
    thongSo: [
      { key: 'Vật liệu chế tạo', val: 'Tôn cuộn mạ kẽm / Inox theo bản vẽ thiết kế' },
      { key: 'Độ dày vật liệu', val: '0.48mm – 1.15mm (tùy đường kính ống)' },
      { key: 'Đường kính quy cách (D)', val: 'D100mm – D1.200mm (theo bản vẽ kỹ thuật)' },
      { key: 'Chiều dài đoạn ống', val: '1.000mm – 3.000mm / cây (hoặc theo yêu cầu chuyên chở)' },
      { key: 'Kiểu kết nối ống', val: 'Măng-xông (măng xông trong/ngoài) bắn vít rút hoặc bích tròn' },
      { key: 'Bề mặt hoàn thiện', val: 'Mạ kẽm Z8 – Z18 hoặc sơn tĩnh điện theo mã màu thiết kế' },
      { key: 'Ứng dụng chính', val: 'Cấp gió tươi, thông gió lộ trần, hút bụi công nghiệp' }
    ],
    related: ['ong-gio-vuong', 'ong-gio-ton', 'ong-gio-cach-nhiet', 'ong-gio-mem']
  },
  {
    slug: 'ong-gio-ton',
    ten: 'Ống gió tôn tráng kẽm',
    nhom: 'Ống gió',
    thuTu: 3,
    anhChinh: 'assets/images/ong-gio-ton.webp',
    gallery: [
      { src: 'assets/images/ong-gio-ton.webp', caption: 'Ống gió tôn tráng kẽm - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/ong-gio-ton-ma-kem-phuc-thinh.webp', caption: 'Kiểm tra bề mặt tôn tráng kẽm thành phẩm xưởng An Giang' },
      { src: 'assets/images/thuc-te/ong-gio-vuong-bich-tdc.webp', caption: 'Gia công góc cạnh bích vuông tôn mạ kẽm' },
      { src: 'assets/images/bento-may-cat.webp', caption: 'Cắt phôi tôn chuẩn xác từng milimet' },
      { src: 'assets/images/nang-luc-day-chuyen.webp', caption: 'Dây chuyền máy chấn mí cơ khí' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Khu lưu trữ ống tôn kẽm thành phẩm' }
    ],
    moTaNgan: 'Ống gió tôn tráng kẽm nhúng nóng kháng ăn mòn, phù hợp điều kiện khí hậu nhiệt đới gió mùa và môi trường ven biển phía Nam. Báo giá trực tiếp tận xưởng.',
    diemNoiBat: [
      'Độ dày tôn chuẩn xác theo tiêu chuẩn bóc tách kỹ thuật, chống han gỉ hiệu quả.',
      'Lớp mạ kẽm bám dính chắc chắn, không bong tróc khi chấn gấp mép mí cơ khí.',
      'Trọng lượng vật liệu tối ưu, thuận lợi cho công tác vận chuyển và lắp dựng trên cao.',
      'Gia công đa dạng chi tiết phụ kiện: cút cong, côn thu, chạc ba, tê chia nhánh.'
    ],
    moTaChiTietHtml: `
      <h3>Vật liệu nền tảng cho ngành cơ điện lạnh</h3>
      <p>
        Tôn tráng kẽm là vật liệu cơ bản và phổ biến nhất trong chế tạo đường ống gió công trình. Lớp phủ kẽm đóng vai trò lá chắn bảo vệ thép nền thông qua cơ chế bảo vệ ca-tốt: khi bề mặt chịu tác động cơ học hoặc trầy xước nhẹ, kẽm sẽ bị oxy hóa trước, ngăn ngừa hiện tượng rỉ sét ăn sâu vào lõi thép.
      </p>
      <h3>Độ chính xác trong quy trình gia công xưởng</h3>
      <p>
        Tại xưởng cơ khí Phúc Thịnh KG, toàn bộ phôi tôn được bóc tách từ phần mềm chuyên dụng và cắt trên máy Plasma CNC hoặc máy cắt tôn thủy lực. Các cạnh ghép mí được chạy trên máy lốc mí chuyên dụng, đảm bảo đường mí đều đặn, sắc nét và liên kết cơ học chắc chắn.
      </p>
      <h3>Hệ thống phụ kiện đường ống đồng bộ</h3>
      <p>
        Bên cạnh các đoạn ống thẳng tiêu chuẩn, xưởng nhận gia công toàn bộ các chi tiết chuyển hướng và phân nhánh: cút vuông 90 độ có cánh hướng dòng, cút chếch 45 độ, côn chuyển đổi tiết diện vuông sang tròn, tê chia nhánh và chân rẽ (collar) bốc tách khớp với bản vẽ thi công.
      </p>
    `,
    thongSo: [
      { key: 'Vật liệu nền', val: 'Tôn thép cán nguội mạ kẽm dạng cuộn' },
      { key: 'Độ dày tôn thông dụng', val: '0.48mm, 0.58mm, 0.75mm, 0.95mm, 1.15mm' },
      { key: 'Tiêu chuẩn lớp mạ', val: 'Mạ kẽm Z8 – Z18 (lớp mạ kẽm bông chống ăn mòn)' },
      { key: 'Dạng ống chế tạo', val: 'Ống vuông bích TDC, bích C, bích V hoặc ống tròn' },
      { key: 'Phụ kiện kèm theo', val: 'Cút vuông, côn thu, chếch, tê, chạc Y, chân rẽ tròn' },
      { key: 'Mối nối thân ống', val: 'Khóa mí pittsburgh / mí snaplock kín khít' },
      { key: 'Ứng dụng chính', val: 'Đường ống thông gió nhà xưởng, cấp hồi khí điều hòa' }
    ],
    related: ['ong-gio-vuong', 'ong-gio-tron', 'ong-gio-chong-chay', 'ong-gio-mem']
  },
  {
    slug: 'ong-gio-cach-nhiet',
    ten: 'Ống gió dán cách nhiệt',
    nhom: 'Ống gió',
    thuTu: 4,
    anhChinh: 'assets/images/ong-gio-dan-cach-nhiet.webp',
    gallery: [
      { src: 'assets/images/ong-gio-dan-cach-nhiet.webp', caption: 'Ống gió dán cách nhiệt - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/ong-gio-dan-bao-on-cach-nhiet.webp', caption: 'Ống dán bảo ôn hoàn thiện tại xưởng An Giang' },
      { src: 'assets/images/thuc-te/ong-gio-vuong-bich-tdc.webp', caption: 'Lõi ống vuông tôn kẽm trước khi dán cách nhiệt' },
      { src: 'assets/images/thuc-te/thi-cong-ong-gio-mem-hop-gio-am-tran.webp', caption: 'Lắp đặt kết nối tuyến ống lạnh dán cách nhiệt' },
      { src: 'assets/images/nang-luc-day-chuyen.webp', caption: 'Khu vực lăn keo dán bảo ôn chuyên dụng' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Bảo quản sản phẩm cách nhiệt trước khi xuất xưởng' }
    ],
    moTaNgan: 'Ống gió dán cách nhiệt PE Foam bạc chống đọng sương, ngăn thất thoát nhiệt cho hệ thống điều hòa trung tâm Chiller, VRV và kho lạnh bảo quản thực phẩm.',
    diemNoiBat: [
      'Mút cách nhiệt PE Foam hoặc cao su lưu hóa bám dính chắc chắn vào thân ống tôn.',
      'Lớp màng nhôm tráng bạc phản xạ nhiệt, chống thấm ẩm và kháng rách cơ học.',
      'Ngăn ngừa triệt để hiện tượng đọng sương nhỏ giọt làm ố hỏng trần thạch cao.',
      'Dán sẵn hoàn thiện tại xưởng giúp rút ngắn đáng kể thời gian lắp đặt tại công trình.'
    ],
    moTaChiTietHtml: `
      <h3>Nguyên lý chống đọng sương bề mặt đường ống</h3>
      <p>
        Trong điều kiện khí hậu nhiệt đới gió mùa tại khu vực miền Tây, không khí ngoài trời có độ ẩm rất cao. Khi dòng khí lạnh có nhiệt độ thấp (từ 12°C - 16°C) lưu thông bên trong đường ống, sự chênh lệch nhiệt độ lớn giữa bên trong và bên ngoài ống sẽ khiến hơi nước ngưng tụ trên bề mặt kim loại. Ống gió dán cách nhiệt tạo nên lớp rào cản ngăn chặn sự truyền nhiệt này, giữ nhiệt độ bề mặt ngoài ống luôn cao hơn điểm sương (dew point) của môi trường.
      </p>
      <h3>Vật liệu cách nhiệt chuyên dụng</h3>
      <p>
        Xưởng cung cấp các tùy chọn bảo ôn phổ biến:
      </p>
      <ul>
        <li><strong>PE Foam (Polyethylene Foam):</strong> Mút xốp cấu trúc ô kín (closed-cell), một mặt có keo sẵn hoặc quét keo chuyên dụng, phủ màng nhôm bạc bảo vệ.</li>
        <li><strong>Cao su lưu hóa (Nitrile Rubber):</strong> Vật liệu đàn hồi cao cấp có khả năng kháng cháy lan, độ bền nhiệt cao, thường dùng cho các dự án yêu cầu kỹ thuật khắt khe.</li>
      </ul>
      <h3>Ưu thế gia công dán sẵn tại xưởng</h3>
      <p>
        Việc dán cách nhiệt trực tiếp tại nhà xưởng đảm bảo bề mặt tôn được làm sạch kỹ, keo dán phủ đều không bị bọt khí, mí dán được ép chặt bằng con lăn cơ học. Khi vận chuyển đến công trình, nhà thầu chỉ việc cẩu lắp và dán hoàn thiện các mối nối bích, tiết kiệm đáng kể thời gian và nhân công giàn giáo.
      </p>
    `,
    thongSo: [
      { key: 'Lõi ống dẫn khí', val: 'Tôn mạ kẽm độ dày chuẩn kỹ thuật theo bản vẽ' },
      { key: 'Vật liệu cách nhiệt', val: 'Mút xốp PE Foam tráng bạc / Cao su lưu hóa (Nitrile)' },
      { key: 'Độ dày lớp cách nhiệt', val: '10mm, 15mm, 20mm, 25mm, 30mm (theo thiết kế)' },
      { key: 'Lớp màng bảo vệ', val: 'Màng nhôm bạc gia cường sợi thủy tinh chống rách' },
      { key: 'Keo dán liên kết', val: 'Keo dán chuyên dụng chịu nhiệt, bám dính cao' },
      { key: 'Kiểu ống áp dụng', val: 'Ống vuông bích TDC, bích C hoặc ống tròn xoắn' },
      { key: 'Ứng dụng chính', val: 'Đường gió cấp điều hòa Chiller, VRV, kho lạnh thực phẩm' }
    ],
    related: ['ong-gio-vuong', 'ong-gio-ton', 'ong-gio-chong-chay', 'ong-gio-mem']
  },
  {
    slug: 'ong-gio-chong-chay',
    ten: 'Ống gió chống cháy EI',
    nhom: 'Ống gió',
    thuTu: 5,
    anhChinh: 'assets/images/ong-gio-chong-chay.webp',
    gallery: [
      { src: 'assets/images/ong-gio-chong-chay.webp', caption: 'Ống gió chống cháy EI - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/ong-gio-chong-chay-ei-pccc.webp', caption: 'Ống bọc tấm chống cháy chuyên dụng gia công tại xưởng' },
      { src: 'assets/images/thuc-te/dich-vu-ong-chong-chay-ei-nha-xuong.webp', caption: 'Tuyến ống hút khói EI lắp đặt thực tế nhà xưởng công nghiệp' },
      { src: 'assets/images/thuc-te/dich-vu-ong-chong-chay-ei-tang-ham-pccc.webp', caption: 'Hệ thống ống chống cháy EI tầng hầm PCCC' },
      { src: 'assets/images/thuc-te/ong-gio-vuong-bich-tdc.webp', caption: 'Khung lõi tôn kẽm tăng cứng trước khi bọc tấm chịu lửa' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Khu vực tập kết vật liệu bọc chống cháy PCCC' }
    ],
    moTaNgan: 'Sản xuất ống gió chống cháy chuẩn kiểm định PCCC theo QCVN 06:2022/BXD. Phục vụ hệ thống hút khói hành lang, hút khói tầng hầm và tạo áp buồng thang bộ.',
    diemNoiBat: [
      'Đáp ứng giới hạn chịu lửa EI 30, EI 45, EI 60, EI 120 theo hồ sơ thiết kế thẩm duyệt.',
      'Kết cấu bọc bảo vệ đồng bộ từ thân ống, cút góc đến bích nối và phụ kiện treo.',
      'Phục vụ hệ thống an toàn sinh mạng PCCC: hút khói sự cố, tăng áp buồng thang bộ.',
      'Hỗ trợ cung cấp mẫu vật liệu và hồ sơ phục vụ công tác nghiệm thu PCCC công trình.'
    ],
    moTaChiTietHtml: `
      <h3>Ý nghĩa tiêu chuẩn chịu lửa EI trong PCCC</h3>
      <p>
        Theo Quy chuẩn kỹ thuật quốc gia về an toàn cháy cho nhà và công trình (QCVN 06:2022/BXD), hệ thống đường ống hút khói và cấp không khí tăng áp bắt buộc phải có giới hạn chịu lửa đạt chuẩn EI:
      </p>
      <ul>
        <li><strong>E (Integrity - Tính toàn vẹn):</strong> Khả năng ngăn chặn ngọn lửa và khí nóng phá hủy làm thủng thân ống, giữ dòng khói độc không lan sang các khoang cháy khác.</li>
        <li><strong>I (Insulation - Tính cách nhiệt):</strong> Khả năng ngăn cản nhiệt độ mặt ngoài của ống tăng quá mức cho phép (thường dưới 140°C - 180°C), tránh gây cháy lan sang các vật tư kề cận.</li>
      </ul>
      <h3>Cấu tạo tấm bọc chống cháy chuyên dụng</h3>
      <p>
        Ống gió chống cháy EI được sản xuất từ lõi ống tôn tráng kẽm có độ dày được gia cường theo tính toán đốt mẫu, kết hợp lớp vật liệu bọc chống cháy chuyên dụng (tấm thạch cao chống cháy, bông khoáng Rockwool tỷ trọng cao, hoặc tấm chống cháy gốc khoáng MGO/silicate). Mặt ngoài được bảo vệ bằng lớp tôn bọc hoặc màng chống cháy đồng bộ.
      </p>
      <h3>Hệ thống phụ kiện &amp; treo đỡ chịu lửa</h3>
      <p>
        Để toàn bộ tuyến ống đạt chuẩn EI khi nghiệm thu, không chỉ thân ống mà toàn bộ phụ kiện bích nối phải dùng gioăng gốm Ceramic chịu nhiệt độ cao (trên 1000°C), kẹp bích tăng cường và quang treo thanh ren phải được tính toán khả năng chịu lực trong điều kiện hỏa hoạn.
      </p>
    `,
    thongSo: [
      { key: 'Giới hạn chịu lửa', val: 'EI 30, EI 45, EI 60, EI 120 (theo hồ sơ thẩm duyệt PCCC)' },
      { key: 'Lõi ống kim loại', val: 'Tôn mạ kẽm độ dày chuẩn kỹ thuật PCCC theo mẫu đốt' },
      { key: 'Lớp cách nhiệt chống cháy', val: 'Tấm chống cháy chuyên dụng / Bông khoáng Rockwool tỷ trọng cao' },
      { key: 'Lớp hoàn thiện ngoài', val: 'Tôn mạ kẽm bảo vệ hoặc màng chống cháy theo cấu tạo đốt' },
      { key: 'Gioăng làm kín bích', val: 'Gioăng sợi gốm Ceramic chịu nhiệt cao' },
      { key: 'Kiểu kết nối bích', val: 'Bích TDC gia cường hoặc bích thép V có nẹp chịu lửa' },
      { key: 'Ứng dụng chính', val: 'Hút khói hành lang, hút khói tầng hầm, tạo áp buồng thang bộ' }
    ],
    related: ['ong-gio-vuong', 'ong-gio-tron', 'ong-gio-cach-nhiet', 'ong-gio-ton']
  },
  {
    slug: 'ong-gio-mem',
    ten: 'Ống gió mềm nhôm',
    nhom: 'Ống gió',
    thuTu: 6,
    anhChinh: 'assets/images/ong-gio-mem.webp',
    gallery: [
      { src: 'assets/images/ong-gio-mem.webp', caption: 'Ống gió mềm nhôm - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/thi-cong-ong-gio-mem-hop-gio-am-tran.webp', caption: 'Thi công kết nối ống mềm vào hộp miệng gió trần thạch cao' },
      { src: 'assets/images/thuc-te/hop-mieng-gio-nhieu-co-tron.webp', caption: 'Cổ kết nối ống gió mềm trên hộp gió tôn mạ kẽm' },
      { src: 'assets/images/dich-vu-1.webp', caption: 'Lắp đặt hoàn thiện hệ lạnh giấu trần' },
      { src: 'assets/images/nang-luc-day-chuyen.webp', caption: 'Kho phụ kiện kết nối đường ống gió' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Sẵn hàng số lượng lớn phục vụ công trình miền Tây' }
    ],
    moTaNgan: 'Ống gió mềm nhôm có bảo ôn và không bảo ôn, uốn cong linh hoạt, dễ dàng lắp đặt đầu kết nối miệng gió trần thạch cao. Sẵn kho giao nhanh toàn miền Tây.',
    diemNoiBat: [
      'Độ đàn hồi và linh hoạt cao, dễ dàng uốn lượn qua các chướng ngại dầm cột trong trần.',
      'Lõi thép lò xo định hình tròn đều, chống xẹp ống khi chịu áp lực hút của quạt.',
      'Tùy chọn: Có bọc bông thủy tinh cách nhiệt chống đọng sương hoặc không cách nhiệt.',
      'Giảm thiểu truyền rung động cơ học từ cụm máy lạnh FCU ra hệ khung trần nội thất.'
    ],
    moTaChiTietHtml: `
      <h3>Khớp nối linh hoạt cuối tuyến đường ống</h3>
      <p>
        Trong thi công hệ thống điều hòa không khí giấu trần nối ống gió (Concealed Ducted), các miệng gió cấp và miệng gió hồi phải định vị chính xác theo lưới đèn và trần thạch cao kiến trúc. Ống gió mềm nhôm (Flexible Duct) đóng vai trò khớp nối mềm bù trừ sai lệch cao độ và vị trí giữa đường ống gió cứng chính và hộp miệng gió.
      </p>
      <h3>Cấu tạo nhiều lớp gia cường</h3>
      <p>
        Ống được chế tạo từ nhiều lớp màng nhôm ép nhiệt liên kết với dây thép lò xo mạ kẽm có độ đàn hồi cao. Loại có bảo ôn được trang bị thêm lớp bông thủy tinh (Glasswool) tỷ trọng 16kg/m³ - 24kg/m³ được bọc kín giữa lớp nhôm trong và ngoài, ngăn ngừa hiện tượng đọng sương trên thân ống.
      </p>
      <h3>Lưu ý kỹ thuật khi lắp đặt</h3>
      <p>
        Khi lắp đặt ống gió mềm, cần kéo căng ống vừa phải và dùng đai thít hoặc cổ dê inox siết chặt tại các đầu nối cổ hộp gió. Chiều dài mỗi đoạn ống mềm nên giới hạn dưới 3.0m và tránh uốn gấp khúc bán kính quá hẹp để không làm tăng tổn thất áp suất của hệ thống.
      </p>
    `,
    thongSo: [
      { key: 'Vật liệu cấu tạo', val: 'Màng nhôm nhiều lớp gia cường dây lò xo thép carbon' },
      { key: 'Phân loại sản phẩm', val: 'Có bảo ôn cách nhiệt / Không bảo ôn cách nhiệt' },
      { key: 'Vật liệu bảo ôn', val: 'Bông thủy tinh (Glasswool) hoặc bông Polyester chống ẩm' },
      { key: 'Đường kính thông dụng (D)', val: 'D100, D150, D200, D250, D300, D350, D400mm' },
      { key: 'Quy cách đóng gói', val: 'Cuộn nén tiêu chuẩn 8m – 10m / cuộn' },
      { key: 'Giới hạn nhiệt độ', val: '-30°C đến +110°C' },
      { key: 'Ứng dụng chính', val: 'Kết nối hộp miệng gió điều hòa, hút khí thải vệ sinh' }
    ],
    related: ['ong-gio-vuong', 'ong-gio-tron', 'ong-gio-cach-nhiet', 'van-gio']
  },
  {
    slug: 'van-gio',
    ten: 'Van gió cơ điện VCD, FD',
    nhom: 'Van & miệng gió',
    thuTu: 7,
    anhChinh: 'assets/images/van-gio.webp',
    gallery: [
      { src: 'assets/images/van-gio.webp', caption: 'Van gió cơ điện VCD, FD - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/ong-gio-vuong-bich-tdc.webp', caption: 'Thân khung van gia công tôn mạ kẽm bích TDC' },
      { src: 'assets/images/thuc-te/hop-mieng-gio-nhieu-co-tron.webp', caption: 'Cụm thiết bị phụ kiện đường ống gió hoàn thiện' },
      { src: 'assets/images/nang-luc-may-cat.webp', caption: 'Cắt CNC chi tiết cánh van và trục xoay' },
      { src: 'assets/images/nang-luc-day-chuyen.webp', caption: 'Lắp ráp cơ cấu tay gạt và cầu chì nhiệt' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Kiểm tra độ êm và kín khít trước khi xuất xưởng' }
    ],
    moTaNgan: 'Gia công các loại van điều chỉnh lưu lượng VCD, van dập lửa cầu chì nhiệt FD, van một chiều NRD bằng tôn mạ kẽm và inox cho hệ thống đường ống gió HVAC.',
    diemNoiBat: [
      'Trục van quay êm ái trên bạc lót đồng hoặc teflon, cánh van đóng mở nhẹ nhàng.',
      'Cầu chì nhiệt của van dập lửa tự ngắt chốt sập nhanh chóng khi nhiệt độ đạt ngưỡng 72°C.',
      'Khung bích TDC hoặc bích tròn đồng bộ, dễ dàng lắp ghép vào tuyến ống gió hiện hữu.',
      'Điều chỉnh lưu lượng chính xác, phục vụ hiệu quả công tác cân chỉnh lưu lượng (TAB).'
    ],
    moTaChiTietHtml: `
      <h3>Thiết bị điều tiết và an toàn đường ống</h3>
      <p>
        Trong một mạng lưới thông gió điều hòa, lưu lượng khí tại các nhánh ống thường không đồng đều do độ dài tuyến ống và trở lực cục bộ khác nhau. Van gió (Air Damper) là phụ kiện cơ khí thiết yếu giúp kỹ sư kiểm soát phân bổ lưu lượng và bảo vệ công trình khi có sự cố.
      </p>
      <h3>Các chủng loại van gió chính</h3>
      <ul>
        <li><strong>Van điều chỉnh lưu lượng (Volume Control Damper - VCD):</strong> Dùng tay gạt khóa góc hoặc bánh răng vít me để điều chỉnh độ mở cánh van, cân bằng gió lạnh cho từng khu vực phòng.</li>
        <li><strong>Van dập lửa (Fire Damper - FD):</strong> Lắp tại vị trí ống gió xuyên qua tường hoặc sàn ngăn cháy. Khi nhiệt độ luồng khí vượt quá 72°C (hoặc 280°C), cầu chì nhiệt (Fuse Link) sẽ chảy đứt, lò xo kéo sập các cánh van lại để cô lập lửa và khói độc.</li>
        <li><strong>Van một chiều (Non-Return Damper - NRD):</strong> Cánh van tự do mở ra khi có áp lực quạt gió thổi qua và tự động sập kín nhờ trọng lực khi quạt tắt, chống dòng khí thổi ngược.</li>
        <li><strong>Van gắn động cơ điện (Motorized Damper):</strong> Tích hợp mô-tơ điều khiển (on/off hoặc tỷ lệ) kết nối hệ thống quản lý tòa nhà BMS hoặc tủ báo cháy.</li>
      </ul>
      <h3>Độ hoàn thiện cơ khí tại xưởng</h3>
      <p>
        Thân van và cánh van được gia công từ tôn mạ kẽm hoặc inox có độ dày từ 0.8mm – 1.5mm. Các mép cánh được chấn gân tăng cứng, gối lên nhau kín khít để hạn chế rò rỉ gió khi đóng hoàn toàn.
      </p>
    `,
    thongSo: [
      { key: 'Chủng loại van', val: 'VCD (lưu lượng), FD (chặn lửa), NRD (một chiều), OBD (miệng gió)' },
      { key: 'Vật liệu khung & cánh', val: 'Tôn mạ kẽm Z8 – Z18 hoặc Inox theo yêu cầu' },
      { key: 'Cơ cấu vận hành', val: 'Tay gạt cơ học, cầu chì nhiệt 72°C, hoặc gắn mô-tơ điện actuator' },
      { key: 'Trục & bạc xoay', val: 'Trục thép mạ kẽm / inox, bạc xoay đồng thau hoặc teflon' },
      { key: 'Kiểu kết nối ống', val: 'Bích vuông TDC, bích V, hoặc cổ tròn kết nối măng-xông' },
      { key: 'Kích thước gia công', val: 'Sản xuất theo kích thước tiết diện đường ống thực tế' },
      { key: 'Ứng dụng chính', val: 'Cân chỉnh lưu lượng gió, ngăn cháy lan, chống dòng khí ngược' }
    ],
    related: ['mieng-gio', 'ong-gio-vuong', 'ong-gio-tron', 'ong-gio-chong-chay']
  },
  {
    slug: 'mieng-gio',
    ten: 'Miệng gió nhôm khuếch tán',
    nhom: 'Van & miệng gió',
    thuTu: 8,
    anhChinh: 'assets/images/mieng-gio.webp',
    gallery: [
      { src: 'assets/images/mieng-gio.webp', caption: 'Miệng gió nhôm khuếch tán - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/hop-mieng-gio-nhieu-co-tron.webp', caption: 'Hộp miệng gió tôn kẽm kết nối miệng gió nhôm' },
      { src: 'assets/images/thuc-te/cua-gio-chup-lay-gio-luoi-inox.webp', caption: 'Cửa gió nan lá sách chống mưa ngoài trời' },
      { src: 'assets/images/thuc-te/thi-cong-ong-gio-mem-hop-gio-am-tran.webp', caption: 'Lắp đặt miệng gió âm trần hoàn thiện' },
      { src: 'assets/images/dich-vu-1.webp', caption: 'Không gian nội thất lắp miệng gió khuếch tán' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Kho miệng gió nhôm sơn tĩnh điện RAL 9010' }
    ],
    moTaNgan: 'Cung cấp miệng gió khuếch tán, miệng gió nan bầu dục, miệng gió khe hẹp Linear và cửa gió ngoài trời bằng nhôm định hình sơn tĩnh điện RAL 9010 cao cấp.',
    diemNoiBat: [
      'Nhôm định hình A6063-T5 đùn ép nguyên khối sắc nét, chống rỉ sét và oxy hóa tối đa.',
      'Sơn tĩnh điện bột ngoài trời màu trắng RAL 9010 sang trọng, bền màu theo thời gian.',
      'Phân phối dòng khí êm ái, hạn chế tối đa tiếng ồn rít gió tại các điểm thoát trần.',
      'Khung lõi có thể tháo rời linh hoạt thuận tiện cho công tác vệ sinh và bảo dưỡng lưới lọc.'
    ],
    moTaChiTietHtml: `
      <h3>Điểm giao hòa giữa kỹ thuật HVAC và thẩm mỹ kiến trúc</h3>
      <p>
        Miệng gió (Air Diffuser / Grille) là thành phần duy nhất của toàn bộ hệ thống thông gió và điều hòa xuất hiện trực tiếp trước mắt người sử dụng trong không gian nội thất. Do đó, yêu cầu về độ sắc nét của mối ghép góc 45 độ, độ phẳng của các nan nhôm và bề mặt sơn tĩnh điện luôn đòi hỏi tiêu chuẩn hoàn thiện cao nhất.
      </p>
      <h3>Các mẫu mã miệng gió thông dụng</h3>
      <ul>
        <li><strong>Miệng khuếch tán vuông (Square Diffuser):</strong> Thổi gió tỏa đều 4 hướng, thường có quy cách mặt ngoài 600x600mm vừa vặn tấm trần thả thạch cao văn phòng.</li>
        <li><strong>Miệng nan bầu dục (Linear Bar Grille):</strong> Các nan nhôm thanh mảnh xếp song song, dùng làm miệng gió hồi hoặc cửa cấp gió gắn vách thạch cao.</li>
        <li><strong>Miệng gió khe hẹp (Slot Diffuser / Linear):</strong> Thiết kế khe hẹp tinh tế hiện đại, thường dùng cho các sảnh khách sạn 5 sao, trung tâm hội nghị và biệt thự cao cấp.</li>
        <li><strong>Cửa gió lá sách nan Z (Weather Louver):</strong> Nan hình chữ Z chống nước mưa tạt, kèm lưới inox chắn côn trùng dùng cho các vị trí lấy gió tươi hoặc thoát khí ngoài trời.</li>
      </ul>
      <h3>Phụ kiện hộp gió &amp; van chỉnh gió kèm theo</h3>
      <p>
        Cung cấp đồng bộ hộp gió (Plenum Box) bằng tôn tráng kẽm dán cách nhiệt có cổ nối ống mềm (D150, D200, D250...) và van điều chỉnh lưu lượng OBD dạng cánh bướm gắn trực tiếp sau khung miệng gió.
      </p>
    `,
    thongSo: [
      { key: 'Vật liệu chế tạo', val: 'Nhôm định hình A6063-T5 tiêu chuẩn đùn ép cơ khí' },
      { key: 'Lớp phủ hoàn thiện', val: 'Sơn tĩnh điện bột cao cấp màu trắng RAL 9010 (hoặc theo yêu cầu)' },
      { key: 'Mẫu mã thiết kế', val: 'Khuếch tán vuông 4 hướng, nan bầu dục, khe linear, nan Z ngoài trời' },
      { key: 'Kích thước tiêu chuẩn', val: '300x300, 450x450, 600x600mm hoặc gia công theo thiết kế' },
      { key: 'Phụ kiện kèm theo', val: 'Hộp gió (Plenum Box), van OBD cánh bướm, lưới lọc bụi, lưới côn trùng' },
      { key: 'Vị trí lắp dựng', val: 'Gắn âm trần thạch cao chìm, trần khung nổi hoặc gắn tường' },
      { key: 'Ứng dụng chính', val: 'Cấp gió lạnh, hồi gió điều hòa, cấp khí tươi, hút khí thải' }
    ],
    related: ['van-gio', 'ong-gio-mem', 'ong-gio-vuong', 'ong-gio-tron']
  },
  {
    slug: 'mang-cap',
    ten: 'Máng cáp & thang cáp',
    nhom: 'Máng cáp',
    thuTu: 9,
    anhChinh: 'assets/images/mang-cap.webp',
    gallery: [
      { src: 'assets/images/mang-cap.webp', caption: 'Máng cáp & thang cáp cơ điện - Ảnh sản phẩm tiêu chuẩn' },
      { src: 'assets/images/thuc-te/ong-gio-ton-ma-kem-phuc-thinh.webp', caption: 'Phôi thép tấm và tôn cuộn mạ kẽm chất lượng cao' },
      { src: 'assets/images/bento-may-cat.webp', caption: 'Đột dập CNC lỗ liên kết cơ khí chính xác' },
      { src: 'assets/images/nang-luc-day-chuyen.webp', caption: 'Dây chuyền bấn mép chữ C tăng cứng máng cáp' },
      { src: 'assets/images/nang-luc-may-cat.webp', caption: 'Gia công cút nối co ngang, tê máng' },
      { src: 'assets/images/anh-nha-xuong-lon.webp', caption: 'Khu tập kết máng cáp sơn tĩnh điện xưởng An Giang' }
    ],
    moTaNgan: 'Sản xuất máng cáp, thang cáp điện đột dập CNC tôn sơn tĩnh điện hoặc mạ kẽm nhúng nóng theo bản vẽ kỹ thuật cơ điện công trình nhà máy và tòa nhà.',
    diemNoiBat: [
      'Thép tấm độ dày đạt chuẩn (1.0mm – 2.0mm), gân chấn mép chữ C cứng cáp, chống võng máng.',
      'Bề mặt phủ sơn tĩnh điện bền màu hoặc mạ kẽm nhúng nóng kháng ăn mòn ngoài trời.',
      'Đột lỗ liên kết và thoát nhiệt đáy máng sắc sảo, thuận tiện thao tác buộc rải dây cáp.',
      'Phụ kiện đồng bộ đầy đủ: co ngang L, tê máng, chữ thập, co lên/xuống, bát nối và nắp đậy.'
    ],
    moTaChiTietHtml: `
      <h3>Hạ tầng bảo vệ mạng lưới dây cáp điện công trình</h3>
      <p>
        Trong các công trình nhà máy công nghiệp, xưởng may, chế biến thủy hải sản và tòa nhà cao tầng, hệ thống dây cáp điện động lực, dây chiếu sáng, cáp mạng viễn thông và dây tín hiệu điều khiển có mật độ rất lớn. Máng cáp (Cable Trunking), khay cáp (Cable Tray) và thang cáp (Cable Ladder) đóng vai trò khung đỡ bảo vệ tuyến cáp khỏi các va đập cơ học, bụi bẩn và động vật gặm nhấm, đồng thời giúp việc quản lý, nâng cấp đường dây trở nên khoa học và thẩm mỹ.
      </p>
      <h3>Độ chuẩn xác trong quy trình đột dập CNC</h3>
      <p>
        Toàn bộ chi tiết thân máng và phụ kiện co cút được lập trình đột lỗ liên kết bulong trên máy CNC, mép máng được chấn gập gân tăng cứng chữ C đều tăm tắp. Các cạnh mép kim loại sau khi đột cắt đều được xử lý bavia cẩn thận để loại bỏ cạnh sắc nhọn, đảm bảo tuyệt đối không làm trầy xước vỏ bọc cách điện của dây cáp trong quá trình kéo luồn dây.
      </p>
      <h3>Xử lý bề mặt hoàn thiện chuyên nghiệp</h3>
      <ul>
        <li><strong>Sơn tĩnh điện:</strong> Bề mặt được xử lý qua bể tẩy dầu, photphat hóa trước khi phun bột sơn tĩnh điện và sấy nhiệt độ cao, màu ghi sáng hoặc cam cảnh báo tiêu chuẩn. Thích hợp cho môi trường trong nhà xưởng sạch.</li>
        <li><strong>Mạ kẽm nhúng nóng / Tôn tráng kẽm:</strong> Thích hợp cho các môi trường có độ ẩm cao, gần biển hoặc các tuyến máng đi lộ thiên ngoài trời.</li>
      </ul>
    `,
    thongSo: [
      { key: 'Chủng loại máng', val: 'Máng cáp kín (Trunking), Khay cáp đột lỗ (Tray), Thang cáp (Ladder)' },
      { key: 'Vật liệu chế tạo', val: 'Thép tấm cán nguội / Tôn mạ kẽm / Inox (SUS 304)' },
      { key: 'Độ dày vật liệu', val: '1.0mm, 1.2mm, 1.5mm, 2.0mm (tùy tải trọng tuyến cáp)' },
      { key: 'Chiều dài tiêu chuẩn', val: '2.500mm – 3.000mm / cây máng' },
      { key: 'Kích thước phổ biến (W x H)', val: '100x50, 150x100, 200x100, 300x100, 400x100, 500x100mm...' },
      { key: 'Bề mặt hoàn thiện', val: 'Sơn tĩnh điện màu ghi sáng / Mạ kẽm nhúng nóng / Tôn mạ kẽm' },
      { key: 'Phụ kiện kèm theo', val: 'Nối máng, Co ngang 90°, Tê máng, Thập máng, Co lên, Co xuống, Nắp máng' }
    ],
    related: ['ong-gio-vuong', 'ong-gio-ton', 'van-gio', 'mieng-gio']
  }
];

// Map lookup by slug
const productMap = new Map();
PRODUCTS.forEach(p => productMap.set(p.slug, p));

// Load partials
const headerPartialPath = path.join(ROOT_DIR, 'tools', 'partials', 'header.html');
const footerPartialPath = path.join(ROOT_DIR, 'tools', 'partials', 'footer.html');
const floatingPartialPath = path.join(ROOT_DIR, 'tools', 'partials', 'floating.html');

if (!fs.existsSync(headerPartialPath) || !fs.existsSync(footerPartialPath) || !fs.existsSync(floatingPartialPath)) {
  console.error('[build-san-pham] ERROR: One or more partials missing in tools/partials/');
  process.exit(1);
}

const headerTpl = fs.readFileSync(headerPartialPath, 'utf8');
const footerTpl = fs.readFileSync(footerPartialPath, 'utf8');
const floatingTpl = fs.readFileSync(floatingPartialPath, 'utf8');

// Load routes.json
const routesPath = path.join(ROOT_DIR, 'tools', 'routes.json');
const rawRoutes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));

// Enhance routes with level, root, and url
const routes = rawRoutes.map(route => {
  const parts = route.path.split('/');
  const level = parts.length - 1;
  const root = level === 0 ? '' : (level === 1 ? '../' : '../../');
  const urlPath = route.path === 'index.html' ? '' : route.path.replace(/index\.html$/, '');
  return {
    ...route,
    file: route.path,
    level,
    root,
    urlPath
  };
});

function replaceBlock(content, startMarker, endMarker, replacement) {
  const startIndex = content.indexOf(startMarker);
  const endIndex = content.indexOf(endMarker);
  if (startIndex === -1 || endIndex === -1) {
    return { content, found: false };
  }
  const before = content.slice(0, startIndex + startMarker.length);
  const after = content.slice(endIndex);
  return {
    content: before + '\n' + replacement.trim() + '\n' + after,
    found: true
  };
}

function generateBreadcrumbJsonLd(route) {
  if (!route.breadcrumb || !route.breadcrumb.length) return '';
  const itemListElement = route.breadcrumb.map((b, idx) => {
    const name = b[0];
    const subUrl = b[1];
    const itemUrl = subUrl !== null 
      ? (subUrl === '' ? 'https://phucthinhkg.com/' : `https://phucthinhkg.com/${subUrl}`)
      : `https://phucthinhkg.com/${route.urlPath}`;
    return {
      '@type': 'ListItem',
      'position': idx + 1,
      'name': name,
      'item': itemUrl
    };
  });

  return `  <!-- Schema.org BreadcrumbList -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": ${JSON.stringify(itemListElement, null, 4)}
  }
  </script>`;
}

function generateMetaBlock(route) {
  const breadcrumbJson = generateBreadcrumbJsonLd(route);
  return `  <title>${route.title}</title>
  <meta name="title" content="${route.title}">
  <meta name="description" content="${route.description}">
  <meta name="robots" content="index, follow">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://phucthinhkg.com/${route.urlPath}">
  <meta property="og:title" content="${route.title}">
  <meta property="og:description" content="${route.description}">
  <meta property="og:image" content="${route.root}assets/images/logo.png">
  <meta property="og:locale" content="vi_VN">
${breadcrumbJson ? '\n' + breadcrumbJson : ''}`;
}

function processHeader(template, route) {
  const rootHref = route.level === 0 ? './' : route.root;
  let res = template.replaceAll('href="{{ROOT}}"', `href="${rootHref}"`);
  res = res.replaceAll('{{ROOT}}', route.root);
  // Mark active nav with aria-current="page"
  if (route.section) {
    const navRegex = new RegExp(`(<a[^>]*data-nav="${route.section}"[^>]*)>`, 'g');
    res = res.replace(navRegex, (match, prefix) => {
      if (!prefix.includes('aria-current=')) {
        return `${prefix} aria-current="page">`;
      }
      return match;
    });
  }
  return res;
}

function processFooter(template, route) {
  const rootHref = route.level === 0 ? './' : route.root;
  let res = template.replaceAll('href="{{ROOT}}"', `href="${rootHref}"`);
  return res.replaceAll('{{ROOT}}', route.root);
}

function processFloating(template, route) {
  const rootHref = route.level === 0 ? './' : route.root;
  let res = template.replaceAll('href="{{ROOT}}"', `href="${rootHref}"`);
  return res.replaceAll('{{ROOT}}', route.root);
}

function buildDetailPage(prod) {
  const route = routes.find(r => r.id === `sp-${prod.slug}`);
  const description = route?.description || prod.moTaNgan;

  // Process Partials
  const metaHtml = generateMetaBlock(route);
  const headerHtml = processHeader(headerTpl, route);
  const footerHtml = processFooter(footerTpl, route);
  const floatingHtml = processFloating(floatingTpl, route);

  // Product Schema (strictly without offers / ratings / reviews)
  const productImages = prod.gallery.map(g => `https://phucthinhkg.com/${g.src}`);
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': prod.ten,
    'image': productImages,
    'description': description,
    'brand': {
      '@type': 'Brand',
      'name': 'Phúc Thịnh KG'
    },
    'manufacturer': {
      '@type': 'Organization',
      'name': 'CÔNG TY TNHH PHÚC THỊNH KG',
      'url': 'https://phucthinhkg.com/'
    }
  };

  // Hidden Lightbox Triggers
  const galleryTriggersHtml = prod.gallery.map((g, idx) => `
    <a href="../../${g.src}" data-lightbox="sp" data-src="../../${g.src}" data-caption="${g.caption}" aria-label="Xem ảnh ${idx + 1}: ${g.caption}">
      <img src="../../${g.src}" alt="${g.caption}" loading="lazy">
    </a>
  `).join('');

  // Thumbnail buttons (5 items)
  const thumbnailsHtml = prod.gallery.slice(0, 5).map((g, idx) => {
    const isFifth = idx === 4 && prod.gallery.length > 5;
    const remainingCount = prod.gallery.length - 4;
    return `
      <button type="button" class="thumb-btn ${idx === 0 ? 'is-active' : ''}" data-thumb-index="${idx}" aria-label="Xem ảnh ${idx + 1}">
        <img src="../../${g.src}" alt="${g.caption}" width="80" height="80" loading="lazy">
        ${isFifth ? `<span class="thumb-more-overlay">+${remainingCount}</span>` : ''}
      </button>
    `;
  }).join('');

  // Highlights list
  const highlightsHtml = prod.diemNoiBat.map(item => `
    <li class="flex items-start gap-2.5">
      <svg class="w-4 h-4 text-ocean shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
      </svg>
      <span>${item}</span>
    </li>
  `).join('');

  // Specs Table Rows
  const thongSoRowsHtml = prod.thongSo.map(row => `
    <tr>
      <td class="font-semibold text-navy whitespace-nowrap">${row.key}</td>
      <td class="text-ink/80">${row.val}</td>
    </tr>
  `).join('');

  // Related Rail Cards (strictly 4 cards)
  const relatedItems = prod.related.map(slug => productMap.get(slug)).filter(Boolean);
  const relatedCardsHtml = relatedItems.map(item => `
    <article class="rail-item bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-slate-300 transition-colors">
      <a href="../../san-pham/${item.slug}/" class="block aspect-square bg-white p-4 border-b border-slate-100 overflow-hidden" aria-label="Xem chi tiết ${item.ten}">
        <img src="../../${item.anhChinh}" alt="${item.ten} - Xưởng Phúc Thịnh KG" width="280" height="280" loading="lazy" class="w-full h-full object-contain mx-auto">
      </a>
      <div class="p-4 flex flex-col flex-1 min-w-0">
        <p class="text-xs text-ink/55 font-medium mb-1 truncate">${item.nhom}</p>
        <h3 class="text-[15px] md:text-[17px] font-bold text-navy line-clamp-2 mb-3 leading-snug">
          <a href="../../san-pham/${item.slug}/" class="hover:text-ocean transition-colors">${item.ten}</a>
        </h3>
        <div class="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <a href="../../san-pham/${item.slug}/" class="text-sm font-semibold text-ocean hover:underline whitespace-nowrap inline-flex items-center gap-1">
            <span>Xem chi tiết</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
          </a>
          <a href="../../lien-he/?sp=${item.slug}#bao-gia" data-quote-product="${item.slug}" class="w-9 h-9 rounded-xl border border-slate-200 hover:border-ocean hover:bg-ocean/10 text-ink/70 hover:text-ocean flex items-center justify-center transition-colors shrink-0" aria-label="Báo giá ${item.ten}" title="Báo giá ${item.ten}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
          </a>
        </div>
      </div>
    </article>
  `).join('');

  let html = `<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- META START -->
  <!-- META END -->

  <!-- Page Specific Stylesheet -->
  <link rel="stylesheet" href="../../assets/css/pages/chi-tiet-san-pham.css">

  <!-- Schema.org Product Structured Data (Strictly without offers/reviews) -->
  <script type="application/ld+json">
${JSON.stringify(productSchema, null, 2)}
  </script>

  <!-- Favicon -->
  <link rel="icon" type="image/png" href="../../assets/images/favicon.png">
  <link rel="apple-touch-icon" href="../../assets/images/favicon.png">

  <!-- Google Fonts: Be Vietnam Pro -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
    rel="stylesheet">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="../../assets/js/tailwind.config.js"></script>

  <!-- Custom Stylesheet -->
  <link rel="stylesheet" href="../../assets/css/style.css">

  <!-- Main JavaScript Engine (Deferred) -->
  <script src="../../assets/js/main.js" defer></script>
</head>

<body class="antialiased selection:bg-aqua selection:text-navy relative bg-white" data-page="sp-${prod.slug}" data-section="san-pham" data-root="../../" data-header="solid">

  <!-- Accessibility: Skip to Main Content -->
  <a href="#main-content" class="skip-link">Bỏ qua đến nội dung chính</a>

  <!-- PARTIAL:header START -->
  <!-- PARTIAL:header END -->

  <main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- Breadcrumb Bar (Thanh sáng bg-mist, không hero to) -->
    <div class="bg-mist border-b border-slate-200 py-3.5 md:py-4">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <nav class="flex items-center gap-2 text-xs text-ink/60 flex-wrap" aria-label="Breadcrumb">
          <a href="../../" class="hover:text-ocean transition-colors flex items-center gap-1">
            <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
            <span>Trang chủ</span>
          </a>
          <span class="text-slate-300">/</span>
          <a href="../" class="hover:text-ocean transition-colors">Sản phẩm</a>
          <span class="text-slate-300">/</span>
          <a href="../?nhom=${encodeURIComponent(prod.nhom)}" class="hover:text-ocean transition-colors">${prod.nhom}</a>
          <span class="text-slate-300">/</span>
          <span class="text-navy font-semibold truncate max-w-[60vw]" aria-current="page">${prod.ten}</span>
        </nav>
      </div>
    </div>

    <!-- Product Overview Main Block (Khối chính) -->
    <section class="py-8 md:py-12 bg-white" aria-labelledby="product-title">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <div class="grid lg:grid-cols-10 gap-8 lg:gap-12 items-start">

          <!-- Left Column: Gallery (lg:col-span-4) -->
          <div class="lg:col-span-4 min-w-0">
            <!-- Main Large Image Box -->
            <div id="gallery-main-box" class="gallery-main-box aspect-square rounded-2xl border border-slate-200 bg-white p-6 relative group overflow-hidden flex items-center justify-center" tabindex="0" role="button" aria-label="Xem ảnh phóng to: ${prod.ten}">
              <!-- TODO: DỮ LIỆU MẪU – ảnh minh họa chờ ảnh sản phẩm thật -->
              <img id="gallery-main-img" src="../../${prod.anhChinh}" alt="${prod.ten} - Xưởng Phúc Thịnh KG An Giang" width="500" height="500" class="w-full h-full object-contain mx-auto select-none pointer-events-none transition-transform duration-300 group-hover:scale-105">
              
              <!-- Hidden Lightbox Triggers for all gallery images -->
              <div class="sr-only" aria-hidden="true">
                ${galleryTriggersHtml}
              </div>

              <!-- Prev / Next Navigation Buttons (Only if > 1 image) -->
              <button type="button" id="gallery-prev-btn" class="gallery-nav-btn absolute left-3 top-1/2 -translate-y-1/2" aria-label="Ảnh trước">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <button type="button" id="gallery-next-btn" class="gallery-nav-btn absolute right-3 top-1/2 -translate-y-1/2" aria-label="Ảnh tiếp theo">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
              </button>

              <!-- Counter Pill -->
              <span id="gallery-counter" class="absolute bottom-3 right-3 bg-navy/70 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full font-mono font-medium pointer-events-none">
                1 / ${prod.gallery.length}
              </span>
            </div>

            <!-- Thumbnail Strip (5 columns) -->
            <div class="mt-3 grid grid-cols-5 gap-2">
              ${thumbnailsHtml}
            </div>

            <p class="text-[11px] text-ink/45 mt-2.5 text-center flex items-center justify-center gap-1">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              <span>Bấm vào ảnh để phóng to lightbox (Esc để đóng)</span>
            </p>
          </div>

          <!-- Right Column: Product Meta, Details & CTA (lg:col-span-6) -->
          <div class="lg:col-span-6 min-w-0 flex flex-col">
            <p class="text-xs font-bold uppercase tracking-[.16em] text-ink/55 mb-2">${prod.nhom}</p>
            <h1 id="product-title" class="text-[26px] md:text-[34px] font-extrabold text-navy leading-tight [text-wrap:balance]">
              ${prod.ten}
            </h1>

            <!-- Meta Table dl -->
            <dl class="mt-5 border-y border-slate-200 divide-y divide-slate-100 text-sm">
              <div class="flex justify-between py-2.5">
                <dt class="text-ink/55 font-medium">Mã sản phẩm</dt>
                <dd class="text-navy font-semibold">[Đang cập nhật]</dd>
              </div>
              <div class="flex justify-between py-2.5">
                <dt class="text-ink/55 font-medium">Thương hiệu</dt>
                <dd class="text-navy font-semibold">Phúc Thịnh KG <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Thương hiệu gia công Phúc Thịnh KG --></dd>
              </div>
              <div class="flex justify-between py-2.5">
                <dt class="text-ink/55 font-medium">Xuất xứ</dt>
                <dd class="text-navy font-semibold">Gia công tại xưởng An Giang</dd>
              </div>
              <div class="flex justify-between py-2.5">
                <dt class="text-ink/55 font-medium">Tình trạng</dt>
                <dd class="text-emerald-700 font-semibold flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>Gia công theo đơn</span>
                </dd>
              </div>
            </dl>

            <!-- Short Description -->
            <p class="mt-5 text-sm md:text-base text-ink/70 leading-relaxed">
              ${prod.moTaNgan}
            </p>

            <!-- Key Feature Highlights -->
            <div class="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
              <p class="text-xs font-bold text-navy uppercase tracking-wider mb-2.5">Ưu điểm &amp; Đặc tính kỹ thuật nổi bật:</p>
              <ul class="space-y-2 text-sm text-ink/80">
                ${highlightsHtml}
              </ul>
            </div>

            <!-- CTA Group -->
            <div class="mt-6 grid sm:grid-cols-2 gap-3">
              <a href="tel:0903995595" class="btn-primary min-h-[48px] w-full flex items-center justify-center gap-2 text-sm font-bold shadow-md" aria-label="Gọi 0903 995 595">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span>Gọi 0903 995 595</span>
              </a>

              <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer" class="min-h-[48px] w-full rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-navy font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all">
                <img src="../../assets/images/zalo-icon.svg" alt="Zalo" class="w-5 h-5" width="20" height="20">
                <span>Chat Zalo</span>
              </a>

              <div class="sm:col-span-2">
                <a href="../../lien-he/?sp=${prod.slug}#bao-gia" data-quote-product="${prod.slug}" class="min-h-[48px] w-full rounded-full border-2 border-ocean text-ocean hover:bg-ocean hover:text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                  <span>Nhận báo giá theo bản vẽ</span>
                </a>
              </div>
            </div>

            <!-- Delivery Footnote -->
            <p class="text-xs text-ink/55 mt-4 flex items-center gap-2">
              <svg class="w-4 h-4 text-ocean shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
              <span>Giao hàng tận chân công trình khu vực An Giang &amp; các tỉnh miền Tây.</span>
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- Details & Specs Section (#chi-tiet) -->
    <section id="chi-tiet" class="pb-14 md:pb-20 bg-white" aria-labelledby="chi-tiet-heading">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <h2 id="chi-tiet-heading" class="sr-only">Mô tả sản phẩm &amp; Thông số kỹ thuật</h2>

        <div id="chi-tiet-container" class="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          
          <!-- Desktop Tab Bar (>= 1024px) -->
          <div class="details-tab-nav border-b border-slate-200 bg-slate-50/70 px-6 hidden lg:flex items-center gap-2" role="tablist" aria-label="Nội dung chi tiết sản phẩm">
            <button type="button" class="tab-trigger is-active" role="tab" id="tab-btn-mo-ta" data-tab-target="panel-mo-ta" aria-selected="true" aria-controls="panel-mo-ta">
              Mô tả sản phẩm
            </button>
            <button type="button" class="tab-trigger" role="tab" id="tab-btn-thong-so" data-tab-target="panel-thong-so" aria-selected="false" aria-controls="panel-thong-so">
              Thông số kỹ thuật
            </button>
          </div>

          <!-- Section 1: Mô tả sản phẩm -->
          <div class="stacked-section border-b border-slate-200 lg:border-b-0">
            <!-- Stacked Header for Mobile/Tablet (< 1024px) -->
            <p class="stacked-section-header text-base font-bold text-navy p-5 pb-2 border-b border-slate-100 lg:hidden">
              Mô tả sản phẩm
            </p>

            <!-- Panel Body -->
            <div id="panel-mo-ta" class="tab-panel is-active p-5 sm:p-6 md:p-8" role="tabpanel" aria-labelledby="tab-btn-mo-ta">
              <div class="stacked-content">
                <div class="prose-pt">
                  ${prod.moTaChiTietHtml}
                </div>
                <div class="stacked-fade" aria-hidden="true"></div>
              </div>
              <!-- Mobile Read More Toggle Button -->
              <div class="stacked-toggle-wrap lg:hidden mt-2">
                <button type="button" class="stacked-toggle-btn rounded-xl" aria-expanded="false" aria-controls="panel-mo-ta">
                  <span class="stacked-toggle-text">Xem thêm</span>
                  <span class="stacked-toggle-icon" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Section 2: Thông số kỹ thuật -->
          <div class="stacked-section">
            <!-- Stacked Header for Mobile/Tablet (< 1024px) -->
            <p class="stacked-section-header text-base font-bold text-navy p-5 pb-2 border-b border-slate-100 lg:hidden">
              Thông số kỹ thuật
            </p>

            <!-- Panel Body -->
            <div id="panel-thong-so" class="tab-panel p-5 sm:p-6 md:p-8" role="tabpanel" aria-labelledby="tab-btn-thong-so">
              <div class="stacked-content">
                <div class="prose-pt">
                  <div class="table-responsive">
                    <table>
                      <thead>
                        <tr>
                          <th class="w-1/3">Chỉ tiêu kỹ thuật</th>
                          <th class="w-2/3">Quy cách &amp; Giá trị tiêu chuẩn</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${thongSoRowsHtml}
                      </tbody>
                    </table>
                  </div>
                  <p class="text-xs text-ink/55 italic mt-3">
                    * Thông số chi tiết theo bản vẽ và yêu cầu kỹ thuật của từng công trình.
                  </p>
                </div>
                <div class="stacked-fade" aria-hidden="true"></div>
              </div>
              <!-- Mobile Read More Toggle Button -->
              <div class="stacked-toggle-wrap lg:hidden mt-2">
                <button type="button" class="stacked-toggle-btn rounded-xl" aria-expanded="false" aria-controls="panel-thong-so">
                  <span class="stacked-toggle-text">Xem thêm</span>
                  <span class="stacked-toggle-icon" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Related Products Rail Section (#lien-quan) -->
    <section id="lien-quan" class="bg-mist py-12 md:py-16 border-t border-slate-200" aria-labelledby="lien-quan-heading">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <div class="flex items-center justify-between mb-6 sm:mb-8 flex-wrap gap-4">
          <div>
            <p class="text-xs font-bold uppercase tracking-[.2em] text-ink/55 mb-1">GIA CÔNG ĐỒNG BỘ</p>
            <h2 id="lien-quan-heading" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight [text-wrap:balance]">
              Sản phẩm liên quan
            </h2>
          </div>
          <div class="flex items-center gap-3">
            <a href="../" class="text-sm font-bold text-ocean hover:underline inline-flex items-center gap-1">
              <span>Xem tất cả sản phẩm</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </a>
            <div class="hidden md:flex items-center gap-2">
              <button type="button" class="rail-btn" data-rail-prev aria-label="Sản phẩm trước">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <button type="button" class="rail-btn" data-rail-next aria-label="Sản phẩm tiếp theo">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Rail Wrap -->
        <div class="rail-wrap">
          <div class="rail">
            ${relatedCardsHtml}
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- PARTIAL:footer START -->
  <!-- PARTIAL:footer END -->

  <!-- PARTIAL:floating START -->
  <!-- PARTIAL:floating END -->

  <!-- Page Specific JavaScript Engine (Deferred) -->
  <script src="../../assets/js/pages/chi-tiet-san-pham.js" defer></script>

</body>

</html>
`;

  // Apply replaceBlock for partials & meta so format is 100% identical to sync-layout.mjs
  html = replaceBlock(html, '<!-- PARTIAL:header START -->', '<!-- PARTIAL:header END -->', headerHtml).content;
  html = replaceBlock(html, '<!-- PARTIAL:footer START -->', '<!-- PARTIAL:footer END -->', footerHtml).content;
  html = replaceBlock(html, '<!-- PARTIAL:floating START -->', '<!-- PARTIAL:floating END -->', floatingHtml).content;
  html = replaceBlock(html, '<!-- META START -->', '<!-- META END -->', metaHtml).content;

  return html;
}

// Build all 9 products
console.log('[build-san-pham] Starting generation of 9 product detail pages...');
let builtCount = 0;

for (const prod of PRODUCTS) {
  const dirPath = path.join(ROOT_DIR, 'san-pham', prod.slug);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  const filePath = path.join(dirPath, 'index.html');
  const content = buildDetailPage(prod);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[build-san-pham] Built: san-pham/${prod.slug}/index.html`);
  builtCount++;
}

console.log(`[build-san-pham] Completed successfully! ${builtCount} pages generated.`);
