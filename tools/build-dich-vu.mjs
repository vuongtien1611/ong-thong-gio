/**
 * tools/build-dich-vu.mjs
 * Script tạo 5 trang chi tiết dịch vụ đồng bộ, giữ nguyên khối PARTIAL và META có sẵn.
 * CÔNG TY TNHH PHÚC THỊNH KG - Xưởng sản xuất ống gió An Giang
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// Danh mục 5 dịch vụ chi tiết
const services = [
  {
    slug: 'ong-gio-dieu-hoa',
    imgNum: 1,
    name: 'Thi Công Ống Gió Điều Hòa Trung Tâm VRV & Chiller',
    shortName: 'điều hòa trung tâm',
    shortDesc: 'Sản xuất và thi công toàn diện tuyến ống gió cấp và hồi bọc bảo ôn cho hệ thống điều hòa VRV, Chiller tại An Giang & miền Tây.',
    lead: 'Hệ thống đường ống cấp gió lạnh và hồi gió kín khít, bọc cách nhiệt bảo ôn chuẩn kỹ thuật, tối ưu phân bổ luồng nhiệt và tiết kiệm điện năng cho công trình.',
    overview: 'Dịch vụ gia công và lắp dựng toàn diện mạng lưới ống gió cấp lạnh, ống hồi gió cho hệ thống điều hòa không khí VRV, VRF và Water Chiller. Giải pháp phù hợp cho các tòa nhà văn phòng, khách sạn, trung tâm thương mại, phòng sạch công nghiệp và nhà xưởng sản xuất tại An Giang và khu vực miền Tây.',
    scope: [
      'Khảo sát hiện trạng mặt bằng và định vị cao độ tuyến ống theo bản vẽ phối hợp cơ điện MEP.',
      'Gia công đường ống gió vuông bích TDC, ống nhánh tròn xoắn bằng tôn mạ kẽm chất lượng cao tại xưởng An Giang.',
      'Dán bảo ôn cách nhiệt chống đọng sương (PE dán bạc hoặc cao su lưu hóa nitrile) chuẩn quy cách.',
      'Lắp đặt hệ thống van gió VCD cân chỉnh lưu lượng, van một chiều NRD và hộp tiêu âm giảm ồn cơ khí.',
      'Định vị và lắp đặt các loại miệng gió khuếch tán, miệng gió nan bầu dục (linear slot), miệng gió hồi có lưới lọc bụi.',
      'Bắn keo làm kín silicon, chèn gioăng chuyên dụng và kiểm tra thử áp lực rò rỉ khí toàn tuyến.'
    ],
    materials: [
      { name: 'Ống gió vuông bích TDC', desc: 'Tôn mạ kẽm độ dày 0.58mm – 1.15mm, kết nối bích TDC nẹp góc chắc chắn.' },
      { name: 'Tấm cách nhiệt bảo ôn', desc: 'Tấm PE foam tráng bạc hoặc cao su non dày 15mm – 25mm chống thất thoát nhiệt.' },
      { name: 'Hộp tiêu âm & ống mềm', desc: 'Hộp tôn lót bông thủy tinh tỷ trọng cao hoặc mút hột gà triệt tiêu tiếng ồn quạt gió.' },
      { name: 'Miệng gió cấp & hồi', desc: 'Nhôm định hình sơn tĩnh điện màu trắng (miệng khuếch tán 600x600, linear slot).' },
      { name: 'Van chỉnh gió VCD & OBD', desc: 'Điều tiết phân phối lưu lượng gió lạnh đồng đều đến từng không gian làm việc.' }
    ],
    techNotes: [
      {
        title: 'Kiểm soát đọng sương tại các mối ghép',
        content: 'Dán kín băng keo bạc tại toàn bộ mối ghép bảo ôn, không để hở kim loại tiếp xúc với không khí ẩm, ngăn chặn triệt để hiện tượng đọng sương nhỏ nước làm hư trần thạch cao.'
      },
      {
        title: 'Bảo đảm khoảng cách ty treo và giảm chấn',
        content: 'Bố trí khoảng cách giá đỡ ty treo từ 1.5m – 2.0m, đệm cao su tại quang treo để triệt tiêu rung chấn truyền từ luồng khí vào kết cấu sàn bê tông hoặc xà gồ thép.'
      },
      {
        title: 'Bố trí miệng gió phù hợp khí động học',
        content: 'Tính toán khoảng cách thổi gió tránh hiện tượng quẩn gió hoặc tạo luồng gió lùa trực tiếp vào vị trí làm việc của nhân viên, bảo đảm phân bổ nhiệt độ đồng đều.'
      }
    ],
    relatedProducts: [
      { slug: 'ong-gio-vuong', name: 'Ống gió vuông bích TDC' },
      { slug: 'ong-gio-dan-cach-nhiet', name: 'Ống gió dán cách nhiệt PE' },
      { slug: 'mieng-gio', name: 'Miệng gió khuếch tán & khe gió' }
    ]
  },
  {
    slug: 'thong-gio-hut-khoi',
    imgNum: 2,
    name: 'Thi Công Hệ Thống Thông Gió & Hút Khói Nhà Xưởng',
    shortName: 'thông gió hút khói',
    shortDesc: 'Thi công đường ống cấp khí tươi, hút khí nóng nhà xưởng và chụp gom khói nhiệt cơ khí chuyên nghiệp tại An Giang & miền Tây.',
    lead: 'Giải pháp cấp khí tươi giàu oxy, giải nhiệt nhà xưởng và hút khói cơ khí cưỡng bức, tạo môi trường lao động thông thoáng và an toàn cho người lao động.',
    overview: 'Cung cấp giải pháp trọn gói thiết kế, chế tạo và lắp đặt đường ống thông gió tự nhiên, thông gió cơ khí quạt hút, chụp hút khói nhiệt cục bộ cho các nhà xưởng cơ khí, xưởng dệt may, kho hàng và khu vực chế biến phát sinh nhiệt lớn.',
    scope: [
      'Tính toán bội số trao đổi không khí (ACH) theo diện tích và công năng sử dụng xưởng.',
      'Chế tạo đường ống tôn tròn xoắn mạ kẽm và ống vuông kích thước lớn tại xưởng An Giang.',
      'Lắp dựng hệ thống chụp hút khói inox, chụp gom nhiệt trên các cụm máy phát sinh nhiệt.',
      'Lắp đặt cụm quạt ly tâm, quạt hướng trục công nghiệp và hệ thống giảm rung chấn lò xo.',
      'Định vị tuyến ống thoát khí trên mái, lắp nắp che mưa louvre và quả cầu thông gió.',
      'Cân chỉnh cân bằng áp suất âm - dương trong phân xưởng sản xuất.'
    ],
    materials: [
      { name: 'Ống gió tròn xoắn', desc: 'Tôn mạ kẽm độ dày 0.48mm – 0.95mm, gân xoắn tăng cứng chịu áp lực gió cao.' },
      { name: 'Ống gió vuông tôn mạ kẽm', desc: 'Bích TDC / nẹp C tiết diện lớn cho tuyến gom gió chính trên mái xưởng.' },
      { name: 'Chụp hút nhiệt & khói', desc: 'Tôn mạ kẽm hoặc Inox 304/201 tùy theo nồng độ hóa chất và hơi nước công nghiệp.' },
      { name: 'Cửa gió nan Z (Louvre)', desc: 'Nhôm định hình ngăn mưa hắt, lắp đặt tại vách tường lấy khí tươi tự nhiên.' },
      { name: 'Van một chiều NRD & van VCD', desc: 'Ngăn gió thổi ngược và điều tiết lưu lượng phân phối từng khu vực máy.' }
    ],
    techNotes: [
      {
        title: 'Lựa chọn quạt và trở lực đường ống',
        content: 'Tính toán đúng tổn thất áp suất tĩnh trên toàn tuyến ống để chọn công suất quạt tối ưu, tránh tình trạng quạt quá tải hoặc thiếu lưu lượng hút.'
      },
      {
        title: 'Chống thấm dột tại các vị trí xuyên mái',
        content: 'Thi công cổ ống xuyên tôn lợp mái với chụp chống dột (storm collar) và bọc keo silicon chống dột chuyên dụng ngoài trời bền bỉ theo thời gian.'
      },
      {
        title: 'Vệ sinh và bảo trì chụp gom khói bụi',
        content: 'Thiết kế các cửa thăm vệ sinh (access door) dọc tuyến ống dài để thuận tiện cạo bồ hóng, dầu mỡ định kỳ, phòng ngừa nguy cơ hỏa hoạn.'
      }
    ],
    relatedProducts: [
      { slug: 'ong-gio-tron', name: 'Ống gió tròn xoắn mạ kẽm' },
      { slug: 'ong-gio-ton', name: 'Ống gió tôn mạ kẽm công nghiệp' },
      { slug: 'van-gio', name: 'Van gió điều chỉnh lưu lượng VCD' }
    ]
  },
  {
    slug: 'chong-chay-tao-ap',
    imgNum: 3,
    name: 'Thi Công Ống Gió Chống Cháy & Hệ Thống Tạo Áp Cầu Thang',
    shortName: 'ống gió chống cháy & tạo áp',
    shortDesc: 'Gia công và lắp dựng ống gió chống cháy EI, hút khói hành lang và tạo áp cầu thang theo hồ sơ thiết kế PCCC được phê duyệt.',
    lead: 'Gia công và lắp dựng hệ thống hút khói hành lang, tạo áp buồng thang bộ thoát hiểm theo yêu cầu thiết kế PCCC được phê duyệt của dự án.',
    overview: 'Triển khai lắp đặt tuyến ống hút khói khẩn cấp và đường ống tạo áp dương cầu thang thoát hiểm cho các tòa nhà nhiều tầng, chung cư, khách sạn và nhà máy công nghiệp. Hệ thống bảo đảm hành lang luôn thông thoáng khói khi xảy ra sự cố cháy và cầu thang không bị khói xâm nhập.',
    scope: [
      'Tiếp nhận bản vẽ thiết kế hệ thống PCCC cơ điện đã được cơ quan chức năng thẩm duyệt.',
      'Gia công ống gió bích TDC kết hợp lớp bọc chống cháy chuyên dụng theo hồ sơ thiết kế PCCC được phê duyệt.',
      'Lắp đặt van ngăn cháy dập lửa (Fire Damper - FD) gắn cầu chì nhiệt tự đóng ngắt khi nhiệt độ vượt ngưỡng.',
      'Lắp đặt van hút khói hành lang tự động mở theo tín hiệu báo cháy từ tủ điều khiển trung tâm.',
      'Lắp dựng quạt tạo áp công suất lớn trên tầng mái hoặc phòng kỹ thuật tầng hầm.',
      'Thử nghiệm chênh lệch áp suất buồng thang bộ phục vụ công tác nghiệm thu PCCC.'
    ],
    materials: [
      { name: 'Ống gió chống cháy', desc: 'Tôn mạ kẽm dày kết hợp vật liệu bọc cách nhiệt chống cháy theo hồ sơ thẩm duyệt PCCC.' },
      { name: 'Van dập lửa cầu chì FD', desc: 'Thép mạ kẽm sơn tĩnh điện, gắn cầu chì nhiệt 70°C – 280°C tự ngắt khi có cháy.' },
      { name: 'Van hút khói động cơ MFD', desc: 'Gắn động cơ điện 24V/220V điều khiển mở hút khói tự động từ tủ trung tâm.' },
      { name: 'Cửa gió nan Z chịu nhiệt', desc: 'Lắp đặt tại hành lang và phòng đệm thang máy ngăn lan truyền khói độc.' },
      { name: 'Ty treo ren & giá đỡ chịu tải', desc: 'Ty ren mạ kẽm cấp bền cao kèm ke góc tăng cứng bảo đảm ổn định kết cấu.' }
    ],
    techNotes: [
      {
        title: 'Tuân thủ nghiêm ngặt hồ sơ thiết kế được duyệt',
        content: 'Mọi vật liệu, độ dày tôn và giải pháp bọc cách nhiệt phải đúng theo thuyết minh thiết kế PCCC được cơ quan thẩm quyền phê duyệt, không tự ý thay đổi chủng loại vật tư.'
      },
      {
        title: 'Đảm bảo độ kín khít mối nối xuyên tường ngăn cháy',
        content: 'Tại các vị trí đường ống xuyên qua tường hoặc sàn ngăn cháy, phải chèn vữa chống cháy hoặc keo chống cháy lan chuyên dụng đúng quy chuẩn kỹ thuật.'
      },
      {
        title: 'Cân chỉnh áp suất buồng đệm và cầu thang',
        content: 'Kiểm tra lực mở cửa thoát hiểm sao cho người bình thường có thể đẩy mở cửa dễ dàng trong điều kiện quạt tạo áp đang chạy hết công suất.'
      }
    ],
    relatedProducts: [
      { slug: 'ong-gio-chong-chay', name: 'Ống gió chống cháy bọc cách nhiệt' },
      { slug: 'van-gio', name: 'Van dập lửa FD & van chỉnh gió' }
    ]
  },
  {
    slug: 'ong-gio-kho-lanh',
    imgNum: 4,
    name: 'Thi Công Đường Ống Gió Kho Lạnh & Chế Biến Thủy Sản',
    shortName: 'ống gió kho lạnh & thủy sản',
    shortDesc: 'Thi công đường ống gió cấp lạnh âm sâu, bọc bảo ôn chống đọng sương chuyên dụng cho kho đông thủy sản và nhà máy thực phẩm.',
    lead: 'Thi công hệ thống dẫn khí lạnh chuyên dụng cho môi trường nhiệt độ âm và độ ẩm cao, chống đọng sương, kín khít tuyệt đối và chống ăn mòn hóa chất chế biến.',
    overview: 'Cung cấp dịch vụ gia công và lắp đặt mạng lưới ống gió cấp lạnh âm sâu cho kho trữ đông thủy sản, kho bảo quản nông sản, nhà máy chế biến thực phẩm tại các tỉnh miền Tây. Đường ống đáp ứng các tiêu chuẩn vệ sinh an toàn thực phẩm HACCP, ISO 22000.',
    scope: [
      'Khảo sát nhiệt độ làm việc thực tế (-5°C đến -25°C) để chọn phương án bọc bảo ôn phù hợp.',
      'Gia công ống gió vuông tôn mạ kẽm độ mạ cao hoặc inox 304 chống rỉ sét trong môi trường muối ẩm.',
      'Dán bảo ôn cách nhiệt nhiều lớp hoặc bọc PU foam đúc sẵn chống cầu nhiệt thất thoát hơi lạnh.',
      'Lắp đặt miệng gió khuếch tán nhựa ABS hoặc nhôm sơn tĩnh điện chống ngưng tụ giọt sương.',
      'Xử lý triệt để cầu nhiệt tại các giá đỡ ty treo kim loại bằng gối đỡ gỗ tẩm hoặc đế nhựa cách nhiệt.',
      'Kiểm tra độ kín khít và bàn giao hồ sơ nghiệm thu kỹ thuật nhiệt lạnh.'
    ],
    materials: [
      { name: 'Ống gió Inox 304 / Tôn mạ kẽm', desc: 'Kháng ăn mòn bởi hơi nước muối biển và hóa chất tẩy rửa chế biến thủy sản.' },
      { name: 'Xốp PE dán bạc / Cao su lưu hóa', desc: 'Chiều dày bảo ôn 25mm – 50mm cách nhiệt chống ngưng tụ nước trên bề mặt.' },
      { name: 'Gối đỡ cách nhiệt chuyên dụng', desc: 'Ngăn truyền nhiệt từ vỏ ống gió sang hệ thống xà gồ treo trần phòng lạnh.' },
      { name: 'Băng keo bạc gia cường sợi thủy tinh', desc: 'Dán kín mối ghép lớp bảo ôn chịu được độ ẩm cao liên tục.' },
      { name: 'Miệng gió chống đọng sương', desc: 'Miệng gió chuyên dụng cho kho mát và phòng sơ chế đông lạnh.' }
    ],
    techNotes: [
      {
        title: 'Triệt tiêu hoàn toàn hiện tượng cầu nhiệt',
        content: 'Tuyệt đối không để kim loại trần của ống tiếp xúc trực tiếp với thanh ty treo hoặc xà gồ khung nhà để tránh đọng sương tạo thành giọt nước rơi xuống sản phẩm.'
      },
      {
        title: 'Chống ẩm xâm nhập vào lớp bảo ôn',
        content: 'Mọi vết rách, mép ghép bảo ôn phải được dán kín bằng keo bạc chuyên dụng để không khí ẩm không ngưng tụ thành nước bên trong lớp mút xốp.'
      },
      {
        title: 'Bố trí luồng khí lạnh đều khắp phòng kho',
        content: 'Luồng gió phải phủ đều khắp các kiện hàng pallet, tránh thổi cục bộ gây đóng tuyết hoặc chênh lệch nhiệt độ giữa các góc kho.'
      }
    ],
    relatedProducts: [
      { slug: 'ong-gio-dan-cach-nhiet', name: 'Ống gió dán cách nhiệt chống đọng sương' },
      { slug: 'ong-gio-vuong', name: 'Ống gió vuông bích TDC tôn mạ kẽm' }
    ]
  },
  {
    slug: 'bao-tri-cai-tao',
    imgNum: 5,
    name: 'Cải Tạo, Bảo Trì & Cân Chỉnh Hệ Thống Gió TAB',
    shortName: 'bảo trì cải tạo hệ thống gió',
    shortDesc: 'Dịch vụ kiểm tra rò rỉ, vệ sinh khử khuẩn đường ống, thay thế phụ kiện và cân chỉnh lưu lượng gió TAB cho hệ thống thông gió HVAC.',
    lead: 'Khảo sát đo kiểm, phát hiện điểm rò rỉ khí, vệ sinh khử khuẩn đường ống và cân chỉnh lưu lượng gió TAB chuyên nghiệp, nâng cao hiệu suất làm việc của hệ thống HVAC.',
    overview: 'Cung cấp dịch vụ kiểm tra định kỳ, xử lý sự cố rò rỉ khí, thay thế các đoạn ống mục gỉ và cân chỉnh lưu lượng gió TAB (Testing - Adjusting - Balancing) cho các công trình đã đi vào vận hành lâu năm tại khu vực An Giang và các tỉnh miền Tây.',
    scope: [
      'Đo kiểm lưu lượng, vận tốc gió và áp suất tĩnh trên toàn bộ các nhánh ống cấp và hút.',
      'Dò tìm vị trí rò rỉ khí tại các mối ghép bích, cổ ống nhánh và gioăng làm kín.',
      'Tháo dỡ, gia công thay mới các đoạn ống gió xuống cấp, rách bảo ôn hoặc móp méo hư hại.',
      'Vệ sinh màng lọc bụi, tẩy rửa dầu mỡ và khử khuẩn vi sinh trong đường ống gió.',
      'Cân chỉnh góc mở cánh van VCD, van OBD theo biểu đồ phân phối gió thiết kế.',
      'Lập biên bản đo đạc trước và sau khi bảo trì kèm khuyến nghị tối ưu hóa vận hành.'
    ],
    materials: [
      { name: 'Đoạn ống thay thế (Vuông / Tròn)', desc: 'Gia công nhanh tại xưởng theo kích thước hiện trạng cần sửa chữa.' },
      { name: 'Van gió cơ điện VCD thay thế', desc: 'Thay mới các cụm van gió bị kẹt cánh, chờn bánh răng điều khiển.' },
      { name: 'Ống mềm nhôm cách nhiệt', desc: 'Thay thế các đoạn ống mềm kết nối miệng gió bị rách thủng, lão hóa.' },
      { name: 'Gioăng xốp cao su & keo silicon', desc: 'Làm kín các mối ghép bích TDC bị xì gió rò rỉ lâu ngày.' },
      { name: 'Miệng gió nhôm sơn tĩnh điện', desc: 'Bổ sung hoặc thay mới các cửa gió bị biến dạng, rỉ sét.' }
    ],
    techNotes: [
      {
        title: 'Sử dụng thiết bị đo kiểm chuyên dụng',
        content: 'Sử dụng máy đo vận tốc gió cánh quạt hoặc áp kế vi sai điện tử chuẩn xác, hiệu chuẩn định kỳ để có số liệu đo tin cậy trước khi cân chỉnh.'
      },
      {
        title: 'Thi công an toàn trong công trình đang hoạt động',
        content: 'Có biện pháp che chắn bụi bẩn, không làm gián đoạn sinh hoạt và dây chuyền sản xuất của khách hàng trong suốt thời gian bảo trì.'
      },
      {
        title: 'Cân bằng tổng thể tránh hiện tượng dồn gió',
        content: 'Khi điều chỉnh giảm lưu lượng tại một nhánh, phải đồng thời kiểm tra lại các nhánh còn lại để không gây tăng áp đột ngột làm ồn hệ thống.'
      }
    ],
    relatedProducts: [
      { slug: 'van-gio', name: 'Van gió điều chỉnh lưu lượng VCD' },
      { slug: 'mieng-gio', name: 'Miệng gió khuếch tán các loại' },
      { slug: 'ong-gio-mem', name: 'Ống gió mềm nhôm có bảo ôn' }
    ]
  }
];

function generateMainContent(svc) {
  const otherServices = services.filter(s => s.slug !== svc.slug);

  const scopeListHtml = svc.scope.map(item => `              <li>${item}</li>`).join('\n');

  const materialsRowsHtml = svc.materials.map(m => `                  <tr>
                    <th scope="row" class="bg-slate-50 text-navy font-bold p-3.5 text-left border-r border-slate-200">${m.name}</th>
                    <td class="p-3.5 text-left">${m.desc}</td>
                  </tr>`).join('\n');

  const techNotesHtml = svc.techNotes.map(n => `            <h3>${n.title}</h3>
            <p>${n.content}</p>`).join('\n');

  const relatedProdsHtml = svc.relatedProducts.map(p => `              <li>
                <a href="../../san-pham/${p.slug}/" class="font-semibold text-ocean hover:underline">${p.name}</a> – Xem chi tiết quy cách kỹ thuật và kích thước sản xuất.
              </li>`).join('\n');

  const otherCardsHtml = otherServices.map((other, idx) => `            <!-- Dịch vụ khác ${idx + 1} -->
            <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
              <div class="aspect-[16/10] overflow-hidden bg-slate-100">
                <img src="../../assets/images/dich-vu-${other.imgNum}.webp" alt="${other.name}"
                     width="400" height="250" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-ocean">DỊCH VỤ 0${other.imgNum}</span>
                  <h3 class="mt-1.5 text-base font-bold text-navy line-clamp-2">
                    <a href="../${other.slug}/" class="hover:text-ocean transition-colors">${other.name}</a>
                  </h3>
                  <p class="mt-2 text-xs text-ink/70 line-clamp-2">${other.shortDesc}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-ink/55">
                  <span>An Giang & miền Tây</span>
                  <a href="../${other.slug}/" class="text-ocean font-semibold hover:underline">Chi tiết →</a>
                </div>
              </div>
            </article>`).join('\n');

  return `  <main id="main-content" class="pt-[68px] md:pt-[76px] min-h-[75vh]">

    <!-- 1. Hero D2: Chi tiết dịch vụ -->
    <section class="hero-detail bg-mist border-b border-slate-200 pt-8 pb-10 md:pt-12 md:pb-12" aria-labelledby="service-title">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <!-- Breadcrumb Navigation -->
        <nav aria-label="Breadcrumb" class="text-sm text-ink/55 mb-4 flex items-center gap-1.5 flex-wrap">
          <a href="../../" class="hover:text-ocean transition-colors">Trang chủ</a>
          <span aria-hidden="true" class="text-slate-300">/</span>
          <a href="../" class="hover:text-ocean transition-colors">Thi công</a>
          <span aria-hidden="true" class="text-slate-300">/</span>
          <span class="text-navy font-medium truncate max-w-[60vw]" aria-current="page">${svc.name}</span>
        </nav>

        <!-- Nhãn chuyên mục -->
        <p class="text-xs font-bold uppercase tracking-[.2em] text-ocean">DỊCH VỤ THI CÔNG</p>

        <!-- H1 Tên dịch vụ -->
        <h1 id="service-title" class="mt-3 max-w-[28ch] text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.15] font-extrabold text-navy [text-wrap:balance]">
          ${svc.name}
        </h1>

        <!-- Dòng meta -->
        <div class="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/55">
          <span>Cập nhật: [Đang cập nhật]</span>
          <!-- TODO: CHỜ KHÁCH XÁC NHẬN – Ngày cập nhật dịch vụ -->
          <span aria-hidden="true">·</span>
          <span>Phục vụ: An Giang & miền Tây</span>
        </div>

        <!-- Nhóm 2 nút hành động CTA -->
        <div class="mt-6 flex flex-col sm:flex-row gap-3">
          <a href="../../lien-he/?dv=${svc.slug}#bao-gia"
             data-quote-service="${svc.slug}"
             class="btn-primary w-full sm:w-auto text-xs sm:text-sm">
            <span>Nhận báo giá</span>
            <svg class="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </a>
          <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
             class="btn-outline-ptkg inline-flex items-center justify-center min-h-[44px] px-5 rounded-full text-xs sm:text-sm font-bold text-navy hover:text-white transition-colors w-full sm:w-auto">
            <span>Chat Zalo</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 2. Thân 7/3: Nội dung chi tiết & Mục lục D6 -->
    <section id="noi-dung" class="bg-white py-10 md:py-14" aria-label="Chi tiết triển khai dịch vụ">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <div class="grid grid-cols-1 md:grid-cols-10 gap-8 lg:gap-12 items-start">
          
          <!-- Cột chính: Prose 70% -->
          <article class="prose-pt md:col-span-7 min-w-0">
            
            <!-- Ảnh đầu bài dich-vu-N -->
            <figure class="overflow-hidden rounded-2xl border border-slate-200 shadow-xs mb-8 bg-slate-100">
              <img src="../../assets/images/dich-vu-${svc.imgNum}.webp"
                   alt="${svc.name}"
                   width="1200" height="675"
                   class="w-full aspect-[16/9] object-cover"
                   loading="eager">
              <figcaption class="sr-only">${svc.name} – CÔNG TY TNHH PHÚC THỊNH KG</figcaption>
            </figure>

            <h2>Tổng quan</h2>
            <p>${svc.overview}</p>
            <p>${svc.lead}</p>

            <h2>Phạm vi công việc</h2>
            <p>Khi đảm nhận gói thầu thi công, đội ngũ kỹ thuật xưởng Phúc Thịnh KG triển khai các hạng mục công việc cụ thể bao gồm:</p>
            <ul>
${scopeListHtml}
            </ul>

            <h2>Vật tư & phụ kiện thường dùng</h2>
            <p>Tùy theo yêu cầu bản vẽ và công năng vận hành của công trình, các nhóm vật tư chính thường được sử dụng bao gồm:</p>
            <div class="not-prose my-4 overflow-hidden rounded-xl border border-slate-200">
              <table class="table-vat-tu text-sm text-ink/80 divide-y divide-slate-200 m-0">
                <caption class="sr-only">Bảng vật tư và ứng dụng kỹ thuật</caption>
                <tbody class="divide-y divide-slate-200 bg-white">
${materialsRowsHtml}
                </tbody>
              </table>
            </div>

            <h2>Quy trình triển khai</h2>
            <p>Quy trình triển khai thi công tại Phúc Thịnh KG tuân thủ 5 bước chuẩn hóa, bảo đảm chất lượng từ khâu thiết kế đến khi bàn giao:</p>
            <ol>
              <li><strong>Khảo sát & tiếp nhận bản vẽ:</strong> Đo đạc hiện trường thực tế, kiểm tra cao độ dầm trần và các tuyến cơ điện liên quan.</li>
              <li><strong>Bóc tách khối lượng & báo giá:</strong> Lập bản vẽ shop drawing chi tiết, tối ưu phương án vật tư để gửi dự toán nhanh chóng.</li>
              <li><strong>Gia công tại xưởng An Giang:</strong> Cắt phôi CNC Plasma chính xác, tạo mí, bẻ bích TDC và dán bảo ôn đồng bộ tại xưởng.</li>
              <li><strong>Lắp đặt tại công trình:</strong> Treo lắp kiên cố bằng hệ ty ren chịu tải, ghép bích kín khít gioăng cao su và bắn kẹp đều khoảng cách.</li>
              <li><strong>Đo kiểm & nghiệm thu:</strong> Cân chỉnh lưu lượng gió TAB, đo áp suất tĩnh và bàn giao nghiệm thu đưa vào sử dụng.</li>
            </ol>
            <p>
              Xem chi tiết các tiêu chuẩn kiểm soát chất lượng tại trang <a href="../#quy-trinh" class="text-ocean font-semibold hover:underline">Quy trình thi công 5 bước</a>.
            </p>

            <h2>Lưu ý kỹ thuật</h2>
${techNotesHtml}

            <h2>Sản phẩm liên quan</h2>
            <p>Các dòng sản phẩm cơ khí ống gió do xưởng sản xuất phục vụ cho hạng mục thi công này:</p>
            <ul>
${relatedProdsHtml}
            </ul>

            <!-- Hộp kêu gọi báo giá cuối bài -->
            <div class="not-prose my-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div class="max-w-xl">
                <h3 class="text-lg sm:text-xl font-bold text-navy">Cần báo giá thi công ${svc.shortName}?</h3>
                <p class="mt-2 text-sm text-ink/70 leading-relaxed">
                  Gửi yêu cầu hoặc bản vẽ thiết kế để kỹ sư Phúc Thịnh KG bóc tách khối lượng chi tiết và phản hồi báo giá tối ưu trực tiếp từ xưởng.
                </p>
                <div class="mt-5 flex flex-col sm:flex-row gap-3">
                  <a href="../../lien-he/?dv=${svc.slug}#bao-gia"
                     data-quote-service="${svc.slug}"
                     class="btn-primary w-full sm:w-auto text-xs sm:text-sm">Nhận báo giá ${svc.shortName}</a>
                  <a href="https://zalo.me/0903995595" target="_blank" rel="noopener noreferrer"
                     class="btn-outline-ptkg inline-flex items-center justify-center min-h-[44px] px-5 rounded-full text-xs sm:text-sm font-bold text-navy hover:text-white transition-colors w-full sm:w-auto">Chat Zalo kỹ thuật</a>
                </div>
              </div>
            </div>

          </article>

          <!-- Cột phụ 30%: Mục lục D6 -->
          <aside class="md:col-span-3 order-first md:order-none" aria-label="Mục lục dịch vụ">
            <!-- Mobile: details thu gọn -->
            <details class="toc-box md:hidden mb-6" open>
              <summary class="font-bold text-navy text-sm cursor-pointer select-none flex items-center justify-between">
                <span>Mục lục nội dung</span>
                <svg class="w-4 h-4 text-ink/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
              </summary>
              <nav class="toc-nav mt-3 pt-3 border-t border-slate-100" id="toc-mobile-nav" aria-label="Mục lục di động"></nav>
            </details>

            <!-- Desktop: Hộp sticky -->
            <div class="hidden md:block toc-box toc-sticky">
              <p class="font-bold text-navy text-sm mb-3">Mục lục nội dung</p>
              <nav class="toc-nav" id="toc-desktop-nav" aria-label="Mục lục máy tính"></nav>
            </div>
          </aside>

        </div>
      </div>
    </section>

    <!-- 3. Dịch vụ khác #lien-quan (Rail D3 đúng 4 dịch vụ còn lại) -->
    <section id="lien-quan" class="bg-mist py-12 md:py-16 border-t border-slate-200" aria-labelledby="other-services-title">
      <div class="max-w-container mx-auto px-5 md:px-8">
        <div class="rail-wrap">
          <!-- Header của Rail -->
          <div class="flex items-center justify-between mb-6 md:mb-8">
            <div>
              <p class="text-xs font-bold uppercase tracking-[.2em] text-ocean mb-1">DỊCH VỤ CƠ ĐIỆN</p>
              <h2 id="other-services-title" class="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">Dịch vụ thi công khác</h2>
            </div>
            <!-- Nút điều hướng Desktop -->
            <div class="hidden md:flex items-center gap-2">
              <button class="rail-btn rail-btn-prev" aria-label="Dịch vụ trước" disabled>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              <button class="rail-btn rail-btn-next" aria-label="Dịch vụ sau">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>

          <!-- Track trượt chứa đúng 4 dịch vụ còn lại -->
          <div class="rail">
${otherCardsHtml}
          </div>

          <!-- Nút xem tất cả dịch vụ -->
          <div class="mt-8 text-center">
            <a href="../" class="btn-outline-ptkg inline-flex items-center justify-center min-h-[44px] px-6 rounded-full text-sm font-bold text-navy hover:text-white transition-colors">
              <span>Xem tất cả dịch vụ thi công</span>
              <svg class="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Dải kêu gọi cuối trang (P2-S8) -->
    <section class="bg-white py-10 md:py-12 border-t border-slate-200" aria-label="Kêu gọi hành động tư vấn">
      <div class="max-w-container mx-auto px-5 md:px-8 text-center">
        <h2 class="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy tracking-tight">
          Cần thi công ${svc.shortName}?
        </h2>
        <p class="mt-2 text-sm sm:text-base text-ink/70 max-w-xl mx-auto">
          Kỹ sư xưởng Phúc Thịnh KG sẵn sàng khảo sát hiện trạng, bóc tách bản vẽ và đề xuất giải pháp tối ưu chi phí.
        </p>
        <div class="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="../../lien-he/?dv=${svc.slug}#bao-gia"
             data-quote-service="${svc.slug}"
             class="btn-primary w-full sm:w-auto text-xs sm:text-sm">
            <span>Nhận báo giá</span>
            <svg class="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </a>
          <a href="tel:0903995595"
             class="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs sm:text-sm transition-colors w-full sm:w-auto">
            <svg class="w-4 h-4 text-ocean mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            <span>Gọi 0903 995 595</span>
          </a>
        </div>
      </div>
    </section>

  </main>`;
}

function processServiceFile(svc) {
  const filePath = path.join(ROOT_DIR, 'thi-cong', svc.slug, 'index.html');
  if (!fs.existsSync(filePath)) {
    console.error(`[build-dich-vu] File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Chèn CSS và Service JSON-LD sau <!-- META END --> nếu chưa có
  const metaEndMarker = '<!-- META END -->';
  const cssLink = '<link rel="stylesheet" href="../../assets/css/pages/dich-vu.css">';
  const serviceJsonLd = `  <!-- Schema.org Service Structured Data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "${svc.name}",
    "description": "${svc.shortDesc}",
    "provider": {
      "@type": "Organization",
      "name": "CÔNG TY TNHH PHÚC THỊNH KG",
      "url": "https://phucthinhkg.com/"
    },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "An Giang" },
      { "@type": "AdministrativeArea", "name": "Cần Thơ" },
      { "@type": "AdministrativeArea", "name": "Đồng Tháp" },
      { "@type": "AdministrativeArea", "name": "Vĩnh Long" },
      { "@type": "AdministrativeArea", "name": "Cà Mau" },
      { "@type": "AdministrativeArea", "name": "Rạch Giá / Phú Quốc (An Giang)" }
    ],
    "url": "https://phucthinhkg.com/thi-cong/${svc.slug}/"
  }
  </script>`;

  if (!content.includes('assets/css/pages/dich-vu.css')) {
    const metaEndIdx = content.indexOf(metaEndMarker);
    if (metaEndIdx !== -1) {
      const before = content.slice(0, metaEndIdx + metaEndMarker.length);
      const after = content.slice(metaEndIdx + metaEndMarker.length);
      content = before + '\n  ' + cssLink + '\n\n' + serviceJsonLd + after;
    }
  }

  // 2. Thay phần <main>...</main>
  const mainStartIdx = content.indexOf('<main id="main-content"');
  const mainEndMarker = '</main>';
  const mainEndIdx = content.indexOf(mainEndMarker, mainStartIdx);

  if (mainStartIdx !== -1 && mainEndIdx !== -1) {
    const before = content.slice(0, mainStartIdx);
    const after = content.slice(mainEndIdx + mainEndMarker.length);
    content = before + generateMainContent(svc) + after;
  }

  // 3. Chèn JS trước </body> nếu chưa có
  const scriptTag = '<script src="../../assets/js/pages/dich-vu.js" defer></script>';
  if (!content.includes('assets/js/pages/dich-vu.js')) {
    const bodyEndIdx = content.lastIndexOf('</body>');
    if (bodyEndIdx !== -1) {
      const before = content.slice(0, bodyEndIdx);
      const after = content.slice(bodyEndIdx);
      content = before + '  ' + scriptTag + '\n' + after;
    }
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[build-dich-vu] Đã cập nhật thành công: thi-cong/${svc.slug}/index.html`);
}

// Chạy cập nhật 5 file
for (const svc of services) {
  processServiceFile(svc);
}
console.log('[build-dich-vu] HOÀN TẤT TẤT CẢ 5 TRANG DỊCH VỤ.');
