window.F = function (num, den) {
  return '<span class="frac"><span>' + num + '</span><span>' + den + '</span></span>';
};
window.D = window.DIAGRAMS || {};

window.ERRATA_LIST = [
  { where: 'Bài tập · VD2 (C* nước biển)', text: 'File gốc ghi C*(20 °C, S = 35‰) = 7,20 mg/L (giảm 21%). Giá trị đúng theo <strong>mg/L</strong> (USGS DOTABLES / Benson–Krause 1984) là <strong>7,40 mg/L</strong> (giảm 18,7%). Con số 7,20 là do dùng hệ số độ mặn theo khối lượng (7,22 mg/kg của Garcia–Gordon) mà chưa nhân khối lượng riêng nước biển ρ ≈ 1,0248 kg/L.' },
  { where: 'Chương 1 · Bảng 5 quyển', text: 'Bảng ghi nhầm khối lượng Thủy quyển là 1,38 × 10<sup>18</sup> kg. Con số đúng (đã ghi đúng ở phần văn bản mục 1.2.2) là <strong>1,38 × 10<sup>21</sup> kg</strong> (~0,03% khối lượng Trái Đất).' },
  { where: 'Chương 1 · Mục 1.3.1 (ppb)', text: 'Đoạn văn viết thiếu ký tự µ: ghi "ppb tương đương g/L". Đúng phải là <strong>1 ppb ≈ 1 µg/L</strong> (và 1 ppm ≈ 1 mg/L trong nước loãng).' },
  { where: 'Chương 2 · Mục 2.3.1 (pE)', text: 'Gõ nhầm dấu cộng: <code>pE = pE° + (1/n)lg(Ox/Kh) + (m/n)pH</code>. Với bán phản ứng <code>Ox + ne⁻ + mH⁺ ⇌ Kh</code>, dấu đúng phải là <strong>dấu trừ: − (m/n)pH</strong> (khớp với <code>pE = 20,68 − pH</code>).' },
  { where: 'Chương 2 vs Chương 3 (Mưa acid)', text: 'Chương 2 ghi mưa acid pH &lt; 5,0, còn Chương 3 ghi chuẩn quốc tế <strong>pH &lt; 5,6</strong> (vì mưa sạch cân bằng CO<sub>2</sub> khí quyển đã có pH ≈ 5,6). Khi vấn đáp hãy nói <strong>&lt; 5,6</strong>.' },
  { where: 'Bài tập · VD7, VD10, VD14, VD19', text: 'Khuyết <strong>VD7</strong>; <strong>VD10</strong> giữ phân số P = 20/300 = 1/15 mới ra 43,7 mg/L; <strong>VD14</strong> dẫn QCVN 08:2015 (nay thay bằng <strong>QCVN 08:2023/BTNMT</strong>, vẫn giữ ngưỡng NH<sub>4</sub><sup>+</sup>-N ≤ 0,3 mg/L); <strong>VD19</strong> tính chính xác NaCl là 65,9 mg/L (file gốc làm tròn 66,0).' }
];

window.THEORY_MODULES = [
  /* ===================== CHƯƠNG 1 (5 bài) ===================== */
  {
    id: 'ch1', short: 'Chương 1', title: 'Đại cương Môi trường & Hóa học Nước',
    icon: '🌍', color: '#0284C7', bg: 'rgba(2,132,199,0.14)',
    source: 'Hoa moi truong_chuong1.docx',
    tags: ['5 quyển', '3 chu trình', 'Hệ keo', 'TS/SS/TDS', 'H₂O 3,98°C'],
    desc: 'Đối tượng môn học, 5 quyển Trái Đất, chu trình địa hóa–thủy văn, phân bố nước, hệ phân tán, chỉ tiêu rắn và cấu tạo phân tử H₂O.',
    lessons: [
      {
        id: 'ch1-1', num: '1.1', hot: false,
        title: 'Đối tượng, đặc điểm, vai trò & xu hướng nghiên cứu',
        sub: 'Xenobiotics, POPs và Hóa học Xanh (Green Chemistry)',
        core: `
          <p><strong>Hóa học Môi trường</strong> (Environmental Chemistry) là ngành khoa học nghiên cứu trọn vòng đời của chất hóa học trong 4 quyển tự nhiên (khí, thủy, thạch, sinh), đồng thời đánh giá tác động của con người lên các quá trình đó.</p>
          <div class="concept-grid">
            <div class="concept-tile"><div class="concept-tile-head">1. Nguồn gốc</div><p>Phát sinh tự nhiên (núi lửa, phong hóa, cháy rừng) và nhân tạo (công nghiệp, nông nghiệp, sinh hoạt).</p></div>
            <div class="concept-tile t-teal"><div class="concept-tile-head">2. Phản ứng &amp; chuyển hóa</div><p>Cơ chế, động học, cân bằng diễn ra trong khí, nước, đất và cơ thể sinh vật.</p></div>
            <div class="concept-tile t-indigo"><div class="concept-tile-head">3. Vận chuyển &amp; số phận</div><p>Phát tán, lan truyền, hấp thụ/hấp phụ, tích tụ sinh học và sa lắng xuống trầm tích.</p></div>
            <div class="concept-tile t-amber"><div class="concept-tile-head">4. Tác động Nhân quyển</div><p>Ảnh hưởng của khí thải, nước thải, rác rắn, BVTV và nhiên liệu hóa thạch lên cân bằng sinh thái.</p></div>
          </div>
          <h4>Hai đặc thù so với Hóa học phòng thí nghiệm</h4>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>Hóa học phòng thí nghiệm</th><th>Hóa học Môi trường</th></tr></thead>
            <tbody>
              <tr><td><strong>Loại hệ</strong></td><td>Hệ kín, biệt lập</td><td><strong>Hệ mở</strong>, liên tục trao đổi vật chất &amp; năng lượng</td></tr>
              <tr><td><strong>Điều kiện &amp; pha</strong></td><td>T, P, nồng độ kiểm soát chặt; hóa chất tinh khiết</td><td>Đa pha (rắn–lỏng–khí), vô số cấu tử vô cơ/hữu cơ</td></tr>
              <tr><td><strong>Nồng độ điển hình</strong></td><td>Lớn (0,01 – 1 M)</td><td><strong>Rất nhỏ / vết</strong> (ppm = mg/L, ppb = µg/L)</td></tr>
              <tr><td><strong>Xúc tác</strong></td><td>Xúc tác hóa học chủ động</td><td><strong>Vi sinh vật (enzyme)</strong> và <strong>ánh sáng Mặt Trời (quang hóa)</strong></td></tr>
            </tbody>
          </table></div>
          <h4>Ba vai trò &amp; Hai xu hướng nghiên cứu hiện đại</h4>
          <ul>
            <li><strong>3 vai trò:</strong> (1) <em>Dự báo &amp; Đánh giá</em> bản chất hiện tượng (hiệu ứng nhà kính, suy giảm ozon, mưa acid, phú dưỡng, tích tụ sinh học); (2) <em>Giải pháp Công nghệ</em> (xử lý nước cấp/thải, khí thải, cải tạo đất, Hóa học Xanh); (3) <em>Quản lý Bền vững</em> (xây dựng QCVN, kiểm soát tại nguồn, bảo vệ sức khỏe cộng đồng).</li>
            <li><strong>2 hướng tác động của Nhân quyển:</strong>
              <ul>
                <li><em>Phát thải chất ngoại lai (xenobiotics):</em> Hợp chất tổng hợp không có sẵn trong tự nhiên, tồn lưu lâu và độc cao như <strong>DDT</strong> (trừ sâu), <strong>PCBs</strong> (biphenyl đa clo), <strong>TBT</strong> (tributyltin trong sơn chống hà tàu biển), <strong>CFCs</strong>.</li>
                <li><em>Biến đổi điều kiện &amp; lưu lượng tự nhiên:</em> Đốt nhiên liệu hóa thạch, khai thác tài nguyên, xây hồ đập thủy điện lớn.</li>
              </ul>
            </li>
            <li><strong>2 xu hướng nghiên cứu:</strong> (1) <em>Hóa học các chất POPs</em> (Persistent Organic Pollutants — bền vững, tích lũy sinh học, độc tính cao, phát tán tầm xa); (2) <em>Hóa học Xanh (Green Chemistry)</em> — thiết kế sản phẩm/quy trình giảm thiểu nguyên liệu, năng lượng và ngăn ô nhiễm <strong>ngay tại nguồn</strong> (xúc tác xanh, dung môi xanh, vi sóng – siêu âm, thiết bị phản ứng vi mô <em>micro reactor</em>).</li>
          </ul>`,
        deep: `Tài liệu gốc nhấn mạnh một câu rất đắt giá cho thi vấn đáp: <strong>"Hóa học Môi trường không chỉ trả lời <em>chất gì đang có</em> (đó là Hóa phân tích), mà trọng tâm là giải thích <em>chất đó biến đổi như thế nào, đi về đâu và gây hậu quả gì</em>."</strong> Ví dụ, đo được tổng nồng độ Cu trong sông chưa đủ — Hóa học môi trường phải biết Cu đang ở dạng ion tự do Cu<sup>2+</sup> (rất độc) hay đang tạo phức với acid humic (ít độc), hay đã lắng vào bùn đáy!`,
        trap: `Đừng nhầm <strong>Hóa học Xanh</strong> là "xử lý nước thải/khí thải ở cuối ống khói". Bản chất Hóa học Xanh là <strong>phòng ngừa ô nhiễm ngay từ khâu thiết kế phản ứng</strong> để không sinh ra chất độc ngay từ đầu.`,
        oral: [
          'Chốt 4 từ khóa đối tượng: nguồn gốc – chuyển hóa – vận chuyển – số phận + tác động Nhân quyển.',
          'Nêu 2 đặc thù: tính liên ngành sâu sắc và hệ mở phức tạp (đa pha, nồng độ vết, có VSV &amp; nắng).',
          'Nêu 3 vai trò (dự báo – công nghệ – quản lý) và 2 xu hướng (POPs, Hóa học Xanh).'
        ],
        recall: { q: 'TBT, DDT, PCBs được gọi chung là nhóm chất gì trong Hóa học môi trường?', a: '<strong>Chất ngoại lai (xenobiotics)</strong> — hợp chất tổng hợp công nghiệp không có sẵn trong tự nhiên, khó phân hủy, tồn lưu lâu và độc tính cao.' }
      },
      {
        id: 'ch1-2', num: '1.2', hot: false,
        title: 'Môi trường, ô nhiễm, suy thoái & 5 quyển Trái Đất',
        sub: '4 góc độ định nghĩa môi trường và cấu trúc tương tác các quyển',
        core: `
          <h4>Bốn cách định nghĩa Môi trường (tùy góc độ)</h4>
          <div class="concept-grid">
            <div class="concept-tile"><div class="concept-tile-head">Nghĩa rộng</div><p>Tập hợp tất cả yếu tố tự nhiên &amp; nhân tạo xung quanh con người, tác động trực tiếp/gián tiếp đến sự tồn tại và phát triển.</p></div>
            <div class="concept-tile t-indigo"><div class="concept-tile-head">Luật BVMT 2020</div><p>Các yếu tố vật chất tự nhiên &amp; nhân tạo quan hệ gắn kết, bao quanh con người, ảnh hưởng đến đời sống, kinh tế, xã hội, sinh vật và tự nhiên.</p></div>
            <div class="concept-tile t-emerald"><div class="concept-tile-head">Sinh thái học</div><p>Toàn bộ yếu tố <em>hữu sinh</em> (sinh vật) và <em>vô sinh</em> (đất, nước, khí, ánh sáng, nhiệt độ…) bao quanh một cá thể/quần thể/quần xã.</p></div>
            <div class="concept-tile t-teal"><div class="concept-tile-head">Khoa học Trái Đất</div><p>4 quyển chính (Thủy, Khí, Địa/Thạch, Sinh) tương tác và trao đổi chất liên tục với nhau.</p></div>
          </div>
          <h4>Phân biệt Ô nhiễm môi trường vs Suy thoái môi trường</h4>
          <ul>
            <li><strong>Ô nhiễm môi trường:</strong> Sự biến đổi thành phần môi trường (lý, hóa, sinh) <em>không phù hợp với quy chuẩn kỹ thuật (QCVN) và tiêu chuẩn môi trường</em>, gây hại cho con người, sinh vật và hệ sinh thái. Ba thành phần dễ ô nhiễm nhất: <strong>nước</strong>, <strong>không khí</strong>, <strong>đất</strong>.</li>
            <li><strong>Suy thoái môi trường (Environmental Degradation):</strong> Sự <em>suy giảm về cả chất lượng và số lượng</em> của thành phần môi trường, làm suy yếu khả năng đáp ứng nhu cầu sinh thái và con người.</li>
          </ul>
          ${D.spheres || ''}
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Quyển</th><th>Khối lượng / Trữ lượng</th><th>Thành phần &amp; Vai trò chính</th></tr></thead>
            <tbody>
              <tr><td><strong>Khí quyển</strong></td><td>~5,2 × 10<sup>18</sup> kg (&lt;0,0001% TĐ)</td><td>Khí khô: 78,08% N<sub>2</sub>, 20,95% O<sub>2</sub>, ~0,035–0,042% CO<sub>2</sub>; hơi nước 0,1–5%. Chắn tia UV gần, điều hòa nhiệt.</td></tr>
              <tr><td><strong>Thủy quyển</strong></td><td><strong>~1,38 × 10<sup>21</sup> kg</strong> (0,03% TĐ)</td><td>~1,4 tỷ km<sup>3</sup> nước (biển, sông, hồ, băng, ngầm). Môi trường hòa tan và duy trì mọi sự sống.</td></tr>
              <tr><td><strong>Thạch quyển</strong></td><td>~0,5% khối lượng TĐ (lớp vỏ)</td><td>Lớp vỏ rắn ngoài cùng (đất, đá, khoáng sản).</td></tr>
              <tr><td><strong>Sinh quyển</strong></td><td>~0,01% khối lượng quyển</td><td>Tập hợp mọi dạng sống phân bố giao thoa trong cả 3 quyển trên.</td></tr>
              <tr><td><strong>Nhân quyển</strong></td><td>Đô thị, công nghiệp, công trình</td><td>Môi trường xã hội do con người tạo ra, làm biến đổi mạnh 4 quyển tự nhiên.</td></tr>
            </tbody>
          </table></div>`,
        deep: `<strong>Cách phân biệt cực dễ nhớ giữa Ô nhiễm và Suy thoái:</strong><br/>
        • <em>Ô nhiễm</em> = "bị bẩn, vượt ngưỡng QCVN" (thiên về <strong>chất lượng</strong>: VD sông có COD vượt QCVN 08, không khí PM<sub>2.5</sub> vượt QCVN 05).<br/>
        • <em>Suy thoái</em> = "giảm cả <strong>số lượng lẫn chất lượng</strong>" (VD: đất xói mòn bạc màu mất mùn, rừng bị thu hẹp, mực nước ngầm tụt sâu cạn kiệt). Ô nhiễm kéo dài sẽ dẫn đến suy thoái.`,
        trap: `Bảng 1 trong file gốc Chương 1 gõ nhầm Thủy quyển là <code>1,38 × 10¹⁸ kg</code> — con số đúng phải là <strong>1,38 × 10<sup>21</sup> kg</strong> (nặng gấp ~265 lần Khí quyển!).`,
        oral: [
          'Trích gọn định nghĩa Luật BVMT 2020 (yếu tố vật chất tự nhiên + nhân tạo gắn kết bao quanh con người).',
          'Phân biệt Ô nhiễm (vượt QCVN về chất) vs Suy thoái (giảm cả chất và lượng).',
          'Kể đủ 5 quyển kèm con số Khí quyển 5,2×10¹⁸ kg và Thủy quyển 1,38×10²¹ kg.'
        ],
        recall: { q: 'Thủy quyển nặng gấp khoảng bao nhiêu lần Khí quyển?', a: 'Khoảng <strong>265 lần</strong> (1,38×10²¹ kg so với 5,2×10¹⁸ kg).' }
      },
      {
        id: 'ch1-3', num: '1.3', hot: true,
        title: 'Chu trình Địa hóa, Sinh-địa-hóa, Thủy văn & Phân bố nước',
        sub: '4 nơi chứa, 8 con đường di chuyển và quy tắc 97% – 2% – 1%',
        core: `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>Chu trình Địa hóa</th><th>Chu trình Sinh-địa-hóa</th><th>Chu trình Thủy văn</th></tr></thead>
            <tbody>
              <tr><td><strong>Bản chất</strong></td><td>Biến đổi lý – hóa địa chất vô sinh</td><td>Chuyển hóa <strong>sinh học</strong> kết hợp hóa học</td><td>Chuyển trạng thái vật lý (rắn–lỏng–khí) của H<sub>2</sub>O</td></tr>
              <tr><td><strong>Động lực</strong></td><td>Kiến tạo địa chất, phong hóa, trọng lực</td><td>Trao đổi chất của sinh vật, vi sinh vật</td><td><strong>Bức xạ nhiệt Mặt Trời</strong> (~3×10<sup>20</sup> kcal/năm)</td></tr>
              <tr><td><strong>Cấu tử</strong></td><td>Khoáng vật, đá, ion khoáng, trầm tích</td><td>Nguyên tố dinh dưỡng (C, N, P, S, Fe)</td><td>Phân tử H<sub>2</sub>O (~5×10<sup>5</sup> km<sup>3</sup>/năm)</td></tr>
              <tr><td><strong>Tác động người</strong></td><td>Khai khoáng, đào đắp, phong hóa nhân tạo</td><td>Xenobiotics, phân bón NPK, đốt nhiên liệu</td><td>Xây hồ đập, xả nước thải, đô thị hóa</td></tr>
            </tbody>
          </table></div>
          <h4>1. Chu trình Địa hóa: 4 nơi chứa &amp; 8 con đường</h4>
          ${D.geoCycle || ''}
          <ul>
            <li><strong>① Ngưng tụ (mưa/tuyết):</strong> đưa khí tan, nước, bụi xuống đất/biển. <strong>② Bốc hơi:</strong> đưa hơi nước, chất dễ bay hơi lên khí quyển. <strong>③ Hạt bọt biển (sea spray):</strong> sóng biển phát tán muối Na<sup>+</sup>, Cl<sup>−</sup>, SO<sub>4</sub><sup>2−</sup> vào khí quyển. <strong>④ Tách khí (degassing):</strong> khí hòa tan sẵn thoát ra từ nước/magma. <strong>⑤ Phát khí (gas evolution):</strong> khí mới sinh từ phản ứng hóa học/nhiệt địa chất. <strong>⑥ Dòng sông:</strong> mang chất tan &amp; phù sa từ lục địa ra biển. <strong>⑦ Sa lắng:</strong> lắng hạt rắn/kết tủa tạo trầm tích đáy biển. <strong>⑧ Dâng lên địa chất (uplift):</strong> kiến tạo nâng đá trầm tích thành núi/lục địa.</li>
          </ul>
          <h4>2. Ba chu trình Sinh-địa-hóa tiêu biểu</h4>
          <div class="concept-grid">
            <div class="concept-tile t-emerald"><div class="concept-tile-head">Chu trình Carbon (C)</div><p>Quang hợp cố định CO<sub>2</sub> → chất hữu cơ {CH<sub>2</sub>O} → qua chuỗi thức ăn → hô hấp trả CO<sub>2</sub> (hoặc phân hủy kỵ khí sinh CH<sub>4</sub>).</p></div>
            <div class="concept-tile"><div class="concept-tile-head">Chu trình Nitơ (N)</div><p>Cố định N<sub>2</sub> → NH<sub>4</sub><sup>+</sup> (<em>Azotobacter, Rhizobium</em>, tảo lam) → nitrat hóa → NO<sub>2</sub><sup>−</sup> → NO<sub>3</sub><sup>−</sup> (<em>Nitrosomonas, Nitrobacter</em>) → khử nitrat trả N<sub>2</sub>.</p></div>
            <div class="concept-tile t-amber"><div class="concept-tile-head">Chu trình Lưu huỳnh (S)</div><p>S hữu cơ → vô cơ hóa sinh H<sub>2</sub>S → oxy hóa thành SO<sub>4</sub><sup>2−</sup> (cây hút); hoặc VK kỵ khí <em>Desulfovibrio</em> khử SO<sub>4</sub><sup>2−</sup> → S<sup>2−</sup> kết tủa quặng <strong>pyrite FeS<sub>2</sub></strong>.</p></div>
          </div>
          <h4>3. Chu trình Thủy văn &amp; Phân bố tài nguyên nước</h4>
          <p>Trên đất liền, tổng lượng mưa đạt ~<strong>105.000 km<sup>3</sup>/năm</strong>: khoảng <strong>2/3</strong> quay lại khí quyển qua bay hơi &amp; thoát hơi nước thực vật; khoảng <strong>1/3</strong> (~<strong>40.000 km<sup>3</sup>/năm</strong>) tạo dòng chảy tràn mặt (sông suối) và thấm xuống nước ngầm rồi đổ ra đại dương.</p>
          ${D.waterDist || ''}
          <p>Nước thiên nhiên là một <strong>hệ dị thể nhiều thành phần</strong>. Do nước ngọt khả dụng chỉ ~<strong>1%</strong>, nước mặt lại hứng chịu trực tiếp nguồn thải <em>tự nhiên</em> (cháy rừng, núi lửa, bụi khí) và <em>nhân tạo</em> (nước thải CN, SH, phân bón, BVTV) nên cực kỳ dễ bị ô nhiễm.</p>`,
        deep: `<strong>Vì sao chu trình Thủy văn là "gạch nối" giữa Địa hóa và Sinh-địa-hóa?</strong><br/>
        • Khi bay hơi và ngưng tụ thành mưa, nó đóng vai trò <em>"nhà máy chưng cất khổng lồ"</em> liên tục tái tạo nước ngọt sạch.<br/>
        • Khi chảy trên mặt đất và thấm qua đá, nước hòa tan khoáng vật (nối với <em>Địa hóa</em>) và cuốn theo dinh dưỡng C, N, P cũng như chất ô nhiễm vào thủy vực (nối với <em>Sinh-địa-hóa</em>).<br/>
        <strong>Phân biệt Degassing vs Gas evolution:</strong> Degassing = khí <em>đã tan sẵn</em> thoát ra do đổi T/P; Gas evolution = khí <em>mới sinh ra từ phản ứng</em>.`,
        oral: [
          'So sánh 3 chu trình qua 3 từ: vô sinh (Địa hóa) – có VSV xúc tác C, N, P, S (Sinh-địa-hóa) – chuyển pha H₂O nhờ nắng (Thủy văn).',
          'Nhớ tỷ lệ mưa đất liền (2/3 bay hơi, 1/3 chảy mặt ~40.000 km³/năm) và phân bố nước 97% – 2% – 1% (sông suối chỉ 0,0001%).'
        ],
        recall: { q: 'Loại vi khuẩn nào khử SO₄²⁻ thành S²⁻ trong điều kiện kỵ khí? Và 2 vi khuẩn nào thực hiện nitrat hóa?', a: 'Khử sulfat: <strong><em>Desulfovibrio</em></strong>. Nitrat hóa: <strong><em>Nitrosomonas</em></strong> (NH₄⁺ → NO₂⁻) và <strong><em>Nitrobacter</em></strong> (NO₂⁻ → NO₃⁻).' }
      },
      {
        id: 'ch1-4', num: '1.4', hot: true,
        title: 'Nồng độ, Hệ phân tán, Phản ứng cơ bản & Chỉ tiêu nước',
        sub: 'Đương lượng gam E = M/n, 3 hệ phân tán, hấp thụ vs hấp phụ, TS/SS/TDS/VSS/FSS',
        core: `
          <h4>1. Các đại lượng &amp; biểu diễn nồng độ</h4>
          <ul>
            <li><strong>Khối lượng nguyên tử/phân tử tương đối:</strong> so với 1/12 khối lượng nguyên tử <sup>12</sup>C. <strong>1 mol</strong> chứa <strong>6,02 × 10<sup>23</sup></strong> hạt (số Avogadro).</li>
            <li><strong>Nồng độ vết (trong nước loãng, ρ ≈ 1 g/mL):</strong> <code>1 ppm ≈ 1 mg/L</code> ; <code>1 ppb ≈ 1 µg/L</code> (1 mg/L = 1000 µg/L).</li>
            <li><strong>Nồng độ đương lượng (N) &amp; Đương lượng gam <code>E = M / n</code>:</strong>
              <div class="data-table-wrap"><table class="data-table">
                <thead><tr><th>Loại chất</th><th>Cách xác định <em>n</em> (số đương lượng/mol)</th><th>Ví dụ tính E</th></tr></thead>
                <tbody>
                  <tr><td>Acid / Base</td><td>Số H<sup>+</sup> hoặc OH<sup>−</sup> trao đổi</td><td>H<sub>2</sub>SO<sub>4</sub> (n=2): 98/2 = 49 ; Ca(OH)<sub>2</sub> (n=2): 74,1/2 = 37,05</td></tr>
                  <tr><td>Muối (trao đổi ion)</td><td>Hóa trị kim loại × số nguyên tử kim loại</td><td>CaCO<sub>3</sub> (n=2): 100/2 = <strong>50</strong> ; Ca<sup>2+</sup> (n=2): 20,04</td></tr>
                  <tr><td>Oxy hóa – khử</td><td>Số electron trao đổi cho 1 mol chất</td><td>O<sub>2</sub> (n=4): <strong>8</strong> ; KMnO<sub>4</sub>/H<sup>+</sup> (n=5): 31,6 ; K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> (n=6) ; KIO<sub>3</sub> (n=6)</td></tr>
                </tbody>
              </table></div>
            </li>
          </ul>
          <h4>2. Hệ phân tán &amp; Tương tác bề mặt</h4>
          ${D.dispersion || ''}
          <h4>3. Bốn quy luật &amp; phản ứng cơ bản trong môi trường</h4>
          <ul>
            <li><strong>Khí lý tưởng:</strong> <code>P·V = n·R·T</code> (R = 0,082 L·atm/mol·K; T = t + 273 K). <strong>Định luật Henry:</strong> <code>C<sub>equil</sub> = K<sub>H</sub>·P<sub>gas</sub></code>.</li>
            <li><strong>Oxy hóa – khử:</strong> trao đổi electron (VD: nitrat hóa NH<sub>4</sub><sup>+</sup> + 2O<sub>2</sub> → NO<sub>3</sub><sup>−</sup> + H<sub>2</sub>O + 2H<sup>+</sup>; Mn(II)→Mn(IV) đo DO; Fe(II)→Fe(III) khử sắt).</li>
            <li><strong>Cân bằng hóa học:</strong> mA + nB ⇌ pC + qD ⇒ K<sub>c</sub> = ${F('[C]<sup>p</sup>[D]<sup>q</sup>', '[A]<sup>m</sup>[B]<sup>n</sup>')} (hệ carbonat, phức HgCl<sub>x</sub>).</li>
            <li><strong>Động học bậc 1:</strong> v = −dC/dt = k·C ⇒ <code>C<sub>t</sub> = C<sub>0</sub>·e<sup>−kt</sup></code> (áp dụng cho BOD: <code>L<sub>t</sub> = L<sub>0</sub>·e<sup>−kt</sup></code>). <strong>Xúc tác &amp; Enzyme:</strong> bản chất là protein, tăng tốc độ phản ứng mà không bị tiêu hao.</li>
          </ul>
          <h4>4. Hệ thống chỉ tiêu chất rắn &amp; Chỉ tiêu lý học – cảm quan</h4>
          ${D.solids || ''}
          <div class="concept-grid">
            <div class="concept-tile t-amber"><div class="concept-tile-head">Màu sắc</div><p>Do acid humic/fulvic (màu vàng) hoặc nước thải dệt nhuộm → <strong>cản sáng, giảm quang hợp</strong> &amp; tự làm sạch.</p></div>
            <div class="concept-tile t-rose"><div class="concept-tile-head">Mùi &amp; Vị</div><p>Mùi thối từ phân hủy kỵ khí: <strong>H<sub>2</sub>S, mercaptan (CH<sub>3</sub>SH), amin (CH<sub>3</sub>NH<sub>2</sub>)</strong>; vị mặn/đắng do NaCl, MgSO<sub>4</sub>.</p></div>
            <div class="concept-tile"><div class="concept-tile-head">Độ đục</div><p>Do hạt rắn lơ lửng, keo sét, tảo → cản sáng, <strong>hấp phụ KLN &amp; mầm bệnh</strong>, cản trở xử lý nước.</p></div>
            <div class="concept-tile t-indigo"><div class="concept-tile-head">Nhiệt độ &amp; EC</div><p>Ô nhiễm nhiệt (+10–25 °C) làm <strong>giảm DO &amp; tăng hô hấp cá</strong> (sốc nhiệt). EC (χ) đo tổng ion khoáng hòa tan.</p></div>
          </div>`,
        deep: `<strong>Vì sao hạt keo (1 nm – 1 µm) không tự lắng được?</strong> Vì hạt quá nhỏ nên trọng lực yếu, không thắng nổi chuyển động Brown và <strong>lực đẩy tĩnh điện giữa các lớp điện kép cùng dấu</strong> (thường mang điện âm). Khi xử lý nước cấp, người ta châm phèn (Al<sup>3+</sup>, Fe<sup>3+</sup>) để trung hòa điện tích âm (<em>keo tụ</em>), phá vỡ lớp điện kép → hạt dính nhau thành bông cặn to (&gt; 1 µm) và lắng xuống.<br/>
        <strong>Ý nghĩa cặp nhiệt độ 103–105 °C và 550 °C:</strong> 103–105 °C chỉ vừa đủ làm bay hơi nước; 550 °C đốt cháy phần hữu cơ (VSS) nhưng hạn chế làm phân hủy muối vô cơ như CaCO<sub>3</sub> (giữ nguyên FSS).`,
        oral: [
          'Đọc 2 mốc cỡ hạt: &lt; 1 nm (dd thực), 1 nm–1 µm (keo – cần keo tụ), &gt; 1 µm (huyền phù – tự lắng).',
          'Mẹo nhớ: Hấp <em>thụ</em> = thu vào <em>thể tích</em>; Hấp <em>phụ</em> = phủ lên <em>bề mặt</em>.',
          'Nêu TS = SS + TDS (103–105 °C) và SS = VSS + FSS (550 °C).'
        ],
        recall: { q: 'Một mẫu nước có Cu²⁺ = 8,2 ppm thì bằng bao nhiêu mg/L và µg/L?', a: '<strong>8,2 mg/L</strong> và <strong>8.200 µg/L</strong> (hay 8.200 ppb).' }
      },
      {
        id: 'ch1-5', num: '1.5', hot: true,
        title: 'Cấu trúc phân tử H₂O & Các tính chất lý – hóa dị thường',
        sub: 'Lai hóa sp³, góc 104,5°, 4 liên kết H, ρ cực đại ở 3,98 °C và mao dẫn',
        core: `
          ${D.waterAnomaly || ''}
          <ul>
            <li><strong>Cấu tạo hình học:</strong> Nguyên tử O ở trạng thái <strong>lai hóa sp<sup>3</sup></strong>, có 2 liên kết cộng hóa trị phân cực O–H và <strong>2 cặp electron tự do</strong>. Do lực đẩy mạnh của 2 cặp e tự do, góc liên kết bị ép xuống <strong>α = 104,5°</strong> (nhỏ hơn góc tứ diện chuẩn 109,5° của CH<sub>4</sub> và 107° của NH<sub>3</sub>). Độ dài liên kết <code>d<sub>O–H</sub> ≈ 0,99 Å</code> (1 Å = 10<sup>−10</sup> m, trong nước lỏng/đá có liên kết H).</li>
            <li><strong>Moment lưỡng cực lớn (µ = 1,84 D):</strong> O có độ âm điện lớn hơn H nhiều → O mang δ<sup>−</sup>, H mang δ<sup>+</sup>, kết hợp dạng góc bất đối xứng → H<sub>2</sub>O là dung môi phân cực tuyệt vời, hòa tan mạnh muối ion và chất phân cực.</li>
            <li><strong>Mạng lưới liên kết hydrogen:</strong> Lực hút tĩnh điện giữa O(δ<sup>−</sup>) và H(δ<sup>+</sup>) của phân tử kề bên. Mỗi phân tử H<sub>2</sub>O tạo tối đa <strong>4 liên kết H</strong> (2 cho qua H, 2 nhận qua 2 cặp e tự do của O) → giải thích nhiệt độ nóng chảy/sôi, nhiệt dung riêng và nhiệt hóa hơi đều cao bất thường.</li>
            <li><strong>Khối lượng riêng cực đại ở 3,98 °C (1,00000 g/cm<sup>3</sup>):</strong> Khi hạ từ 4 °C → 0 °C, nước kết tinh thành <em>mạng tứ diện rỗng</em> nhiều lỗ xốp → <strong>thể tích nở ra ~9%</strong> → nước đá chỉ có ρ ≈ <strong>0,917 g/cm<sup>3</sup></strong> → <strong>nổi trên mặt nước lỏng</strong>.</li>
            <li><strong>Sức căng bề mặt &amp; Hiện tượng mao dẫn:</strong> Sức căng bề mặt rất cao (~<strong>72,8 dyn/cm</strong> ở 20 °C) do hợp lực kéo hướng nội. Mao dẫn sinh ra từ sự kết hợp <strong>lực cố kết (Cohesion</strong>, H<sub>2</sub>O–H<sub>2</sub>O) và <strong>lực bám dính (Adhesion</strong>, H<sub>2</sub>O–thành ống rắn) → đưa nước ngầm lên tầng đất mặt và dâng nước ngược trọng lực trong mạch gỗ thực vật.</li>
          </ul>`,
        deep: `<strong>Trả lời cực sắc khi thầy hỏi: "Vì sao khối lượng riêng cực đại lại ở 3,98 °C mà không phải 0 °C hay 15 °C?"</strong><br/>
        Khi làm ấm nước từ 0 °C lên, xảy ra cuộc cạnh tranh giữa <strong>2 hiệu ứng ngược chiều</strong>:<br/>
        1. <em>Phá vỡ mạng liên kết H tứ diện rỗng:</em> các phân tử sụp vào lỗ trống → <strong>thể tích co lại → ρ tăng</strong>.<br/>
        2. <em>Tăng dao động nhiệt:</em> phân tử rung mạnh đẩy nhau xa hơn → <strong>thể tích giãn ra → ρ giảm</strong>.<br/>
        • Từ 0 → 3,98 °C: hiệu ứng (1) thắng → ρ tăng đạt đỉnh 1,00000 g/cm<sup>3</sup>.<br/>
        • Trên 3,98 °C: hiệu ứng (2) thắng → ρ giảm dần.<br/>
        <strong>Ý nghĩa sinh thái:</strong> Mùa đông vùng ôn đới, nước 4 °C nặng nhất chìm xuống đáy; lớp băng 0 °C nổi lên trên đóng vai trò <em>tấm chăn cách nhiệt</em> ngăn hồ đóng băng đặc từ đáy lên, giúp cá và sinh vật thủy sinh sống sót!`,
        oral: [
          'O lai hóa sp³, 2 cặp e tự do → góc 104,5° → phân cực µ = 1,84 D → tối đa 4 liên kết H.',
          'Đóng băng 0 °C tạo mạng tứ diện rỗng, nở ~9%, ρ_đá = 0,917 &lt; 1,000 g/cm³ → nổi.',
          'Giải thích đỉnh 3,98 °C bằng 2 hiệu ứng ngược chiều + lớp băng bảo vệ cá mùa đông.'
        ],
        recall: { q: 'Vì sao góc liên kết H₂O (104,5°) lại nhỏ hơn góc tứ diện chuẩn của CH₄ (109,5°)?', a: 'Vì nguyên tử O có <strong>2 cặp electron tự do</strong> chiếm không gian lớn hơn và đẩy mạnh 2 cặp electron liên kết O–H khép lại gần nhau hơn.' }
      }
    ]
  },

  /* ===================== CHƯƠNG 2 (5 bài) ===================== */
  {
    id: 'ch2', short: 'Chương 2', title: 'Cân bằng Hóa học trong Nước Tự nhiên',
    icon: '⚗️', color: '#0D9488', bg: 'rgba(13,148,136,0.14)',
    source: 'chuong2_hoanchinh.docx',
    tags: ['Acid–Base', 'Lực ion μ', 'Carbonat/Alk', 'pE–pH', 'Phức & Độ cứng'],
    desc: 'Tích số ion K_w, lực ion & hoạt độ, hệ cân bằng Carbonat (độ kiềm/đệm), giản đồ pE–pH, phức chất Chelate và độ cứng.',
    lessons: [
      {
        id: 'ch2-1', num: '2.1', hot: true,
        title: 'Thuyết Acid–Base, tự điện ly K_w & thang pH theo nhiệt độ',
        sub: 'Arrhenius, Brønsted–Lowry, Lewis và bảng K_w từ 0 °C đến 50 °C',
        core: `
          <div class="concept-grid">
            <div class="concept-tile"><div class="concept-tile-head">Arrhenius</div><p>Acid phân ly H<sup>+</sup>; base phân ly OH<sup>−</sup> trong nước.<br/><em>Hạn chế:</em> chỉ cho dung môi nước, không giải thích được NH<sub>3</sub>, CO<sub>3</sub><sup>2−</sup>.</p></div>
            <div class="concept-tile t-teal"><div class="concept-tile-head">Brønsted – Lowry</div><p>Acid <strong>nhường H<sup>+</sup></strong>; base <strong>nhận H<sup>+</sup></strong>.<br/>VD: NH<sub>3</sub> + H<sub>2</sub>O ⇌ NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup> (cặp liên hợp).</p></div>
            <div class="concept-tile t-indigo"><div class="concept-tile-head">Lewis</div><p>Acid <strong>nhận cặp e<sup>−</sup></strong>; base <strong>nhường cặp e<sup>−</sup></strong>.<br/><em>Ứng dụng:</em> giải thích <strong>phản ứng tạo phức</strong> (Fe<sup>3+</sup>, Cu<sup>2+</sup> với phối tử).</p></div>
          </div>
          <h4>Sự tự điện ly của nước &amp; Tích số ion K<sub>w</sub></h4>
          <p>H<sub>2</sub>O + H<sub>2</sub>O ⇌ H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup>. Vì độ điện ly cực nhỏ, <code>[H<sub>2</sub>O] ≈ 1000/18 = 55,56 M</code> (hằng số) ⇒ <code>K<sub>w</sub> = K(H<sub>2</sub>O)·[H<sub>2</sub>O] = [H<sup>+</sup>]·[OH<sup>−</sup>]</code>. Ở 25 °C: <strong>K<sub>w</sub> = 1,00 × 10<sup>−14</sup></strong>, <strong>pH + pOH = 14,00</strong>.</p>
          ${D.neutralPh || ''}
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Nhiệt độ (°C)</th><th>0 °C</th><th>15 °C</th><th>25 °C (chuẩn)</th><th>35 °C</th><th>50 °C</th></tr></thead>
            <tbody>
              <tr><td><strong>K<sub>w</sub></strong></td><td>1,14×10<sup>−15</sup></td><td>4,51×10<sup>−15</sup></td><td><strong>1,00×10<sup>−14</sup></strong></td><td>2,09×10<sup>−14</sup></td><td>5,47×10<sup>−14</sup></td></tr>
              <tr><td><strong>pK<sub>w</sub></strong></td><td>14,94</td><td>14,35</td><td><strong>14,00</strong></td><td>13,68</td><td>13,26</td></tr>
              <tr><td><strong>pH trung tính = pK<sub>w</sub>/2</strong></td><td><strong>7,47</strong></td><td>7,18</td><td><strong>7,00</strong></td><td>6,84</td><td><strong>6,63</strong></td></tr>
            </tbody>
          </table></div>
          <h4>Mốc pH các loại nước tự nhiên (25 °C)</h4>
          <ul>
            <li>Nước mưa sạch (cân bằng CO<sub>2</sub> khí quyển): <strong>pH ≈ 5,6</strong>.</li>
            <li>Nước mưa acid: <strong>pH &lt; 5,6</strong> (do hòa tan H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub>).</li>
            <li>Nước biển tự nhiên: <strong>pH = 8,1 – 8,3</strong>.</li>
            <li>Hồ phú dưỡng (tảo quang hợp hút mạnh CO<sub>2</sub> ban ngày): <strong>pH &gt; 9,0</strong>.</li>
          </ul>`,
        deep: `<strong>Câu bẫy kinh điển:</strong> <em>"Nước tinh khiết ở 50 °C đo được pH = 6,63. Nó là acid đúng không?"</em><br/>
        <strong>SAI!</strong> Nó vẫn <strong>trung tính tuyệt đối</strong>. Bản chất trung tính là <code>[H<sup>+</sup>] = [OH<sup>−</sup>] = √K<sub>w</sub></code>, không phải <code>pH = 7</code>. Vì tự điện ly là quá trình <strong>thu nhiệt (ΔH° &gt; 0)</strong>, theo nguyên lý Le Chatelier, tăng nhiệt độ làm cân bằng dịch phải → K<sub>w</sub> tăng → cả [H<sup>+</sup>] và [OH<sup>−</sup>] cùng tăng bằng nhau → pH = pOH = 6,63!`,
        oral: [
          'Phân biệt 3 thuyết: Arrhenius (H⁺/OH⁻) → Brønsted (cho/nhận H⁺) → Lewis (nhận/nhường cặp e⁻ – tạo phức).',
          'Khẳng định pH trung tính giảm theo T (7,47 → 7,00 → 6,63) nhưng vẫn luôn trung tính vì [H⁺] = [OH⁻].'
        ],
        recall: { q: 'Vì sao hồ bị phú dưỡng (tảo nở hoa) lại có pH tăng cao &gt; 9 vào buổi trưa nắng?', a: 'Vì tảo quang hợp mạnh <strong>tiêu thụ CO<sub>2</sub> hòa tan</strong>, làm cân bằng hệ carbonat dịch chuyển tiêu thụ H<sup>+</sup> (HCO<sub>3</sub><sup>−</sup> → CO<sub>2</sub> + OH<sup>−</sup>), khiến nước trở nên kiềm.' }
      },
      {
        id: 'ch2-2', num: '2.2', hot: true,
        title: 'Lực ion (μ), Hoạt độ (aᵢ) & Cân bằng acid/base yếu',
        sub: 'Debye–Hückel mở rộng, Davies, ước tính từ TDS/EC và định luật Ostwald',
        core: `
          ${D.ionicCloud || ''}
          <div class="eq-box">a<sub>i</sub> = f<sub>i</sub> · C<sub>i</sub> &nbsp;(0 &lt; f<sub>i</sub> ≤ 1) &nbsp;&nbsp;|&nbsp;&nbsp; μ = 0,5 · Σ(C<sub>i</sub> · Z<sub>i</sub><sup>2</sup>)</div>
          <ul>
            <li><strong>Debye–Hückel mở rộng (μ ≤ 0,1 M — nước ngọt):</strong> lg f<sub>i</sub> = −0,5 · Z<sub>i</sub><sup>2</sup> · ${F('√μ', '1 + √μ')}</li>
            <li><strong>Phương trình Davies (μ ≤ 0,5 M — nước lợ, biển loãng):</strong> lg f<sub>i</sub> = −0,5 · Z<sub>i</sub><sup>2</sup> · [${F('√μ', '1 + √μ')} − 0,2·μ]</li>
            <li><strong>Ước tính nhanh lực ion từ TDS hoặc EC:</strong> <code>μ ≈ 2,5 × 10<sup>−5</sup> · TDS (mg/L)</code> hoặc <code>μ ≈ 1,6 × 10<sup>−5</sup> · EC (µS/cm)</code>.</li>
            <li><strong>Cân bằng acid/base yếu (HA + H<sub>2</sub>O ⇌ H<sub>3</sub>O<sup>+</sup> + A<sup>−</sup>):</strong>
              <div class="eq-box">K<sub>a</sub> = ${F('[H<sup>+</sup>][A<sup>−</sup>]', '[HA]')} = ${F('C · α<sup>2</sup>', '1 − α')} &nbsp;(Ostwald) &nbsp;&nbsp;|&nbsp;&nbsp; K<sub>a</sub> · K<sub>b</sub> = K<sub>w</sub> = 10<sup>−14</sup> &nbsp;(pK<sub>a</sub> + pK<sub>b</sub> = 14)</div>
            </li>
          </ul>
          <div class="worked-example">
            <div class="worked-example-head">📝 Ví dụ mẫu nhanh (BT2 &amp; BT3 Chương 2)</div>
            • <strong>Hoạt độ Ca<sup>2+</sup>:</strong> Nước ngầm có Ca<sup>2+</sup> = 0,012 M, Cl<sup>−</sup> = 0,024 M ⇒ μ = 0,5·[0,012·2<sup>2</sup> + 0,024·1<sup>2</sup>] = <strong>0,036 M</strong> (&lt; 0,1 M). Dùng Debye–Hückel: lg f = −0,5·4·(0,1897/1,1897) = −0,3189 ⇒ <strong>f = 0,480</strong> ⇒ a(Ca<sup>2+</sup>) = 0,480 × 0,012 = <strong>5,76 × 10<sup>−3</sup> M</strong> <em>(giảm hơn một nửa so với nồng độ thực!)</em>.<br/>
            • <strong>CH<sub>3</sub>COOH 0,10 M (K<sub>a</sub> = 1,75×10<sup>−5</sup>):</strong> Giả thiết 0,10 − x ≈ 0,10 ⇒ x = √(1,75×10<sup>−6</sup>) = 1,323×10<sup>−3</sup> M (kiểm tra x/C = 1,32% &lt; 5% → hợp lệ) ⇒ <strong>pH = 2,88</strong>, α = 1,32%.
          </div>`,
        deep: `<strong>Vì sao phải bình phương điện tích Z<sub>i</sub><sup>2</sup> trong cả μ và lg f<sub>i</sub>?</strong> Vì lực tương tác tĩnh điện Coulomb tỉ lệ với tích điện tích. Do đó một ion hóa trị 2 như Ca<sup>2+</sup> (Z<sup>2</sup> = 4) hoặc SO<sub>4</sub><sup>2−</sup> tạo trường tĩnh điện mạnh gấp 4 lần và bị "đám mây ion" kìm hãm mạnh gấp 4 lần (trong hàm log) so với Na<sup>+</sup>, Cl<sup>−</sup> (Z<sup>2</sup> = 1)!`,
        oral: [
          'aᵢ = fᵢ·Cᵢ là nồng độ hiệu dụng; nước loãng (TDS &lt; 500 mg/L) thì fᵢ ≈ 1; nước mặn thì fᵢ &lt; 1.',
          'Phân biệt giới hạn áp dụng: Debye–Hückel mở rộng (μ ≤ 0,1 M) vs Davies (μ ≤ 0,5 M).'
        ],
        recall: { q: 'Trong định luật pha loãng Ostwald, khi pha loãng dung dịch acid yếu (C giảm) thì độ điện ly α tăng hay giảm?', a: '<strong>α tăng</strong> (vì K<sub>a</sub> không đổi, C giảm thì α²/(1−α) phải tăng).' }
      },
      {
        id: 'ch2-3', num: '2.3', hot: true, labLink: 'carbonate',
        title: 'Hệ cân bằng Carbonat (DIC), Độ kiềm & Độ acid',
        sub: 'Hệ cân bằng quan trọng nhất điều khiển pH và khả năng đệm của thủy vực',
        core: `
          <h4>1. Nguồn CO<sub>2</sub>, định luật Henry &amp; 2 nấc phân ly</h4>
          <ul>
            <li><strong>Cung cấp CO<sub>2</sub>:</strong> Hòa tan từ khí quyển; hô hấp động vật &amp; VSV phân hủy hữu cơ; xâm thực đá vôi. <strong>Tiêu thụ CO<sub>2</sub>:</strong> Quang hợp tảo/thực vật; thoát khí khi nước ấm lên.</li>
            <li><strong>Henry cho CO<sub>2</sub> (25 °C):</strong> <code>[CO<sub>2</sub>(aq)] = K<sub>H</sub>·P<sub>CO₂</sub></code> (P<sub>CO₂</sub> ≈ 350–400 ppmv = 3,5–4,0×10<sup>−4</sup> atm; K<sub>H</sub> = 3,36×10<sup>−2</sup> mol/L·atm). Vì chỉ <strong>~0,16%</strong> CO<sub>2</sub> tan chuyển thành H<sub>2</sub>CO<sub>3</sub> thực, người ta gộp thành <code>[H<sub>2</sub>CO<sub>3</sub>*] = [CO<sub>2</sub>(aq)] + [H<sub>2</sub>CO<sub>3</sub>]</code>.</li>
            <li><strong>Tổng Carbonat Vô cơ (DIC / C<sub>T</sub>):</strong> <code>C<sub>T</sub> = [H<sub>2</sub>CO<sub>3</sub>*] + [HCO<sub>3</sub><sup>−</sup>] + [CO<sub>3</sub><sup>2−</sup>]</code>.</li>
            <div class="rxn">Nấc 1: H<sub>2</sub>CO<sub>3</sub>* ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup> &nbsp;(<strong>pK<sub>1</sub> = 6,35</strong>) &nbsp;&nbsp;|&nbsp;&nbsp; Nấc 2: HCO<sub>3</sub><sup>−</sup> ⇌ H<sup>+</sup> + CO<sub>3</sub><sup>2−</sup> &nbsp;(<strong>pK<sub>2</sub> = 10,33</strong>)</div>
          </ul>
          ${D.carbBuffer || ''}
          <h4>2. Hệ số phân bố α theo pH</h4>
          <p>Đặt <code>D = [H<sup>+</sup>]<sup>2</sup> + K<sub>1</sub>[H<sup>+</sup>] + K<sub>1</sub>K<sub>2</sub></code>: &nbsp; <code>α<sub>0</sub> = [H<sup>+</sup>]<sup>2</sup>/D</code> &nbsp;·&nbsp; <code>α<sub>1</sub> = K<sub>1</sub>[H<sup>+</sup>]/D</code> &nbsp;·&nbsp; <code>α<sub>2</sub> = K<sub>1</sub>K<sub>2</sub>/D</code>.</p>
          <ul>
            <li><strong>pH &lt; 4,5:</strong> ~100% H<sub>2</sub>CO<sub>3</sub>*. &nbsp;|&nbsp; <strong>pH = 6,35 (pK<sub>1</sub>):</strong> α<sub>0</sub> = α<sub>1</sub> = 50%.</li>
            <li><strong>pH 7,0 – 9,0 (nước ngọt):</strong> <strong>HCO<sub>3</sub><sup>−</sup> chiếm 95–98%</strong>!</li>
            <li><strong>pH = 10,33 (pK<sub>2</sub>):</strong> α<sub>1</sub> = α<sub>2</sub> = 50%. &nbsp;|&nbsp; <strong>pH &gt; 12,0:</strong> ~100% CO<sub>3</sub><sup>2−</sup>.</li>
          </ul>
          <h4>3. Độ kiềm (Alkalinity) &amp; Độ acid (Acidity)</h4>
          <div class="eq-box">Alk (m-Alk) = [HCO<sub>3</sub><sup>−</sup>] + <strong>2</strong>·[CO<sub>3</sub><sup>2−</sup>] + [OH<sup>−</sup>] − [H<sup>+</sup>]<br/>
          Độ acid = [H<sub>2</sub>CO<sub>3</sub>*] + [H<sup>+</sup>] − [OH<sup>−</sup>] − [CO<sub>3</sub><sup>2−</sup>]</div>
          <ul>
            <li><strong>Độ kiềm Phenolphtalein (p-Alk):</strong> Chuẩn HCl 0,01 M đến <strong>pH = 8,3</strong> → trung hòa toàn bộ OH<sup>−</sup> và chuyển CO<sub>3</sub><sup>2−</sup> → HCO<sub>3</sub><sup>−</sup>.</li>
            <li><strong>Độ kiềm Methyl cam / Tổng (m-Alk):</strong> Tiếp tục chuẩn đến <strong>pH = 4,3–4,5</strong> → chuyển toàn bộ HCO<sub>3</sub><sup>−</sup> → H<sub>2</sub>CO<sub>3</sub>*. <em>(Đổi mđl/L → mg CaCO<sub>3</sub>/L: <strong>nhân 50</strong>.)</em></li>
            <li><strong>Độ acid:</strong> Khả năng trung hòa base (chuẩn NaOH đến pH 8,3), do CO<sub>2</sub> tự do, acid khoáng mạnh (H<sub>2</sub>SO<sub>4</sub>, HCl) và cation kim loại thủy phân (Fe<sup>3+</sup>, Al<sup>3+</sup>).</li>
          </ul>`,
        deep: `<strong>1) Phân biệt pH và Độ kiềm (câu hỏi vấn đáp hay gặp nhất!):</strong> <em>pH</em> là <strong>cường độ</strong> [H<sup>+</sup>] ngay tại thời điểm đo (như <em>nhiệt độ</em> của cốc nước). <em>Độ kiềm (Alk)</em> là <strong>dung lượng đệm</strong> — cho biết nước chịu đựng được bao nhiêu acid đổ vào mà pH không tụt mạnh (như <em>nhiệt dung</em>).<br/>
        <strong>2) Tại sao có hệ số 2 trước [CO<sub>3</sub><sup>2−</sup>]?</strong> Vì 1 ion CO<sub>3</sub><sup>2−</sup> nhận được <strong>2 H<sup>+</sup></strong> để về H<sub>2</sub>CO<sub>3</sub>*!`,
        oral: [
          'Nhớ 2 mốc pK₁ = 6,35 và pK₂ = 10,33 → pH nước ngọt 7–9 có HCO₃⁻ chiếm 95–98%.',
          'Cơ chế đệm: gặp acid → HCO₃⁻ bắt H⁺ thành H₂CO₃*; gặp kiềm → H₂CO₃* nhả H⁺ trung hòa OH⁻.',
          'Phân biệt pH (cường độ) vs Alk (dung lượng); p-Alk (pH 8,3) vs m-Alk (pH 4,3–4,5); đổi mg CaCO₃/L nhân 50.'
        ],
        recall: { q: 'Trong công thức chuẩn độ độ kiềm, tại sao lấy 100 mL mẫu tốn 16 mL HCl 0,01 M lại ra m-Alk = 80 mg CaCO₃/L?', a: 'Vì m-Alk = (16 × 0,01 × 1000)/100 = 1,60 mđl/L; nhân với E(CaCO₃) = 50 mg/mđl → 1,60 × 50 = <strong>80 mg CaCO₃/L</strong>.' }
      },
      {
        id: 'ch2-4', num: '2.4', hot: true, labLink: 'redox',
        title: 'Cân bằng Oxy hóa – Khử (pE – pH) & Trật tự Redox 5 bậc',
        sub: 'Ranh giới bền của nước và thứ tự chất nhận electron trong thủy vực',
        core: `
          <div class="eq-box">pE = −lg(a<sub>e⁻</sub>) = ${F('E<sub>h</sub>', '0,0591')} &nbsp;(E<sub>h</sub> tính bằng V, 25 °C)<br/>
          pE = pE° + ${F('1', 'n')}·lg${F('a<sub>Ox</sub>', 'a<sub>Kh</sub>')} <strong>−</strong> ${F('m', 'n')}·pH &nbsp;&nbsp;|&nbsp;&nbsp; lg K<sub>cb</sub> = ${F('n·(E°<sub>Ox</sub> − E°<sub>Kh</sub>)', '0,0591')}</div>
          <h4>Ranh giới bền của nước tự nhiên (25 °C): <code>−pH ≤ pE ≤ 20,68 − pH</code></h4>
          <ul>
            <li><strong>Giới hạn trên (oxy hóa H<sub>2</sub>O → O<sub>2</sub>):</strong> ½O<sub>2</sub> + 2H<sup>+</sup> + 2e<sup>−</sup> ⇌ H<sub>2</sub>O (pE° = +20,75) → với P<sub>O₂</sub> = 0,21 atm: <code>pE = 20,75 − pH + ¼ lg(0,21) ≈ <strong>20,68 − pH</strong></code>.</li>
            <li><strong>Giới hạn dưới (khử H<sup>+</sup> → H<sub>2</sub>):</strong> H<sup>+</sup> + e<sup>−</sup> ⇌ ½H<sub>2</sub> (pE° = 0,00) → với P<sub>H₂</sub> = 1 atm: <code>pE = <strong>−pH</strong></code>.</li>
            <li><strong>Phân loại (tại pH 7):</strong> <em>Hiếu khí (Aerobic)</em>: <strong>pE &gt; +7,0</strong> (sông hồ mặt); <em>Thiếu/Kỵ khí (Anaerobic)</em>: <strong>pE &lt; 0</strong> (nước ngầm sâu, bùn đáy).</li>
          </ul>
          <h4>Trật tự oxy hóa – khử tự nhiên (Redox Sequence)</h4>
          <p>Vi sinh vật phân hủy chất hữu cơ {CH<sub>2</sub>O} theo thứ tự <strong>giảm dần năng lượng thu được</strong> (pE giảm dần):</p>
          <ol>
            <li><strong>Oxy hóa hiếu khí (O<sub>2</sub>):</strong> {CH<sub>2</sub>O} + O<sub>2</sub> → CO<sub>2</sub> + H<sub>2</sub>O.</li>
            <li><strong>Khử Nitrat (Denitrification):</strong> 4NO<sub>3</sub><sup>−</sup> + 5{CH<sub>2</sub>O} + 4H<sup>+</sup> → 2N<sub>2</sub>↑ + 5CO<sub>2</sub> + 7H<sub>2</sub>O.</li>
            <li><strong>Khử Mn(IV) &amp; Fe(III):</strong> 4Fe<sup>3+</sup> + {CH<sub>2</sub>O} + H<sub>2</sub>O → 4Fe<sup>2+</sup> + CO<sub>2</sub> + 4H<sup>+</sup> <em>(giải phóng Fe<sup>2+</sup> tan!)</em>.</li>
            <li><strong>Khử Sulfat (VK <em>Desulfovibrio</em>):</strong> SO<sub>4</sub><sup>2−</sup> + 2{CH<sub>2</sub>O} + 2H<sup>+</sup> → H<sub>2</sub>S↑ + 2CO<sub>2</sub> + 2H<sub>2</sub>O <em>(mùi trứng thối, tạo FeS đen)</em>.</li>
            <li><strong>Lên men Mêtan (Methanogenesis):</strong> 2{CH<sub>2</sub>O} → CH<sub>4</sub>↑ + CO<sub>2</sub> <em>(kỵ khí tuyệt đối)</em>.</li>
          </ol>
          <h4>Ba phản ứng sinh – địa – hóa trọng tâm</h4>
          <div class="rxn"><strong>Nitrat hóa:</strong> NH<sub>4</sub><sup>+</sup> + 2O<sub>2</sub> → NO<sub>3</sub><sup>−</sup> + 2H<sup>+</sup> + H<sub>2</sub>O &nbsp;(<em>Nitrosomonas, Nitrobacter</em>)<br/>
          <strong>Anammox:</strong> NH<sub>4</sub><sup>+</sup> + NO<sub>2</sub><sup>−</sup> → N<sub>2</sub>↑ + 2H<sub>2</sub>O &nbsp;(oxy hóa kỵ khí amoni)<br/>
          <strong>Khử sắt nước ngầm:</strong> 4Fe<sup>2+</sup> + 8HCO<sub>3</sub><sup>−</sup> + O<sub>2</sub> + 2H<sub>2</sub>O → 4Fe(OH)<sub>3</sub>↓ + 8CO<sub>2</sub></div>`,
        deep: `<strong>Trực giác về pE:</strong> Tương tự pH thấp = giàu H<sup>+</sup>, thì <strong>pE thấp = giàu electron (môi trường khử mạnh, kỵ khí)</strong>; <strong>pE cao = thiếu electron (môi trường oxy hóa mạnh, hiếu khí)</strong>. Nhờ thang Redox 5 bậc, bạn giải thích được 3 hiện tượng ngoài đời thực: (1) nước giếng khoan bơm lên trong, để lát chuyển vàng đục (Fe<sup>2+</sup> bị oxy hóa thành Fe(OH)<sub>3</sub>↓); (2) bùn sông ô nhiễm đen kịt và thối trứng (khử SO<sub>4</sub><sup>2−</sup> → H<sub>2</sub>S + FeS); (3) đáy ao bùn sủi bọt khí cháy được (CH<sub>4</sub>).`,
        trap: `File Chương 2 mục 2.3.1 gõ nhầm dấu <code>+ (m/n)pH</code> — dấu đúng là <strong>− (m/n)pH</strong> (tăng pH làm giảm pE!).`,
        oral: [
          'pE = −lg(a_e⁻) = Eh/0,0591; ranh giới nước −pH ≤ pE ≤ 20,68 − pH.',
          'Thuộc chuỗi 5 bậc: O₂ → NO₃⁻ → Mn/Fe → SO₄²⁻ → CH₄ và giải thích vì sao nước ngầm có Fe²⁺, H₂S.'
        ],
        recall: { q: 'Trong phản ứng Anammox, những chất nào phản ứng với nhau để tạo ra khí N₂?', a: 'Amoni và nitrit trong điều kiện kỵ khí: <strong>NH<sub>4</sub><sup>+</sup> + NO<sub>2</sub><sup>−</sup> → N<sub>2</sub> + 2H<sub>2</sub>O</strong>.' }
      },
      {
        id: 'ch2-5', num: '2.5', hot: true,
        title: 'Phức chất, Hóa dạng kim loại, Langelier (I_L) & Độ cứng',
        sub: 'Hiệu ứng Chelate, 3 chất mùn, IAP vs K_sp và cơ chế giảm độc KLN của nước cứng',
        core: `
          <h4>1. Tạo phức &amp; 3 nhóm phối tử</h4>
          <p>Trong nước, ion kim loại luôn bị hydrat hóa <code>[M(H<sub>2</sub>O)<sub>x</sub>]<sup>n+</sup></code>. Tạo phức xảy ra khi phối tử (Base Lewis) thế chỗ H<sub>2</sub>O gắn vào kim loại trung tâm (Acid Lewis): <code>M<sup>n+</sup> + L<sup>m−</sup> ⇌ [ML]<sup>n−m</sup></code>. Hằng số bền tổng: <code>β<sub>n</sub> = K<sub>1</sub>·K<sub>2</sub>…K<sub>n</sub></code>.</p>
          <div class="concept-grid">
            <div class="concept-tile"><div class="concept-tile-head">Phối tử vô cơ</div><p>OH<sup>−</sup>, Cl<sup>−</sup>, HCO<sub>3</sub><sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, SO<sub>4</sub><sup>2−</sup>, F<sup>−</sup>, HS<sup>−</sup>, NH<sub>3</sub>.</p></div>
            <div class="concept-tile t-amber"><div class="concept-tile-head">Chất mùn hữu cơ</div><p><strong>Acid Fulvic:</strong> tan mọi pH, MW nhỏ.<br/><strong>Acid Humic:</strong> tan kiềm, tủa acid.<br/><strong>Humin:</strong> không tan.</p></div>
            <div class="concept-tile t-indigo"><div class="concept-tile-head">Phối tử nhân tạo</div><p><strong>EDTA, NTA, STPP</strong> (trong bột giặt) — phối tử đa răng tạo phức <strong>Chelate</strong> cực bền.</p></div>
          </div>
          <ul>
            <li><strong>Phức Chelate (vòng càng):</strong> Phối tử đa răng (≥ 2 nhóm nhường e<sup>−</sup>) tạo vòng kín với cùng 1 ion kim loại → <strong>độ bền nhiệt động học cao vượt trội</strong> (hiệu ứng Chelate).</li>
            <li><strong>Hóa dạng kim loại (Speciation):</strong> Ion kim loại <strong>tự do hydrat hóa</strong> (Cu<sup>2+</sup>, Cd<sup>2+</sup>, Pb<sup>2+</sup>) có hoạt tính sinh học &amp; <strong>độc tính cao nhất</strong>. Tạo phức bền với mùn/EDTA kéo [M<sup>n+</sup>] tự do tụt xuống cực thấp (VD BT1: với EDTA dư, [Cu<sup>2+</sup>] tự do từ 10<sup>−3</sup> M giảm xuống còn <strong>1,40×10<sup>−20</sup> M</strong>!) → <strong>giảm độc tính</strong>.</li>
          </ul>
          <h4>2. Cân bằng hòa tan – kết tủa &amp; Chỉ số Langelier (I<sub>L</sub>)</h4>
          <p>Xét CaCO<sub>3</sub>(r) ⇌ Ca<sup>2+</sup> + CO<sub>3</sub><sup>2−</sup> (<strong>K<sub>sp</sub> = 10<sup>−8,48</sup></strong> ở 25 °C). So sánh tích hoạt độ ion thực tế <strong>IAP</strong> với <strong>K<sub>sp</sub></strong>:</p>
          ${D.langelier || ''}
          <h4>3. Độ cứng của nước (Ca<sup>2+</sup>, Mg<sup>2+</sup>)</h4>
          <ul>
            <li><strong>Nguồn gốc &amp; mùa vụ:</strong> Phong hóa thạch cao (CaSO<sub>4</sub>·2H<sub>2</sub>O), đá vôi (CaCO<sub>3</sub> + CO<sub>2</sub> + H<sub>2</sub>O → Ca<sup>2+</sup> + 2HCO<sub>3</sub><sup>−</sup>), dolomit (CaMg(CO<sub>3</sub>)<sub>2</sub>). Nước ngầm cứng hơn nước mặt; nước sông <strong>cứng nhất mùa khô</strong> (nguồn từ nước ngầm), thấp nhất mùa mưa (pha loãng).</li>
            <li><strong>3 vai trò sinh thái:</strong> (1) <em>Cạnh tranh sinh học:</em> Ca<sup>2+</sup>, Mg<sup>2+</sup> tranh chỗ gắn trên mang cá/màng tế bào với Pb<sup>2+</sup>, Cd<sup>2+</sup>, Cu<sup>2+</sup> → <strong>giảm độc KLN</strong>; (2) <em>Hệ đệm chống mưa acid:</em> đi kèm HCO<sub>3</sub><sup>−</sup> nên nước cứng ít bị acid hóa; (3) Cấu tạo vỏ xương giáp xác, cá, hai mảnh vỏ.</li>
            <li><strong>Phân loại &amp; Làm mềm:</strong> <em>Tạm thời</em> (Ca(HCO<sub>3</sub>)<sub>2</sub>, Mg(HCO<sub>3</sub>)<sub>2</sub> — mất khi đun sôi); <em>Vĩnh cửu</em> (CaCl<sub>2</sub>, CaSO<sub>4</sub>, MgCl<sub>2</sub>, MgSO<sub>4</sub>); <em>Tổng độ cứng</em> = tạm thời + vĩnh cửu. Làm mềm: <strong>Vôi – Soda</strong>, <strong>Trao đổi ion Cationit</strong> (2R-Na + Ca<sup>2+</sup> ⇌ R<sub>2</sub>Ca + 2Na<sup>+</sup>), <strong>Màng RO/Nano</strong>.</li>
          </ul>`,
        deep: `<strong>Ngoại lệ cực hay khi thầy hỏi về tạo phức:</strong> Không phải phức hữu cơ nào cũng giảm độc! <strong>Methyl thủy ngân (CH<sub>3</sub>Hg<sup>+</sup>)</strong> là phức cơ-kim tan mạnh trong mỡ, xuyên qua hàng rào máu não và khuếch đại sinh học mạnh nên <strong>độc hơn gấp nhiều lần</strong> ion Hg<sup>2+</sup> vô cơ!<br/>
        <strong>Mẹo nhớ 3 chất mùn:</strong> <em>F</em>ulvic = <em>F</em>ree (tan tự do ở mọi pH); <em>H</em>umic = tan kiềm, tủa acid; <em>Humin</em> = cứng đầu, không tan.`,
        oral: [
          'Phân biệt 3 chất mùn (Fulvic – Humic – Humin) và hiệu ứng Chelate (vòng càng siêu bền).',
          'Nêu 2 cơ chế giảm độc KLN: tạo phức giảm ion tự do + Ca²⁺/Mg²⁺ cạnh tranh trên mang cá (nhắc ngoại lệ CH₃Hg⁺).',
          'Đọc nhanh I_L &gt; 0 (đóng cặn), I_L &lt; 0 (ăn mòn); độ cứng tạm thời (HCO₃⁻) vs vĩnh cửu (Cl⁻, SO₄²⁻).'
        ],
        recall: { q: 'Vì sao độ cứng nước sông cao nhất vào mùa khô?', a: 'Vì mùa khô không có nước mưa pha loãng, dòng chảy sông chủ yếu được bổ sung từ <strong>nước ngầm</strong> đã tiếp xúc lâu với tầng đất đá giàu Ca²⁺, Mg²⁺.' }
      }
    ]
  },

  /* ===================== CHƯƠNG 3 (4 bài) ===================== */
  {
    id: 'ch3', short: 'Chương 3', title: 'Môi trường Khí quyển & Ô nhiễm Không khí',
    icon: '🌤️', color: '#4F46E5', bg: 'rgba(79,70,229,0.14)',
    source: 'chuong3_hoanchinh.docx',
    tags: ['5 tầng', 'Gốc HO•', 'Mù quang hóa', 'Ozone / Nhà kính', 'FGD & SCR'],
    desc: 'Cấu trúc 5 tầng khí quyển, gốc tự do HO•, ô nhiễm sơ/thứ cấp, 3 vấn đề toàn cầu, xử lý bụi/khí và QCVN.',
    lessons: [
      {
        id: 'ch3-1', num: '3.1', hot: true, labLink: 'atmo-soil',
        title: 'Cấu trúc 5 tầng khí quyển, khí sạch & gốc tự do HO•',
        sub: 'Biến thiên nhiệt độ theo độ cao và "chất tẩy rửa tầng đối lưu"',
        core: `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Tầng khí quyển</th><th>Độ cao</th><th>Biến thiên nhiệt độ</th><th>Đặc điểm cốt lõi</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Đối lưu</strong> (Troposphere)</td><td>0 – 8/18 km (TB 11 km)</td><td><strong>Giảm</strong> ~6,5 °C/km → <strong>−56 °C</strong> (Tropopause)</td><td>&gt;70% khối lượng khí quyển; chứa hơi nước, bụi mịn, mọi hiện tượng thời tiết; nhận trực tiếp chất thải.</td></tr>
              <tr><td><strong>2. Bình lưu</strong> (Stratosphere)</td><td>12 – 50 km</td><td><strong>Tăng</strong> −56 °C → <strong>−2 °C</strong></td><td>Chứa <strong>tầng Ozone (O<sub>3</sub>)</strong> tập trung ở 20–30 km hấp thụ tia UV-B, UV-C độc hại.</td></tr>
              <tr><td><strong>3. Trung lưu</strong> (Mesosphere)</td><td>50 – 85 km</td><td><strong>Giảm</strong> → <strong>−90 đến −92 °C</strong> (Mesopause)</td><td>Tầng lạnh nhất khí quyển (không còn O<sub>3</sub> hấp thụ UV).</td></tr>
              <tr><td><strong>4. Nhiệt / Điện li</strong></td><td>85 – 500 km</td><td><strong>Tăng mạnh</strong> 500 – 1200 °C</td><td>Hấp thụ bức xạ cực ngắn → ion hóa mạnh, phản xạ sóng vô tuyến điện.</td></tr>
              <tr><td><strong>5. Ngoại quyển</strong></td><td>&gt; 500 km</td><td>Chuyển tiếp vào vũ trụ</td><td>Mật độ cực nhỏ, chủ yếu H và He.</td></tr>
            </tbody>
          </table></div>
          <h4>Thành phần không khí khô sạch (tầng đối lưu)</h4>
          <p><strong>N<sub>2</sub>: 78,08%</strong> · <strong>O<sub>2</sub>: 20,95%</strong> · <strong>Ar: 0,934%</strong> · <strong>CO<sub>2</sub>: 0,035–0,042% (350–420 ppmv)</strong> · Khí hiếm khác (Ne, He, Kr): ~0,0025% · Khí vết: CH<sub>4</sub> (~1,8 ppmv), N<sub>2</sub>O (~0,3 ppmv).</p>
          <h4>Gốc tự do Hydroxyl (HO•) &amp; Quy đổi ppmv ↔ mg/m³</h4>
          <div class="rxn">O<sub>3</sub> + hν (λ &lt; 315 nm) → O<sub>2</sub> + O(<sup>1</sup>D) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; O(<sup>1</sup>D) + H<sub>2</sub>O → <strong>2 HO•</strong></div>
          <p>HO• là <strong>"chất tự làm sạch" chính của tầng đối lưu</strong> vì oxy hóa mạnh các khí ô nhiễm (CO, CH<sub>4</sub>, H<sub>2</sub>S, SO<sub>2</sub>, NO<sub>2</sub>) thành sản phẩm dễ tan/rửa trôi bởi mưa.</p>
          <div class="eq-box">C (mg/m<sup>3</sup>) = ${F('ppmv × M', '24,45')} &nbsp;&nbsp;(ở 25 °C, 1,0 atm · V<sub>mol</sub> = 24,45 L)</div>`,
        deep: `<strong>Lý do nhiệt độ cứ "giảm – tăng – giảm – tăng":</strong> Chỉ cần hỏi <em>"nguồn đốt nóng nằm ở đâu?"</em><br/>
        • Đối lưu: đốt nóng từ mặt đất → lên cao lạnh dần.<br/>
        • Bình lưu: đốt nóng nhờ O<sub>3</sub> hấp thụ UV → lên cao nóng dần.<br/>
        • Trung lưu: không có mặt đất, không còn O<sub>3</sub> → lạnh nhất (−92 °C).<br/>
        • Nhiệt quyển: hứng tia X / UV cực ngắn từ Mặt Trời → nóng vọt lên!<br/>
        <em>Lưu ý:</em> Gốc HO• chỉ sinh ra khi có <strong>nắng + hơi nước</strong> nên ban đêm hoạt tính tự làm sạch giảm mạnh.`,
        oral: [
          'Nhớ nhịp nhiệt độ: Giảm (Đối lưu) – Tăng (Bình lưu, O₃) – Giảm (Trung lưu) – Tăng (Nhiệt quyển).',
          'Viết 2 phản ứng sinh HO• (từ O₃ + hν + H₂O) và công thức đổi ppmv → mg/m³ chia 24,45.'
        ],
        recall: { q: 'Vì sao ở tầng Nhiệt nhiệt độ lên tới 1200 °C nhưng phi hành gia không bị bỏng như chạm vào lò?', a: 'Vì mật độ phân tử khí cực kỳ loãng — mỗi phân tử có động năng rất cao (nhiệt độ cao) nhưng tổng nhiệt lượng truyền va chạm rất nhỏ.' }
      },
      {
        id: 'ch3-2', num: '3.2', hot: true,
        title: 'Tác nhân ô nhiễm sơ cấp & thứ cấp (SOₓ, NOₓ, CO, VOCs, PM₂.₅)',
        sub: 'Cơ chế ngộ độc CO (Haldane) và sương mù quang hóa',
        core: `
          <div class="concept-grid">
            <div class="concept-tile"><div class="concept-tile-head">Chất ô nhiễm SƠ CẤP</div><p>Phát thải <strong>trực tiếp</strong> từ nguồn thải: <strong>SO<sub>2</sub>, NO, CO, bụi mịn, VOCs</strong>.</p></div>
            <div class="concept-tile t-rose"><div class="concept-tile-head">Chất ô nhiễm THỨ CẤP</div><p>Mới <strong>tạo thành trong khí quyển</strong> qua phản ứng hóa học/quang hóa: <strong>H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub>, O<sub>3</sub> đối lưu, PAN</strong>, mù quang hóa.</p></div>
          </div>
          <ul>
            <li><strong>SO<sub>2</sub>:</strong> Đốt than đá, dầu mazut chứa S → oxy hóa bởi HO• hoặc trong giọt mây thành <strong>H<sub>2</sub>SO<sub>4</sub></strong> (mưa acid).</li>
            <li><strong>NO<sub>x</sub>:</strong> Đốt nhiên liệu ở nhiệt độ cao → NO<sub>2</sub> quang phân dưới nắng tạo O<sub>3</sub> tầng đối lưu và sương mù quang hóa.</li>
            <li><strong>CO:</strong> Đốt cháy <em>không hoàn toàn</em> (thiếu O<sub>2</sub>). Liên kết Hemoglobin tạo <strong>Carboxyhemoglobin (HbCO)</strong> bền vững gấp <strong>200–250 lần</strong> O<sub>2</sub> → ngạt thở cấp tính.
              <div class="eq-box">Phương trình Haldane: &nbsp; ${F('[HbCO]', '[HbO<sub>2</sub>]')} = M · ${F('P<sub>CO</sub>', 'P<sub>O₂</sub>')} &nbsp;&nbsp;⇒&nbsp;&nbsp; %HbCO = ${F('r', '1 + r')} × 100%</div>
            </li>
            <li><strong>VOCs (Hydrocarbon bay hơi):</strong> Từ khí thải xe cộ, dung môi → phản ứng HO• tạo gốc peoxyl <strong>RO<sub>2</sub>•</strong> làm tích tụ O<sub>3</sub> tầng đối lưu và PAN.</li>
            <li><strong>Bụi mịn PM<sub>2.5</sub> (d ≤ 2,5 µm):</strong> Đi sâu vào phế nang phổi và vào thẳng tuần hoàn máu, mang theo kim loại nặng và hợp chất PAHs độc hại.</li>
          </ul>`,
        deep: `<strong>Cơ chế sương mù quang hóa (bổ sung chi tiết cho file gốc):</strong> Bình thường <code>NO<sub>2</sub> + hν → NO + O</code> rồi <code>O + O<sub>2</sub> → O<sub>3</sub></code>, nhưng ngay sau đó <code>NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub></code> lại phá O<sub>3</sub> nên O<sub>3</sub> cân bằng, không tăng. Khi có <strong>VOCs</strong>, gốc <strong>RO<sub>2</sub>•</strong> biến NO thành NO<sub>2</sub> <em>mà không tiêu thụ O<sub>3</sub></em> → mất chất phá O<sub>3</sub> → <strong>O<sub>3</sub> và PAN tích tụ dày đặc</strong> vào trưa nắng ở đô thị đông xe!`,
        oral: [
          'Phân biệt sơ cấp (thải thẳng) vs thứ cấp (mới sinh ra trong khí quyển).',
          'Nhấn mạnh HbCO bền gấp 200–250 lần HbO₂ và công thức sương mù quang hóa = NOₓ + VOCs + ánh nắng.'
        ],
        recall: { q: 'Ở 80 ppmv CO (P_O₂ = 0,20 atm, M = 210), tỷ lệ [HbCO]/[HbO₂] là 0,084 thì %HbCO là bao nhiêu?', a: '0,084 / (1 + 0,084) × 100% = <strong>7,75%</strong> (đủ gây mệt mỏi, đau đầu, giảm thị lực).' }
      },
      {
        id: 'ch3-3', num: '3.3', hot: true,
        title: '3 vấn đề toàn cầu: Nhà kính, Mưa acid & Tầng Ozone',
        sub: 'Tách bạch cơ chế và mối liên hệ với môi trường nước',
        core: `
          ${D.ozoneCycle || ''}
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Hiện tượng</th><th>Tác nhân chính</th><th>Vị trí &amp; Cơ chế</th><th>Hệ quả (đặc biệt với nước)</th></tr></thead>
            <tbody>
              <tr><td><strong>Hiệu ứng nhà kính</strong></td><td>CO<sub>2</sub>, CH<sub>4</sub>, N<sub>2</sub>O, CFCs</td><td>Tầng đối lưu: cho bức xạ ngắn đi qua, nhưng <strong>hấp thụ bức xạ hồng ngoại sóng dài</strong> từ Trái Đất và phát xạ ngược lại.</td><td>Nóng lên toàn cầu, băng tan, nước biển dâng; nước ấm làm <strong>giảm DO</strong>; tăng CO<sub>2</sub> gây <strong>acid hóa đại dương</strong>.</td></tr>
              <tr><td><strong>Mưa acid</strong><br/>(pH &lt; 5,6)</td><td>SO<sub>2</sub> → H<sub>2</sub>SO<sub>4</sub><br/>NO<sub>x</sub> → HNO<sub>3</sub></td><td>Tầng đối lưu: oxy hóa &amp; hòa tan vào giọt mây/mưa.</td><td>Chua đất, rửa trôi khoáng, <strong>acid hóa hồ nước mềm</strong>, giải phóng ion <strong>Al<sup>3+</sup> độc</strong> làm chết cá, ăn mòn công trình.</td></tr>
              <tr><td><strong>Suy giảm tầng Ozone</strong></td><td>CFCs → gốc Cl•</td><td>Tầng bình lưu: Cl• xúc tác dây chuyền (1 Cl• phá <strong>~100.000 O<sub>3</sub></strong>).</td><td>Tăng tia UV-B → ung thư da, đục thủy tinh thể, <strong>giảm quang hợp thực vật phù du biển</strong>.</td></tr>
            </tbody>
          </table></div>`,
        deep: `<strong>Liên hệ sang môn Hóa nước:</strong> Vì sao hồ ở vùng đá vôi gần như miễn nhiễm với mưa acid, còn hồ ở vùng đá granit lại bị "chết trắng" (mất cá)? Vì vùng đá vôi có <strong>độ kiềm HCO<sub>3</sub><sup>−</sup> và độ cứng Ca<sup>2+</sup> cao</strong> (hệ đệm tốt, Chương 2). Hồ nước mềm thiếu hệ đệm nên pH sụt nhanh &lt; 5, hòa tan Al<sup>3+</sup> từ đất gây tắc mang cá!`,
        trap: `Đừng bao giờ nói <em>"lỗ thủng tầng ozon làm Trái Đất nóng lên"</em>! Nóng lên do <strong>khí nhà kính giữ tia hồng ngoại</strong> ở đối lưu; lỗ thủng ozon cho <strong>tia UV-B</strong> lọt xuống ở bình lưu. (CFCs tình cờ góp phần vào cả hai).`,
        oral: [
          'Tách bạch 3 cơ chế: Nhà kính (giữ IR sóng dài) – Mưa acid (pH &lt; 5,6 do H₂SO₄/HNO₃) – Ozon (Cl• xúc tác tái sinh phá 100.000 O₃).',
          'Nhấn mạnh sự khác biệt giữa O₃ bình lưu ("tốt") và O₃ đối lưu ("xấu").'
        ],
        recall: { q: 'Vì sao chỉ 1 nguyên tử Cl• lại phá hủy được tới 100.000 phân tử O₃?', a: 'Vì Cl• đóng vai trò <strong>chất xúc tác</strong>: sau khi phản ứng với O₃ tạo ClO•, ClO• lại phản ứng với O để <strong>tái sinh đúng Cl•</strong> tiếp tục vòng phá hủy.' }
      },
      {
        id: 'ch3-4', num: '3.4', hot: false,
        title: 'Xử lý bụi, khí độc & Quy chuẩn không khí (QCVN)',
        sub: 'Buồng lắng, Cyclone, Baghouse, ESP, FGD, SCR và QCVN 05:2023',
        core: `
          ${D.dustScale || ''}
          <h4>4 phương pháp xử lý khí và hơi độc</h4>
          <div class="concept-grid">
            <div class="concept-tile"><div class="concept-tile-head">Hấp thụ FGD (SO<sub>2</sub>)</div><p>Dùng sữa vôi Ca(OH)<sub>2</sub> hoặc CaO hấp thụ SO<sub>2</sub> → tạo thạch cao <strong>CaSO<sub>4</sub>·2H<sub>2</sub>O</strong> (tái sử dụng làm vật liệu xây dựng).</p></div>
            <div class="concept-tile t-teal"><div class="concept-tile-head">Hấp phụ (VOCs)</div><p>Dùng <strong>than hoạt tính</strong> hoặc <strong>Zeolite</strong> có diện tích bề mặt riêng lớn để giữ hơi dung môi hữu cơ.</p></div>
            <div class="concept-tile t-indigo"><div class="concept-tile-head">SCR (NO<sub>x</sub>)</div><p>Khử xúc tác chọn lọc: dùng <strong>NH<sub>3</sub></strong> khử NO<sub>x</sub> trên xúc tác <strong>V<sub>2</sub>O<sub>5</sub>/TiO<sub>2</sub></strong> → N<sub>2</sub> + H<sub>2</sub>O.</p></div>
            <div class="concept-tile t-amber"><div class="concept-tile-head">Xúc tác 3 tác dụng</div><p>Trên ô tô: đồng thời khử NO<sub>x</sub> → N<sub>2</sub>, oxy hóa CO → CO<sub>2</sub> và VOCs → CO<sub>2</sub> + H<sub>2</sub>O.</p></div>
          </div>
          <ul>
            <li><strong>QCVN 05:2023/BTNMT:</strong> Chất lượng <em>không khí xung quanh</em> (SO<sub>2</sub>, NO<sub>2</sub>, CO, O<sub>3</sub>, PM<sub>10</sub>, PM<sub>2.5</sub>).</li>
            <li><strong>QCVN 19:2009/BTNMT:</strong> <em>Khí thải công nghiệp</em> đối với bụi và các chất vô cơ qua ống khói.</li>
          </ul>`,
        deep: `<strong>Tại sao nhà máy hay lắp Cyclone nối tiếp trước ESP/Túi vải?</strong> Cyclone tách rẻ 80% bụi thô trước giúp giảm tải, tránh tắc túi và kéo dài tuổi thọ cho ESP; ESP sau đó thu 98% phần bụi mịn còn lại → tổng hiệu suất đạt <code>1 − (1−0,80)(1−0,98) = 99,6%</code>!`,
        oral: [
          'Kể 4 thiết bị bụi từ thô → mịn: Buồng lắng (&gt;50 µm) → Cyclone (&gt;10 µm) → Túi vải (&gt;1 µm) → ESP (&gt;99,5%).',
          'Ghép cặp khí: SO₂ → FGD (vôi); VOCs → Than hoạt tính; NOₓ → SCR (NH₃, V₂O₅/TiO₂).'
        ],
        recall: { q: 'Trong công nghệ SCR xử lý NOₓ, chất khử và chất xúc tác là gì?', a: 'Chất khử: <strong>NH<sub>3</sub></strong>; chất xúc tác: <strong>V<sub>2</sub>O<sub>5</sub>/TiO<sub>2</sub></strong>.' }
      }
    ]
  },

  /* ===================== CHƯƠNG 4 (4 bài) ===================== */
  {
    id: 'ch4', short: 'Chương 4', title: 'Môi trường Thạch quyển & Ô nhiễm Đất',
    icon: '🌱', color: '#D97706', bg: 'rgba(217,119,6,0.14)',
    source: 'chuong4_hoanchinh.docx',
    tags: ['Phong hóa', '4 pha đất', 'CEC & %BS', 'pH_KCl', 'Đất phèn', 'Phyto/Bio'],
    desc: 'Phong hóa đá mẹ, 4 pha của đất, keo đất & CEC, độ chua, KLN/POPs, phân bón, đất phèn FeS₂ và phục hồi sinh thái.',
    lessons: [
      {
        id: 'ch4-1', num: '4.1', hot: false, labLink: 'atmo-soil',
        title: 'Thạch quyển, 3 giai đoạn phong hóa & 4 pha của đất',
        sub: 'Tỷ lệ thể tích 45% – 5% – 25% – 25% và khoáng sét 1:1 vs 2:1',
        core: `
          <p><strong>Thạch quyển</strong> (Lithosphere) gồm vỏ Trái Đất và phần trên tầng manti, sâu ~<strong>100 km</strong>. Đất (thổ nhưỡng) là lớp mặt xốp mềm hình thành từ phong hóa đá mẹ dưới tác động khí hậu, sinh vật, địa hình và thời gian.</p>
          <h4>Ba giai đoạn phong hóa đá mẹ</h4>
          <div class="concept-grid">
            <div class="concept-tile t-amber"><div class="concept-tile-head">1. Phong hóa vật lý</div><p>Phá hủy cơ học làm nứt vỡ đá thành hạt nhỏ, <strong>không đổi thành phần hóa học</strong> (do nhiệt độ, băng giá, gió, nước).</p></div>
            <div class="concept-tile"><div class="concept-tile-head">2. Phong hóa hóa học</div><p>Biến đổi thành phần khoáng (hòa tan, thủy phân, oxy hóa–khử, cacbonat hóa) bởi nước, CO<sub>2</sub>, O<sub>2</sub>, acid hữu cơ.</p></div>
            <div class="concept-tile t-emerald"><div class="concept-tile-head">3. Phong hóa sinh học</div><p>Tích tụ chất hữu cơ; rễ cây, VSV, nấm, địa y tiết acid sinh học biến đá thành đất phì nhiêu.</p></div>
          </div>
          <div class="rxn"><strong>VD thủy phân Feldspar → Kaolinite:</strong> 2KAlSi<sub>3</sub>O<sub>8</sub> + 2H<sub>2</sub>CO<sub>3</sub> + 9H<sub>2</sub>O → Al<sub>2</sub>Si<sub>2</sub>O<sub>5</sub>(OH)<sub>4</sub>↓ + 4H<sub>4</sub>SiO<sub>4</sub> + 2K<sup>+</sup> + 2HCO<sub>3</sub><sup>−</sup></div>
          <h4>Bốn pha của đất (tỷ lệ thể tích lý tưởng)</h4>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Pha</th><th>Tỷ lệ</th><th>Đặc điểm hóa học &amp; Vai trò</th></tr></thead>
            <tbody>
              <tr><td><strong>Rắn vô cơ (Khoáng)</strong></td><td><strong>45%</strong></td><td>Cát, bụi (silt), sét (clay). Gồm SiO<sub>2</sub> (60–70%), Al<sub>2</sub>O<sub>3</sub> (10–20%), Fe<sub>2</sub>O<sub>3</sub>. Khoáng sét: <strong>Kaolinite (1:1</strong>, CEC thấp), <strong>Montmorillonite (2:1</strong>, trương nở, <strong>CEC rất cao</strong>), Illite.</td></tr>
              <tr><td><strong>Rắn hữu cơ (Mùn)</strong></td><td><strong>5%</strong></td><td>Cao phân tử sẫm màu giàu nhóm <strong>−COOH, −OH phenol</strong>: Acid Fulvic, Acid Humic, Humin.</td></tr>
              <tr><td><strong>Lỏng (Dung dịch đất)</strong></td><td><strong>25%</strong></td><td>Nước hòa tan muối khoáng &amp; khí; cung cấp trực tiếp Ca<sup>2+</sup>, Mg<sup>2+</sup>, K<sup>+</sup>, NO<sub>3</sub><sup>−</sup>, H<sub>2</sub>PO<sub>4</sub><sup>−</sup> cho rễ cây.</td></tr>
              <tr><td><strong>Khí (Khí trong đất)</strong></td><td><strong>25%</strong></td><td><strong>CO<sub>2</sub> cao hơn 10–100 lần khí quyển</strong> (hô hấp rễ &amp; VSV); O<sub>2</sub> thấp hơn.</td></tr>
            </tbody>
          </table></div>`,
        deep: `<strong>Vì sao CO<sub>2</sub> trong khí đất lại cao gấp 10–100 lần khí quyển?</strong> Vì rễ cây và hàng tỷ vi sinh vật hô hấp liên tục trong các khe hở hẹp, trao đổi khí với bên ngoài rất chậm. Khi nước mưa thấm qua đất, nó hòa tan lượng CO<sub>2</sub> cực cao này tạo H<sub>2</sub>CO<sub>3</sub>* đậm đặc → hòa tan đá vôi mạnh mẽ → giải thích vì sao <strong>nước ngầm có độ cứng và độ kiềm cao hơn nước mặt nhiều lần</strong>!<br/>
        <strong>Kaolinite (1:1) vs Montmorillonite (2:1):</strong> Kaolinite gồm 1 lớp Si + 1 lớp Al gắn chặt nên ít diện tích bề mặt &amp; ít thế đẳng hình → CEC thấp. Montmorillonite gồm 2 lớp Si kẹp 1 lớp Al, nước và cation chui vào giữa các lớp được + thế đẳng hình mạnh → CEC cao gấp nhiều lần!`,
        oral: [
          'Đọc 3 giai đoạn phong hóa (vật lý – hóa học – sinh học) và tỷ lệ 4 pha đất: 45% khoáng – 5% mùn – 25% lỏng – 25% khí.',
          'Nhấn mạnh khí đất có CO₂ cao gấp 10–100 lần khí quyển và Montmorillonite (2:1) có CEC cao hơn Kaolinite (1:1).'
        ],
        recall: { q: 'Trong pha rắn của đất, 5% chất hữu cơ mùn tuy ít nhưng lại cực kỳ quan trọng vì sao?', a: 'Vì mùn chứa rất nhiều nhóm chức <strong>−COOH, −OH phenol</strong> tạo CEC cực cao, giữ ẩm tốt, cung cấp dinh dưỡng và tạo phức giảm độc kim loại nặng.' }
      },
      {
        id: 'ch4-2', num: '4.2', hot: true,
        title: 'Keo đất, CEC, Độ bão hòa bazơ (%BS) & Độ chua của đất',
        sub: 'Thế đẳng hình và giải thích vì sao pH_KCl luôn thấp hơn pH_H₂O',
        core: `
          <ul>
            <li><strong>CEC (Dung tích trao đổi Cation):</strong> Tổng lượng cation trao đổi (Ca<sup>2+</sup>, Mg<sup>2+</sup>, K<sup>+</sup>, Na<sup>+</sup>, NH<sub>4</sub><sup>+</sup>, H<sup>+</sup>, Al<sup>3+</sup>) mà <strong>100 g đất khô</strong> hấp phụ trên bề mặt keo đất mang điện âm. Đơn vị: <code>meq/100g</code> hoặc <code>cmol(+)/kg</code>.</li>
            <li><strong>Hai nguồn gốc điện tích âm của keo đất:</strong>
              <ol>
                <li><strong>Thế đẳng hình (Isomorphous substitution) — vĩnh cửu:</strong> Trong mạng tinh thể sét, cation hóa trị cao bị thay bằng cation hóa trị thấp hơn cùng kích thước (<strong>Si<sup>4+</sup> → Al<sup>3+</sup></strong> hoặc <strong>Al<sup>3+</sup> → Mg<sup>2+</sup></strong>) → dư 1 điện tích âm <em>không phụ thuộc pH</em>.</li>
                <li><strong>Phân ly nhóm chức — phụ thuộc pH:</strong> Các nhóm <strong>−COOH → −COO<sup>−</sup> + H<sup>+</sup></strong> và <strong>−OH phenol → −O<sup>−</sup> + H<sup>+</sup></strong> ở mùn và rìa khoáng sét (pH tăng → phân ly mạnh → CEC tăng).</li>
              </ol>
            </li>
            <li><strong>Độ bão hòa bazơ (%BS):</strong>
              <div class="eq-box">%BS = ${F('Ca<sup>2+</sup> + Mg<sup>2+</sup> + K<sup>+</sup> + Na<sup>+</sup>', 'CEC')} × 100% &nbsp;&nbsp;(<em>&gt; 50% là đất có độ phì nhiêu khá tốt</em>)</div>
            </li>
            <li><strong>Hai loại độ chua:</strong> <em>Độ chua hiện tại (pH<sub>H₂O</sub>)</em> do H<sup>+</sup> tự do trong dung dịch đất; <em>Độ chua tiềm tàng (pH<sub>KCl</sub>)</em> do H<sup>+</sup> và Al<sup>3+</sup> trao đổi hấp phụ trên keo đất. Khi pH &lt; 5,0, Al<sup>3+</sup> đẩy ra và thủy phân: <code>Al<sup>3+</sup> + H<sub>2</sub>O ⇌ Al(OH)<sup>2+</sup> + H<sup>+</sup></code>.</li>
          </ul>
          ${D.soilColloid || ''}
          <div class="worked-example">
            <div class="worked-example-head">📝 Công thức bón vôi CaCO₃ nâng %BS (BT2 mục 4.1.4)</div>
            Cần nâng %BS của 1.000 tấn đất (CEC = 20 meq/100g) từ 40% → 85% (ΔBS = 45%):<br/>
            Lượng Ca<sup>2+</sup> cần cho 100 g đất = 20 × 45% = <strong>9,0 meq</strong> × <strong>50,04 mg/meq</strong> = 450,36 mg/100g = 4,5036 g/kg → cho 10<sup>6</sup> kg đất = <strong>4.503,6 kg (≈ 4,5 tấn CaCO<sub>3</sub>)</strong>.
          </div>`,
        deep: `<strong>Vì sao pH<sub>KCl</sub> luôn thấp hơn pH<sub>H₂O</sub> (thường 0,5–1,5 đơn vị)?</strong> Dùng nước cất chỉ đo phần H<sup>+</sup> "bơi tự do". Dùng dung dịch <strong>KCl 1 M</strong>, ion K<sup>+</sup> nồng độ cao sẽ <strong>trao đổi, đánh bật H<sup>+</sup> và Al<sup>3+</sup> đang ẩn trên bề mặt keo đất</strong> đẩy ra dung dịch (Al<sup>3+</sup> tiếp tục thủy phân sinh H<sup>+</sup>) → tổng [H<sup>+</sup>] tăng → pH<sub>KCl</sub> thấp hơn! Hiệu <code>ΔpH = pH<sub>H₂O</sub> − pH<sub>KCl</sub></code> càng lớn chứng tỏ đất càng nhiều độ chua tiềm tàng.`,
        oral: [
          'CEC = tổng cation trao đổi / 100 g đất khô (meq/100g) — "kho dự trữ dinh dưỡng" của đất.',
          '2 nguồn điện âm: thế đẳng hình (vĩnh cửu, Si⁴⁺→Al³⁺) và phân ly −COOH/−OH (phụ thuộc pH).',
          'Giải thích pH_KCl &lt; pH_H₂O do K⁺ đẩy H⁺, Al³⁺ từ keo ra dung dịch.'
        ],
        recall: { q: 'Nếu pH_H₂O = 5,8 và pH_KCl = 4,4, đất đó có đặc điểm gì?', a: 'Hiệu ΔpH = 1,4 lớn → đất có <strong>độ chua tiềm tàng rất cao</strong> (nhiều H⁺ và Al³⁺ dự trữ trên keo đất), cần bón vôi CaCO₃ để cải tạo.' }
      },
      {
        id: 'ch4-3', num: '4.3', hot: true,
        title: 'Ô nhiễm đất: Kim loại nặng, BVTV/POPs & Phân bón hóa học',
        sub: 'Ảnh hưởng pH đất đến KLN, so sánh nhóm BVTV và rửa trôi NO₃⁻',
        core: `
          <p><strong>3 nguồn ô nhiễm chính:</strong> <em>Nông nghiệp</em> (BVTV, phân bón, chăn nuôi); <em>Công nghiệp &amp; khai khoáng</em> (bụi KLN, mưa acid, xỉ mỏ); <em>Đô thị &amp; sinh hoạt</em> (nhựa, nước rỉ rác <em>leachate</em>).</p>
          <h4>1. Kim loại nặng (ρ &gt; 5 g/cm³, không phân hủy sinh học)</h4>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>KLN</th><th>Nguồn chính</th><th>Dạng độc nhất &amp; Tác hại</th></tr></thead>
            <tbody>
              <tr><td><strong>As</strong></td><td>Quặng mỏ, thuốc trừ sâu chứa arsen</td><td><strong>As(III) độc hơn nhiều As(V)</strong> → sừng hóa da, ung thư.</td></tr>
              <tr><td><strong>Cd</strong></td><td>Phân lân chứa tạp chất, luyện kim</td><td>Tích tụ mạnh trong hạt lúa → bệnh <strong>Itai-Itai</strong> (giòn xương).</td></tr>
              <tr><td><strong>Pb</strong></td><td>Khí thải xe (xưa), sơn cũ, ắc quy</td><td>Tích tụ tầng đất mặt → tổn thương thần kinh trẻ em.</td></tr>
              <tr><td><strong>Hg</strong></td><td>Khai thác vàng, công nghiệp</td><td>VK kỵ khí biến đổi thành <strong>Methylmercury (CH<sub>3</sub>Hg<sup>+</sup>)</strong> → bệnh Minamata.</td></tr>
            </tbody>
          </table></div>
          <ul>
            <li><strong>Ảnh hưởng pH đất:</strong> Đất chua (pH giảm) → H<sup>+</sup>, Al<sup>3+</sup> cạnh tranh đẩy KLN ra dung dịch → <strong>độ tan &amp; độc tính tăng mạnh</strong>. Khi <strong>pH &gt; 6,5</strong> → KLN kết tủa dạng <strong>M(OH)<sub>n</sub>↓</strong> hoặc <strong>MCO<sub>3</sub>↓</strong> → bất động, giảm độc.</li>
          </ul>
          <h4>2. BVTV &amp; POPs</h4>
          <ul>
            <li><strong>Clo hữu cơ (DDT, Lindane, Aldrin):</strong> cực bền, tan mạnh trong mỡ, tích lũy &amp; khuếch đại sinh học.</li>
            <li><strong>Photpho hữu cơ &amp; Carbamate:</strong> bền thấp hơn nhưng <strong>độc thần kinh cấp tính rất cao</strong> (ức chế enzyme <strong>Acetylcholinesterase</strong>).</li>
            <li><strong>Thuốc diệt cỏ 2,4-D và 2,4,5-T:</strong> chứa tạp chất <strong>Dioxin (2,3,7,8-TCDD)</strong> gây dị tật bẩm sinh &amp; ung thư.</li>
            <li><strong>Động học phân hủy bậc 1:</strong> <code>C<sub>t</sub> = C<sub>0</sub>·e<sup>−kt</sup></code> và <code>t<sub>1/2</sub> = 0,693 / k</code>.</li>
          </ul>
          <h4>3. Phân bón hóa học</h4>
          <ul>
            <li><strong>Phân đạm (Ure, NH<sub>4</sub><sup>+</sup>):</strong> Gây <strong>chua đất</strong> do nitrat hóa (<code>NH<sub>4</sub><sup>+</sup> + 2O<sub>2</sub> → NO<sub>3</sub><sup>−</sup> + 2H<sup>+</sup> + H<sub>2</sub>O</code>). NO<sub>3</sub><sup>−</sup> mang điện âm → bị keo đất đẩy → rửa trôi xuống nước ngầm gây <strong>hội chứng trẻ xanh da</strong> (<em>methemoglobinemia</em>).</li>
            <li><strong>Phân lân dư:</strong> Bị cố định thành dạng Fe-P, Al-P khó tan và mang tạp chất <strong>Cd</strong> tích tụ trong đất.</li>
          </ul>`,
        deep: `<strong>Cơ chế "hội chứng trẻ xanh da" (Methemoglobinemia):</strong> Khi trẻ sơ sinh uống nước giếng nhiễm NO<sub>3</sub><sup>−</sup> cao, vi khuẩn đường ruột khử NO<sub>3</sub><sup>−</sup> → NO<sub>2</sub><sup>−</sup>. Nitrit oxy hóa Fe<sup>2+</sup> trong Hemoglobin thành Fe<sup>3+</sup> tạo <em>Methemoglobin</em> không còn khả năng vận chuyển O<sub>2</sub> → da trẻ tím tái, ngạt thở!`,
        oral: [
          'KLN không phân hủy sinh học; pH giảm → tăng độ tan/độc; pH &gt; 6,5 → kết tủa M(OH)ₙ/MCO₃.',
          'Clo hữu cơ (bền, tan mỡ) vs Photpho hữu cơ (độc cấp, ức chế Acetylcholinesterase).',
          'Bón đạm gây chua đất (sinh 2H⁺) và rửa trôi NO₃⁻ vì keo đất mang điện âm.'
        ],
        recall: { q: 'Dư lượng DDT có chu kỳ bán hủy t₁/₂ = 10 năm. Sau 20 năm còn lại bao nhiêu %?', a: 'Sau 2 chu kỳ bán hủy (20 năm), còn lại <strong>1/4 = 25%</strong>.' }
      },
      {
        id: 'ch4-4', num: '4.4', hot: true,
        title: 'Suy thoái đất (Đất phèn) & Phục hồi sinh thái',
        sub: 'Phytoremediation (4 cơ chế) & Bioremediation (2 chiến lược)',
        core: `
          <h4>Bốn dạng suy thoái đất phổ biến</h4>
          <ul>
            <li><strong>Xói mòn:</strong> Bào mòn tầng đất mặt phì nhiêu do nước/gió (phá rừng, canh tác dốc).</li>
            <li><strong>Mặn hóa:</strong> Tích tụ muối tan (NaCl, Na<sub>2</sub>SO<sub>4</sub>) làm tăng áp suất thẩm thấu dung dịch đất → rễ cây không hút được nước (<em>hạn hán sinh lý</em>).</li>
            <li><strong>Phèn hóa:</strong> Đất chứa <strong>pyrite FeS<sub>2</sub></strong> khi oxy hóa sinh <strong>H<sub>2</sub>SO<sub>4</sub></strong> kéo <strong>pH &lt; 3,5</strong> và hòa tan độc chất Al<sup>3+</sup>.</li>
            <li><strong>Acid hóa &amp; Hoang mạc hóa:</strong> Giảm pH do mưa acid/phân đạm/rửa trôi bazơ; hoang mạc hóa do biến đổi khí hậu và chăn thả quá độ.</li>
          </ul>
          ${D.phytoTree || ''}
          <ul>
            <li><strong>Cây siêu tích tụ (Phytoextraction):</strong> Dương xỉ <strong><em>Pteris vittata</em></strong> (As &gt; 2.000 mg/kg), <strong><em>Thlaspi caerulescens</em></strong> (Cd, Zn), <strong><em>Brassica juncea</em></strong> (Pb, Ni).</li>
          </ul>
          <h4>Bioremediation (Phục hồi bằng vi sinh vật — xử lý dầu mỏ, POPs)</h4>
          <div class="concept-grid">
            <div class="concept-tile t-teal"><div class="concept-tile-head">Biostimulation (Kích thích)</div><p>Bổ sung <strong>dinh dưỡng (N, P) và O<sub>2</sub></strong> để kích thích vi sinh vật <strong>bản địa</strong> có sẵn phát triển mạnh.</p></div>
            <div class="concept-tile t-indigo"><div class="concept-tile-head">Bioaugmentation (Bổ sung)</div><p><strong>Cấy thêm</strong> chủng vi sinh vật <strong>ngoại lai chuyên biệt</strong> (<em>Pseudomonas, Bacillus</em>) vào đất ô nhiễm.</p></div>
          </div>`,
        deep: `<strong>1) Phản ứng đất phèn ĐBSCL:</strong> <code>4FeS<sub>2</sub> + 15O<sub>2</sub> + 14H<sub>2</sub>O → 4Fe(OH)<sub>3</sub>↓ + 8H<sub>2</sub>SO<sub>4</sub></code>. Vì vậy để hạn chế phèn bùng phát, người ta giữ tầng sinh phèn ngập nước (yếm khí) thay vì đào xới phơi khô; khi đã chua thì <em>rửa phèn + bón vôi</em>.<br/>
        <strong>2) Hạn chế của Phytoremediation (thầy hay hỏi thêm):</strong> Thân thiện và rẻ tiền, nhưng <em>chậm</em> (mất nhiều mùa vụ), chỉ xử lý được tầng đất nông trong tầm rễ, và <em>phải thu gom/xử lý an toàn sinh khối cây</em> đã chứa KLN để tránh phát tán ngược!`,
        oral: [
          'Nhớ 4 cơ chế Phyto gắn với cây: Hút (extraction) – Cố định (stabilization) – Phân hủy (degradation) – Bay hơi (volatilization).',
          'Biostimulation = "cho ăn" VSV bản địa (N, P, O₂); Bioaugmentation = "cấy viện binh" ngoại lai (Pseudomonas, Bacillus).'
        ],
        recall: { q: 'Loài thực vật nào nổi tiếng siêu tích tụ Arsen (As &gt; 2.000 mg/kg) trong bài giảng?', a: 'Dương xỉ <strong><em>Pteris vittata</em></strong>.' }
      }
    ]
  },

  /* ===================== CHƯƠNG 5 (3 bài) ===================== */
  {
    id: 'ch5', short: 'Chương 5', title: 'Độc học Môi trường & Đánh giá Rủi ro',
    icon: '☣️', color: '#E11D48', bg: 'rgba(225,29,72,0.14)',
    source: 'chuong5_hoanchinh.docx',
    tags: ['LD₅₀/LC₅₀', 'ADME', 'Sigmoid', '4 hiệu ứng', 'HHRA 4 bước', 'BCF/BMF'],
    desc: 'Chỉ số độc tính cấp/mãn, mô hình ADME, đường cong Sigmoid, hiệu ứng phối hợp, HHRA (US EPA), RQ và KLN/POPs.',
    lessons: [
      {
        id: 'ch5-1', num: '5.1', hot: true, labLink: 'toxic',
        title: 'Chỉ số độc tính, ADME & Đường cong Liều–Đáp ứng',
        sub: 'LD₅₀, LC₅₀, ED₅₀, NOAEL, LOAEL, RfD và có/không ngưỡng',
        core: `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Chỉ số</th><th>Loại</th><th>Đơn vị</th><th>Ý nghĩa</th></tr></thead>
            <tbody>
              <tr><td><strong>LD<sub>50</sub></strong></td><td>Cấp tính (24–96h)</td><td><strong>mg/kg thể trọng</strong></td><td><em>Liều</em> đưa vào cơ thể (uống/tiêm) gây chết đúng 50% cá thể. <strong>Càng nhỏ càng độc!</strong></td></tr>
              <tr><td><strong>LC<sub>50</sub></strong></td><td>Cấp tính (24–96h)</td><td><strong>mg/L, ppm, mg/m³</strong></td><td><em>Nồng độ</em> trong nước hoặc không khí gây chết 50% sinh vật thử nghiệm.</td></tr>
              <tr><td><strong>ED<sub>50</sub></strong></td><td>Cấp / bán cấp</td><td>mg/kg</td><td>Liều gây 1 đáp ứng cụ thể ở 50% cá thể (<em>chưa gây chết</em>).</td></tr>
              <tr><td><strong>NOAEL</strong></td><td>Mãn tính</td><td>mg/kg·ngày</td><td>Mức cao nhất <em>không</em> quan sát thấy tác dụng có hại.</td></tr>
              <tr><td><strong>LOAEL</strong></td><td>Mãn tính</td><td>mg/kg·ngày</td><td>Mức thấp nhất <em>bắt đầu</em> thấy tác dụng có hại.</td></tr>
              <tr><td><strong>RfD</strong></td><td>Ngưỡng an toàn</td><td>mg/kg·ngày</td><td>Liều tham chiếu an toàn: <strong><code>RfD = NOAEL / UF</code></strong> (UF = hệ số bất định).</td></tr>
            </tbody>
          </table></div>
          ${D.admeBio || ''}
          <h4>Đường cong Liều–Đáp ứng (Sigmoid — hình chữ S)</h4>
          <div class="concept-grid">
            <div class="concept-tile t-teal"><div class="concept-tile-head">Có ngưỡng (Threshold)</div><p>Tồn tại liều <strong>NOAEL</strong>; dưới ngưỡng cơ thể tự giải độc được → áp dụng cho chất <strong>phi ung thư</strong> (đánh giá bằng HQ).</p></div>
            <div class="concept-tile t-rose"><div class="concept-tile-head">Không có ngưỡng (Non-threshold)</div><p>Đường cong đi qua gốc tọa độ (0,0); bất kỳ liều nhỏ nào cũng có xác suất hại → <strong>chất gây ung thư, đột biến gen</strong> (As, Dioxin, bức xạ → đánh giá bằng CR).</p></div>
          </div>`,
        deep: `<strong>Ý nghĩa hệ số bất định UF trong <code>RfD = NOAEL / UF</code>:</strong> Vì NOAEL thường đo trên động vật (chuột) nên khi áp cho con người phải chia thêm hệ số an toàn: ×10 (động vật → người) ×10 (người nhạy cảm như trẻ em, người già) ×10 (nếu chỉ có LOAEL thay vì NOAEL hoặc thí nghiệm ngắn hạn) → UF thường từ <strong>100 đến 1000</strong>!<br/>
        <strong>Lưu ý ADME (Pha M):</strong> Đa số enzyme <em>Cytochrome P450</em> ở gan giúp chuyển chất kỵ nước thành tan nước để thải qua thận, nhưng đôi khi xảy ra <em>hoạt hóa sinh học</em> tạo chất trung gian còn độc hơn!`,
        oral: [
          'Phân biệt LD₅₀ (liều mg/kg) vs LC₅₀ (nồng độ mg/L trong nước/khí); càng nhỏ càng độc.',
          'Đọc thuộc ADME (Hấp thu – Phân bố – Chuyển hóa P450 – Thải trừ) và Có ngưỡng (phi ung thư) vs Không ngưỡng (ung thư).'
        ],
        recall: { q: 'Chất A có LD₅₀ = 5 mg/kg, chất B có LD₅₀ = 500 mg/kg. Chất nào độc hơn và gấp bao nhiêu lần?', a: '<strong>Chất A độc hơn gấp 100 lần</strong> (chỉ cần liều nhỏ bằng 1/100 đã gây chết 50% cá thể).' }
      },
      {
        id: 'ch5-2', num: '5.2', hot: true,
        title: 'Hiệu ứng phối hợp & Tích lũy / Khuếch đại sinh học',
        sub: 'Cộng, Hiệp đồng, Tăng cường, Đối kháng và BCF / Bioaccumulation / BMF',
        core: `
          <h4>Bốn hiệu ứng phối hợp hóa chất</h4>
          <div class="concept-grid">
            <div class="concept-tile"><div class="concept-tile-head">Cộng (Additive)</div><p><code>1 + 1 = 2</code><br/>Tổng tác động bằng đúng tổng từng chất riêng lẻ.</p></div>
            <div class="concept-tile t-rose"><div class="concept-tile-head">Hiệp đồng (Synergistic)</div><p><code>1 + 1 &gt; 2</code><br/>Cả 2 đều độc, gộp lại mạnh hơn nhiều (VD: bụi bông/amiăng + hút thuốc lá).</p></div>
            <div class="concept-tile t-amber"><div class="concept-tile-head">Tăng cường (Potentiation)</div><p><code>0 + 1 &gt; 1</code><br/>1 chất <em>không độc</em> làm tăng mạnh độc tính của chất độc kia.</p></div>
            <div class="concept-tile t-emerald"><div class="concept-tile-head">Đối kháng (Antagonistic)</div><p><code>1 + 1 &lt; 1</code><br/>Triệt tiêu độc tính nhau → cơ sở chế tạo <strong>thuốc giải độc (Antidote)</strong>.</p></div>
          </div>
          <h4>Phân biệt 3 khái niệm tích tụ trong sinh vật</h4>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Khái niệm</th><th>Nguồn tiếp nhận</th><th>Phạm vi / Công thức</th></tr></thead>
            <tbody>
              <tr><td><strong>Bioconcentration (BCF)</strong></td><td><strong>Chỉ từ nước</strong> (qua mang, da)</td><td>1 sinh vật: <code>BCF = C<sub>sinh vật</sub> / C<sub>nước</sub></code></td></tr>
              <tr><td><strong>Bioaccumulation</strong></td><td><strong>Tất cả nguồn:</strong> nước, khí, đất <em>&amp; thức ăn</em></td><td>Suốt đời 1 sinh vật (hấp thu &gt; thải trừ)</td></tr>
              <tr><td><strong>Biomagnification (BMF)</strong></td><td>Qua <strong>thức ăn giữa các bậc dinh dưỡng</strong></td><td>Tăng vọt qua chuỗi thức ăn (tảo → cá nhỏ → cá lớn). VD: CH<sub>3</sub>Hg<sup>+</sup> Minamata, DDT đại bàng.</td></tr>
            </tbody>
          </table></div>`,
        deep: `<strong>Tránh nhầm giữa Hiệp đồng và Tăng cường:</strong> Ở <em>Hiệp đồng</em> (1+1 &gt; 2), <strong>cả 2 chất bản thân đều độc</strong>. Ở <em>Tăng cường</em> (0+1 &gt; 1), <strong>chất thứ nhất bản thân không độc</strong> nhưng đóng vai trò "chất xúc tác làm nặng thêm" cho chất thứ hai.<br/>
        <strong>Điều kiện để một chất khuếch đại sinh học mạnh:</strong> (1) <em>Kỵ nước / tan mạnh trong mỡ</em> (tích vào mô mỡ, khó thải qua nước tiểu); (2) <em>Bền vững</em>, khó bị enzyme phân hủy (DDT, PCBs, CH<sub>3</sub>Hg<sup>+</sup>).`,
        oral: [
          'Đọc 4 phép tính: 1+1=2 (Cộng), 1+1&gt;2 (Hiệp đồng), 0+1&gt;1 (Tăng cường), 1+1&lt;1 (Đối kháng → Antidote).',
          'Phân biệt BCF (chỉ nước) – Bioaccumulation (mọi đường, 1 cá thể) – Biomagnification (qua chuỗi thức ăn).'
        ],
        recall: { q: 'Thuốc giải độc (Antidote) dựa trên hiệu ứng phối hợp nào?', a: '<strong>Hiệu ứng Đối kháng (Antagonistic effect: 1 + 1 &lt; 1)</strong>.' }
      },
      {
        id: 'ch5-3', num: '5.3', hot: true, labLink: 'toxic',
        title: 'Đánh giá rủi ro HHRA 4 bước, RQ sinh thái & Độc chất điển hình',
        sub: 'US EPA HHRA, công thức LADD/HQ/HI/CR, cơ chế độc KLN và POPs',
        core: `
          <h4>Quy trình HHRA 4 bước (US EPA)</h4>
          <div class="concept-grid">
            <div class="concept-tile"><div class="concept-tile-head">1. Nhận diện hiểm họa</div><p>Xác định danh tính chất, nguồn phát thải và loại độc tính.</p></div>
            <div class="concept-tile t-teal"><div class="concept-tile-head">2. Liều lượng – Đáp ứng</div><p>Xác định <strong>RfD</strong> (phi ung thư) và <strong>SF</strong> (hệ số độ dốc ung thư).</p></div>
            <div class="concept-tile t-amber"><div class="concept-tile-head">3. Đánh giá phơi nhiễm</div><p>Tính liều hấp thu <strong>LADD</strong> (hoặc ADD) theo mg/kg·ngày.</p></div>
            <div class="concept-tile t-rose"><div class="concept-tile-head">4. Đặc trưng hóa rủi ro</div><p>Tính <strong>HQ, HI</strong> (phi ung thư) và <strong>CR</strong> (ung thư trọn đời).</p></div>
          </div>
          <div class="eq-box">LADD = ${F('C · IR · EF · ED', 'BW · AT')} &nbsp;&nbsp;|&nbsp;&nbsp; HQ = ${F('ADD', 'RfD')} &nbsp;,&nbsp; HI = Σ HQ<sub>i</sub> &nbsp;&nbsp;|&nbsp;&nbsp; CR = LADD · SF</div>
          <ul>
            <li><em>Giải thích biến LADD:</em> C = nồng độ (mg/L); IR = lượng uống (L/ngày); EF = tần suất (ngày/năm, thường 365); ED = thời gian phơi nhiễm (năm); BW = cân nặng (kg); AT = thời gian trung bình (ngày, 70 năm = 25.550 ngày).</li>
            <li><em>Ngưỡng đánh giá:</em> <strong>HQ, HI &gt; 1,0</strong> → vượt ngưỡng an toàn (phi ung thư). <strong>CR &gt; 10<sup>−4</sup></strong> → rủi ro ung thư vượt ngưỡng chấp nhận (thường 10<sup>−6</sup> – 10<sup>−4</sup>).</li>
            <li><strong>Độc học hệ sinh thái:</strong> Sinh vật chỉ thị: <strong><em>Daphnia magna</em></strong> (giáp xác nước), <strong><em>Chlorella vulgaris</em></strong> (tảo lục), <strong><em>Eisenia fetida</em></strong> (giun đất). Thương số rủi ro: <code>RQ = MEC / PNEC</code> (với <code>PNEC = LC<sub>50</sub> / AF</code>; <strong>RQ &gt; 1</strong> → rủi ro cao).</li>
            <li><strong>3 cơ chế độc chung của KLN:</strong> (1) Gắn vào nhóm <strong>−SH</strong> của enzyme → bất hoạt xúc tác; (2) Thế chỗ ion thiết yếu (Ca<sup>2+</sup>, Zn<sup>2+</sup>, Fe<sup>2+</sup>); (3) Sinh gốc tự do <strong>ROS</strong> làm tổn thương ADN.</li>
            <li><strong>QCVN tham khảo:</strong> <strong>QCVN 08-MT:2015</strong> (nay thay bằng QCVN 08:2023/BTNMT — nước mặt: As ≤ 0,01; Pb ≤ 0,02; Hg ≤ 0,001 mg/L); <strong>QCVN 03:2023/BTNMT</strong> (đất nông nghiệp: Cd ≤ 1,5; As ≤ 15; Pb ≤ 70 mg/kg); <strong>QCVN 01-1:2018/BYT</strong> (nước sạch sinh hoạt: As ≤ 0,01; Pb ≤ 0,01; Cd ≤ 0,003 mg/L).</li>
          </ul>`,
        deep: `<strong>Ý nghĩa của chỉ số rủi ro tích hợp HI = Σ HQ<sub>i</sub>:</strong> Ở BT1 mục 5.3.4, một trẻ 20 kg uống nước có Cd cho <code>HQ = 0,90 &lt; 1</code> và Pb cho <code>HQ = 0,643 &lt; 1</code>. Nhìn riêng từng chất tưởng an toàn, nhưng cộng lại <strong>HI = 1,543 &gt; 1</strong> → vẫn <strong>vượt ngưỡng an toàn</strong> do tiếp xúc đồng thời!`,
        oral: [
          'Thuộc 4 bước HHRA: Nhận diện hiểm họa → Liều–Đáp ứng → Phơi nhiễm → Đặc trưng hóa rủi ro.',
          'Nhớ 3 ngưỡng: HQ/HI &gt; 1 xấu; CR &gt; 10⁻⁴ xấu; RQ = MEC/PNEC &gt; 1 xấu.',
          'Nhớ 3 cơ chế KLN (gắn −SH, thế chỗ ion, sinh ROS) và 3 sinh vật chỉ thị sinh thái.'
        ],
        recall: { q: 'Trong công thức RQ = MEC / PNEC, đại lượng MEC và PNEC viết tắt của gì?', a: '<strong>MEC</strong> = Measured Environmental Concentration (nồng độ đo thực tế ngoài môi trường); <strong>PNEC</strong> = Predicted No-Effect Concentration (nồng độ dự đoán không gây hại = LC₅₀ / AF).' }
      }
    ]
  },

  /* ===================== CHUYÊN ĐỀ 6 (8 bài — TRỌNG TÂM) ===================== */
  {
    id: 'ch6', short: 'Chuyên đề 6', title: 'Phân tích DO, BOD, COD, N, P & Cl⁻',
    icon: '🧪', color: '#0369A1', bg: 'rgba(3,105,161,0.14)',
    source: 'Hoa_hoc_nuoc_DO_BOD_COD_N_P_Cl.docx',
    tags: ['DO & Winkler', 'BOD₅', 'COD & KHP', 'Nitơ', 'Photpho', 'Clorua Mohr'],
    desc: 'Trọng tâm thi & bài tập: toàn bộ nguyên lý, phản ứng, quy trình, nhiễu và so sánh phương pháp đo 6 chỉ tiêu nước.',
    lessons: [
      {
        id: 'ch6-1', num: '6.1', hot: true, labLink: 'do',
        title: 'Độ hòa tan O₂ (C*) & So sánh chọn 4 phương pháp đo DO',
        sub: 'Định luật Henry, bảng C* 0–40 °C, hiệu chỉnh P/S và ma trận chọn phương pháp',
        core: `
          <div class="eq-box">C* = k<sub>H</sub>(T)·p<sub>O₂</sub> = k<sub>H</sub>(T)·0,2095·(P − p<sub>w</sub>) &nbsp;&nbsp;|&nbsp;&nbsp; C*(P) = C*(760)·${F('P − p<sub>w</sub>', '760 − p<sub>w</sub>')}</div>
          <ul>
            <li><strong>Ba yếu tố ảnh hưởng C*:</strong> (1) <em>Nhiệt độ tăng</em> → k<sub>H</sub> giảm → <strong>C* giảm</strong> (~−2,0%/°C quanh 20 °C); (2) <em>Áp suất P giảm</em> (vùng cao) → <strong>C* giảm</strong> (~+0,13%/mmHg); (3) <em>Độ mặn S tăng</em> → hiệu ứng <em>salting-out</em> → <strong>C* giảm</strong> (~−18,7% ở S = 35‰, 20 °C theo mg/L).</li>
            <li><strong>Đổi đơn vị DO:</strong> <code>1 mg/L = 31,25 µmol/L = 0,700 mL/L</code>. Phần trăm bão hòa = <code>(DO / C*) × 100%</code>.</li>
          </ul>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>t (°C)</th><th>0</th><th>5</th><th>10</th><th>15</th><th><strong>20</strong></th><th><strong>25</strong></th><th>30</th><th>35</th><th>40</th></tr></thead>
            <tbody><tr><td><strong>C* nước ngọt (mg/L, 760 mmHg)</strong></td><td>14,62</td><td>12,77</td><td>11,29</td><td>10,08</td><td><strong>9,09</strong></td><td><strong>8,26</strong></td><td>7,56</td><td>6,95</td><td>6,41</td></tr></tbody>
          </table></div>
          <h4>Bảng so sánh 4 nhóm phương pháp đo DO</h4>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Phương pháp</th><th>Đại lượng đo</th><th>Dải / ĐCX</th><th>Tốn O₂ / Khuấy?</th><th>Gợi ý chọn theo tình huống</th></tr></thead>
            <tbody>
              <tr><td><strong>Winkler (azide)</strong><br/>TCVN 7324</td><td>Thể tích Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> → nồng độ trực tiếp</td><td>0,2–20 mg/L<br/>Lặp ±0,2 mg/L</td><td>Không</td><td><strong>Tham chiếu</strong> kiểm định đầu đo, thí nghiệm BOD chuẩn, PTN không có máy.</td></tr>
              <tr><td><strong>Điện cực màng</strong><br/>TCVN 7325</td><td>Dòng i ∝ p<sub>O₂</sub></td><td>ĐCX ±0,1 mg/L hoặc 1%</td><td><strong>Có</strong> (~0,30 µg/h/µA)</td><td>Đo nhanh tại chỗ/PTN; nước có tanin/humic. (Phải thay màng, điện ly).</td></tr>
              <tr><td><strong>Quang học</strong><br/>ISO 17289</td><td>Thời gian sống τ / pha φ ∝ p<sub>O₂</sub></td><td>LOD 0,1–0,2 mg/L</td><td><strong>Không</strong></td><td><strong>Ưu tiên hiện trường</strong>, quan trắc liên tục, <strong>nước màu/đục</strong>, nước tĩnh.</td></tr>
              <tr><td><strong>So màu</strong><br/>Rhodazine D / Indigo</td><td>Độ hấp thụ A → nồng độ</td><td>0,006–2,0 mg/L</td><td>Không</td><td><strong>Nước ngầm, DO rất thấp (&lt; 1 mg/L)</strong> nơi Winkler không đủ nhạy.</td></tr>
            </tbody>
          </table></div>`,
        deep: `<strong>Lưu ý khi chọn phương pháp (Winkler vs Đầu đo):</strong> Winkler và So màu đo <strong>trực tiếp nồng độ</strong>; còn đầu đo Điện cực và Quang học đáp ứng với <strong>áp suất riêng phần p<sub>O₂</sub></strong>, nên máy bắt buộc phải nhân với <code>C*(t, S, P)</code> mới đổi ra mg/L được!`,
        oral: [
          'Viết Henry kèm (P − p_w), nhớ x_O₂ = 0,2095; nêu 3 yếu tố (T, P, S) và chiều biến đổi.',
          'Ghi nhớ quy tắc chọn nhanh: tham chiếu → Winkler; hiện trường/màu đục/tĩnh → Quang học; DO &lt; 1 mg/L → So màu.'
        ],
        recall: { q: 'Nếu mẫu nước chứa nhiều tanin, axit humic hoặc H₂S thì có nên dùng Winkler không?', a: '<strong>Không</strong> (bị cản trở nặng) — tiêu chuẩn TCVN 7324 khuyến nghị chuyển sang đầu đo điện hóa hoặc quang học.' }
      },
      {
        id: 'ch6-2', num: '6.2', hot: true, labLink: 'titration',
        title: 'Phương pháp chuẩn độ iod Winkler (biến thể azide)',
        sub: '4 phản ứng, quy trình 6 bước, lý do 203 mL, vai trò NaN₃ và các nguồn nhiễu',
        core: `
          ${D.winklerFlow || ''}
          <div class="rxn">
            (1) Kết tủa kiềm: Mn<sup>2+</sup> + 2OH<sup>−</sup> → Mn(OH)<sub>2</sub>↓ (trắng)<br/>
            (2) Cố định O<sub>2</sub>: 2Mn(OH)<sub>2</sub> + O<sub>2</sub> → 2MnO(OH)<sub>2</sub>↓ (nâu)<br/>
            (3) Axit hóa, giải phóng I<sub>2</sub>: MnO(OH)<sub>2</sub> + 4H<sup>+</sup> + 2I<sup>−</sup> → Mn<sup>2+</sup> + I<sub>2</sub> + 3H<sub>2</sub>O<br/>
            (4) Chuẩn độ I<sub>2</sub>: I<sub>2</sub> + 2S<sub>2</sub>O<sub>3</sub><sup>2−</sup> → 2I<sup>−</sup> + S<sub>4</sub>O<sub>6</sub><sup>2−</sup>
          </div>
          <p><strong>Chứng minh 8000:</strong> <code>1 mol O<sub>2</sub> ≡ 2 MnO(OH)<sub>2</sub> ≡ 2 I<sub>2</sub> ≡ 4 mol S<sub>2</sub>O<sub>3</sub><sup>2−</sup> (4 đlg)</code> ⇒ <code>E<sub>O₂</sub> = 32,00 / 4 = 8,000 g = <strong>8000 mg O<sub>2</sub>/đlg</strong></code>.</p>
          <h4>Quy trình 6 bước &amp; Lý do kỹ thuật (hay bị hỏi vặn!)</h4>
          <ol>
            <li><strong>Lấy mẫu:</strong> Đổ đầy chai BOD 300 mL, cho tràn 2–3 phút, đậy nút <em>không còn bọt khí</em>.</li>
            <li><strong>Cố định:</strong> Đưa đầu pipet xuống <em>dưới mặt nước</em>, thêm 2 mL MnSO<sub>4</sub> + 2 mL kiềm–iodua–azide (<strong>V<sub>r</sub> = 4 mL</strong>). Lật chai 15–20 lần, để kết tủa lắng dưới nửa chai rồi lật lại.</li>
            <li><strong>Axit hóa:</strong> Thêm 2 mL H<sub>2</sub>SO<sub>4</sub> đặc qua thành chai, lắc tan hết kết tủa → dung dịch vàng (giữ tối tối đa 8 giờ). <em>(Không cộng 2 mL H<sub>2</sub>SO<sub>4</sub> vào V<sub>r</sub> vì kết tủa đã lắng xuống đáy, chỉ lớp nước trong ở trên tràn ra!)</em></li>
            <li><strong>Lấy 203 mL:</strong> <code>V<sub>t</sub> = 200 × 300 / (300 − 4) = 202,7 ≈ 203 mL</code> (tương đương 200 mL mẫu gốc → với Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> 0,0250 N thì <strong>1 mL = 1,00 mg/L DO</strong>).</li>
            <li><strong>Chuẩn độ:</strong> Nhỏ Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> đến màu <strong>vàng rơm nhạt</strong> mới thêm 1–2 mL <em>hồ tinh bột</em>, chuẩn tiếp đến lần mất màu xanh đầu tiên.</li>
            <li><strong>Lặp 2 mẫu:</strong> Lệch nhau không quá <strong>0,2 mg/L</strong>.</li>
          </ol>
          <h4>Các nguồn nhiễu &amp; Chiều sai lệch</h4>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Chất gây nhiễu</th><th>Cơ chế</th><th>Chiều sai lệch</th><th>Cách kiểm soát</th></tr></thead>
            <tbody>
              <tr><td><strong>Nitrit (NO<sub>2</sub><sup>−</sup>)</strong></td><td>2NO<sub>2</sub><sup>−</sup> + 2I<sup>−</sup> + 4H<sup>+</sup> → I<sub>2</sub> + 2NO↑ + 2H<sub>2</sub>O; NO + O<sub>2</sub> tái tạo NO<sub>2</sub> lặp vòng</td><td><span class="tag tag-rose">Dương</span></td><td><strong>NaN<sub>3</sub> (azide):</strong> HN<sub>3</sub> + HNO<sub>2</sub> → N<sub>2</sub>↑ + N<sub>2</sub>O↑ + H<sub>2</sub>O</td></tr>
              <tr><td><strong>Chất oxy hóa</strong> (Cl<sub>2</sub>, Fe<sup>3+</sup>)</td><td>Oxy hóa I<sup>−</sup> thành I<sub>2</sub> dư</td><td><span class="tag tag-rose">Dương</span></td><td>Khử clo trước</td></tr>
              <tr><td><strong>Fe<sup>2+</sup>, sulfit, H<sub>2</sub>S</strong></td><td>Khử kết tủa Mn(IV) hoặc tiêu thụ O<sub>2</sub> / I<sub>2</sub></td><td><span class="tag tag-blue">Âm</span></td><td>Biến thể permanganat hoặc dùng đầu đo</td></tr>
            </tbody>
          </table></div>`,
        deep: `<strong>1) Vì sao thuốc thử có NaI dư?</strong> Tạo phức tri-iodua <code>I<sub>2</sub> + I<sup>−</sup> ⇌ I<sub>3</sub><sup>−</sup></code> giúp I<sub>2</sub> tan tốt và <strong>ít bay hơi</strong>.<br/>
        <strong>2) Vì sao KHÔNG thêm hồ tinh bột ngay từ đầu?</strong> Khi I<sub>2</sub> còn đậm đặc, nó gắn quá chặt vào tinh bột tạo phức không thuận nghịch, khiến điểm cuối bị trễ và mờ.<br/>
        <strong>3) Chuẩn hóa Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> bằng KIO<sub>3</sub>:</strong> <code>IO<sub>3</sub><sup>−</sup> + 5I<sup>−</sup> + 6H<sup>+</sup> → 3I<sub>2</sub> + 3H<sub>2</sub>O</code> ⇒ 1 mol KIO<sub>3</sub> = <strong>6 đlg</strong>.`,
        oral: [
          'Viết 4 phản ứng Winkler → chứng minh 1 O₂ ≡ 4 S₂O₃²⁻ → 8000 mg O₂/đlg.',
          'Giải thích NaN₃ khử NO₂⁻ (tránh sai dương lặp vòng), vì sao lấy 203 mL và vì sao thêm hồ tinh bột lúc vàng rơm nhạt.'
        ],
        recall: { q: 'Nếu dùng chai 300 mL nhưng chỉ thêm 1 mL mỗi thuốc thử cố định (V_r = 2 mL) thì phải lấy bao nhiêu mL để đại diện 200 mL mẫu gốc?', a: 'V<sub>t</sub> = 200 × 300 / (300 − 2) = <strong>201,3 mL</strong>.' }
      },
      {
        id: 'ch6-3', num: '6.3', hot: true,
        title: 'Đầu đo màng, Đầu đo quang học & So màu đo DO',
        sub: 'Clark vs Galvanic, Stern–Volmer, Rhodazine D/Indigo và sai số hiệu chuẩn',
        core: `
          ${D.doSensors || ''}
          <ul>
            <li><strong>Đầu đo màng (Clark vs Galvanic):</strong> Catot Pt/Au khử hết O<sub>2</sub> ngay tại bề mặt (O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>). <em>Clark</em> cần nguồn phân cực ngoài ≈ <strong>−0,6 V</strong> (anot Ag/AgCl); <em>Galvanic</em> dùng cặp kim loại tự phân cực (anot Zn/Pb) nên không cần nguồn ngoài. Dòng khuếch tán giới hạn (Fick I): <code>i = (4FAP<sub>m</sub>/d)·p<sub>O₂</sub> = k·p<sub>O₂</sub></code>. Kiểm tra điểm 0 bằng <strong>Na<sub>2</sub>SO<sub>3</sub> ~2 g/L</strong> (số đọc trong ±0,2 mg/L quanh 0).</li>
            <li><strong>Đầu đo quang (huỳnh quang tắt dần — ISO 17289):</strong> LED xanh điều biến tần số f chiếu vào lớp chất phát sáng → phát ánh sáng đỏ. O<sub>2</sub> va chạm dập tắt làm <strong>thời gian sống τ ngắn lại</strong> (τ là thời gian cường độ giảm còn ~37%). Máy đo gián tiếp qua góc trễ pha φ: <code>tan φ = 2πfτ</code>. Hiệu chuẩn 2 điểm (0% và 100%): <code>K<sub>SV</sub> = τ<sub>0</sub>/τ<sub>100</sub> − 1</code>; <code>%BH = (τ<sub>0</sub>/τ − 1)/K<sub>SV</sub> × 100%</code>.</li>
            <li><strong>Phương pháp so màu (dải siêu thấp):</strong> O<sub>2</sub> oxy hóa thuốc thử dạng khử không màu thành dạng có màu (Beer–Lambert <code>A = εbC ⇒ C = (A − a)/s</code>):
              <ul>
                <li><em>Rhodazine D:</em> màu hồng sáng (0,025–1,0 mg/L). Nhiễu: chất oxy hóa (Fe³⁺ 100 µg/L gây +7 µg/L), pH ≤ 2, hydroquinone.</li>
                <li><em>Indigo carmine:</em> màu xanh (0,006–0,8 hoặc 0,2–2,0 mg/L). Nước mặn có thể gây kết tủa thuốc thử.</li>
              </ul>
            </li>
          </ul>
          <div class="callout callout-trap" style="margin:10px 0">
            <div class="callout-title">⚠️ Sai số lớn nhất khi hiệu chuẩn đầu đo DO (Câu 6 mục 7.2)</div>
            Tại 20 °C, 760 mmHg: <code>∂C*/∂t ≈ −0,181 mg/(L·°C)</code> và <code>∂C*/∂P ≈ +0,0122 mg/(L·mmHg)</code>.<br/>
            → Nhiệt kế sai chỉ <strong>0,5 °C</strong> ⇒ sai <strong>0,09 mg/L</strong>; Áp kế sai <strong>5 mmHg</strong> ⇒ sai <strong>0,06 mg/L</strong> (xấp xỉ ngưỡng ±0,1 mg/L!). Do đó USGS yêu cầu đọc nhiệt độ đến <strong>0,1 °C</strong> và áp suất <em>thực tại trạm</em> đến <strong>1 mmHg</strong>.
          </div>`,
        deep: `<strong>Vì sao đầu đo quang đo thời gian sống τ thay vì cường độ sáng I?</strong> Cường độ sáng I dễ bị trôi khi đèn LED già yếu đi, chất phát quang bị phai màu (photobleaching) hoặc cửa sổ quang bám bẩn. Ngược lại, <strong>τ là hằng số động học nội tại</strong> của quá trình phát quang, chỉ phụ thuộc p<sub>O₂</sub> và nhiệt độ, <em>hoàn toàn không phụ thuộc độ sáng đèn</em> → số đo cực kỳ ổn định lâu dài!`,
        oral: [
          'Clark cần −0,6 V ngoài, galvanic tự phân cực; cả hai đều tiêu thụ O₂ nên bắt buộc khuấy mẫu.',
          'Quang học: đo τ qua trễ pha φ (tan φ = 2πfτ) vì không bị trôi do đèn yếu/phai màu; không tốn O₂.',
          'Sai số hiệu chuẩn lớn nhất: nhập sai t (0,5 °C → 0,09 mg/L) và P (5 mmHg → 0,06 mg/L).'
        ],
        recall: { q: 'Nếu nồng độ O₂ tăng lên thì thời gian sống τ và góc trễ pha φ tăng hay giảm?', a: '<strong>Cả τ và φ đều GIẢM</strong> (càng nhiều O₂ dập tắt thì ánh sáng đỏ tắt càng nhanh).' }
      },
      {
        id: 'ch6-4', num: '6.4', hot: true, labLink: 'bod',
        title: 'Nhu cầu oxy sinh hóa (BOD₅)',
        sub: 'Quy trình SM 5210 B, 2 tiêu chí hợp lệ, động học bậc 1 và hô hấp kế',
        core: `
          <p><strong>BOD<sub>5</sub></strong> là lượng O<sub>2</sub> vi sinh vật hiếu khí tiêu thụ để oxy hóa chất hữu cơ phân hủy sinh học trong <strong>5 ngày (±6 giờ) ở 20 °C, trong tối</strong> (TCVN 6001-1:2021 / SM 5210 B).</p>
          <h4>Quy trình rút gọn &amp; Điều kiện bắt buộc</h4>
          <ul>
            <li><strong>Nước pha loãng:</strong> Bão hòa không khí, bổ sung dinh dưỡng và <strong>đệm phosphat pH 7,2</strong>; ổn định nhiệt qua đêm.</li>
            <li><strong>Chuẩn bị mẫu:</strong> Chỉnh pH, khử clo dư nếu có. Pha ít nhất 2–3 độ pha loãng. Thêm <strong>allylthioure (ATU)</strong> nếu muốn ức chế vi khuẩn nitrat hóa để đo riêng <strong>CBOD<sub>5</sub></strong>.</li>
            <li><strong>Kiểm soát chất lượng (QC):</strong> Mẫu trắng nước pha loãng và chuẩn <strong>GGA</strong> (glucose–axit glutamic: <strong>198 ± 30,5 mg/L</strong>).</li>
            <li><strong>2 tiêu chí chấp nhận chai BOD<sub>5</sub>:</strong> (1) DO tiêu hao <strong>D<sub>1</sub> − D<sub>2</sub> ≥ 2,0 mg/L</strong>; (2) DO còn lại <strong>D<sub>2</sub> ≥ 1,0 mg/L</strong>.</li>
            <li><strong>Động học bậc 1:</strong> <code>BOD<sub>t</sub> = L<sub>0</sub>(1 − e<sup>−kt</sup>)</code>; <code>k<sub>T</sub> = k<sub>20</sub>·θ<sup>T−20</sup></code> (θ = 1,047). Với k<sub>20</sub> = 0,23 ngày<sup>−1</sup> (dải 0,23–0,7): BOD<sub>5</sub>/L<sub>0</sub> = <strong>68,3%</strong>; sau 20 ngày đạt <strong>99%</strong>.</li>
          </ul>
          ${D.bodCompare || ''}
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Tiêu chí</th><th>Pha loãng (SM 5210 B)</th><th>Hô hấp kế / Manometric (SM 5210 D)</th></tr></thead>
            <tbody>
              <tr><td><strong>Thao tác</strong></td><td>Phức tạp: chuẩn bị nước pha loãng, pha nhiều độ loãng, đo DO đầu &amp; cuối</td><td>Đơn giản: <strong>không pha loãng</strong>, không đo DO đầu; KOH hút CO<sub>2</sub>, đo Δp</td></tr>
              <tr><td><strong>Thời gian &amp; dữ liệu</strong></td><td>Chỉ thu 1 điểm tại ngày 5</td><td>Ghi <strong>liên tục</strong> theo thời gian, chọn <strong>1–28 ngày</strong></td></tr>
              <tr><td><strong>Nguồn sai số</strong></td><td>Pha loãng, đo DO, hạt cấy, nitrat hóa</td><td>Rò rỉ nắp khí, dao động nhiệt/áp suất, KOH bão hòa, khuấy kém</td></tr>
            </tbody>
          </table></div>`,
        deep: `<strong>1) Tại sao phải ủ trong tối?</strong> Nếu có ánh sáng, tảo quang hợp nhả O<sub>2</sub> làm D<sub>2</sub> tăng → BOD<sub>5</sub> thấp giả tạo.<br/>
        <strong>2) Tại sao cần cấy vi sinh?</strong> Mẫu đã khử trùng (clo/nhiệt), nước thải công nghiệp pH khắc nghiệt hoặc chuẩn GGA không có sẵn vi sinh → phải cấy thêm để tránh BOD<sub>5</sub> thấp giả.<br/>
        <strong>3) Lưu ý hệ số k:</strong> <code>k = 0,23 ngày<sup>−1</sup></code> trong giáo trình là <strong>cơ số e</strong> (tương ứng <code>K<sub>10</sub> = 0,10 ngày<sup>−1</sup></code> cơ số 10).`,
        oral: [
          'Nhớ 3 con số: 5 ngày, 20 °C, trong tối; và 2 tiêu chí: D₁−D₂ ≥ 2,0 mg/L, D₂ ≥ 1,0 mg/L.',
          'Nêu chuẩn GGA (198 ± 30,5 mg/L), ATU ức chế nitrat hóa, và so sánh pha loãng vs hô hấp kế.'
        ],
        recall: { q: 'Nếu chai BOD có D₁ = 8,5 mg/L và D₂ = 0,4 mg/L thì chai này có hợp lệ không? Vì sao?', a: '<strong>Không hợp lệ!</strong> Dù tiêu hao 8,1 ≥ 2,0 mg/L nhưng DO còn lại D₂ = 0,4 &lt; 1,0 mg/L (mẫu quá đặc, bị cạn oxy gây kỵ khí — phải pha loãng thêm).' }
      },

      {
        id: 'ch6-5', num: '6.5', hot: true,
        title: 'Nhu cầu oxy hóa học (COD) & Chỉ số pemanganat',
        sub: 'Dichromat 150 °C / 2 giờ, SM 5220 B/C/D, 3 thuốc thử, KHP và KMnO₄',
        core: `
          ${D.codFlow || ''}
          <div class="rxn">
            <strong>Khử dichromat:</strong> Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O &nbsp;(nhận 6 e<sup>−</sup>)<br/>
            <strong>Chuẩn dư FAS:</strong> Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 6Fe<sup>2+</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 6Fe<sup>3+</sup> + 7H<sub>2</sub>O<br/>
            <strong>Tổng quát hữu cơ:</strong> C<sub>n</sub>H<sub>a</sub>O<sub>b</sub> + d Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 8d H<sup>+</sup> → nCO<sub>2</sub> + ${F('a+8d', '2')}H<sub>2</sub>O + 2d Cr<sup>3+</sup> &nbsp;&nbsp;(với d = ${F('2n', '3')} + ${F('a', '6')} − ${F('b', '3')})
          </div>
          <p><strong>Chứng minh 1 mol K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> ≡ 1,5 mol O<sub>2</sub>:</strong> Mỗi mol Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> nhận 6 e<sup>−</sup>, mỗi mol O<sub>2</sub> nhận 4 e<sup>−</sup> ⇒ <code>6/4 = <strong>1,5 mol O<sub>2</sub> = 48 g O<sub>2</sub></strong></code>; 1 đlg e<sup>−</sup> = <strong>8000 mg O<sub>2</sub></strong>. <em>(VD glucozơ C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>: d = 4 → 6 mol O<sub>2</sub> = 192 g / 180 g = 1,067 g O<sub>2</sub>/g.)</em></p>
          <h4>Vai trò 3 thuốc thử phụ &amp; Nhiễu</h4>
          <ul>
            <li><strong>Ag<sub>2</sub>SO<sub>4</sub></strong> (5,5 g/kg H<sub>2</sub>SO<sub>4</sub>): <em>Xúc tác</em> oxy hóa hợp chất hữu cơ mạch thẳng.</li>
            <li><strong>HgSO<sub>4</sub>:</strong> Tạo phức tan hầu như không phân li <strong>HgCl<sub>2</sub></strong> che Cl<sup>−</sup> (tỉ lệ khối lượng <strong>≥ 10:1</strong> so với Cl<sup>−</sup>, tối đa ~2000 mg Cl<sup>−</sup>/L). <em>(Chất thải Hg độc hại — thu gom riêng!)</em></li>
            <li><strong>Axit sulfamic (NH<sub>2</sub>SO<sub>3</sub>H):</strong> Khử nitrit (<code>HNO<sub>2</sub> + NH<sub>2</sub>SO<sub>3</sub>H → N<sub>2</sub>↑ + H<sub>2</sub>SO<sub>4</sub> + H<sub>2</sub>O</code>; dùng <strong>10 mg / mg NO<sub>2</sub><sup>−</sup>-N</strong>, thêm cả mẫu trắng).</li>
            <li><strong>Chiều sai số nhiễu:</strong> <strong>Cl<sup>−</sup></strong> (+0,226 mg O<sub>2</sub>/mg Cl<sup>−</sup>) và <strong>NO<sub>2</sub><sup>−</sup></strong> (+1,1 mg O<sub>2</sub>/mg NO<sub>2</sub><sup>−</sup>-N) đều gây <strong>sai số dương</strong>. <strong>Cr<sup>3+</sup> có sẵn</strong> làm sai số phương pháp so màu (+0,719 mg COD/mg Cr<sup>3+</sup>). <strong>Amoni (NH<sub>4</sub><sup>+</sup>) KHÔNG bị oxy hóa</strong> thành nitrat trong phép đo COD!</li>
          </ul>
          <h4>Ba biến thể SM 5220 &amp; Chỉ số pemanganat</h4>
          <ul>
            <li><strong>5220 B (hồi lưu hở):</strong> mẫu lớn, phù hợp nhiều loại nước thải (kể cả 5–50 mg/L). <strong>5220 C (hồi lưu kín chuẩn độ):</strong> tiết kiệm hóa chất, cần mẫu đồng nhất (40–400 mg/L). <strong>5220 D (hồi lưu kín so màu):</strong> đo Cr<sup>3+</sup> ở <strong>600 nm</strong> (tăng theo COD) hoặc Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> ở <strong>400 nm</strong> (&gt; 50 mg/L).</li>
            <li><strong>Chuẩn kiểm tra KHP:</strong> 1 g KHP (204,22 g/mol) cần 7,5×32/204,22 = <strong>1,175 g O<sub>2</sub></strong> ⇒ <strong>425 mg KHP/L → 499 ≈ 500 mg O<sub>2</sub>/L</strong> (QC nội bộ ±5–10%).</li>
            <li><strong>Chỉ số pemanganat (ISO 8467, KMnO<sub>4</sub>):</strong> Đun cách thủy sôi 100 °C chỉ <strong>10 phút</strong> → oxy hóa yếu hơn nhiều so với dichromat (150 °C, 2 giờ), nhiều chất hữu cơ bền oxy hóa không hoàn toàn, không quy đổi được sang COD; dải hẹp (&lt; 10 mg/L, Cl<sup>−</sup> &lt; 300 mg/L) → chỉ dùng quy ước cho <em>nước sạch</em>, <strong>không thay thế được COD cho nước thải</strong>. <em>(1 mol KMnO<sub>4</sub> nhận 5 e<sup>−</sup> ≡ 5/4 = 1,25 mol O<sub>2</sub> = 40 g O<sub>2</sub>.)</em></li>
          </ul>`,
        deep: `<strong>Vì sao COD luôn ≥ BOD₅?</strong> Dichromat oxy hóa cả chất dễ lẫn khó phân hủy sinh học (như xenlulozơ, lignin), còn BOD<sub>5</sub> chỉ đo phần vi sinh vật ăn được trong 5 ngày. Tỉ số <strong>BOD<sub>5</sub>/COD</strong> đánh giá khả năng xử lý sinh học (&gt; 0,5: dễ; &lt; 0,3: khó, ưu tiên hóa lý).`,
        oral: [
          'Chứng minh 1 mol K₂Cr₂O₇ ≡ 6/4 = 1,5 mol O₂; chỉ thị ferroin đổi xanh lục → nâu đỏ.',
          'Nêu vai trò Ag₂SO₄ (xúc tác), HgSO₄ (che Cl⁻ 10:1), axit sulfamic (khử NO₂⁻ 10:1); Cl⁻ và NO₂⁻ đều sai dương.',
          'KMnO₄ yếu (100 °C, 10 phút) nên chỉ dùng cho nước sạch, không thay thế COD nước thải.'
        ],
        recall: { q: 'Trong phép đo COD, ion NH₄⁺ có bị oxy hóa thành NO₃⁻ gây sai số dương không?', a: '<strong>Không!</strong> N hữu cơ chỉ chuyển thành NH₄⁺ và dừng ở đó; amoni không bị dichromat oxy hóa trong điều kiện đo COD.' }
      },
      {
        id: 'ch6-6', num: '6.6', hot: true,
        title: 'Các dạng Nitơ: NH₄⁺, NO₂⁻, NO₃⁻, TKN & TN',
        sub: 'Hệ thức liên hệ, 3 PP đo amoni, Griess, UV 220/275 nm & khử Cd',
        core: `
          ${D.nitrogenMap || ''}
          <p><strong>Quy đổi sang mg N/L:</strong> <code>N = <strong>0,7765</strong>×NH<sub>4</sub><sup>+</sup> = <strong>0,2259</strong>×NO<sub>3</sub><sup>−</sup> = <strong>0,3045</strong>×NO<sub>2</sub><sup>−</sup></code> (M<sub>N</sub> = 14,007 g/mol). Bảo quản mẫu: axit hóa <strong>pH &lt; 2, giữ 4 °C</strong> (trừ mẫu cần phân biệt NO<sub>3</sub><sup>−</sup>/NO<sub>2</sub><sup>−</sup>).</p>
          <h4>Bảng tổng hợp các phương pháp đo các dạng Nitơ</h4>
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Thông số</th><th>Phương pháp</th><th>Nguyên lý chính</th><th>Dải (mg N/L) &amp; Lưu ý</th></tr></thead>
            <tbody>
              <tr><td><strong>NH<sub>4</sub><sup>+</sup></strong></td><td><strong>Indophenol (phenate)</strong><br/>TCVN 6179-1</td><td>NH<sub>3</sub> + OCl<sup>−</sup> → NH<sub>2</sub>Cl, ghép phenol (xt nitroprusside, pH cao) → màu xanh, <strong>640–660 nm</strong>.</td><td>Tuyến tính đến <strong>0,6</strong> (nước sạch). Thêm citrat tránh tủa Ca²⁺/Mg²⁺.</td></tr>
              <tr><td><strong>NH<sub>4</sub><sup>+</sup></strong></td><td><strong>Chưng cất – chuẩn độ</strong><br/>SM 4500-NH₃ C</td><td>Nâng pH chưng cất NH<sub>3</sub> vào H<sub>3</sub>BO<sub>3</sub>, chuẩn H<sub>2</sub>BO<sub>3</sub><sup>−</sup> bằng H<sub>2</sub>SO<sub>4</sub> chuẩn.</td><td><strong>5 – 100</strong> (nước thải). TKN dùng cùng bước chuẩn độ này.</td></tr>
              <tr><td><strong>NH<sub>4</sub><sup>+</sup></strong></td><td><strong>Điện cực ISE</strong><br/>SM 4500-NH₃ D</td><td>Nâng <strong>pH &gt; 11</strong> → khí NH<sub>3</sub> qua màng; Nernst <code>E = E<sub>0</sub> − S·lg C</code> (S ≈ 59 mV/decade).</td><td><strong>0,03 – 1400</strong> (rất rộng, đo được mẫu đục/màu).</td></tr>
              <tr><td><strong>NH<sub>4</sub><sup>+</sup></strong></td><td>Nessler (cũ)</td><td>K<sub>2</sub>HgI<sub>4</sub> trong kiềm → phức vàng nâu.</td><td>0,05–1,0. <em>Ít dùng vì chứa Hg độc!</em></td></tr>
              <tr><td><strong>NO<sub>2</sub><sup>−</sup></strong></td><td><strong>Griess</strong><br/>TCVN 6178</td><td>Diazo hóa sulfanilamide trong acid, ghép NED → phức <strong>azo đỏ tím, ~540 nm</strong>.</td><td>Nhiễu: chất oxh/khử mạnh, Fe³⁺, Cu²⁺, màu/đục.</td></tr>
              <tr><td><strong>NO<sub>3</sub><sup>−</sup></strong></td><td><strong>UV 220/275 nm</strong><br/>SM 4500-NO₃⁻ B</td><td><code>A<sub>NO₃⁻</sub> = A<sub>220</sub> − 2A<sub>275</sub></code> (NO<sub>3</sub><sup>−</sup> không hấp thụ ở 275 nm); thêm HCl 1 M loại OH<sup>−</sup>/CO<sub>3</sub><sup>2−</sup>.</td><td><strong>0,2 – 11</strong>. Chỉ <strong>sàng lọc nước ít hữu cơ</strong>!</td></tr>
              <tr><td><strong>NO<sub>3</sub><sup>−</sup></strong></td><td><strong>Khử Cd + Griess</strong><br/>SM 4500-NO₃⁻ E/F</td><td>Cột Cd mạ đồng khử NO<sub>3</sub><sup>−</sup> → NO<sub>2</sub><sup>−</sup> rồi đo Griess; lấy hiệu trừ NO<sub>2</sub><sup>−</sup> đo riêng.</td><td>0,05–1,0 (thủ công) / 0,05–10 (tự động). Dùng khi nhiều hữu cơ / nồng độ thấp.</td></tr>
              <tr><td><strong>TKN</strong></td><td><strong>Kjeldahl</strong></td><td>Phá H<sub>2</sub>SO<sub>4</sub> đặc + K<sub>2</sub>SO<sub>4</sub> + xúc tác → (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub> → kiềm hóa, chưng cất, chuẩn độ.</td><td>0–100. Không gồm NO<sub>2</sub><sup>−</sup>, NO<sub>3</sub><sup>−</sup> (và một số azo/hydrazon).</td></tr>
              <tr><td><strong>TN</strong></td><td><strong>Persulfat kiềm</strong></td><td>Đun <strong>120 °C</strong> oxy hóa mọi dạng N → NO<sub>3</sub><sup>−</sup> → khử Cd + Griess.</td><td>Từ ≈ 0,05 trở lên.</td></tr>
            </tbody>
          </table></div>`,
        deep: `<strong>Vì sao điện cực ISE đo amoni phải nâng pH &gt; 11?</strong> Vì màng điện cực chỉ thấm <strong>khí NH<sub>3</sub></strong>, không thấm ion NH<sub>4</sub><sup>+</sup>. Cặp NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub> có pK<sub>a</sub> ≈ 9,25; tại pH &gt; 11 (cao hơn pK<sub>a</sub> gần 2 đơn vị), &gt; 98% amoni chuyển thành khí NH<sub>3</sub> tự do!`,
        oral: [
          'Nhớ hệ thức TKN = N_hc + NH₄⁺-N ; TN = TKN + NO₃⁻-N + NO₂⁻-N.',
          'Thuộc 3 PP amoni theo dải đo: Indophenol (≤0,6) – Chưng cất (5–100) – ISE (0,03–1400).',
          'Nitrat: UV 220/275 nm (A₂₂₀ − 2A₂₇₅) chỉ sàng lọc nước ít hữu cơ; dùng Cd + Griess khi nhiều hữu cơ hoặc nồng độ thấp.'
        ],
        recall: { q: 'Trong UV 220/275 nm đo nitrat, vì sao phải axit hóa mẫu bằng HCl 1 M? Cl⁻ có gây nhiễu không?', a: 'Để loại nhiễu của <strong>hydroxit và cacbonat</strong> (đến 1000 mg CaCO₃/L). Clorua (Cl⁻) <strong>không</strong> ảnh hưởng.' }
      },
      {
        id: 'ch6-7', num: '6.7', hot: true,
        title: 'Photpho: Orthophosphat & Photpho tổng (TP)',
        sub: '3 mức phá mẫu, phương pháp xanh molypden 880 nm và nhiễu asenat/pH',
        core: `
          ${D.phosphorusMap || ''}
          <p><strong>Lý do phải phá mẫu đo TP:</strong> Các phương pháp so màu chỉ phản ứng với <em>orthophosphat tự do (PO<sub>4</sub><sup>3−</sup>)</em> → phải phá mẫu để thủy phân liên kết P–O–P (polyphosphat) và oxy hóa liên kết C–O–P (P hữu cơ) về PO<sub>4</sub><sup>3−</sup>. Quy đổi: <code>C<sub>P</sub> = <strong>0,3261</strong> × C<sub>PO₄³⁻</sub></code> (30,974 / 94,971).</p>
          <h4>So sánh 3 mức phá mẫu (nhẹ → mạnh nhất)</h4>
          <div class="concept-grid">
            <div class="concept-tile t-emerald"><div class="concept-tile-head">1. Persulfat (nhẹ nhất)</div><p>K<sub>2</sub>S<sub>2</sub>O<sub>8</sub> + axit (121 °C nồi hấp hoặc 150 °C ống kín). Nhanh, an toàn → thông dụng cho nước mặt, nước cấp, nước thải thường.</p></div>
            <div class="concept-tile t-amber"><div class="concept-tile-head">2. Nitric – sulfuric</div><p>HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> đun nóng. Mạnh trung bình–cao → hầu hết nước thải giàu hữu cơ, nhiều cặn.</p></div>
            <div class="concept-tile t-rose"><div class="concept-tile-head">3. Axit pecloric (mạnh nhất)</div><p>HClO<sub>4</sub> đun nóng. Chỉ dùng cho mẫu rất khó/bùn cặn; lâu nhất và <strong>nguy cơ cháy nổ cao</strong>.</p></div>
          </div>
          <h4>Phương pháp xanh molypden (axit ascorbic — SM 4500-P E, phổ biến nhất)</h4>
          <div class="rxn">PO<sub>4</sub><sup>3−</sup> + 12MoO<sub>4</sub><sup>2−</sup> + 24H<sup>+</sup> → PMo<sub>12</sub>O<sub>40</sub><sup>3−</sup> (vàng) &nbsp;—(axit ascorbic, xt Sb(III))→&nbsp; <strong>Xanh molypden</strong> (khử một phần Mo(VI) → Mo(V))</div>
          <ul>
            <li><strong>Bước sóng &amp; dải đo:</strong> Đo ở <strong>880 nm</strong> (hoặc 650–660 nm ở bản tự động); dải <strong>0,01–6 mg P/L</strong>; đường chuẩn KH<sub>2</sub>PO<sub>4</sub>. Rửa dụng cụ bằng <strong>HCl nóng, KHÔNG dùng xà phòng/chất tẩy rửa</strong> (tránh nhiễm polyphosphat!).</li>
            <li><strong>Nhiễu chính:</strong> <strong>Asenat As(V)</strong> tạo phức xanh giống hệt PO<sub>4</sub><sup>3−</sup> → gây <strong>dương giả</strong> từ ~0,1 mg As/L; <strong>pH</strong> ảnh hưởng mạnh (quá thấp làm chậm/ngăn tạo phức; quá cao gây tự khử molybdat tạo nền xanh giả và tăng nhiễu silicat).</li>
            <li><strong>2 PP so màu khác:</strong> <em>Vanadomolybdophotphoric (C)</em>: phức vàng, 400–490 nm, dải cao (1–20 mg P/L); <em>Thiếc(II) clorua (D)</em>: phức xanh, ~690 nm, nhạy nhưng Sn²⁺ kém bền &amp; dễ nhiễu.</li>
          </ul>`,
        deep: `<strong>Vì sao AsO<sub>4</sub><sup>3−</sup> lại "đánh lừa" được thuốc thử xanh molypden?</strong> Vì As và P nằm cùng <strong>nhóm VA</strong> bảng tuần hoàn nên cấu trúc tứ diện và bán kính của AsO<sub>4</sub><sup>3−</sup> gần giống hệt PO<sub>4</sub><sup>3−</sup>!`,
        oral: [
          'Phá mẫu chuyển mọi P về PO₄³⁻; so sánh 3 mức: Persulfat (nhẹ, an toàn) → HNO₃–H₂SO₄ → HClO₄ (mạnh nhất, dễ nổ).',
          'Xanh molypden: axit ascorbic (xt Sb) khử Mo(VI)→Mo(V), đo 880 nm; AsO₄³⁻ gây dương giả; pH phải kiểm soát chặt.'
        ],
        recall: { q: 'Trong phương pháp xanh molypden, vai trò của kali antimonyl tartrat (Sb) và axit ascorbic là gì?', a: '<strong>Axit ascorbic</strong> khử một phần Mo(VI) → Mo(V) tạo phức xanh molypden hấp thụ mạnh; <strong>antimon (Sb)</strong> đóng vai trò xúc tác tăng tốc độ khử.' }
      },
      {
        id: 'ch6-8', num: '6.8', hot: true, labLink: 'titration',
        title: 'Clorua (Cl⁻): Chuẩn độ Mohr & Nhiễu trong COD',
        sub: 'pH 7–10, AgNO₃ 0,0141 N, các phương pháp khác và 2 lý do Cl⁻ làm sai COD',
        core: `
          <div class="rxn">Ag<sup>+</sup> + Cl<sup>−</sup> → <strong>AgCl↓ (trắng)</strong> &nbsp;(tủa trước) &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; 2Ag<sup>+</sup> + CrO<sub>4</sub><sup>2−</sup> → <strong>Ag<sub>2</sub>CrO<sub>4</sub>↓ (nâu đỏ)</strong> &nbsp;(điểm cuối)</div>
          <p><strong>Nguyên lý Mohr (ISO 9297 / SM 4500-Cl<sup>−</sup> B):</strong> AgCl có độ tan mol nhỏ hơn Ag<sub>2</sub>CrO<sub>4</sub> nên kết tủa trước; khi vừa hết Cl<sup>−</sup>, Ag<sup>+</sup> dư kết hợp chỉ thị K<sub>2</sub>CrO<sub>4</sub> tạo kết tủa nâu đỏ báo điểm cuối. Dải áp dụng tối ưu: <strong>5–150 mg Cl<sup>−</sup>/L</strong>. Chọn <strong>AgNO<sub>3</sub> 0,0141 N</strong> vì <code>1 mL ≈ 0,5 mg Cl<sup>−</sup></code>.</p>
          ${D.mohrPh || ''}
          <ul>
            <li><strong>Nhiễu của Mohr:</strong> Br<sup>−</sup>, I<sup>−</sup>, S<sup>2−</sup>, SO<sub>3</sub><sup>2−</sup>, S<sub>2</sub>O<sub>3</sub><sup>2−</sup>, độ màu/độ đục lớn. Luôn làm <strong>mẫu trắng B</strong> để hiệu chỉnh lượng Ag<sup>+</sup> cần tạo màu nâu đỏ nhìn thấy được.</li>
            <li><strong>4 phương pháp đo Cl<sup>−</sup> khác:</strong> (1) <em>Chuẩn độ Hg(NO<sub>3</sub>)<sub>2</sub></em> (chỉ thị diphenylcarbazone tím, pH ≈ 2,3 — độc Hg); (2) <em>Đo thế Ag/AgCl</em> (điểm uốn đường E–V, hợp mẫu đục/màu/thấp); (3) <em>So màu tự động</em> (Cl<sup>−</sup> đẩy SCN<sup>−</sup> khỏi Hg(SCN)<sub>2</sub>, tạo phức đỏ Fe(SCN)<sup>2+</sup> ở 480 nm); (4) <em>Sắc ký ion IC</em> (đo đồng thời nhiều anion).</li>
            <li><strong>Hai lý do Cl<sup>−</sup> làm sai số phép đo COD:</strong>
              <ol>
                <li>Bị dichromat oxy hóa trực tiếp: <code>6Cl<sup>−</sup> + Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> → 3Cl<sub>2</sub>↑ + 2Cr<sup>3+</sup> + 7H<sub>2</sub>O</code> → đóng góp <strong>0,226 mg O<sub>2</sub>/mg Cl<sup>−</sup></strong> (<strong>sai số dương</strong>).</li>
                <li>Kết tủa <strong>AgCl↓</strong> làm <strong>mất xúc tác Ag<sup>+</sup></strong> dùng để oxy hóa hợp chất hữu cơ mạch thẳng.</li>
              </ol>
            </li>
          </ul>`,
        deep: `<strong>Vì sao mẫu trắng B của phương pháp Mohr thường ≈ 0,20 mL (chứ không phải 0)?</strong> Để mắt thường nhìn thấy màu nâu đỏ của Ag<sub>2</sub>CrO<sub>4</sub>↓ xuất hiện, phải có một lượng nhỏ Ag<sup>+</sup> dư vượt qua tích số tan của Ag<sub>2</sub>CrO<sub>4</sub>. Nếu không trừ mẫu trắng B, kết quả sẽ bị cao giả (đặc biệt khi mẫu có Cl<sup>−</sup> thấp)!`,
        oral: [
          'Viết 2 phản ứng Mohr (AgCl trắng → Ag₂CrO₄ nâu đỏ); dải đo 5–150 mg/L; 0,0141 N ≈ 0,5 mg Cl⁻/mL.',
          'Giải thích pH 7–10: &lt;7 tạo Cr₂O₇²⁻ (trễ), &gt;10 tạo Ag₂O↓ nâu đen → cả hai đều sai dương.',
          'Nêu 2 lý do Cl⁻ làm sai COD: bị oxy hóa thành Cl₂ (+0,226) và kết tủa mất xúc tác Ag⁺.'
        ],
        recall: { q: 'Nếu mẫu nước thải quá đục/có màu đậm muốn đo Cl⁻ bằng AgNO₃ thì dùng cách nào thay thế Mohr?', a: 'Dùng <strong>chuẩn độ đo thế với điện cực Ag/AgCl</strong> (xác định điểm tương đương qua điểm uốn đường cong E–V, không phụ thuộc màu/đục).' }
      }
    ]
  }
];

/* ===================== SỔ TAY CÔNG THỨC ===================== */
window.FORMULAS_DATA = [
  { group: 'DO', title: '1.1. Định luật Henry cho O₂ hòa tan', ref: 'VD1 · Câu 1 (7.2)', expr: 'C* = k<sub>H</sub>(T)·p<sub>O₂</sub> &nbsp;&nbsp;,&nbsp;&nbsp; p<sub>O₂</sub> = x<sub>O₂</sub>·(P − p<sub>w</sub>)', vars: [['C*', 'Nồng độ oxy bão hòa cân bằng với không khí ẩm', 'mol/L (hoặc mg/L khi × 32.000)'], ['k<sub>H</sub>(T)', 'Hằng số Henry (20 °C: 1,39×10⁻³; 25 °C: 1,27×10⁻³)', 'mol/(L·atm)'], ['x<sub>O₂</sub>', 'Phần mol O₂ trong không khí khô (= 0,2095)', 'Không thứ nguyên'], ['P, p<sub>w</sub>', 'Áp suất khí quyển thực tại trạm &amp; áp suất hơi bão hòa (20 °C: 17,5 mmHg)', 'atm hoặc mmHg']], apply: 'Tính C* lý thuyết và giải thích ảnh hưởng T, P. Luôn dùng áp suất thực tại trạm (không quy về mực biển).' },
  { group: 'DO', title: '1.2. Hiệu chỉnh C* theo áp suất khí quyển P', ref: 'VD1', expr: 'C*(P) = C*(760) · ' + F('P − p<sub>w</sub>', '760 − p<sub>w</sub>'), vars: [['C*(760)', 'C* tra bảng ở 760 mmHg (nước ngọt 20 °C: 9,09; 25 °C: 8,26)', 'mg/L'], ['P, p<sub>w</sub>', 'Áp suất tại trạm đo và áp suất hơi nước bão hòa ở nhiệt độ t', 'mmHg']], apply: 'Khi P ≠ 760 mmHg (vùng núi cao, áp thấp). Lệch dưới 0,01 mg/L so với công thức Benson–Krause đầy đủ có θ.' },
  { group: 'DO', title: '1.3. Hiệu chỉnh C* theo độ mặn S (thể tích — USGS)', ref: 'VD2', expr: 'C*(t, S, P) = C*(t, 0, P) · F<sub>S</sub> &nbsp;,&nbsp; F<sub>S</sub> = exp[−S(0,017674 − ' + F('10,754', 'T') + ' + ' + F('2140,7', 'T<sup>2</sup>') + ')]', vars: [['C*(t, 0, P)', 'C* nước ngọt (S = 0) ở cùng t, P', 'mg/L'], ['F<sub>S</sub>', 'Hệ số độ mặn theo thể tích (Benson–Krause 1984 / USGS)', 'Không thứ nguyên'], ['S, T', 'Độ mặn (‰ hoặc PSU) và nhiệt độ tuyệt đối T = t + 273,15 (K)', '‰ ; K']], apply: 'Nước lợ, nước biển. Cho kết quả trực tiếp theo <strong>mg/L</strong> (20 °C, S = 35‰ → 7,40 mg/L). Nếu dùng bảng mg/kg của Garcia–Gordon phải nhân thêm ρ nước biển.' },
  { group: 'DO', title: '1.4. Thể tích mẫu tương đương & DO theo Winkler', ref: 'VD3 · Câu 3 (7.2)', expr: 'V<sub>s</sub> = V<sub>t</sub> · ' + F('V<sub>b</sub> − V<sub>r</sub>', 'V<sub>b</sub>') + ' &nbsp;&nbsp;|&nbsp;&nbsp; DO = ' + F('V · N<sub>thio</sub> · 8000', 'V<sub>s</sub>'), vars: [['V<sub>b</sub>, V<sub>r</sub>', 'Thể tích chai BOD (300 mL) và tổng thuốc thử cố định (4 mL; không cộng H₂SO₄)', 'mL'], ['V<sub>t</sub>, V<sub>s</sub>', 'Thể tích lấy chuẩn độ (203 mL) và thể tích mẫu gốc tương đương (≈ 200 mL)', 'mL'], ['V, N<sub>thio</sub>', 'Thể tích và nồng độ đương lượng thực của Na₂S₂O₃', 'mL ; N (đlg/L)'], ['8000', 'Khối lượng đương lượng O₂ (32,00 / 4 × 1000)', 'mg O₂/đlg']], apply: 'Dải 0,2–20 mg/L. Khi N = 0,02500 N và V<sub>s</sub> = 200 mL ⇒ <strong>DO (mg/L) = V (mL)</strong>.' },
  { group: 'DO', title: '1.5. Chuẩn hóa Na₂S₂O₃ bằng KIO₃ & Độ KĐB đo', ref: 'VD3 · VD4', expr: 'N<sub>std</sub> = ' + F('m<sub>KIO₃</sub> · 6', '214,00 · V<sub>dd</sub>') + ' &nbsp;|&nbsp; N<sub>thio</sub> = ' + F('V<sub>std</sub> · N<sub>std</sub>', 'V<sub>thio</sub> − B') + ' &nbsp;|&nbsp; m<sub>pha</sub> = N · 248,18 · V<sub>dd</sub>', vars: [['m<sub>KIO₃</sub>, 6', 'Khối lượng KIO₃ cân (g); z = 6 đlg/mol; M = 214,00 g/mol', 'g ; đlg/mol'], ['V<sub>dd</sub>', 'Thể tích dung dịch pha chế', 'L'], ['u(DO)/DO', '√[(u<sub>V</sub>/V)² + (u<sub>N</sub>/N)² + (u<sub>Vs</sub>/V<sub>s</sub>)²]', 'Không thứ nguyên / %']], apply: 'Chuẩn hóa Na₂S₂O₃ trước mỗi đợt đo Winkler vì dung dịch không bền.' },
  { group: 'DO', title: '1.6. Đầu đo điện cực màng (Clark / Galvanic)', ref: 'VD5 · Câu 4 (7.2)', expr: 'i = ' + F('4 F A P<sub>m</sub>', 'd') + ' · p<sub>O₂</sub> = k·p<sub>O₂</sub> &nbsp;&nbsp;|&nbsp;&nbsp; DO<sub>x</sub> = C*(t, S, P) · ' + F('i<sub>x</sub>', 'i<sub>sat</sub>'), vars: [['i<sub>x</sub>, i<sub>sat</sub>', 'Dòng đo mẫu và dòng hiệu chuẩn bão hòa cùng nhiệt độ (i₀ ≈ 0)', 'µA'], ['F, A, P<sub>m</sub>, d', '96.485 C/mol, diện tích catot, độ thấm màng, độ dày màng', 'SI']], apply: 'Mẫu phải được khuấy/có dòng chảy và đã bù nhiệt độ.' },
  { group: 'DO', title: '1.7. Đầu đo quang học (Stern–Volmer & trễ pha)', ref: 'VD6 · Câu 5 (7.2)', expr: 'K<sub>SV</sub> = ' + F('τ<sub>0</sub>', 'τ<sub>100</sub>') + ' − 1 &nbsp;|&nbsp; tan φ = 2πfτ &nbsp;|&nbsp; %BH = ' + F('τ<sub>0</sub>/τ − 1', 'K<sub>SV</sub>') + ' × 100%', vars: [['τ<sub>0</sub>, τ<sub>100</sub>, τ', 'Thời gian sống tại 0%, 100% và trong mẫu (1 µs = 10⁻⁶ s)', 's hoặc µs'], ['f, φ', 'Tần số LED (đổi ra Hz!) và góc trễ pha (độ hoặc rad)', 'Hz ; °']], apply: 'Quan trắc liên tục, nước đứng yên, nước màu/đục. Sau đó tính DO = (%BH/100)·C*(t, S, P).' },
  { group: 'SO_MAU', title: '2.1. Đường chuẩn Beer–Lambert, pha loãng & LOD/LOQ', ref: 'VD8 · VD14 · VD17', expr: 'C<sub>đo</sub> = ' + F('A − a', 's') + ' &nbsp;,&nbsp; C<sub>mẫu</sub> = C<sub>đo</sub> · D<sub>f</sub> &nbsp;|&nbsp; LOD = ' + F('3 s<sub>y</sub>', 's') + ' &nbsp;,&nbsp; LOQ = ' + F('10 s<sub>y</sub>', 's'), vars: [['A, s, a', 'Độ hấp thụ, độ dốc (độ nhạy) và hệ số chặn của đường chuẩn OLS', '— ; nghịch đảo C ; —'], ['s<sub>y</sub>', 'Độ lệch chuẩn phần dư: √[Σ(Aᵢ − Âᵢ)² / (n − 2)]', 'Không thứ nguyên'], ['D<sub>f</sub>', 'Hệ số pha loãng (pha 1:5 ⇒ D<sub>f</sub> = 5)', 'Không thứ nguyên']], apply: 'Mọi phép đo so màu khi A nằm trong khoảng tuyến tính.' },
  { group: 'BOD', title: '3.1. Tính BOD₅ (không cấy và có cấy vi sinh)', ref: 'Mục 9.3 · VD9 · VD10', expr: 'BOD<sub>5</sub> = ' + F('D<sub>1</sub> − D<sub>2</sub>', 'P') + ' &nbsp;&nbsp;|&nbsp;&nbsp; Có cấy: BOD<sub>5</sub> = ' + F('(D<sub>1</sub> − D<sub>2</sub>) − (B<sub>1</sub> − B<sub>2</sub>)f', 'P'), vars: [['P, f', 'P = V<sub>mẫu</sub>/V<sub>chai</sub> (giữ phân số); f = V<sub>seed,mẫu</sub>/V<sub>seed,ĐC</sub>', 'Không thứ nguyên'], ['D<sub>1</sub>, D<sub>2</sub>, B<sub>1</sub>, B<sub>2</sub>', 'DO đầu/cuối của chai mẫu (D) và chai đối chứng hạt cấy (B)', 'mg/L']], apply: 'Bắt buộc thỏa đồng thời: <strong>D₁ − D₂ ≥ 2,0 mg/L</strong> và <strong>D₂ ≥ 1,0 mg/L</strong>.' },
  { group: 'BOD', title: '3.2. Động học bậc nhất BOD & Nhiệt độ', ref: 'Mục 9.3 · VD11 · Câu 1 (14.1)', expr: 'BOD<sub>t</sub> = L<sub>0</sub>(1 − e<sup>−kt</sup>) &nbsp;|&nbsp; L<sub>0</sub> = ' + F('BOD<sub>t</sub>', '1 − e<sup>−kt</sup>') + ' &nbsp;|&nbsp; k<sub>T</sub> = k<sub>20</sub> · θ<sup>T − 20</sup>', vars: [['L<sub>0</sub>, k', 'BOD cuối cùng (mg/L, không đổi theo T); k cơ số <em>e</em> (ngày⁻¹; điển hình 0,23)', 'mg/L ; ngày⁻¹'], ['t, T, θ', 'Thời gian (ngày), nhiệt độ (°C), hệ số nhiệt độ (θ = 1,047)', 'ngày ; °C ; —']], apply: 'Giai đoạn oxy hóa cacbon (CBOD). Chú ý k cơ số e = 2,3026 × K₁₀.' },
  { group: 'BOD', title: '3.3. Hô hấp kế / Manometric BOD', ref: 'Câu 3 (14.1)', expr: 'Δn<sub>O₂</sub> = ' + F('Δp · V<sub>khí</sub>', 'R · T') + ' &nbsp;&nbsp;|&nbsp;&nbsp; BOD = ' + F('M<sub>O₂</sub> · Δn<sub>O₂</sub>', 'V<sub>mẫu</sub>'), vars: [['Δp, V<sub>khí</sub>', 'Độ giảm áp suất (KOH hút CO₂) và thể tích khoảng khí', 'Pa ; m³'], ['R, T, M<sub>O₂</sub>', '8,314 J/mol·K; T (K); 32.000 mg/mol; V<sub>mẫu</sub> (L)', 'SI']], apply: 'SM 5210 D — đo đường cong BOD liên tục 1–28 ngày.' },
  { group: 'COD', title: '4.1. Chuẩn hóa FAS & Tính COD dichromat', ref: 'VD12', expr: 'M<sub>FAS</sub> = ' + F('V<sub>K₂Cr₂O₇</sub> × 0,2500', 'V<sub>FAS</sub>') + ' &nbsp;&nbsp;|&nbsp;&nbsp; COD = ' + F('(A − B) · M<sub>FAS</sub> · 8000', 'V<sub>mẫu</sub>'), vars: [['M<sub>FAS</sub>', 'Nồng độ mol (= N) của muối Mohr FAS', 'mol/L'], ['A, B, V<sub>mẫu</sub>', 'Thể tích FAS mẫu trắng (A), mẫu (B) và thể tích mẫu', 'mL']], apply: 'SM 5220 B (hở) &amp; 5220 C (kín). Chuẩn hóa FAS mỗi đợt đo.' },
  { group: 'COD', title: '4.2. Nhiễu Cl⁻, NO₂⁻, thuốc thử che & Chuẩn KHP', ref: 'VD12 · VD13', expr: 'ΔCOD<sub>Cl⁻</sub> = 0,226·C<sub>Cl⁻</sub> &nbsp;|&nbsp; m<sub>HgSO₄</sub> ≥ 10·m<sub>Cl⁻</sub> &nbsp;|&nbsp; COD<sub>LT</sub> = 1,175·C<sub>KHP</sub>', vars: [['0,226 ; 1,1', 'Hệ số COD của Cl⁻ (8/35,45) và NO₂⁻-N (~1,1)', 'mg O₂/mg'], ['1,175', 'ThOD của KHP (= 7,5×32/204,22); 425 mg/L → ≈ 500 mg O₂/L', 'mg O₂/mg KHP']], apply: 'Che Cl⁻ bằng HgSO₄ (tỉ lệ 10:1, tối đa 2000 mg Cl⁻/L); KHP kiểm tra QC (±5–10%).' },
  { group: 'N', title: '5.1. Cân bằng Nitơ, TKN & Quy đổi ion ↔ N', ref: 'VD14 · VD15 · VD16', expr: 'TKN = ' + F('(A − B)·N·14.007', 'V<sub>mẫu</sub>') + ' &nbsp;|&nbsp; TN = TKN + NO<sub>3</sub><sup>−</sup>-N + NO<sub>2</sub><sup>−</sup>-N', vars: [['A, B, N', 'Thể tích H₂SO₄ mẫu (A), trắng (B), nồng độ đương lượng N', 'mL ; N'], ['Quy đổi → N', '0,7765·NH<sub>4</sub><sup>+</sup> = 0,2259·NO<sub>3</sub><sup>−</sup> = 0,3045·NO<sub>2</sub><sup>−</sup>', 'mg N/L']], apply: 'TKN &amp; amoni chưng cất (5–100 mg N/L). Luôn quy về cùng mg N/L.' },
  { group: 'N', title: '5.2. Amoni (ISE) & Nitrat (UV 220/275 nm)', ref: 'Câu 8 · Câu 9 (14.1)', expr: 'E = E<sub>0</sub> − S·lg C<sub>NH₃</sub> &nbsp;|&nbsp; A<sub>NO₃⁻</sub> = A<sub>220</sub> − 2A<sub>275</sub> &nbsp;|&nbsp; NO<sub>3</sub><sup>−</sup> = (NO<sub>3</sub><sup>−</sup>+NO<sub>2</sub><sup>−</sup>) − NO<sub>2</sub><sup>−</sup>', vars: [['S', 'Độ dốc Nernst ≈ 59 mV/decade (25 °C)', 'mV/decade'], ['A<sub>220</sub>, A<sub>275</sub>', 'Độ hấp thụ ở 220 và 275 nm (đã thêm HCl 1 M)', 'Không thứ nguyên']], apply: 'ISE ở pH &gt; 11 (0,03–1400 mg N/L). UV 220/275 chỉ sàng lọc nước ít hữu cơ.' },
  { group: 'P', title: '6.1. Photpho tổng (TP) & Quy đổi PO₄³⁻ ↔ P', ref: 'VD17 · VD18', expr: 'TP = P<sub>phản ứng</sub> + P<sub>thủy phân axit</sub> + P<sub>hữu cơ</sub> &nbsp;|&nbsp; C<sub>P</sub> = 0,3261 · C<sub>PO₄³⁻</sub>', vars: [['0,3261', 'M<sub>P</sub>/M<sub>PO₄³⁻</sub> = 30,974 / 94,971', 'Không thứ nguyên']], apply: 'Báo cáo chuẩn theo mg P/L (TCVN 6202).' },
  { group: 'CL', title: '7.1. Clorua theo Mohr & Quy đổi NaCl', ref: 'VD19 · Câu bổ sung', expr: 'C<sub>Cl⁻</sub> = ' + F('(A − B)·N·35.450', 'V<sub>mẫu</sub>') + ' &nbsp;|&nbsp; C<sub>NaCl</sub> = C<sub>Cl⁻</sub> · ' + F('58,443', '35,453'), vars: [['A, B, N', 'AgNO₃ mẫu (A), trắng (B), N (thường 0,0141 N ⇒ 1 mL ≈ 0,5 mg Cl⁻)', 'mL ; N'], ['35.450', 'Khối lượng đương lượng Cl⁻', 'mg Cl⁻/đlg']], apply: 'Dải 5–150 mg Cl⁻/L. <strong>Bắt buộc giữ pH = 7–10</strong>.' },
  { group: 'CH2', title: '8.1. Công thức trọng tâm Chương 2–5 (tham khảo vấn đáp)', ref: 'Chương 2, 3, 4, 5', expr: 'μ = 0,5 Σ C<sub>i</sub>Z<sub>i</sub><sup>2</sup> &nbsp;|&nbsp; Alk = [HCO<sub>3</sub><sup>−</sup>] + 2[CO<sub>3</sub><sup>2−</sup>] + [OH<sup>−</sup>] − [H<sup>+</sup>] &nbsp;|&nbsp; pE = E<sub>h</sub>/0,0591 &nbsp;|&nbsp; I<sub>L</sub> = pH − pH<sub>s</sub>', vars: [['Ch.3 Khí', 'C(mg/m³) = ppmv×M/24,45 ; η<sub>tổng</sub> = 1 − (1−η₁)(1−η₂)', '25 °C, 1 atm'], ['Ch.4 Đất', '%BS = (Ca²⁺+Mg²⁺+K⁺+Na⁺)/CEC × 100% ; t<sub>1/2</sub> = 0,693/k', '% ; năm'], ['Ch.5 Độc học', 'RfD = NOAEL/UF ; HQ = ADD/RfD ; CR = LADD×SF ; RQ = MEC/PNEC', 'mg/kg·ngày ; —']], apply: 'Hỗ trợ giải thích lý thuyết và 6 dạng bài tập mở rộng từ Chương 2–5.' }
];

window.GOLDEN_CONSTANTS = [
  ['8000 mg O₂/đlg', '32,00 / 4 × 1000', 'DO Winkler (VD3), COD (VD12)'],
  ['14.007 mg N/đlg', '14,007 / 1 × 1000', 'Amoni chưng cất, TKN (VD15)'],
  ['35.450 mg Cl⁻/đlg', '35,45 / 1 × 1000', 'Clorua Mohr (VD19)'],
  ['50 mg CaCO₃/mđl', '100,09 / 2', 'Đổi độ kiềm/độ cứng → mg CaCO₃/L'],
  ['0,226 mg O₂/mg Cl⁻', '8,00 / 35,45', 'Nhiễu Cl⁻ trong COD (VD12)'],
  ['1,175 mg O₂/mg KHP', '7,5 × 32,00 / 204,22', 'Chuẩn KHP 425 mg/L ≈ 500 COD (VD13)'],
  ['0,7765 / 0,2259 / 0,3045', 'M_N / M(NH₄⁺, NO₃⁻, NO₂⁻)', 'Quy đổi ion N ↔ mg N/L (VD14, 16)'],
  ['0,3261', '30,974 / 94,971', 'Quy đổi PO₄³⁻ ↔ mg P/L (VD17)'],
  ['1,648 (≈ 1,65)', '58,443 / 35,453', 'Quy đổi Cl⁻ → NaCl (VD19)'],
  ['9,09 / 8,26 mg/L', 'C* nước ngọt 760 mmHg (20 / 25 °C)', 'VD1, VD2, VD5, VD6'],
  ['0,683 (68%)', '1 − e^(−0,23 × 5)', 'Tỉ số BOD₅ / L₀ chuẩn (VD11)'],
  ['24,45 L/mol', 'Thể tích mol khí ở 25 °C, 1 atm', 'Quy đổi ppmv ↔ mg/m³ (Ch.3)']
];
