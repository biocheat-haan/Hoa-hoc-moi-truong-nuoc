(function () {
  /* =====================================================================
   *  7 INTERACTIVE MIND MAPS (Overview + Ch.1–5 + Chuyên đề 6)
   *  Node schema: { id, label, sub?, note?, lessonId?, labId?, color?, side?, children?: [] }
   * ===================================================================== */
  window.MINDMAPS_DATA = [
    {
      id: 'mm-all',
      short: 'Tổng quan môn',
      title: 'Bản đồ tư duy toàn môn — Hóa học Môi trường Nước',
      desc: 'Bức tranh toàn cảnh 6 chuyên đề + cấu trúc đề thi vấn đáp. Bấm vào nhánh để thu gọn/mở rộng khi tự ôn bài.',
      root: {
        id: 'all-r', label: 'HÓA HỌC\nMÔI TRƯỜNG NƯỚC', sub: 'Thi: 1 LT (5đ) + 1 BT (5đ)',
        note: 'Môn học nghiên cứu nguồn gốc, chuyển hóa, vận chuyển và số phận chất hóa học trong 4 quyển tự nhiên + Nhân quyển.',
        children: [
          {
            id: 'all-c1', label: 'Ch.1 · Đại cương', color: '#0284C7', side: 'left', lessonId: 'ch1-1',
            note: 'Nền tảng khái niệm, 5 quyển, 3 chu trình, hệ phân tán và cấu tạo đặc biệt của H₂O.',
            children: [
              { id: 'all-c1a', label: '4 quyển + Nhân quyển', sub: 'Thủy quyển 1,38×10²¹ kg', lessonId: 'ch1-2' },
              { id: 'all-c1b', label: '3 chu trình & 97–2–1%', sub: 'Chỉ 1% nước ngọt khả dụng', lessonId: 'ch1-3' },
              { id: 'all-c1c', label: 'Hệ phân tán & Chất rắn', sub: 'Keo 1nm–1µm · TS=SS+TDS', lessonId: 'ch1-4' },
              { id: 'all-c1d', label: 'H₂O dị thường', sub: '104,5° · 4 LK H · max 3,98°C', lessonId: 'ch1-5' }
            ]
          },
          {
            id: 'all-c2', label: 'Ch.2 · Cân bằng nước', color: '#0D9488', side: 'left', lessonId: 'ch2-1',
            note: 'Chương lý thuyết trọng tâm nhất: pH, hoạt độ, hệ carbonat, pE–pH, phức chất & độ cứng.',
            children: [
              { id: 'all-c2a', label: 'Acid–Base & K_w(T)', sub: '50°C: pH = 6,63 vẫn trung tính', lessonId: 'ch2-1' },
              { id: 'all-c2b', label: 'Lực ion μ & Hoạt độ aᵢ', sub: 'Debye–Hückel · Davies', lessonId: 'ch2-2' },
              { id: 'all-c2c', label: 'Hệ Carbonat & Độ kiềm', sub: 'pK₁ 6,35 · pK₂ 10,33 · HCO₃⁻', lessonId: 'ch2-3' },
              { id: 'all-c2d', label: 'Redox (pE–pH)', sub: '−pH ≤ pE ≤ 20,68 − pH', lessonId: 'ch2-4' },
              { id: 'all-c2e', label: 'Phức, I_L & Độ cứng', sub: 'Chelate · giảm độc KLN', lessonId: 'ch2-5' }
            ]
          },
          {
            id: 'all-c3', label: 'Ch.3 · Khí quyển', color: '#4F46E5', side: 'left', lessonId: 'ch3-1',
            note: '5 tầng khí quyển, gốc HO•, ô nhiễm sơ/thứ cấp, nhà kính, mưa acid, tầng Ozon.',
            children: [
              { id: 'all-c3a', label: '5 tầng & gốc HO•', sub: 'Giảm–Tăng–Giảm–Tăng', lessonId: 'ch3-1' },
              { id: 'all-c3b', label: 'Sơ cấp vs Thứ cấp', sub: 'CO (HbCO) · PM₂.₅ · O₃ xấu', lessonId: 'ch3-2' },
              { id: 'all-c3c', label: '3 vấn đề toàn cầu', sub: 'Nhà kính · Mưa acid · Cl•/O₃', lessonId: 'ch3-3' },
              { id: 'all-c3d', label: 'Xử lý bụi & khí', sub: 'ESP · FGD · SCR', lessonId: 'ch3-4' }
            ]
          },
          {
            id: 'all-c4', label: 'Ch.4 · Thạch quyển & Đất', color: '#D97706', side: 'right', lessonId: 'ch4-1',
            note: 'Phong hóa, 4 pha đất, keo đất & CEC, pH_KCl, ô nhiễm & phục hồi sinh thái.',
            children: [
              { id: 'all-c4a', label: 'Phong hóa & 4 pha', sub: '45%–5%–25%–25%', lessonId: 'ch4-1' },
              { id: 'all-c4b', label: 'Keo đất, CEC & %BS', sub: 'pH_KCl &lt; pH_H₂O', lessonId: 'ch4-2' },
              { id: 'all-c4c', label: 'Ô nhiễm & Đất phèn', sub: 'KLN · BVTV · FeS₂', lessonId: 'ch4-3' },
              { id: 'all-c4d', label: 'Phyto & Bioremediation', sub: '4 cơ chế cây · 2 kiểu VSV', lessonId: 'ch4-4' }
            ]
          },
          {
            id: 'all-c5', label: 'Ch.5 · Độc học & Rủi ro', color: '#E11D48', side: 'right', lessonId: 'ch5-1',
            note: 'LD₅₀/LC₅₀, ADME, Sigmoid, 4 hiệu ứng phối hợp, HHRA 4 bước & khuếch đại sinh học.',
            children: [
              { id: 'all-c5a', label: 'LD₅₀, RfD & ADME', sub: 'Nhỏ = độc · RfD = NOAEL/UF', lessonId: 'ch5-1' },
              { id: 'all-c5b', label: '4 hiệu ứng & BCF/BMF', sub: 'Minamata · Itai-Itai', lessonId: 'ch5-2' },
              { id: 'all-c5c', label: 'HHRA 4 bước & RQ', sub: 'HQ&gt;1 · CR&gt;10⁻⁴ · RQ&gt;1', lessonId: 'ch5-3' }
            ]
          },
          {
            id: 'all-c6', label: 'CĐ.6 · Phân tích 6 chỉ tiêu', color: '#0369A1', side: 'right', lessonId: 'ch6-1',
            note: 'Chứa toàn bộ 18 dạng bài tập đổi số (VD1–VD6, VD8–VD19) và 18 câu ôn gốc!',
            children: [
              { id: 'all-c6a', label: 'DO (VD1–6, 8)', sub: 'C*, Winkler, Màng, Quang', lessonId: 'ch6-1' },
              { id: 'all-c6b', label: 'BOD₅ (VD9–11)', sub: '≥2 / ≥1 · k_T = k₂₀θ^(T−20)', lessonId: 'ch6-4' },
              { id: 'all-c6c', label: 'COD (VD12–13)', sub: 'Dichromat · KHP · Cl⁻', lessonId: 'ch6-5' },
              { id: 'all-c6d', label: 'N · P · Cl⁻ (VD14–19)', sub: 'TKN/TN · TP · Mohr pH 7–10', lessonId: 'ch6-6' }
            ]
          }
        ]
      }
    },

    /* ===== CHƯƠNG 1 ===== */
    {
      id: 'mm-ch1', short: 'Chương 1',
      title: 'Sơ đồ tư duy Chương 1 — Đại cương & Nước',
      desc: 'Tóm gọn toàn bộ kiến thức Chương 1 trên 1 trang — bấm từng nhánh để kiểm tra trí nhớ.',
      root: {
        id: 'c1-r', label: 'CHƯƠNG 1\nĐẠI CƯƠNG & H₂O', sub: '5 mảng cốt lõi',
        note: 'Lưu ý sửa 2 lỗi in file gốc: Thủy quyển 1,38×10²¹ kg (không phải 10¹⁸) và 1 ppb ≈ 1 µg/L.',
        children: [
          {
            id: 'c1-b1', label: '1.1 Môn học & Xu hướng', color: '#0284C7', side: 'left', lessonId: 'ch1-1',
            children: [
              { id: 'c1-b1-1', label: '4 đối tượng', sub: 'Nguồn→Chuyển hóa→Vận chuyển→Số phận' },
              { id: 'c1-b1-2', label: 'Hệ mở tự nhiên', sub: 'Đa pha · vết ppm/ppb · VSV & UV' },
              { id: 'c1-b1-3', label: 'Xenobiotics', sub: 'DDT, PCBs, TBT, CFCs' },
              { id: 'c1-b1-4', label: 'Hóa học Xanh', sub: 'Phòng ngừa tại nguồn (không phải lọc cuối)' }
            ]
          },
          {
            id: 'c1-b2', label: '1.2 Khái niệm & 5 quyển', color: '#0D9488', side: 'left', lessonId: 'ch1-2',
            children: [
              { id: 'c1-b2-1', label: 'Ô nhiễm ≠ Suy thoái', sub: 'Vượt QCVN (chất) vs Giảm chất & lượng' },
              { id: 'c1-b2-2', label: 'Khí quyển', sub: '5,2×10¹⁸ kg · 78% N₂, 20,95% O₂' },
              { id: 'c1-b2-3', label: 'Thủy quyển', sub: '1,38×10²¹ kg (0,03% Trái Đất)' },
              { id: 'c1-b2-4', label: 'Thạch · Sinh · Nhân', sub: 'Nhân quyển ở trung tâm tác động' }
            ]
          },
          {
            id: 'c1-b3', label: '1.3 Chu trình & Nước', color: '#4F46E5', side: 'left', lessonId: 'ch1-3',
            children: [
              { id: 'c1-b3-1', label: 'Địa hóa (vô sinh)', sub: '4 nơi chứa · 8 con đường' },
              { id: 'c1-b3-2', label: 'Sinh-địa-hóa', sub: 'C, N (Nitrosomonas), S (Desulfovibrio)' },
              { id: 'c1-b3-3', label: 'Thủy văn (nắng)', sub: 'Mưa đất liền: 2/3 bay hơi, 1/3 chảy mặt' },
              { id: 'c1-b3-4', label: 'Phân bố 97–2–1%', sub: 'Sông suối chỉ 0,0001%!' }
            ]
          },
          {
            id: 'c1-b4', label: '1.4 Phân tán & Chất rắn', color: '#D97706', side: 'right', lessonId: 'ch1-4',
            children: [
              { id: 'c1-b4-1', label: 'Đơn vị nồng độ', sub: '1 ppm ≈ mg/L · 1 ppb ≈ µg/L · E=M/n' },
              { id: 'c1-b4-2', label: '3 hệ phân tán', sub: '<1 nm · Keo 1nm–1µm · Thô >1µm' },
              { id: 'c1-b4-3', label: 'Hấp thụ ≠ Hấp phụ', sub: 'Vào thể tích vs Bám bề mặt' },
              { id: 'c1-b4-4', label: 'TS = SS + TDS', sub: 'Sấy 103–105 °C' },
              { id: 'c1-b4-5', label: 'SS = VSS + FSS', sub: 'Nung 550 °C (hữu cơ / tro)' }
            ]
          },
          {
            id: 'c1-b5', label: '1.5 Cấu trúc H₂O', color: '#E11D48', side: 'right', lessonId: 'ch1-5',
            children: [
              { id: 'c1-b5-1', label: 'Lai hóa sp³, góc 104,5°', sub: '2 cặp e tự do · µ = 1,84 D' },
              { id: 'c1-b5-2', label: 'Liên kết hydrogen', sub: 'Tối đa 4 LK H / phân tử' },
              { id: 'c1-b5-3', label: 'Nước đá nổi (0,917)', sub: 'Tứ diện rỗng, nở ~9%' },
              { id: 'c1-b5-4', label: 'ρ cực đại ở 3,98 °C', sub: 'Bảo vệ cá dưới đáy hồ mùa đông' },
              { id: 'c1-b5-5', label: 'Sức căng & Mao dẫn', sub: '72,8 dyn/cm · Cohesion + Adhesion' }
            ]
          }
        ]
      }
    },

    /* ===== CHƯƠNG 2 ===== */
    {
      id: 'mm-ch2', short: 'Chương 2',
      title: 'Sơ đồ tư duy Chương 2 — Cân bằng Hóa học Nước',
      desc: '4 hệ cân bằng trụ cột (Acid–Base, Carbonat, Redox, Phức/Kết tủa) và Độ cứng.',
      root: {
        id: 'c2-r', label: 'CHƯƠNG 2\nCÂN BẰNG NƯỚC', sub: 'pH · μ · DIC · pE · Phức',
        note: 'Lưu ý sửa dấu: pE = pE° + (1/n)lg(Ox/Kh) − (m/n)pH.',
        children: [
          {
            id: 'c2-b1', label: '2.1 Acid–Base & K_w', color: '#0284C7', side: 'left', lessonId: 'ch2-1',
            children: [
              { id: 'c2-b1-1', label: '3 thuyết', sub: 'Arrhenius · Brønsted (H⁺) · Lewis (e⁻)' },
              { id: 'c2-b1-2', label: 'K_w = [H⁺][OH⁻]', sub: '25°C: 10⁻¹⁴ · thu nhiệt ΔH°>0' },
              { id: 'c2-b1-3', label: 'pH trung tính (T)', sub: '0°C: 7,47 · 25°C: 7,00 · 50°C: 6,63' }
            ]
          },
          {
            id: 'c2-b2', label: '2.2 Lực ion & Hoạt độ', color: '#4F46E5', side: 'left', lessonId: 'ch2-2',
            children: [
              { id: 'c2-b2-1', label: 'aᵢ = fᵢ · Cᵢ', sub: 'Đám mây ion làm fᵢ < 1' },
              { id: 'c2-b2-2', label: 'μ = 0,5 Σ CᵢZᵢ²', sub: 'Z² lớn → Ca²⁺ giảm fᵢ mạnh' },
              { id: 'c2-b2-3', label: 'Debye–Hückel / Davies', sub: 'μ ≤ 0,1 M / μ ≤ 0,5 M' },
              { id: 'c2-b2-4', label: 'Acid yếu (Ostwald)', sub: 'Kₐ = Cα²/(1−α) · KₐK_b = K_w' }
            ]
          },
          {
            id: 'c2-b3', label: '2.3 Hệ Carbonat (DIC)', color: '#0D9488', side: 'left', lessonId: 'ch2-3', labId: 'carbonate',
            children: [
              { id: 'c2-b3-1', label: 'pK₁ = 6,35 · pK₂ = 10,33', sub: 'H₂CO₃* (~0,16% thực)' },
              { id: 'c2-b3-2', label: 'pH 7–9: HCO₃⁻ 95–98%', sub: 'Chiếm ưu thế trong nước ngọt' },
              { id: 'c2-b3-3', label: 'Độ kiềm Alk ≠ pH', sub: '[HCO₃⁻]+2[CO₃²⁻]+[OH⁻]−[H⁺]' },
              { id: 'c2-b3-4', label: 'p-Alk / m-Alk', sub: 'pH 8,3 vs 4,3–4,5 (×50 → CaCO₃)' }
            ]
          },
          {
            id: 'c2-b4', label: '2.4 Redox (pE – pH)', color: '#E11D48', side: 'right', lessonId: 'ch2-4', labId: 'redox',
            children: [
              { id: 'c2-b4-1', label: 'pE = E_h / 0,0591', sub: 'Cao = hiếu khí · Thấp = kỵ khí' },
              { id: 'c2-b4-2', label: 'Biên bền của nước', sub: '−pH ≤ pE ≤ 20,68 − pH' },
              { id: 'c2-b4-3', label: '5 bậc Redox', sub: 'O₂ → NO₃⁻ → Fe/Mn → SO₄²⁻ → CH₄' },
              { id: 'c2-b4-4', label: 'Nitrat · Anammox · Fe', sub: 'Làm thoáng: Fe²⁺ → Fe(OH)₃↓' }
            ]
          },
          {
            id: 'c2-b5', label: '2.5 Phức & Độ cứng', color: '#D97706', side: 'right', lessonId: 'ch2-5',
            children: [
              { id: 'c2-b5-1', label: '3 chất mùn', sub: 'Fulvic (tan hết) · Humic · Humin' },
              { id: 'c2-b5-2', label: 'Chelate & Speciation', sub: 'Giảm ion tự do → giảm độc KLN' },
              { id: 'c2-b5-3', label: 'Ngoại lệ CH₃Hg⁺', sub: 'Phức hữu cơ nhưng độc hơn!' },
              { id: 'c2-b5-4', label: 'Langelier I_L', sub: '>0 đóng cặn · <0 ăn mòn' },
              { id: 'c2-b5-5', label: 'Độ cứng (Ca²⁺, Mg²⁺)', sub: 'Tạm thời (HCO₃⁻) · Vĩnh cửu' }
            ]
          }
        ]
      }
    },

    /* ===== CHƯƠNG 3 ===== */
    {
      id: 'mm-ch3', short: 'Chương 3',
      title: 'Sơ đồ tư duy Chương 3 — Khí quyển & Không khí',
      desc: 'Cấu trúc 5 tầng, ô nhiễm không khí, 3 vấn đề toàn cầu và công nghệ xử lý.',
      root: {
        id: 'c3-r', label: 'CHƯƠNG 3\nKHÍ QUYỂN', sub: '5 tầng · HO• · Xử lý',
        children: [
          {
            id: 'c3-b1', label: '3.1 Cấu trúc & HO•', color: '#0284C7', side: 'left', lessonId: 'ch3-1', labId: 'atmo-soil',
            children: [
              { id: 'c3-b1-1', label: 'Đối lưu (0–11 km)', sub: '↘ −56°C · >70% KL · thời tiết' },
              { id: 'c3-b1-2', label: 'Bình lưu (12–50 km)', sub: '↗ −2°C · tầng O₃ (20–30 km)' },
              { id: 'c3-b1-3', label: 'Trung lưu → Nhiệt → Ngoại', sub: '↘ −92°C · ↗ 1200°C · >500 km' },
              { id: 'c3-b1-4', label: 'Gốc tự do HO•', sub: 'O₃ + hν + H₂O → "chất tẩy rửa"' }
            ]
          },
          {
            id: 'c3-b2', label: '3.2 Tác nhân ô nhiễm', color: '#E11D48', side: 'left', lessonId: 'ch3-2',
            children: [
              { id: 'c3-b2-1', label: 'Sơ cấp (thải thẳng)', sub: 'SO₂, NO, CO, bụi mịn, VOCs' },
              { id: 'c3-b2-2', label: 'Thứ cấp (mới sinh)', sub: 'H₂SO₄, HNO₃, O₃ đối lưu, PAN' },
              { id: 'c3-b2-3', label: 'CO (Haldane)', sub: 'HbCO bền gấp 200–250 lần O₂' },
              { id: 'c3-b2-4', label: 'Mù quang hóa & PM₂.₅', sub: 'NOₓ + VOCs + nắng · d ≤ 2,5 µm' }
            ]
          },
          {
            id: 'c3-b3', label: '3.3 Ba vấn đề toàn cầu', color: '#D97706', side: 'right', lessonId: 'ch3-3',
            children: [
              { id: 'c3-b3-1', label: 'Hiệu ứng nhà kính', sub: 'CO₂, CH₄, N₂O giữ tia IR sóng dài' },
              { id: 'c3-b3-2', label: 'Mưa acid (pH < 5,6)', sub: 'H₂SO₄, HNO₃ → giải phóng Al³⁺' },
              { id: 'c3-b3-3', label: 'Thủng tầng Ozone', sub: 'CFCs → 1 Cl• phá 100.000 O₃' },
              { id: 'c3-b3-4', label: 'O₃ tốt ≠ O₃ xấu', sub: 'Bình lưu chắn UV vs Mặt đất độc' }
            ]
          },
          {
            id: 'c3-b4', label: '3.4 Xử lý & QCVN', color: '#059669', side: 'right', lessonId: 'ch3-4',
            children: [
              { id: 'c3-b4-1', label: 'Lọc bụi (thô → mịn)', sub: 'Lắng >50 · Cyclone >10 · Vải >1 · ESP' },
              { id: 'c3-b4-2', label: 'SO₂ → FGD', sub: 'Sữa vôi Ca(OH)₂ → thạch cao' },
              { id: 'c3-b4-3', label: 'VOCs & NOₓ', sub: 'Than hoạt tính · SCR (NH₃, V₂O₅)' },
              { id: 'c3-b4-4', label: 'QCVN không khí', sub: '05:2023 (XQ) · 19:2009 (khí thải)' }
            ]
          }
        ]
      }
    },

    /* ===== CHƯƠNG 4 ===== */
    {
      id: 'mm-ch4', short: 'Chương 4',
      title: 'Sơ đồ tư duy Chương 4 — Thạch quyển & Đất',
      desc: 'Cấu trúc 4 pha, keo đất CEC, ô nhiễm, đất phèn và phục hồi sinh thái.',
      root: {
        id: 'c4-r', label: 'CHƯƠNG 4\nĐẤT & THẠCH QUYỂN', sub: 'CEC · pH · Phục hồi',
        children: [
          {
            id: 'c4-b1', label: '4.1 Phong hóa & 4 pha', color: '#D97706', side: 'left', lessonId: 'ch4-1', labId: 'atmo-soil',
            children: [
              { id: 'c4-b1-1', label: '3 kiểu phong hóa', sub: 'Vật lý · Hóa học · Sinh học' },
              { id: 'c4-b1-2', label: '45% Khoáng + 5% Mùn', sub: 'Kaolinite 1:1 vs Montmorillonite 2:1' },
              { id: 'c4-b1-3', label: '25% Lỏng + 25% Khí', sub: 'CO₂ khí đất gấp 10–100× khí quyển' }
            ]
          },
          {
            id: 'c4-b2', label: '4.2 Keo đất, CEC & Chua', color: '#0284C7', side: 'left', lessonId: 'ch4-2',
            children: [
              { id: 'c4-b2-1', label: 'CEC (meq/100g)', sub: 'Tổng cation trao đổi / 100g đất khô' },
              { id: 'c4-b2-2', label: '2 nguồn điện âm', sub: 'Thế đẳng hình · −COOH/−OH' },
              { id: 'c4-b2-3', label: '%BS & Bón vôi', sub: 'TEB/CEC ×100% (>50% phì)' },
              { id: 'c4-b2-4', label: 'pH_KCl < pH_H₂O', sub: 'K⁺ đẩy H⁺, Al³⁺ từ keo ra dd' }
            ]
          },
          {
            id: 'c4-b3', label: '4.3 Ô nhiễm đất', color: '#E11D48', side: 'right', lessonId: 'ch4-3',
            children: [
              { id: 'c4-b3-1', label: 'KLN (As, Cd, Pb, Hg)', sub: 'pH↓ → tan/độc↑ · pH>6,5 → tủa' },
              { id: 'c4-b3-2', label: 'BVTV Clo vs Photpho HC', sub: 'Bền tan mỡ vs ức chế AChE' },
              { id: 'c4-b3-3', label: 'Phân đạm & Lân', sub: 'Chua đất · NO₃⁻ rửa trôi · tạp Cd' }
            ]
          },
          {
            id: 'c4-b4', label: '4.4 Suy thoái & Phục hồi', color: '#059669', side: 'right', lessonId: 'ch4-4',
            children: [
              { id: 'c4-b4-1', label: 'Mặn hóa & Phèn hóa', sub: 'Hạn sinh lý · FeS₂ → H₂SO₄ (pH<3,5)' },
              { id: 'c4-b4-2', label: 'Phytoremediation (4)', sub: 'Hút · Cố định · Phân hủy · Bay hơi' },
              { id: 'c4-b4-3', label: 'Cây siêu tích tụ', sub: 'Pteris vittata (As > 2000 mg/kg)' },
              { id: 'c4-b4-4', label: 'Bioremediation (2)', sub: 'Biostimulation vs Bioaugmentation' }
            ]
          }
        ]
      }
    },

    /* ===== CHƯƠNG 5 ===== */
    {
      id: 'mm-ch5', short: 'Chương 5',
      title: 'Sơ đồ tư duy Chương 5 — Độc học & Đánh giá Rủi ro',
      desc: 'Chỉ số độc tính, ADME, hiệu ứng phối hợp, HHRA 4 bước và độc chất điển hình.',
      root: {
        id: 'c5-r', label: 'CHƯƠNG 5\nĐỘC HỌC & RỦI RO', sub: 'LD₅₀ · ADME · HHRA',
        children: [
          {
            id: 'c5-b1', label: '5.1 Chỉ số & ADME', color: '#E11D48', side: 'left', lessonId: 'ch5-1', labId: 'toxic',
            children: [
              { id: 'c5-b1-1', label: 'LD₅₀ vs LC₅₀ vs ED₅₀', sub: 'mg/kg vs mg/L · nhỏ = độc' },
              { id: 'c5-b1-2', label: 'NOAEL · LOAEL · RfD', sub: 'RfD = NOAEL / UF (100–1000)' },
              { id: 'c5-b1-3', label: 'ADME (4 bước)', sub: 'Hấp thu→Phân bố→Chuyển hóa→Thải trừ' },
              { id: 'c5-b1-4', label: 'Sigmoid (Có / Không ngưỡng)', sub: 'Phi ung thư vs Ung thư' }
            ]
          },
          {
            id: 'c5-b2', label: '5.2 Phối hợp & Tích lũy', color: '#D97706', side: 'left', lessonId: 'ch5-2',
            children: [
              { id: 'c5-b2-1', label: 'Cộng (1+1=2) · Hiệp đồng (>2)', sub: 'Bụi bông + thuốc lá' },
              { id: 'c5-b2-2', label: 'Tăng cường (0+1>1)', sub: '1 chất không độc làm chất kia độc hơn' },
              { id: 'c5-b2-3', label: 'Đối kháng (1+1<1)', sub: 'Cơ sở thuốc giải độc Antidote' },
              { id: 'c5-b2-4', label: 'BCF · Bioacc · Biomag', sub: 'Nước → Mọi nguồn → Chuỗi thức ăn' }
            ]
          },
          {
            id: 'c5-b3', label: '5.3 HHRA & Sinh thái', color: '#0284C7', side: 'right', lessonId: 'ch5-3', labId: 'toxic',
            children: [
              { id: 'c5-b3-1', label: '4 bước HHRA (US EPA)', sub: 'Hiểm họa→Đáp ứng→Phơi nhiễm→Rủi ro' },
              { id: 'c5-b3-2', label: 'HQ = ADD/RfD · HI = ΣHQ', sub: '> 1 vượt ngưỡng an toàn' },
              { id: 'c5-b3-3', label: 'CR = LADD × SF', sub: '> 10⁻⁴ vượt ngưỡng ung thư' },
              { id: 'c5-b3-4', label: 'RQ = MEC / PNEC', sub: 'PNEC = LC₅₀/AF · Daphnia magna' }
            ]
          },
          {
            id: 'c5-b4', label: '5.4 Độc chất & Bệnh lý', color: '#7C3AED', side: 'right', lessonId: 'ch5-3',
            children: [
              { id: 'c5-b4-1', label: '3 cơ chế KLN', sub: 'Gắn −SH · Thế ion · Sinh ROS' },
              { id: 'c5-b4-2', label: 'Cd → Itai-Itai', sub: 'Giòn xương (tích tụ hạt lúa)' },
              { id: 'c5-b4-3', label: 'CH₃Hg⁺ → Minamata', sub: 'Phá hủy thần kinh' },
              { id: 'c5-b4-4', label: 'Pb · As · POPs', sub: 'Heme/não · Ung thư · EDCs' }
            ]
          }
        ]
      }
    },

    /* ===== CHUYÊN ĐỀ 6 ===== */
    {
      id: 'mm-ch6', short: 'Chuyên đề 6',
      title: 'Sơ đồ tư duy Chuyên đề 6 — 6 Chỉ tiêu Phân tích Nước',
      desc: 'Trọng tâm thi vấn đáp & toàn bộ 18 dạng bài tập: DO, BOD₅, COD, Nitơ, Photpho, Clorua.',
      root: {
        id: 'c6-r', label: 'CHUYÊN ĐỀ 6\n6 CHỈ TIÊU NƯỚC', sub: 'DO·BOD·COD·N·P·Cl⁻',
        note: 'Bấm "Thu gọn" trên thanh công cụ để tự nhẩm lại công thức, bước sóng và nhiễu của từng chỉ tiêu!',
        children: [
          {
            id: 'c6-do', label: '1. DO (VD1–6, 8)', color: '#0284C7', side: 'left', lessonId: 'ch6-1', labId: 'do',
            children: [
              { id: 'c6-do1', label: 'C*(t, S, P)', sub: '20°C: 9,09 · Biển 35‰: 7,40 mg/L' },
              { id: 'c6-do2', label: 'Winkler (azide)', sub: '1 O₂ ≡ 4 S₂O₃²⁻ (8000) · NaN₃ phá NO₂⁻' },
              { id: 'c6-do3', label: 'Điện cực màng', sub: 'i = k·p_O₂ · cần khuấy · Na₂SO₃ = 0' },
              { id: 'c6-do4', label: 'Quang & So màu', sub: 'Đo τ (tan φ = 2πfτ) · Rhodazine <1' }
            ]
          },
          {
            id: 'c6-bod', label: '2. BOD₅ (VD9–11)', color: '#0D9488', side: 'left', lessonId: 'ch6-4', labId: 'bod',
            children: [
              { id: 'c6-bod1', label: 'Điều kiện ủ', sub: '5 ngày · 20 °C · trong tối' },
              { id: 'c6-bod2', label: '2 tiêu chí hợp lệ', sub: 'D₁−D₂ ≥ 2,0 · D₂ ≥ 1,0 mg/L' },
              { id: 'c6-bod3', label: 'Động học bậc 1', sub: 'L₀(1−e^−kt) · θ = 1,047' },
              { id: 'c6-bod4', label: 'Hô hấp kế & ATU', sub: 'KOH hút CO₂ · ATU chặn nitrat hóa' }
            ]
          },
          {
            id: 'c6-cod', label: '3. COD (VD12–13)', color: '#EA580C', side: 'left', lessonId: 'ch6-5',
            children: [
              { id: 'c6-cod1', label: 'Dichromat 150°C/2h', sub: '1 mol ≡ 1,5 mol O₂ · FAS + ferroin' },
              { id: 'c6-cod2', label: '3 thuốc thử phụ', sub: 'Ag₂SO₄ · HgSO₄ (10:1) · Sulfamic' },
              { id: 'c6-cod3', label: 'Chuẩn KHP & Nhiễu', sub: '425 mg/L ≈ 500 · Cl⁻ +0,226 (dương)' },
              { id: 'c6-cod4', label: '≠ KMnO₄', sub: 'KMnO₄ yếu → chỉ dùng nước sạch' }
            ]
          },
          {
            id: 'c6-n', label: '4. Nitơ (VD14–16)', color: '#4F46E5', side: 'right', lessonId: 'ch6-6',
            children: [
              { id: 'c6-n1', label: 'TKN & TN', sub: 'TN = TKN + NO₃⁻ + NO₂⁻ (mg N/L)' },
              { id: 'c6-n2', label: '3 PP Amoni', sub: 'Indophenol · Chưng cất · ISE (pH>11)' },
              { id: 'c6-n3', label: 'NO₃⁻ & NO₂⁻', sub: 'UV A₂₂₀−2A₂₇₅ · Cd+Griess (540 nm)' },
              { id: 'c6-n4', label: 'Hệ số → N', sub: 'NH₄⁺ ×0,7765 · NO₃⁻ ×0,2259' }
            ]
          },
          {
            id: 'c6-p', label: '5. Photpho (VD17–18)', color: '#059669', side: 'right', lessonId: 'ch6-7',
            children: [
              { id: 'c6-p1', label: '3 mức phá mẫu', sub: 'Persulfat → HNO₃–H₂SO₄ → HClO₄' },
              { id: 'c6-p2', label: 'Xanh molypden', sub: 'Ascorbic + Sb · 880 nm · 0,01–6 mg/L' },
              { id: 'c6-p3', label: 'Nhiễu & Quy đổi', sub: 'AsO₄³⁻ dương giả · P = 0,3261·PO₄³⁻' }
            ]
          },
          {
            id: 'c6-cl', label: '6. Clorua (VD19)', color: '#E11D48', side: 'right', lessonId: 'ch6-8', labId: 'titration',
            children: [
              { id: 'c6-cl1', label: 'Mohr (5–150 mg/L)', sub: 'AgCl↓ trắng → Ag₂CrO₄↓ nâu đỏ' },
              { id: 'c6-cl2', label: 'Bắt buộc pH 7–10', sub: '<7: Cr₂O₇²⁻ · >10: Ag₂O↓ (sai dương)' },
              { id: 'c6-cl3', label: 'Gây nhiễu COD', sub: 'Bị oxh → Cl₂ & tủa mất xúc tác Ag⁺' }
            ]
          }
        ]
      }
    }
  ];

  /* =====================================================================
   *  ORGANIC BALANCED LEFT-RIGHT BEZIER MIND MAP SVG RENDERER
   * ===================================================================== */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function decEntities(s) {
    return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  }
  function estimateW(text, charPx, minW, pad) {
    const clean = decEntities(text || '');
    const lines = clean.split('\n');
    let maxLen = 0;
    for (let i = 0; i < lines.length; i++) maxLen = Math.max(maxLen, lines[i].length);
    return Math.max(minW, Math.round(maxLen * charPx + pad));
  }

  window.renderMindMap = function (mmId, container, callbacks) {
    const mm = window.MINDMAPS_DATA.find(m => m.id === mmId) || window.MINDMAPS_DATA[0];
    const collapsed = {};
    let selectedId = mm.root.id;
    let zoom = 1.0;
    let panX = 0, panY = 0;
    const nodeMap = {};

    function indexTree(node, depth, parentColor) {
      const col = node.color || parentColor || '#0284C7';
      node._color = col;
      node._depth = depth;
      nodeMap[node.id] = node;
      (node.children || []).forEach(ch => indexTree(ch, depth + 1, col));
    }
    indexTree(mm.root, 0, '#0B2545');

    container.innerHTML = `
      <div class="mm-shell">
        <div class="mm-toolbar">
          <div class="mm-toolbar-info">
            <h3>${mm.title}</h3>
            <span class="muted" style="font-size:0.82rem">${mm.desc}</span>
          </div>
          <div class="mm-toolbar-btns">
            <button class="btn btn-secondary btn-xs" id="mmExpandBtn">Mở hết</button>
            <button class="btn btn-secondary btn-xs" id="mmCollapseBtn">🧠 Thu gọn (tự ôn)</button>
            <button class="btn btn-ghost btn-xs" id="mmZoomOut">−</button>
            <span class="mm-zoom-val" id="mmZoomVal">100%</span>
            <button class="btn btn-ghost btn-xs" id="mmZoomIn">+</button>
            <button class="btn btn-ghost btn-xs" id="mmFitBtn">Vừa khung</button>
          </div>
        </div>
        <div class="mm-viewport" id="mmViewport" title="Kéo chuột để di chuyển · Bấm nút tròn có dấu ± để thu gọn/mở rộng">
          <div class="mm-canvas-inner" id="mmCanvasInner"></div>
        </div>
        <div class="mm-inspector" id="mmInspector"></div>
      </div>`;

    const viewport = container.querySelector('#mmViewport');
    const inner = container.querySelector('#mmCanvasInner');
    const inspector = container.querySelector('#mmInspector');

    function measureBox(node) {
      if (node._depth === 0) {
        const w = estimateW(node.label, 9.8, 178, 38);
        return { w, h: 74 };
      }
      if (node._depth === 1) {
        const w = estimateW(node.label, 7.6, 152, 36);
        return { w, h: node.sub ? 44 : 38 };
      }
      const wL = estimateW(node.label, 7.1, 130, 26);
      const wS = node.sub ? estimateW(node.sub, 5.9, 130, 26) : 0;
      return { w: Math.min(280, Math.max(wL, wS)), h: node.sub ? 42 : 30 };
    }

    function subtreeHeight(node) {
      const box = measureBox(node);
      const kids = (!collapsed[node.id] && node.children) ? node.children : [];
      if (!kids.length) return box.h;
      const gap = node._depth === 0 ? 22 : 10;
      let sum = 0;
      kids.forEach((k, i) => { sum += subtreeHeight(k) + (i > 0 ? gap : 0); });
      return Math.max(box.h, sum);
    }

    function draw() {
      const root = mm.root;
      const leftKids = [], rightKids = [];
      (root.children || []).forEach((ch, idx) => {
        if (ch.side === 'left') leftKids.push(ch);
        else if (ch.side === 'right') rightKids.push(ch);
        else (idx % 2 === 0 ? leftKids : rightKids).push(ch);
      });

      const gapL1 = 22;
      const hLeft = leftKids.reduce((s, k, i) => s + subtreeHeight(k) + (i ? gapL1 : 0), 0);
      const hRight = rightKids.reduce((s, k, i) => s + subtreeHeight(k) + (i ? gapL1 : 0), 0);
      const totalH = Math.max(360, hLeft, hRight) + 70;
      const cy = totalH / 2;

      const rootBox = measureBox(root);
      const hGap1 = 56, hGap2 = 42;

      const placed = [];
      const edges = [];

      function maxReach(nodes, depth) {
        let m = 0;
        nodes.forEach(n => {
          const b = measureBox(n);
          const kids = (!collapsed[n.id] && n.children) ? n.children : [];
          const sub = kids.length ? (depth === 1 ? hGap2 : 32) + maxReach(kids, depth + 1) : 0;
          m = Math.max(m, b.w + sub);
        });
        return m;
      }

      const reachL = leftKids.length ? hGap1 + maxReach(leftKids, 1) : 40;
      const reachR = rightKids.length ? hGap1 + maxReach(rightKids, 1) : 40;
      const padX = 36;
      const cx = padX + reachL + rootBox.w / 2;
      const totalW = padX * 2 + reachL + rootBox.w + reachR;

      function layoutSide(nodes, dir, parentX, parentY, parentH) {
        let curY = parentY - parentH / 2;
        nodes.forEach(n => {
          const sh = subtreeHeight(n);
          const ny = curY + sh / 2;
          const b = measureBox(n);
          const nx = dir === 1 ? parentX + (n._depth === 1 ? hGap1 : hGap2) : parentX - (n._depth === 1 ? hGap1 : hGap2) - b.w;
          const attachX = dir === 1 ? nx : nx + b.w;
          const ctrlDx = Math.abs(attachX - parentX) * 0.55;
          const d = `M ${parentX} ${parentY} C ${parentX + dir * ctrlDx} ${parentY}, ${attachX - dir * ctrlDx} ${ny}, ${attachX} ${ny}`;
          edges.push({ d, color: n._color, width: n._depth === 1 ? 3.8 : 2.1, opacity: n._depth === 1 ? 0.92 : 0.72 });
          placed.push({ node: n, x: nx, y: ny - b.h / 2, w: b.w, h: b.h, dir });
          const kids = (!collapsed[n.id] && n.children) ? n.children : [];
          if (kids.length) {
            const kidsSum = kids.reduce((s, k, i) => s + subtreeHeight(k) + (i ? 10 : 0), 0);
            const nextParentX = dir === 1 ? nx + b.w : nx;
            layoutSide(kids, dir, nextParentX, ny, kidsSum);
          }
          curY += sh + (n._depth === 1 ? gapL1 : 10);
        });
      }

      if (leftKids.length) layoutSide(leftKids, -1, cx - rootBox.w / 2, cy, hLeft);
      if (rightKids.length) layoutSide(rightKids, 1, cx + rootBox.w / 2, cy, hRight);

      // Build SVG markup
      const edgeSvg = edges.map(e =>
        `<path d="${e.d}" fill="none" stroke="${e.color}" stroke-width="${e.width}" stroke-linecap="round" opacity="${e.opacity}"/>`
      ).join('');

      const nodeSvg = placed.map(p => {
        const n = p.node;
        const isSel = n.id === selectedId;
        const hasKids = n.children && n.children.length > 0;
        const isCol = !!collapsed[n.id];
        const cleanLabel = decEntities(n.label);
        const cleanSub = n.sub ? decEntities(n.sub) : '';

        let body = '';
        if (n._depth === 1) {
          body = `
            <rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="12" fill="${n._color}"
              filter="url(#mmShadow)" stroke="${isSel ? '#0B2545' : 'rgba(255,255,255,0.4)'}" stroke-width="${isSel ? 2.8 : 1.2}"/>
            <text x="${p.x + p.w / 2}" y="${p.y + (cleanSub ? 18 : 23)}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${esc(cleanLabel)}</text>
            ${cleanSub ? `<text x="${p.x + p.w / 2}" y="${p.y + 33}" text-anchor="middle" font-size="9.5" fill="rgba(255,255,255,0.88)">${esc(cleanSub)}</text>` : ''}`;
        } else {
          const textX = p.dir === 1 ? p.x + 12 : p.x + p.w - 12;
          const anchor = p.dir === 1 ? 'start' : 'end';
          const barX = p.dir === 1 ? p.x : p.x + p.w - 4;
          body = `
            <rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="9" fill="#FFFFFF"
              filter="url(#mmShadowSm)" stroke="${isSel ? n._color : '#CBD5E1'}" stroke-width="${isSel ? 2.4 : 1.2}"/>
            <rect x="${barX}" y="${p.y + 4}" width="4" height="${p.h - 8}" rx="2" fill="${n._color}"/>
            <text x="${textX}" y="${p.y + (cleanSub ? 17 : 19)}" text-anchor="${anchor}" font-size="11.2" font-weight="700" fill="#0F172A">${esc(cleanLabel)}</text>
            ${cleanSub ? `<text x="${textX}" y="${p.y + 32}" text-anchor="${anchor}" font-size="9.6" fill="#475569">${esc(cleanSub)}</text>` : ''}`;
        }

        let toggleBtn = '';
        if (hasKids) {
          const tx = p.dir === 1 ? p.x + p.w : p.x;
          const ty = p.y + p.h / 2;
          toggleBtn = `
            <g class="mm-toggle" data-tid="${n.id}" style="cursor:pointer">
              <circle cx="${tx}" cy="${ty}" r="15" fill="transparent"/>
              <circle cx="${tx}" cy="${ty}" r="8.5" fill="#fff" stroke="${n._color}" stroke-width="2"/>
              <text x="${tx}" y="${ty + 3.5}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${n._color}">${isCol ? n.children.length : '−'}</text>
            </g>`;
        }

        return `<g class="mm-node" data-nid="${n.id}" style="cursor:pointer">${body}</g>${toggleBtn}`;
      }).join('');

      // Root node
      const rLines = decEntities(root.label).split('\n');
      const rx = cx - rootBox.w / 2, ry = cy - rootBox.h / 2;
      const rootSvg = `
        <g class="mm-node" data-nid="${root.id}" style="cursor:pointer">
          <rect x="${rx}" y="${ry}" width="${rootBox.w}" height="${rootBox.h}" rx="18"
            fill="url(#mmRootGrad)" filter="url(#mmShadow)" stroke="#7DD3FC" stroke-width="${selectedId === root.id ? 3 : 2}"/>
          <text x="${cx}" y="${ry + 25}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${esc(rLines[0])}</text>
          ${rLines[1] ? `<text x="${cx}" y="${ry + 43}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#7DD3FC">${esc(rLines[1])}</text>` : ''}
          ${root.sub ? `<text x="${cx}" y="${ry + 61}" text-anchor="middle" font-size="9.8" font-weight="600" fill="#CBD5E1">${esc(root.sub)}</text>` : ''}
        </g>`;

      inner.innerHTML = `
        <svg id="mmSvg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="mmRootGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#071A33"/>
              <stop offset="55%" stop-color="#0B3B66"/>
              <stop offset="100%" stop-color="#0D6E7A"/>
            </linearGradient>
            <filter id="mmShadow" x="-15%" y="-15%" width="135%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#0B2545" flood-opacity="0.16"/>
            </filter>
            <filter id="mmShadowSm" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.08"/>
            </filter>
          </defs>
          ${edgeSvg}
          ${nodeSvg}
          ${rootSvg}
        </svg>`;

      applyTransform();
      renderInspector();

      inner.querySelectorAll('.mm-toggle').forEach(g => g.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = g.dataset.tid;
        collapsed[id] = !collapsed[id];
        draw();
      }));
      inner.querySelectorAll('.mm-node').forEach(g => g.addEventListener('click', () => {
        if (wasDragged) { wasDragged = false; return; }
        const id = g.dataset.nid;
        const n = nodeMap[id];
        const wasSelected = (selectedId === id);
        selectedId = id;
        if (n && n._depth === 1 && n.children && n.children.length && wasSelected) {
          collapsed[id] = !collapsed[id];
        }
        draw();
      }));
    }

    function applyTransform() {
      const svg = inner.querySelector('#mmSvg');
      if (svg) svg.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
      const zv = container.querySelector('#mmZoomVal');
      if (zv) zv.textContent = Math.round(zoom * 100) + '%';
    }

    function fitView() {
      const svg = inner.querySelector('#mmSvg');
      if (!svg) return;
      const vw = viewport.clientWidth || 860;
      const vh = viewport.clientHeight || 520;
      const sw = parseFloat(svg.getAttribute('width'));
      const sh = parseFloat(svg.getAttribute('height'));
      zoom = Math.min(1.08, Math.max(0.28, Math.min((vw - 24) / sw, (vh - 24) / sh)));
      panX = Math.max(0, (vw - sw * zoom) / 2);
      panY = Math.max(0, (vh - sh * zoom) / 2);
      applyTransform();
    }

    function renderInspector() {
      const n = nodeMap[selectedId] || mm.root;
      const cleanLabel = decEntities(n.label).replace(/\n/g, ' — ');
      const detail = n.note || n.sub || 'Bấm nút tròn (−) cạnh nhánh chính để thu gọn, sau đó thử đọc lại các ý con trước khi mở ra!';
      inspector.innerHTML = `
        <div class="mm-insp-left">
          <span class="mm-insp-dot" style="background:${n._color}"></span>
          <div>
            <strong>${esc(cleanLabel)}</strong>
            <div class="muted" style="font-size:0.83rem">${esc(decEntities(detail))}</div>
          </div>
        </div>
        <div class="mm-insp-actions">
          ${n.children && n.children.length && n._depth > 0 ? `<button class="btn btn-secondary btn-xs" id="mmInspToggle">${collapsed[n.id] ? 'Mở nhánh con' : 'Thu gọn nhánh'}</button>` : ''}
          ${n.lessonId ? `<button class="btn btn-primary btn-xs" id="mmInspLesson">📖 Đọc bài chi tiết →</button>` : ''}
          ${n.labId ? `<button class="btn btn-secondary btn-xs" id="mmInspLab">🔬 Mở mô phỏng</button>` : ''}
        </div>`;
      const tb = inspector.querySelector('#mmInspToggle');
      if (tb) tb.addEventListener('click', () => { collapsed[n.id] = !collapsed[n.id]; draw(); });
      const lb = inspector.querySelector('#mmInspLesson');
      if (lb && callbacks && callbacks.openLesson) lb.addEventListener('click', () => callbacks.openLesson(n.lessonId));
      const lab = inspector.querySelector('#mmInspLab');
      if (lab && callbacks && callbacks.openLab) lab.addEventListener('click', () => callbacks.openLab(n.labId));
    }

    // Toolbar events
    container.querySelector('#mmExpandBtn').addEventListener('click', () => {
      Object.keys(collapsed).forEach(k => delete collapsed[k]);
      draw(); setTimeout(fitView, 10);
    });
    container.querySelector('#mmCollapseBtn').addEventListener('click', () => {
      (mm.root.children || []).forEach(c => { collapsed[c.id] = true; });
      draw(); setTimeout(fitView, 10);
    });
    container.querySelector('#mmZoomIn').addEventListener('click', () => { zoom = Math.min(2.0, zoom + 0.12); applyTransform(); });
    container.querySelector('#mmZoomOut').addEventListener('click', () => { zoom = Math.max(0.25, zoom - 0.12); applyTransform(); });
    container.querySelector('#mmFitBtn').addEventListener('click', fitView);

    // Drag to pan (scoped to viewport to avoid leaked global listeners)
    let dragging = false, wasDragged = false, sx = 0, sy = 0, ox = 0, oy = 0;
    viewport.addEventListener('mousedown', (e) => {
      if (e.target.closest('.mm-toggle')) return;
      dragging = true; wasDragged = false;
      ox = e.clientX; oy = e.clientY;
      sx = e.clientX - panX; sy = e.clientY - panY;
      viewport.classList.add('grabbing');
    });
    viewport.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      if (Math.abs(e.clientX - ox) > 4 || Math.abs(e.clientY - oy) > 4) wasDragged = true;
      panX = e.clientX - sx; panY = e.clientY - sy; applyTransform();
    });
    const stopDrag = () => { dragging = false; viewport.classList.remove('grabbing'); };
    viewport.addEventListener('mouseup', stopDrag);
    viewport.addEventListener('mouseleave', stopDrag);
    viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoom = Math.min(2.0, Math.max(0.25, zoom + (e.deltaY < 0 ? 0.08 : -0.08)));
      applyTransform();
    }, { passive: false });

    // Touch drag-to-pan (1 finger) & pinch-to-zoom (2 fingers)
    let pinchDist = 0, pinchZoom = 1, pinchMidX = 0, pinchMidY = 0;
    let pinchPanX = 0, pinchPanY = 0;
    function touchDist(t1, t2) {
      const dx = t1.clientX - t2.clientX, dy = t1.clientY - t2.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    }
    viewport.addEventListener('touchstart', (e) => {
      if (!e.touches) return;
      if (e.touches.length === 1) {
        if (e.target.closest && e.target.closest('.mm-toggle')) return;
        const t = e.touches[0];
        dragging = true; wasDragged = false;
        ox = t.clientX; oy = t.clientY;
        sx = t.clientX - panX; sy = t.clientY - panY;
        viewport.classList.add('grabbing');
      } else if (e.touches.length === 2) {
        dragging = false; wasDragged = true;
        const rect = viewport.getBoundingClientRect();
        pinchDist = touchDist(e.touches[0], e.touches[1]) || 1;
        pinchZoom = zoom;
        pinchMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
        pinchMidY = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
        pinchPanX = panX; pinchPanY = panY;
        viewport.classList.add('grabbing');
      }
    }, { passive: true });
    viewport.addEventListener('touchmove', (e) => {
      if (!e.touches) return;
      if (e.touches.length === 1 && dragging) {
        const t = e.touches[0];
        if (Math.abs(t.clientX - ox) > 5 || Math.abs(t.clientY - oy) > 5) wasDragged = true;
        panX = t.clientX - sx; panY = t.clientY - sy;
        applyTransform();
        e.preventDefault();
      } else if (e.touches.length === 2 && pinchDist > 0) {
        const rect = viewport.getBoundingClientRect();
        const dist = touchDist(e.touches[0], e.touches[1]);
        const nextZoom = Math.min(2.2, Math.max(0.25, pinchZoom * (dist / pinchDist)));
        const curMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
        const curMidY = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
        const ratio = nextZoom / pinchZoom;
        panX = curMidX - (pinchMidX - pinchPanX) * ratio;
        panY = curMidY - (pinchMidY - pinchPanY) * ratio;
        zoom = nextZoom;
        applyTransform();
        e.preventDefault();
      }
    }, { passive: false });
    const stopTouch = () => {
      dragging = false; pinchDist = 0;
      viewport.classList.remove('grabbing');
    };
    viewport.addEventListener('touchend', stopTouch);
    viewport.addEventListener('touchcancel', stopTouch);

    draw();
    setTimeout(fitView, 20);
  };
})();
