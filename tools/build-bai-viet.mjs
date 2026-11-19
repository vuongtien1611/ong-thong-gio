/**
 * tools/build-bai-viet.mjs
 * Script tạo 3 trang chi tiết bài viết tin tức đồng bộ, giữ nguyên khối PARTIAL và META có sẵn.
 * CÔNG TY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// 3 bài viết tin tức chi tiết
const articles = [
  {
    slug: 'bang-gia-ong-gio-tham-khao',
    imgNum: 1,
    category: 'BÁO GIÁ',
    title: 'Bảng giá ống gió tham khảo: các yếu tố ảnh hưởng chi phí',
    shortTitle: 'Bảng giá ống gió tham khảo',
    datePublished: '2024-04-10',
    dateFormatted: '10/04/2024',
    bodyImg: 'dich-vu-1.webp',
    bodyImgCaption: 'Gia công module ống gió bích TDC và dán bảo ôn tại xưởng An Giang',
    lead: 'Tổng hợp các yếu tố kỹ thuật chi phối giá thành sản xuất và thi công đường ống gió công nghiệp, giúp chủ đầu tư và nhà thầu MEP ước tính dự toán chi phí chuẩn xác nhất.',
    sections: [
      {
        h2: 'Giá thành ống gió phụ thuộc vào những yếu tố nào?',
        content: `<p>
          Trong dự toán cơ điện MEP, chi phí hệ thống đường ống gió thường chiếm tỷ trọng đáng kể. Nhiều chủ đầu tư thường thắc mắc vì sao cùng một mặt bằng diện tích nhưng báo giá giữa các đơn vị thi công lại có sự chênh lệch. Trên thực tế, đơn giá gia công và lắp đặt ống gió không cố định mà chịu sự chi phối của 6 yếu tố kỹ thuật cốt lõi:
        </p>
        <ul>
          <li><strong>Chủng loại vật liệu:</strong> Phôi tôn mạ kẽm (độ mạ kẽm Z8 đến Z18) có giá thành tiết kiệm hơn nhiều so với thép không gỉ Inox 304 hay Inox 201.</li>
          <li><strong>Độ dày kim loại tấm:</strong> Tùy theo kích thước cạnh lớn nhất và dải áp suất làm việc, độ dày tôn dao động từ 0.48mm, 0.58mm, 0.75mm, 0.95mm đến 1.15mm theo tiêu chuẩn chế tạo cơ khí.</li>
          <li><strong>Hình dạng và kiểu bích nối:</strong> Ống vuông bích TDC liền thân, nẹp C hoặc bích thép góc V đòi hỏi lượng nhân công và phụ kiện nẹp khác nhau so với ống tròn xoắn.</li>
          <li><strong>Yêu cầu bọc cách nhiệt bảo ôn:</strong> Tuyến ống cấp lạnh cần bọc thêm lớp mút xốp PE foam tráng bạc hoặc cao su lưu hóa chống đọng sương, làm tăng chi phí vật tư phụ và công dán phẳng.</li>
          <li><strong>Tỷ lệ phụ kiện đường ống:</strong> Tuyến ống có nhiều đoạn cong, co cút chuyển hướng, côn thu giảm cấp và chạc chia nhánh đòi hỏi diện tích tôn cắt phôi lớn và thời gian gia công thủ công nhiều hơn ống thẳng tiêu chuẩn.</li>
          <li><strong>Điều kiện mặt bằng và cao độ thi công:</strong> Lắp đặt trên cao độ trần lớn (>6m) cần giàn giáo cơ động hoặc xe nâng chuyên dụng, ảnh hưởng trực tiếp đến chi phí nhân công treo lắp.</li>
        </ul>`
      },
      {
        h2: 'Bảng đánh giá mức độ ảnh hưởng của các yếu tố chi phí',
        content: `<p>Dưới đây là bảng tổng hợp mức độ tác động của từng yếu tố lên bảng giá tổng thể của gói thầu đường ống gió:</p>
        <div class="not-prose my-4 overflow-hidden rounded-xl border border-slate-200">
          <table class="table-so-sanh text-sm text-ink/80 divide-y divide-slate-200 m-0">
            <caption class="sr-only">Bảng phân tích mức độ ảnh hưởng chi phí ống gió</caption>
            <tbody class="divide-y divide-slate-200 bg-white">
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Chủng loại vật liệu</th>
                <td class="p-3.5 text-left"><span class="inline-block px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 font-bold text-xs mr-2">Rất cao</span> Quyết định trực tiếp giá trị phôi kim loại tấm đầu vào (tôn mạ kẽm vs inox).</td>
              </tr>
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Độ dày tôn mạ kẽm</th>
                <td class="p-3.5 text-left"><span class="inline-block px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-bold text-xs mr-2">Cao</span> Thay đổi từ 0.58mm lên 0.95mm làm tăng khối lượng tôn kg/m² tương ứng.</td>
              </tr>
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Bọc bảo ôn cách nhiệt</th>
                <td class="p-3.5 text-left"><span class="inline-block px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-bold text-xs mr-2">Cao</span> Chi phí mút xốp PE foam, keo dán chuyên dụng và công thợ dán phẳng bề mặt.</td>
              </tr>
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Tỷ lệ phụ kiện co cút</th>
                <td class="p-3.5 text-left"><span class="inline-block px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-bold text-xs mr-2">Cao</span> Chi phí khấu hao phôi cắt CNC và nhân công ghép mí cơ khí tỉ mỉ.</td>
              </tr>
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Kết cấu bích liên kết</th>
                <td class="p-3.5 text-left"><span class="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-ocean font-bold text-xs mr-2">Trung bình</span> Bích TDC tiết kiệm chi phí hơn so với bích thép hình V hàn truyền thống.</td>
              </tr>
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Cao độ mặt bằng thi công</th>
                <td class="p-3.5 text-left"><span class="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-ocean font-bold text-xs mr-2">Trung bình</span> Ảnh hưởng định mức thời gian lắp dựng và thiết bị giàn giáo phụ trợ.</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      {
        h2: 'Cách tính diện tích khối lượng m² ống gió cơ bản',
        content: `<p>
          Trong thương thảo hợp đồng cơ điện, đơn vị tính phổ biến nhất là mét vuông (m²) diện tích tôn phát triển. Nắm rõ công thức tính toán giúp kỹ sư dự toán dễ dàng kiểm tra tính chính xác của bảng bóc tách:
        </p>
        <ul>
          <li><strong>Ống gió vuông và chữ nhật:</strong> Diện tích đoạn ống thẳng được tính theo công thức chu vi nhân với chiều dài: $S = 2 \times (W + H) \times L$ (trong đó W là chiều rộng, H là chiều cao tiết diện, L là chiều dài đoạn ống).</li>
          <li><strong>Ống gió tròn xoắn:</strong> Diện tích bằng chu vi hình tròn nhân với chiều dài: $S = \pi \times D \times L$ (trong đó D là đường kính trong của ống).</li>
          <li><strong>Phụ kiện co cút, côn thu, chạc chia:</strong> Do có hình dạng cong phức tạp, diện tích được bóc tách từ phần mềm trải phôi chuyên dụng CNC và nhân hệ số hao hụt phôi cơ khí tiêu chuẩn (thường từ 1.1 đến 1.15).</li>
        </ul>`
      },
      {
        h2: 'Cần chuẩn bị gì để nhận báo giá nhanh nhất',
        content: `<p>
          Để xưởng sản xuất có thể gửi bảng dự toán chi tiết và tối ưu chi phí nhất trong vòng 24 giờ, quý khách hàng và nhà thầu nên chuẩn bị sẵn các thông tin sau:
        </p>
        <h3>Bản vẽ mặt bằng bố trí đường ống (MEP / Shop drawing)</h3>
        <p>Bản vẽ thể hiện rõ kích thước các tuyến ống (chiều rộng × chiều cao hoặc đường kính), vị trí bố trí miệng gió và các phụ kiện van gió trên tuyến.</p>
        <h3>Bảng kê quy cách kích thước và yêu cầu vật liệu</h3>
        <p>Ghi rõ chủng loại vật liệu yêu cầu (tôn mạ kẽm hay inox), độ dày tôn cho từng dải kích thước và quy cách bảo ôn cách nhiệt nếu có.</p>
        <h3>Tiến độ thi công và địa điểm bàn giao</h3>
        <p>Thời gian cần hàng tại chân công trình và địa điểm bàn giao cụ thể tại An Giang hoặc các tỉnh miền Tây để tính toán phương án vận chuyển tối ưu.</p>`
      },
      {
        h2: 'Bảng giá gia công chi tiết tham khảo',
        content: `<div class="not-prose my-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 text-center max-w-2xl mx-auto">
          <p class="text-xs font-bold uppercase tracking-wider text-ocean mb-2">THÔNG BÁO DỰ TOÁN</p>
          <h3 class="text-lg font-bold text-navy mb-2">Bảng giá chi tiết: [Đang cập nhật]</h3>
          <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Bảng đơn giá ước tính gia công theo m2 tôn -->
          <p class="text-sm text-ink/70 leading-relaxed mb-5">
            Do giá phôi tôn mạ kẽm biến động theo thị trường sắt thép từng thời điểm, xưởng Phúc Thịnh KG cung cấp bảng báo giá chính xác theo bóc tách bản vẽ kỹ thuật thực tế để đảm bảo quyền lợi giá gốc tốt nhất cho quý khách.
          </p>
          <a href="../../lien-he/#bao-gia" class="btn-primary text-xs sm:text-sm">Gửi bản vẽ nhận báo giá chi tiết</a>
        </div>`
      }
    ],
    relatedRealSlugs: ['chon-ong-gio-nha-xuong-kho-lanh', 'quy-trinh-thi-cong-ong-gio'],
    relatedDummy: [
      {
        title: 'Tiêu chuẩn nghiệm thu độ kín khít đường ống gió HVAC',
        cat: 'TIÊU CHUẨN',
        img: 'du-an-3.webp',
        desc: 'Phương pháp thử khói và đo rò rỉ áp suất tĩnh theo tiêu chuẩn SMACNA và TCVN.'
      },
      {
        title: 'Các loại van gió thông dụng trong tòa nhà và nhà máy',
        cat: 'VẬT TƯ',
        img: 'du-an-4.webp',
        desc: 'Phân biệt van một chiều NRD, van dập lửa FD và van chỉnh lưu lượng VCD.'
      }
    ]
  },
  {
    slug: 'chon-ong-gio-nha-xuong-kho-lanh',
    imgNum: 2,
    category: 'KIẾN THỨC',
    title: 'Chọn ống gió cho nhà xưởng và kho lạnh',
    shortTitle: 'Chọn ống gió nhà xưởng & kho lạnh',
    datePublished: '2024-04-18',
    dateFormatted: '18/04/2024',
    bodyImg: 'dich-vu-4.webp',
    bodyImgCaption: 'Tuyến ống gió cấp lạnh bảo ôn dán bạc kín khít trong môi trường chế biến lạnh',
    lead: 'Phân tích các tiêu chí kỹ thuật khi lựa chọn chủng loại ống gió, vật liệu tôn mạ kẽm hay inox và giải pháp bảo ôn chống đọng sương cho nhà xưởng và kho lạnh bảo quản.',
    sections: [
      {
        h2: 'Đặc thù thông gió nhà xưởng và yêu cầu cách nhiệt kho lạnh',
        content: `<p>
          Trong thiết kế cơ điện công nghiệp, môi trường nhà xưởng sản xuất và kho lạnh bảo quản đặt ra hai bài toán kỹ thuật hoàn toàn khác biệt:
        </p>
        <p>
          <strong>Hệ thống thông gió nhà xưởng:</strong> Mục tiêu cốt lõi là giải nhiệt, đối lưu không khí liên tục và đào thải khí nóng, bụi bẩn công nghiệp sinh ra từ máy móc. Tuyến ống đòi hỏi tiết diện lớn, lưu lượng gió cao và kết cấu bền chắc để chịu được rung động lâu dài.
        </p>
        <p>
          <strong>Đường ống gió kho lạnh & chế biến thực phẩm:</strong> Yêu cầu quan trọng nhất là bảo toàn nhiệt độ âm, ngăn chặn thất thoát nhiệt lạnh và triệt tiêu hoàn toàn hiện tượng đọng sương bề mặt. Ngoài ra, vật liệu ống phải đáp ứng tiêu chuẩn vệ sinh an toàn thực phẩm nghiêm ngặt, không bị nấm mốc hoặc rỉ sét trong môi trường độ ẩm cao.
        </p>`
      },
      {
        h2: 'So sánh các loại ống gió phổ biến trong công nghiệp',
        content: `<p>Để đưa ra lựa chọn chính xác cho từng hạng mục công trình, bảng đối chiếu dưới đây phân tích các đặc tính khí động học và ứng dụng thực tế:</p>
        <div class="not-prose my-4 overflow-hidden rounded-xl border border-slate-200">
          <table class="table-so-sanh text-sm text-ink/80 divide-y divide-slate-200 m-0">
            <caption class="sr-only">Bảng so sánh các chủng loại ống gió</caption>
            <tbody class="divide-y divide-slate-200 bg-white">
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Ống vuông bích TDC</th>
                <td class="p-3.5 text-left">Tiết diện chữ nhật tiết kiệm chiều cao thông thủy trần, dễ treo lắp sát dầm sàn; phân nhánh linh hoạt. Thích hợp cho mạng lưới phân phối gió điều hòa trung tâm và cấp gió tươi.</td>
              </tr>
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Ống gió tròn xoắn</th>
                <td class="p-3.5 text-left">Trở lực dòng khí rất thấp, độ ồn êm ái, độ cứng cơ học cao nhờ gân xoắn liên tục. Thích hợp cho tuyến gom gió chính, thông gió trục đứng tòa nhà và hệ thống hút bụi nhà xưởng.</td>
              </tr>
              <tr>
                <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">Ống gió dán cách nhiệt sẵn</th>
                <td class="p-3.5 text-left">Được dán lớp mút xốp PE foam tráng bạc đồng bộ bằng máy ép tại xưởng, loại bỏ hoàn toàn bọt khí bên trong. Lựa chọn bắt buộc cho kho đông lạnh, phòng sạch và ống gió hồi lạnh.</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      {
        h2: 'Lựa chọn vật liệu: Tôn mạ kẽm tiêu chuẩn hay Inox 304?',
        content: `<p>Vật liệu chế tạo quyết định trực tiếp tuổi thọ công trình và chi phí đầu tư ban đầu:</p>
        <h3>Tôn mạ kẽm (Galvanized Steel)</h3>
        <p>
          Là vật liệu phổ biến nhất trong hơn 90% công trình nhà xưởng tiêu chuẩn. Lớp mạ kẽm Z8 đến Z18 bảo vệ phôi thép chống oxy hóa tốt trong điều kiện không khí thông thường. Với chi phí hợp lý và độ dẻo cơ học dễ gia công mí bích, tôn mạ kẽm là phương án tối ưu cho nhà xưởng may mặc, lắp ráp linh kiện và kho chứa khô ráo.
        </p>
        <h3>Thép không gỉ Inox 304 (Stainless Steel)</h3>
        <p>
          Bắt buộc sử dụng trong các khu vực có độ ẩm bão hòa, xưởng chế biến thủy hải sản ven biển hoặc phòng sạch có tiếp xúc hơi hóa chất tẩy rửa axit nhẹ. Inox 304 có khả năng kháng ăn mòn vượt trội, bề mặt nhẵn bóng dễ lau chùi khử khuẩn và tuổi thọ trên 20 năm, đáp ứng trọn vẹn tiêu chuẩn HACCP và ISO 22000.
        </p>`
      },
      {
        h2: 'Lưu ý kỹ thuật quan trọng khi lắp đặt ống gió kho lạnh',
        content: `<p>
          Khi thi công đường ống trong môi trường nhiệt lạnh âm sâu, kỹ sư cần tuân thủ 3 nguyên tắc bảo vệ nhiệt nghiêm ngặt:
        </p>
        <ul>
          <li><strong>Triệt tiêu hiện tượng cầu nhiệt tại quang treo:</strong> Tuyệt đối không để kim loại của ty treo hoặc thanh đỡ tiếp xúc trực tiếp vào vỏ ống gió. Phải chèn gối đỡ gỗ tẩm sáp cách nhiệt hoặc đế nhựa PU foam đúc sẵn tại mọi điểm tỳ đỡ.</li>
          <li><strong>Dán kín tuyệt đối toàn bộ mối ghép bảo ôn:</strong> Sử dụng băng keo bạc có lớp keo dính chịu nhiệt độ âm, miết phẳng mọi mí nối mút xốp. Một khe hở nhỏ cũng sẽ khiến không khí ẩm bên ngoài lọt vào, ngưng tụ thành giọt nước và gây đóng băng rách nát lớp mút.</li>
          <li><strong>Lựa chọn miệng gió chống đọng sương:</strong> Ưu tiên dùng miệng gió nhựa ABS hoặc nhôm sơn tĩnh điện có lớp đệm cao su ngăn hơi lạnh truyền sang bề mặt trần thạch cao.</li>
        </ul>
        <p>
          Xem thêm chi tiết tại danh mục sản phẩm <a href="../../san-pham/ong-gio-dan-cach-nhiet/" class="text-ocean font-semibold hover:underline">Ống gió dán cách nhiệt</a> và dịch vụ <a href="../../thi-cong/ong-gio-kho-lanh/" class="text-ocean font-semibold hover:underline">Thi công ống gió kho lạnh</a>.
        </p>`
      }
    ],
    relatedRealSlugs: ['bang-gia-ong-gio-tham-khao', 'quy-trinh-thi-cong-ong-gio'],
    relatedDummy: [
      {
        title: 'Giải pháp tiêu âm giảm ồn cho hệ thống quạt thông gió',
        cat: 'KỸ THUẬT',
        img: 'du-an-1.webp',
        desc: 'Thiết kế hộp tiêu âm tôn đục lỗ và mút hột gà triệt tiêu rung chấn động cơ.'
      },
      {
        title: 'Quy chuẩn thông gió tầng hầm và hút khói sự cố',
        cat: 'TIÊU CHUẨN',
        img: 'du-an-3.webp',
        desc: 'Tính toán lưu lượng hút khói hành lang và tạo áp buồng thang theo QCVN 06.'
      }
    ]
  },
  {
    slug: 'quy-trinh-thi-cong-ong-gio',
    imgNum: 3,
    category: 'HƯỚNG DẪN KỸ THUẬT',
    title: 'Quy trình thi công ống gió từ A đến Z',
    shortTitle: 'Quy trình thi công ống gió từ A đến Z',
    datePublished: '2024-04-25',
    dateFormatted: '25/04/2024',
    bodyImg: 'nang-luc-may-cat.webp',
    bodyImgCaption: 'Công đoạn cắt phôi tôn mạ kẽm bằng máy CNC Plasma tại xưởng sản xuất An Giang',
    lead: 'Hướng dẫn chi tiết 5 bước chuẩn hóa thi công lắp đặt hệ thống đường ống gió HVAC theo tiêu chuẩn kỹ thuật MEP, đảm bảo độ kín khít, thẩm mỹ và an toàn vận hành.',
    sections: [
      {
        h2: 'Bước 1: Khảo sát hiện trạng & tiếp nhận bản vẽ thiết kế',
        content: `<p>
          Mọi công trình thi công cơ điện thành công đều bắt đầu từ khâu khảo sát thực địa tỉ mỉ. Tiếp nhận bản vẽ thiết kế cơ sở từ chủ đầu tư là bước khởi đầu để chuyển đổi sang bản vẽ thi công thực tế (Shop drawing):
        </p>
        <h3>Đo đạc cốt trần và kiểm tra xung đột cơ điện</h3>
        <p>
          Kỹ sư đo kiểm cao độ thông thủy trần thực tế, vị trí dầm bê tông, cột chịu lực và tọa độ các tuyến ống cứu hỏa, máng cáp điện, đường ống nước thải đã lắp đặt trước đó nhằm điều chỉnh cao độ tuyến gió, tránh xung đột không gian.
        </p>
        <h3>Lập bản vẽ phân đoạn chi tiết</h3>
        <p>
          Bản vẽ mặt bằng được chia nhỏ thành các đoạn ống thẳng tiêu chuẩn (1100mm hoặc 1200mm) và đánh mã số định danh cho từng chi tiết co, cút, côn thu để đội thợ lắp ráp theo đúng sơ đồ module.
        </p>`
      },
      {
        h2: 'Bước 2: Lập biện pháp thi công & lập dự toán chi tiết',
        content: `<p>
          Trước khi đưa vật tư vào sản xuất hàng loạt, đơn vị thi công cần hoàn thiện hồ sơ biện pháp kỹ thuật và kế hoạch tiến độ:
        </p>
        <h3>Bóc tách phụ kiện và duyệt mẫu vật tư</h3>
        <p>
          Thống kê chính xác số lượng tôn tấm theo từng độ dày, số lượng nẹp TDC, kẹp góc, gioăng xốp, ty ren treo và các cụm van gió. Mẫu phôi tôn mạ kẽm và vật liệu bảo ôn được trình tư vấn giám sát phê duyệt.
        </p>
        <h3>Lập tiến độ thi công chi tiết</h3>
        <p>
          Phân bổ thời gian gia công tại xưởng và thời gian tập kết hàng ra công trường, khớp nối với tiến độ xây dựng phần thô và trần thạch cao của tổng thầu.
        </p>`
      },
      {
        h2: 'Bước 3: Gia công chế tạo tại xưởng sản xuất',
        content: `<p>
          Công đoạn chế tạo tại xưởng quyết định trực tiếp độ chính xác và tính thẩm mỹ của sản phẩm hoàn thiện:
        </p>
        <h3>Cắt CNC Plasma và chạy mí nẹp cơ khí</h3>
        <p>
          Phôi tôn được cắt hoàn toàn tự động bằng máy CNC Plasma theo dưỡng biên dạng chuẩn, mép cắt sắc nét không ba-via. Sau đó phôi được đưa qua máy chạy mí Pittsburgh hoặc mí seam tự động và máy bẻ bích TDC đồng bộ.
        </p>
        <h3>Dán bảo ôn và đóng gói module</h3>
        <p>
          Đối với ống cấp lạnh, công đoạn dán mút xốp PE foam cách nhiệt được thực hiện ngay tại xưởng bằng keo dán chuyên dụng và máy ép phẳng, sau đó quấn màng nilon bảo vệ chống trầy xước trong quá trình bốc xếp vận chuyển.
        </p>`
      },
      {
        h2: 'Bước 4: Vận chuyển & lắp dựng tuyến ống tại công trình',
        content: `<p>
          Tập kết các module ống gió đến công trường và triển khai lắp dựng theo quy trình an toàn lao động:
        </p>
        <h3>Định vị hệ thống giá đỡ và ty ren treo</h3>
        <p>
          Sử dụng máy bắn tia laser để lấy cốt thăng bằng. Bắn tắc kê đạn vào sàn bê tông hoặc kẹp xà gồ thép chịu lực. Khoảng cách giữa các quang treo không vượt quá 2m đối với ống thẳng để chống võng.
        </p>
        <h3>Ghép nối bích và dán gioăng làm kín</h3>
        <p>
          Dán gioăng xốp cao su làm kín dọc theo bề mặt bích TDC, căn chỉnh 4 góc ống thẳng hàng và siết chặt bu lông khóa góc. Bắn kẹp bích chuyên dụng đều khoảng cách 150mm – 200mm dọc theo chu vi mối ghép.
        </p>`
      },
      {
        h2: 'Bước 5: Kiểm tra rò rỉ, cân chỉnh lưu lượng (TAB) & bàn giao',
        content: `<p>
          Giai đoạn hoàn thiện kiểm thử trước khi bàn giao hệ thống vào vận hành chính thức:
        </p>
        <h3>Thử khói và kiểm tra độ rò rỉ áp suất</h3>
        <p>
          Thực hiện phương pháp bơm khói áp lực hoặc kiểm tra bằng bóng đèn soi rọi dọc các mối ghép bích để phát hiện điểm hở khí. Toàn bộ vị trí rò rỉ phải được bắn keo silicon làm kín triệt để.
        </p>
        <h3>Đo đạc và cân chỉnh lưu lượng gió (TAB)</h3>
        <p>
          Sử dụng máy đo vận tốc gió tại từng cửa gió khuếch tán. Kỹ thuật viên tinh chỉnh độ mở của cánh van VCD cho đến khi lưu lượng gió tại mọi vị trí đạt đúng thông số thiết kế được duyệt.
        </p>`
      },
      {
        h2: 'Checklist kiểm tra nghiệm thu tuyến ống gió chuẩn MEP',
        content: `<p>
          Bảng kiểm tra nghiệm thu tổng thể trước khi ký biên bản bàn giao công trình đưa vào sử dụng:
        </p>
        <ul>
          <li>Tuyến đường ống thẳng trục, song song với kết cấu kiến trúc, không bị võng hoặc lệch tâm.</li>
          <li>Cao độ đáy ống chính xác theo bản vẽ shop drawing, bảo đảm không gian trần thạch cao.</li>
          <li>Gioăng làm kín chèn đều kín khít giữa 2 mặt bích, không bị đứt đoạn hoặc xẹp lép.</li>
          <li>Hệ ty treo ren chắc chắn, đầy đủ ecu hãm chống tuột và đệm cao su giảm chấn.</li>
          <li>Lớp vỏ bảo ôn cách nhiệt nguyên vẹn, dán kín mép băng keo bạc, không đọng sương rỉ nước.</li>
          <li>Các cụm van dập lửa FD, van VCD đóng mở nhẹ nhàng, tay gạt điều chỉnh dễ tiếp cận.</li>
          <li>Miệng gió lắp đặt phẳng khít với bề mặt trần hoặc tường, không hở khe sáng mất thẩm mỹ.</li>
        </ul>
        <p>
          Quý khách hàng có nhu cầu tư vấn giải pháp thi công trọn gói vui lòng tham khảo trang <a href="../../thi-cong/" class="text-ocean font-semibold hover:underline">Dịch vụ thi công ống gió</a>.
        </p>`
      }
    ],
    relatedRealSlugs: ['bang-gia-ong-gio-tham-khao', 'chon-ong-gio-nha-xuong-kho-lanh'],
    relatedDummy: [
      {
        title: 'Bảo trì và vệ sinh đường ống thông gió định kỳ',
        cat: 'HƯỚNG DẪN',
        img: 'du-an-2.webp',
        desc: 'Quy trình vệ sinh bụi bẩn, khử khuẩn vi sinh và xử lý rỉ sét đường ống gió công nghiệp.'
      },
      {
        title: 'Cách lựa chọn kích thước miệng gió khuếch tán',
        cat: 'TƯ VẤN',
        img: 'du-an-4.webp',
        desc: 'Tính toán diện tích cổ miệng gió và vận tốc gió ra để đạt hiệu quả phân phối khí tối ưu.'
      }
    ]
  }
];

function generateArticleMain(art) {
  const sectionsHtml = art.sections.map(sec => `            <h2>${sec.h2}</h2>
            ${sec.content}`).join('\n\n');

  // Rail 4 cards: 2 real articles + 2 dummy articles
  const realRelated = articles.filter(a => art.relatedRealSlugs.includes(a.slug));
  const dummyRelated = art.relatedDummy;

  const card1 = realRelated[0];
  const card2 = realRelated[1];
  const card3 = dummyRelated[0];
  const card4 = dummyRelated[1];

  const railCardsHtml = `            <!-- Thẻ bài liên quan 1 (Bài thật) -->
            <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
              <div class="aspect-[16/10] overflow-hidden bg-slate-100">
                <img src="../../assets/images/tin-tuc-${card1.imgNum}.webp" alt="${card1.title}"
                     width="400" height="250" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ocean">${card1.category}</span>
                  <h3 class="mt-1.5 text-base font-bold text-navy line-clamp-2">
                    <a href="../${card1.slug}/" class="hover:text-ocean transition-colors">${card1.title}</a>
                  </h3>
                  <p class="mt-2 text-xs text-ink/70 line-clamp-2">${card1.lead}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-ink/55">
                  <time datetime="${card1.datePublished}">${card1.dateFormatted}</time>
                  <a href="../${card1.slug}/" class="text-ocean font-semibold hover:underline">Đọc tiếp →</a>
                </div>
              </div>
            </article>

            <!-- Thẻ bài liên quan 2 (Bài thật) -->
            <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
              <div class="aspect-[16/10] overflow-hidden bg-slate-100">
                <img src="../../assets/images/tin-tuc-${card2.imgNum}.webp" alt="${card2.title}"
                     width="400" height="250" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ocean">${card2.category}</span>
                  <h3 class="mt-1.5 text-base font-bold text-navy line-clamp-2">
                    <a href="../${card2.slug}/" class="hover:text-ocean transition-colors">${card2.title}</a>
                  </h3>
                  <p class="mt-2 text-xs text-ink/70 line-clamp-2">${card2.lead}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-ink/55">
                  <time datetime="${card2.datePublished}">${card2.dateFormatted}</time>
                  <a href="../${card2.slug}/" class="text-ocean font-semibold hover:underline">Đọc tiếp →</a>
                </div>
              </div>
            </article>

            <!-- Thẻ bài liên quan 3 (Bài mẫu) -->
            <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
              <div class="aspect-[16/10] overflow-hidden bg-slate-100">
                <img src="../../assets/images/${card3.img}" alt="${card3.title}"
                     width="400" height="250" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ocean">${card3.cat}</span>
                  <h3 class="mt-1.5 text-base font-bold text-navy line-clamp-2">
                    <a href="../" class="hover:text-ocean transition-colors">${card3.title}</a>
                  </h3>
                  <!-- TODO: DỮ LIỆU MẪU – Bài viết mẫu liên quan -->
                  <p class="mt-2 text-xs text-ink/70 line-clamp-2">${card3.desc}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-ink/55">
                  <span>[Đang cập nhật]</span>
                  <a href="../" class="text-ocean font-semibold hover:underline">Chi tiết →</a>
                </div>
              </div>
            </article>

            <!-- Thẻ bài liên quan 4 (Bài mẫu) -->
            <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
              <div class="aspect-[16/10] overflow-hidden bg-slate-100">
                <img src="../../assets/images/${card4.img}" alt="${card4.title}"
                     width="400" height="250" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ocean">${card4.cat}</span>
                  <h3 class="mt-1.5 text-base font-bold text-navy line-clamp-2">
                    <a href="../" class="hover:text-ocean transition-colors">${card4.title}</a>
                  </h3>
                  <!-- TODO: DỮ LIỆU MẪU – Bài viết mẫu liên quan -->
                  <p class="mt-2 text-xs text-ink/70 line-clamp-2">${card4.desc}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-ink/55">
                  <span>[Đang cập nhật]</span>
                  <a href="../" class="text-ocean font-semibold hover:underline">Chi tiết →</a>
                </div>
              </div>
            </article>`;

  return `  <main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- 1. Hero D2: Chi tiết bài viết -->
    <section class="hero-detail bg-mist border-b border-slate-200 pt-8 pb-10 md:pt-12 md:pb-12" aria-labelledby="article-title">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <!-- Breadcrumb Navigation -->
        <nav aria-label="Breadcrumb" class="text-sm text-ink/55 mb-4 flex items-center gap-1.5 flex-wrap">
          <a href="../../" class="hover:text-ocean transition-colors">Trang chủ</a>
          <span aria-hidden="true" class="text-slate-300">/</span>
          <a href="../" class="hover:text-ocean transition-colors">Tin tức</a>
          <span aria-hidden="true" class="text-slate-300">/</span>
          <span class="text-navy font-medium truncate max-w-[60vw]" aria-current="page">${art.shortTitle}</span>
        </nav>

        <!-- Nhãn chuyên mục -->
        <p class="text-xs font-bold uppercase tracking-[.2em] text-ocean">${art.category}</p>

        <!-- H1 Tiêu đề bài viết -->
        <h1 id="article-title" class="mt-3 max-w-[28ch] text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.15] font-extrabold text-navy [text-wrap:balance]">
          ${art.title}
        </h1>

        <!-- Dòng meta: Thời gian đăng + Thời gian đọc JS tính -->
        <div class="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/55">
          <time datetime="${art.datePublished}">Ngày đăng: ${art.dateFormatted}</time>
          <!-- TODO: DỮ LIỆU MẪU – Ngày đăng bài viết mẫu -->
          <span aria-hidden="true">·</span>
          <span id="reading-time">Khoảng 4 phút đọc</span>
        </div>
      </div>
    </section>

    <!-- 2. Thân bài #noi-dung (Lưới 7/3) -->
    <section id="noi-dung" class="bg-white py-10 md:py-14" aria-label="Nội dung bài viết">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <div class="grid grid-cols-1 md:grid-cols-10 gap-8 lg:gap-12 items-start">
          
          <!-- Cột chính: Article Prose 70% -->
          <article class="prose-pt md:col-span-7 min-w-0">
            
            <!-- Ảnh bìa đầu bài loading="eager" -->
            <figure class="overflow-hidden rounded-2xl border border-slate-200 shadow-xs mb-8 bg-slate-100">
              <img src="../../assets/images/tin-tuc-${art.imgNum}.webp"
                   alt="${art.title}"
                   width="1200" height="675"
                   class="w-full aspect-[16/9] object-cover"
                   loading="eager">
              <figcaption class="sr-only">${art.title} – Kỹ thuật Xưởng ống gió An Giang</figcaption>
            </figure>

            <p class="text-lg leading-relaxed text-ink/80 font-medium">
              ${art.lead}
            </p>

            <!-- Ảnh trong thân bài có figcaption và mở Lightbox D4 -->
            <figure class="my-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 cursor-pointer relative group"
                    data-lightbox="tin-tuc"
                    data-src="../../assets/images/${art.bodyImg}"
                    data-caption="${art.bodyImgCaption}"
                    tabindex="0" role="button" aria-label="Xem ảnh phóng to: ${art.bodyImgCaption}">
              <img src="../../assets/images/${art.bodyImg}"
                   alt="${art.bodyImgCaption}"
                   width="800" height="450"
                   loading="lazy"
                   class="w-full aspect-[16/9] object-cover group-hover:scale-102 transition-transform duration-300">
              <figcaption>${art.bodyImgCaption}</figcaption>
            </figure>

${sectionsHtml}

            <!-- Hộp tác giả / nguồn bài viết -->
            <div class="not-prose mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div class="text-sm text-ink/70">
                <span class="font-bold text-navy">Biên soạn:</span> Kỹ thuật Xưởng ống gió An Giang – CÔNG TY TNHH PHÚC THỊNH KG
              </div>

              <!-- Hàng nút chia sẻ bài viết -->
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-ink/55 mr-1">Chia sẻ:</span>
                <!-- Nút copy link có toast fallback -->
                <button id="btn-copy-link" class="share-btn" aria-label="Sao chép liên kết bài viết" title="Sao chép liên kết">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                </button>
                <!-- Nút Zalo share -->
                <a id="btn-share-zalo" href="#" class="share-btn text-[#0068FF]" aria-label="Chia sẻ qua Zalo" title="Chia sẻ qua Zalo">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.038 2 11.02c0 2.87 1.48 5.437 3.79 7.112L4.5 22l4.135-1.378c1.05.258 2.16.398 3.365.398 5.523 0 10-4.038 10-9.02S17.523 2 12 2z"></path></svg>
                </a>
                <!-- Nút Facebook share -->
                <a id="btn-share-facebook" href="#" class="share-btn text-[#1877F2]" aria-label="Chia sẻ lên Facebook" title="Chia sẻ lên Facebook">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
                </a>
              </div>
            </div>

            <!-- Hộp kêu gọi báo giá theo bản vẽ -->
            <div class="not-prose my-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div class="max-w-xl">
                <h3 class="text-lg sm:text-xl font-bold text-navy">Cần báo giá theo bản vẽ?</h3>
                <p class="mt-2 text-sm text-ink/70 leading-relaxed">
                  Gửi bản vẽ thiết kế để kỹ sư xưởng Phúc Thịnh KG bóc tách khối lượng chi tiết và phản hồi báo giá tối ưu trực tiếp từ xưởng sản xuất.
                </p>
                <div class="mt-5 flex flex-col sm:flex-row gap-3">
                  <a href="../../lien-he/#bao-gia" class="btn-primary w-full sm:w-auto text-xs sm:text-sm">Gửi yêu cầu báo giá</a>
                  <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
                     class="btn-outline-ptkg inline-flex items-center justify-center min-h-[44px] px-5 rounded-full text-xs sm:text-sm font-bold text-navy hover:text-white transition-colors w-full sm:w-auto">Chat Zalo kỹ thuật</a>
                </div>
              </div>
            </div>

          </article>

          <!-- Cột phụ 30%: Mục lục D6 -->
          <aside class="md:col-span-3 order-first md:order-none" aria-label="Mục lục bài viết">
            <!-- Mobile: details thu gọn -->
            <details class="toc-box md:hidden mb-6" open>
              <summary class="font-bold text-navy text-sm cursor-pointer select-none flex items-center justify-between">
                <span>Mục lục bài viết</span>
                <svg class="w-4 h-4 text-ink/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
              </summary>
              <nav class="toc-nav mt-3 pt-3 border-t border-slate-100" id="toc-mobile-nav" aria-label="Mục lục di động"></nav>
            </details>

            <!-- Desktop: Hộp sticky -->
            <div class="hidden md:block toc-box toc-sticky">
              <p class="font-bold text-navy text-sm mb-3">Mục lục bài viết</p>
              <nav class="toc-nav" id="toc-desktop-nav" aria-label="Mục lục máy tính"></nav>
            </div>
          </aside>

        </div>
      </div>
    </section>

    <!-- 3. Bài liên quan #lien-quan (Rail D3 4 thẻ) -->
    <section id="lien-quan" class="bg-mist py-12 md:py-16 border-t border-slate-200" aria-labelledby="related-articles-title">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <div class="rail-wrap">
          <!-- Header của Rail -->
          <div class="flex items-center justify-between mb-6 md:mb-8">
            <div>
              <p class="text-xs font-bold uppercase tracking-[.2em] text-ocean mb-1">KIẾN THỨC MEP</p>
              <h2 id="related-articles-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">Bài viết liên quan</h2>
            </div>
            <!-- Nút điều hướng Desktop -->
            <div class="hidden md:flex items-center gap-2">
              <button class="rail-btn rail-btn-prev" aria-label="Bài trước" disabled>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <button class="rail-btn rail-btn-next" aria-label="Bài sau">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>

          <!-- Track trượt chứa 4 thẻ bài viết -->
          <div class="rail">
${railCardsHtml}
          </div>

          <!-- Nút xem tất cả bài viết -->
          <div class="mt-8 text-center">
            <a href="../" class="btn-outline-ptkg inline-flex items-center justify-center min-h-[44px] px-6 rounded-full text-sm font-bold text-navy hover:text-white transition-colors">
              <span>Xem tất cả bài viết</span>
              <svg class="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </a>
          </div>
        </div>
      </div>
    </section>

  </main>`;
}

function processArticleFile(art) {
  const filePath = path.join(ROOT_DIR, 'tin-tuc', art.slug, 'index.html');
  if (!fs.existsSync(filePath)) {
    console.error(`[build-bai-viet] File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Chèn CSS và Article JSON-LD sau <!-- META END --> nếu chưa có
  const metaEndMarker = '<!-- META END -->';
  const cssLink = '<link rel="stylesheet" href="../../assets/css/pages/bai-viet.css">';
  const articleJsonLd = `  <!-- Schema.org Article Structured Data (Dữ liệu mẫu) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "${art.title}",
    "description": "${art.lead}",
    "image": "https://phucthinhkg.com/assets/images/tin-tuc-${art.imgNum}.webp",
    "datePublished": "${art.datePublished}",
    "dateModified": "${art.datePublished}",
    "author": {
      "@type": "Organization",
      "name": "CÔNG TY TNHH PHÚC THỊNH KG",
      "url": "https://phucthinhkg.com/"
    },
    "publisher": {
      "@type": "Organization",
      "name": "CÔNG TY TNHH PHÚC THỊNH KG",
      "logo": {
        "@type": "ImageObject",
        "url": "https://phucthinhkg.com/assets/images/logo.png"
      }
    },
    "mainEntityOfPage": "https://phucthinhkg.com/tin-tuc/${art.slug}/"
  }
  </script>`;

  if (!content.includes('assets/css/pages/bai-viet.css')) {
    const metaEndIdx = content.indexOf(metaEndMarker);
    if (metaEndIdx !== -1) {
      const before = content.slice(0, metaEndIdx + metaEndMarker.length);
      const after = content.slice(metaEndIdx + metaEndMarker.length);
      content = before + '\n  ' + cssLink + '\n\n' + articleJsonLd + after;
    }
  }

  // 2. Thay phần <main>...</main>
  const mainStartIdx = content.indexOf('<main id="main-content"');
  const mainEndMarker = '</main>';
  const mainEndIdx = content.indexOf(mainEndMarker, mainStartIdx);

  if (mainStartIdx !== -1 && mainEndIdx !== -1) {
    const before = content.slice(0, mainStartIdx);
    const after = content.slice(mainEndIdx + mainEndMarker.length);
    content = before + generateArticleMain(art) + after;
  }

  // 3. Chèn JS trước </body> nếu chưa có
  const scriptTag = '<script src="../../assets/js/pages/bai-viet.js" defer></script>';
  if (!content.includes('assets/js/pages/bai-viet.js')) {
    const bodyEndIdx = content.lastIndexOf('</body>');
    if (bodyEndIdx !== -1) {
      const before = content.slice(0, bodyEndIdx);
      const after = content.slice(bodyEndIdx);
      content = before + '  ' + scriptTag + '\n' + after;
    }
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[build-bai-viet] Đã cập nhật thành công: tin-tuc/${art.slug}/index.html`);
}

for (const art of articles) {
  processArticleFile(art);
}
console.log('[build-bai-viet] HOÀN TẤT TẤT CẢ 3 TRANG BÀI VIẾT.');
