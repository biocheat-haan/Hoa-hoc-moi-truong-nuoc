(function () {
  /* Reusable crisp SVG gradients & soft drop shadows injected once via fig() */
  const SHARED_DEFS = `
    <defs>
      <filter id="gDs" x="-12%" y="-12%" width="128%" height="132%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#0B2545" flood-opacity="0.12"/>
      </filter>
      <filter id="gDsSm" x="-10%" y="-10%" width="124%" height="126%">
        <feDropShadow dx="0" dy="1.8" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.09"/>
      </filter>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#BAE6FD"/><stop offset="100%" stop-color="#F0F9FF"/>
      </linearGradient>
      <linearGradient id="gOcean" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0EA5E9"/><stop offset="60%" stop-color="#0369A1"/><stop offset="100%" stop-color="#0B2545"/>
      </linearGradient>
      <linearGradient id="gNavy" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#071A33"/><stop offset="100%" stop-color="#0D4F73"/>
      </linearGradient>
      <linearGradient id="gIce" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="55%" stop-color="#E0F2FE"/><stop offset="100%" stop-color="#7DD3FC"/>
      </linearGradient>
      <linearGradient id="gSoil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#B45309"/><stop offset="50%" stop-color="#92400E"/><stop offset="100%" stop-color="#451A03"/>
      </linearGradient>
      <linearGradient id="gGrass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#10B981"/><stop offset="100%" stop-color="#059669"/>
      </linearGradient>
      <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="rgba(255,255,255,0.65)"/><stop offset="22%" stop-color="rgba(255,255,255,0.12)"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/>
      </linearGradient>
      <radialGradient id="gBallO" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#7DD3FC"/><stop offset="45%" stop-color="#0284C7"/><stop offset="100%" stop-color="#0B2545"/>
      </radialGradient>
      <radialGradient id="gBallH" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#FFFFFF"/><stop offset="65%" stop-color="#E0F2FE"/><stop offset="100%" stop-color="#7DD3FC"/>
      </radialGradient>
      <radialGradient id="gBallRed" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#FDA4AF"/><stop offset="50%" stop-color="#E11D48"/><stop offset="100%" stop-color="#881337"/>
      </radialGradient>
      <radialGradient id="gBallDark" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#64748B"/><stop offset="55%" stop-color="#1E293B"/><stop offset="100%" stop-color="#020617"/>
      </radialGradient>
      <marker id="gArrB" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1.5 L8.5,5 L1,8.5 L2.8,5 z" fill="#0284C7"/>
      </marker>
      <marker id="gArrA" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1.5 L8.5,5 L1,8.5 L2.8,5 z" fill="#D97706"/>
      </marker>
      <marker id="gArrR" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1.5 L8.5,5 L1,8.5 L2.8,5 z" fill="#E11D48"/>
      </marker>
      <marker id="gArrG" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1,1.5 L8.5,5 L1,8.5 L2.8,5 z" fill="#059669"/>
      </marker>
    </defs>`;

  function fig(svgInner, viewBox, maxW, caption) {
    return `<figure class="figure-box" title="Bấm để phóng to hình">
      <svg viewBox="${viewBox}" style="max-width:${maxW}px" xmlns="http://www.w3.org/2000/svg">${SHARED_DEFS}${svgInner}</svg>
      <figcaption class="figure-cap">${caption} <span class="fig-zoom-hint">🔍 Bấm phóng to</span></figcaption>
    </figure>`;
  }

  window.DIAGRAMS = {
    /* 1. 4 quyển tự nhiên + Nhân quyển */
    spheres: fig(`
      <rect x="8" y="8" width="664" height="234" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>
      <circle cx="340" cy="125" r="102" fill="none" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5 5"/>
      <!-- 4 translucent overlapping spheres -->
      <circle cx="228" cy="82" r="68" fill="rgba(14,165,233,0.18)" stroke="#0284C7" stroke-width="2" filter="url(#gDsSm)"/>
      <path d="M196,62 Q196,52 206,52 Q211,44 221,48 Q230,48 230,58 Q236,60 232,66 L198,66 Q192,66 196,62 Z" fill="#0284C7" opacity="0.85"/>
      <text x="214" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369A1">KHÍ QUYỂN</text>
      <text x="214" y="99" text-anchor="middle" font-size="9.5" fill="#334155">5,2 × 10¹⁸ kg</text>

      <circle cx="452" cy="82" r="68" fill="rgba(13,148,136,0.18)" stroke="#0D9488" stroke-width="2" filter="url(#gDsSm)"/>
      <path d="M450,62 Q458,52 466,62 Q474,72 482,62" fill="none" stroke="#0D9488" stroke-width="3" stroke-linecap="round"/>
      <text x="466" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F766E">THỦY QUYỂN</text>
      <text x="466" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F172A">1,38 × 10²¹ kg</text>

      <circle cx="228" cy="168" r="68" fill="rgba(217,119,6,0.18)" stroke="#D97706" stroke-width="2" filter="url(#gDsSm)"/>
      <polygon points="190,154 205,134 217,147 226,138 238,154" fill="#D97706" opacity="0.82"/>
      <text x="216" y="175" text-anchor="middle" font-size="10.6" font-weight="800" fill="#92400E">THẠCH QUYỂN</text>
      <text x="216" y="191" text-anchor="middle" font-size="9.4" fill="#334155">Vỏ rắn ~100 km</text>

      <circle cx="452" cy="168" r="68" fill="rgba(16,185,129,0.2)" stroke="#059669" stroke-width="2" filter="url(#gDsSm)"/>
      <path d="M454,154 Q456,136 476,138 Q474,156 454,154 Z" fill="#059669" opacity="0.85"/>
      <text x="462" y="175" text-anchor="middle" font-size="10.8" font-weight="800" fill="#065F46">SINH QUYỂN</text>
      <text x="458" y="191" text-anchor="middle" font-size="9.1" fill="#334155">Giao thoa sự sống</text>

      <!-- Central Anthroposphere -->
      <circle cx="340" cy="125" r="52" fill="url(#gNavy)" stroke="#7DD3FC" stroke-width="3.2" filter="url(#gDs)"/>
      <text x="340" y="109" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">NHÂN</text>
      <text x="340" y="129" text-anchor="middle" font-size="12" font-weight="800" fill="#7DD3FC">QUYỂN</text>
      <text x="340" y="147" text-anchor="middle" font-size="8.4" fill="#CBD5E1">Đô thị · Công nghiệp</text>
      <!-- Side pills -->
      <text x="76" y="120" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Xenobiotics</text>
      <text x="76" y="134" text-anchor="middle" font-size="9" fill="#64748B">CO₂, SO₂, NOₓ</text>
      <text x="604" y="120" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Trao đổi chất</text>
      <text x="604" y="134" text-anchor="middle" font-size="9" fill="#64748B">Hệ mở liên tục</text>
    `, '0 0 680 250', 640, 'Hình 1.1. Mô hình tương tác giữa Nhân quyển (trung tâm tác động) và 4 quyển tự nhiên của Trái Đất.'),

    /* 2. Phân bố nước 97-2-1 */
    waterDist: fig(`
      <rect x="8" y="8" width="664" height="174" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="26" y="30" font-size="12.5" font-weight="800" fill="#0B2545">Tổng trữ lượng nước Trái Đất (~1,38 – 1,4 tỷ km³)</text>
      <g filter="url(#gDsSm)">
        <rect x="26" y="40" width="628" height="38" rx="9" fill="url(#gOcean)"/>
        <rect x="614" y="40" width="28" height="38" fill="url(#gIce)"/>
        <rect x="642" y="40" width="12" height="38" rx="3" fill="#10B981"/>
      </g>
      <path d="M28,60 Q68,52 108,60 T188,60 T268,60 T348,60 T428,60 T508,60 T588,60" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
      <text x="315" y="64" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff">Nước mặn biển &amp; đại dương: 97,2% (≈ 97%)</text>
      <!-- Smooth zoom ribbon -->
      <path d="M614,78 C614,102 310,92 310,114 L654,114 L654,78 Z" fill="rgba(14,165,233,0.12)"/>
      <text x="482" y="106" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0369A1">Phóng to ~3% nước ngọt</text>
      <g filter="url(#gDsSm)">
        <rect x="310" y="114" width="224" height="36" rx="8" fill="url(#gIce)" stroke="#38BDF8" stroke-width="1.5"/>
        <rect x="534" y="114" width="120" height="36" rx="8" fill="url(#gGrass)"/>
      </g>
      <text x="422" y="136" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0369A1">❄️ Băng hai cực: ~2,14%</text>
      <text x="594" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">💧 Khả dụng: ~1%</text>
      <!-- Breakdown box -->
      <rect x="26" y="102" width="258" height="62" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="40" y="121" font-size="10.8" font-weight="800" fill="#0B2545">Chi tiết ~1% nước ngọt dùng được:</text>
      <text x="40" y="138" font-size="10" fill="#065F46" font-weight="700">• Nước ngầm: chiếm phần lớn (~0,61%)</text>
      <text x="40" y="153" font-size="10" fill="#0369A1" font-weight="700">• Hồ: 0,009%  ·  Sông suối: 0,0001%</text>
      <text x="482" y="166" text-anchor="middle" font-size="9.8" font-weight="700" fill="#B45309">⚠ Sông suối cực nhỏ → rất dễ tổn thương trước nước thải!</text>
    `, '0 0 680 190', 640, 'Hình 1.2. Phân bố tài nguyên nước theo quy tắc 97% mặn – 2% băng – 1% khả dụng.'),

    /* 3. Chu trình địa hóa — Landscape cross-section! */
    geoCycle: fig(`
      <clipPath id="geoClip"><rect x="10" y="10" width="660" height="230" rx="14"/></clipPath>
      <g clip-path="url(#geoClip)">
        <!-- Sky -->
        <rect x="10" y="10" width="660" height="128" fill="url(#gSky)"/>
        <!-- Sun -->
        <circle cx="598" cy="48" r="22" fill="#FDE047" opacity="0.95"/>
        <circle cx="598" cy="48" r="30" fill="#FDE047" opacity="0.22"/>
        <!-- Clouds -->
        <g fill="#FFFFFF" filter="url(#gDsSm)">
          <path d="M120,62 Q120,44 138,44 Q146,28 166,34 Q180,26 194,38 Q210,38 210,54 Q218,62 204,66 L126,66 Q114,66 120,62 Z"/>
          <path d="M368,54 Q368,40 384,40 Q392,26 410,32 Q426,30 434,44 Q444,54 430,58 L374,58 Q362,58 368,54 Z"/>
        </g>
        <!-- Rain drops -->
        <g stroke="#0284C7" stroke-width="2" stroke-linecap="round">
          <line x1="142" y1="74" x2="136" y2="88"/><line x1="162" y1="74" x2="156" y2="88"/><line x1="182" y1="74" x2="176" y2="88"/>
          <line x1="392" y1="66" x2="386" y2="80"/><line x1="412" y1="66" x2="406" y2="80"/>
        </g>
        <!-- Mountains / Land -->
        <polygon points="10,165 78,86 146,136 210,104 298,138 340,148 340,240 10,240" fill="url(#gSoil)"/>
        <polygon points="10,165 78,86 146,136 210,104 298,138 340,148 340,160 280,152 210,122 146,148 78,104 10,174" fill="#10B981"/>
        <polygon points="78,86 64,104 74,100 79,107 86,100 94,105" fill="#FFFFFF"/>
        <!-- River -->
        <path d="M148,138 Q215,134 268,144 Q306,150 342,148" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round"/>
        <!-- Ocean -->
        <rect x="336" y="138" width="334" height="68" fill="url(#gOcean)"/>
        <path d="M336,138 Q366,132 396,138 T456,138 T516,138 T576,138 T636,138 T670,138" fill="none" stroke="#BAE6FD" stroke-width="2.5"/>
        <!-- Seabed sediment -->
        <path d="M310,206 Q460,196 670,206 L670,240 L280,240 Z" fill="#334155"/>
        <path d="M300,222 Q480,214 670,224 L670,240 L290,240 Z" fill="#1E293B"/>
        <!-- Arrows for 8 paths -->
        <path d="M238,120 Q230,86 206,70" fill="none" stroke="#D97706" stroke-width="2.2" marker-end="url(#gArrA)"/>
        <path d="M498,132 Q502,94 452,62" fill="none" stroke="#D97706" stroke-width="2.4" marker-end="url(#gArrA)"/>
        <path d="M555,132 Q568,108 552,88" fill="none" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#gArrB)"/>
        <path d="M250,148 L328,150" fill="none" stroke="#0284C7" stroke-width="2.4" marker-end="url(#gArrB)"/>
        <path d="M465,156 L465,196" fill="none" stroke="#BAE6FD" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#gArrB)"/>
        <path d="M306,222 Q245,214 198,186" fill="none" stroke="#FBBF24" stroke-width="2.4" marker-end="url(#gArrA)"/>
        <!-- Crisp labels -->
        <text x="165" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369A1">① Mưa</text>
        <text x="274" y="92" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400E">② Bốc hơi · ⑤ Phát khí</text>
        <text x="502" y="84" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400E">② Bốc hơi</text>
        <text x="598" y="102" text-anchor="middle" font-size="9" font-weight="800" fill="#0369A1">③ Bọt biển · ④ Tách khí</text>
        <text x="292" y="168" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">⑥ Sông</text>
        <text x="506" y="182" font-size="9.5" font-weight="800" fill="#E0F2FE">⑦ Sa lắng</text>
        <text x="220" y="218" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FDE68A">⑧ Dâng địa chất (Uplift)</text>
        <!-- Reservoir badges -->
        <rect x="26" y="20" width="90" height="22" rx="11" fill="rgba(7,26,51,0.72)"/><text x="71" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">KHÍ QUYỂN</text>
        <rect x="24" y="206" width="104" height="22" rx="11" fill="rgba(7,26,51,0.78)"/><text x="76" y="220" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FDE68A">THẠCH QUYỂN</text>
        <rect x="556" y="156" width="100" height="22" rx="11" fill="rgba(7,26,51,0.68)"/><text x="606" y="170" text-anchor="middle" font-size="9.5" font-weight="800" fill="#7DD3FC">THỦY QUYỂN</text>
        <rect x="442" y="212" width="120" height="20" rx="10" fill="rgba(255,255,255,0.16)"/><text x="502" y="225" text-anchor="middle" font-size="9.2" font-weight="800" fill="#E2E8F0">TRẦM TÍCH ĐÁY</text>
      </g>
      <rect x="10" y="10" width="660" height="230" rx="14" fill="none" stroke="#CBD5E1"/>
    `, '0 0 680 250', 650, 'Hình 1.3. Mặt cắt cảnh quan Chu trình Địa hóa với 4 nơi chứa và 8 con đường di chuyển vật chất (①–⑧).'),

    /* 4. 3 Beakers dispersion + Tyndall + Absorption vs Adsorption */
    dispersion: fig(`
      <rect x="8" y="8" width="664" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
      <!-- Beaker 1: True solution -->
      <g transform="translate(36,22)">
        <rect x="28" y="22" width="110" height="74" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.2" filter="url(#gDsSm)"/>
        <rect x="30" y="42" width="106" height="52" rx="6" fill="rgba(56,189,248,0.28)"/>
        <rect x="32" y="24" width="18" height="68" fill="url(#gGlass)"/>
        <!-- Laser beam invisible -->
        <line x1="0" y1="68" x2="28" y2="68" stroke="#F59E0B" stroke-width="4" opacity="0.85"/>
        <line x1="138" y1="68" x2="162" y2="68" stroke="#F59E0B" stroke-width="4" opacity="0.85"/>
        <circle cx="62" cy="58" r="1.8" fill="#0284C7"/><circle cx="96" cy="76" r="1.8" fill="#0284C7"/><circle cx="114" cy="56" r="1.8" fill="#0284C7"/>
        <text x="83" y="14" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369A1">1. DUNG DỊCH THỰC</text>
        <text x="83" y="112" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0F172A">&lt; 1 nm (ion, phân tử)</text>
        <text x="83" y="125" text-anchor="middle" font-size="9.2" fill="#475569">Đồng thể · Không lắng (TDS)</text>
      </g>
      <!-- Beaker 2: Colloid with glowing Tyndall scattering -->
      <g transform="translate(256,22)">
        <rect x="28" y="22" width="110" height="74" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2" filter="url(#gDsSm)"/>
        <rect x="30" y="42" width="106" height="52" rx="6" fill="rgba(251,191,36,0.34)"/>
        <rect x="28" y="61" width="110" height="14" fill="rgba(245,158,11,0.55)"/>
        <rect x="32" y="24" width="18" height="68" fill="url(#gGlass)"/>
        <circle cx="58" cy="64" r="6" fill="#D97706"/><text x="58" y="67" text-anchor="middle" font-size="9" fill="#fff" font-weight="800">−</text>
        <circle cx="88" cy="70" r="6" fill="#D97706"/><text x="88" y="73" text-anchor="middle" font-size="9" fill="#fff" font-weight="800">−</text>
        <circle cx="114" cy="62" r="6" fill="#D97706"/><text x="114" y="65" text-anchor="middle" font-size="9" fill="#fff" font-weight="800">−</text>
        <text x="83" y="14" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400E">2. HỆ KEO (COLLOID)</text>
        <text x="83" y="112" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0F172A">1 nm – 1 µm (tán xạ Tyndall)</text>
        <text x="83" y="125" text-anchor="middle" font-size="9.2" fill="#475569">Đẩy tĩnh điện → Cần keo tụ</text>
      </g>
      <!-- Beaker 3: Suspension settling -->
      <g transform="translate(476,22)">
        <rect x="28" y="22" width="110" height="74" rx="8" fill="#FFE4E6" stroke="#E11D48" stroke-width="2.2" filter="url(#gDsSm)"/>
        <rect x="30" y="42" width="106" height="52" rx="6" fill="rgba(251,113,133,0.2)"/>
        <circle cx="52" cy="84" r="8" fill="#E11D48"/><circle cx="72" cy="86" r="7" fill="#BE123C"/><circle cx="92" cy="84" r="8.5" fill="#E11D48"/><circle cx="112" cy="86" r="7" fill="#BE123C"/>
        <circle cx="80" cy="60" r="6" fill="#FB7185" opacity="0.7"/>
        <rect x="32" y="24" width="18" height="68" fill="url(#gGlass)"/>
        <text x="83" y="14" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9F1239">3. HUYỀN PHÙ (THÔ)</text>
        <text x="83" y="112" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0F172A">&gt; 1 µm (sét, phù sa)</text>
        <text x="83" y="125" text-anchor="middle" font-size="9.2" fill="#475569">Không bền · Tự lắng đáy</text>
      </g>
      <!-- Bottom: Absorption vs Adsorption -->
      <rect x="24" y="158" width="308" height="68" rx="11" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.6" filter="url(#gDsSm)"/>
      <rect x="40" y="172" width="76" height="40" rx="10" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.6"/>
      <circle cx="56" cy="184" r="3.5" fill="#0F766E"/><circle cx="78" cy="193" r="3.5" fill="#0F766E"/><circle cx="98" cy="183" r="3.5" fill="#0F766E"/><circle cx="64" cy="202" r="3.5" fill="#0F766E"/><circle cx="94" cy="202" r="3.5" fill="#0F766E"/>
      <text x="130" y="185" font-size="11.5" font-weight="800" fill="#0F766E">HẤP THỤ (Absorption)</text>
      <text x="130" y="201" font-size="10" fill="#334155">Đi sâu vào toàn thể tích pha.</text>
      <text x="130" y="214" font-size="9.2" fill="#64748B">VD: O₂ tan vào nước, DDT/n-hexan.</text>

      <rect x="348" y="158" width="308" height="68" rx="11" fill="#FFFFFF" stroke="#4F46E5" stroke-width="1.6" filter="url(#gDsSm)"/>
      <rect x="368" y="174" width="72" height="36" rx="10" fill="#334155"/>
      <circle cx="380" cy="171" r="4" fill="#4F46E5"/><circle cx="404" cy="171" r="4" fill="#4F46E5"/><circle cx="428" cy="171" r="4" fill="#4F46E5"/>
      <circle cx="365" cy="192" r="4" fill="#4F46E5"/><circle cx="443" cy="192" r="4" fill="#4F46E5"/><circle cx="404" cy="213" r="4" fill="#4F46E5"/>
      <text x="458" y="185" font-size="11.5" font-weight="800" fill="#3730A3">HẤP PHỤ (Adsorption)</text>
      <text x="458" y="201" font-size="10" fill="#334155">Chỉ bám trên bề mặt phân cách.</text>
      <text x="458" y="214" font-size="9.2" fill="#64748B">VD: Than hoạt tính giữ màu, mùi.</text>
    `, '0 0 680 248', 650, 'Hình 1.4. Ba hệ phân tán (trên: minh họa cốc thủy tinh &amp; hiện tượng lắng) và Hấp thụ vs Hấp phụ (dưới).'),

    /* 5. Sơ đồ phân tách chất rắn */
    solids: fig(`
      <rect x="8" y="8" width="664" height="168" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
      <rect x="24" y="54" width="138" height="68" rx="12" fill="url(#gNavy)" filter="url(#gDs)"/>
      <text x="93" y="81" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff">TS · Tổng rắn</text>
      <text x="93" y="99" text-anchor="middle" font-size="9.8" fill="#7DD3FC">Sấy 103–105 °C</text>
      <text x="93" y="113" text-anchor="middle" font-size="9" fill="#CBD5E1">Chén bay hơi</text>
      <path d="M162,88 C200,88 196,48 238,48" fill="none" stroke="#0284C7" stroke-width="2.6" marker-end="url(#gArrB)"/>
      <path d="M162,88 C200,88 196,130 238,130" fill="none" stroke="#0D9488" stroke-width="2.6" marker-end="url(#gArrG)"/>
      <text x="196" y="42" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0369A1">Giữ trên lọc</text>
      <text x="196" y="148" text-anchor="middle" font-size="9.2" font-weight="800" fill="#0F766E">Qua giấy lọc</text>

      <rect x="244" y="18" width="164" height="58" rx="12" fill="#FFFFFF" stroke="#0284C7" stroke-width="2" filter="url(#gDsSm)"/>
      <rect x="244" y="18" width="7" height="58" rx="3" fill="#0284C7"/>
      <text x="330" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369A1">SS · Rắn lơ lửng</text>
      <text x="330" y="60" text-anchor="middle" font-size="9.8" fill="#475569">Keo + huyền phù (105 °C)</text>

      <rect x="244" y="100" width="164" height="58" rx="12" fill="#FFFFFF" stroke="#0D9488" stroke-width="2" filter="url(#gDsSm)"/>
      <rect x="244" y="100" width="7" height="58" rx="3" fill="#0D9488"/>
      <text x="330" y="124" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F766E">TDS · Rắn hòa tan</text>
      <text x="330" y="142" text-anchor="middle" font-size="9.8" fill="#475569">Ion, phân tử (105 °C)</text>

      <path d="M408,47 C442,47 440,34 476,34" fill="none" stroke="#E11D48" stroke-width="2.4" marker-end="url(#gArrR)"/>
      <path d="M408,47 C442,47 440,86 476,86" fill="none" stroke="#475569" stroke-width="2.4" marker-end="url(#gArrB)"/>
      <text x="442" y="72" text-anchor="middle" font-size="8.8" font-weight="800" fill="#E11D48">🔥 550 °C</text>

      <rect x="482" y="12" width="174" height="44" rx="10" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.6" filter="url(#gDsSm)"/>
      <text x="569" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9F1239">VSS · Bay hơi (mất đi)</text>
      <text x="569" y="46" text-anchor="middle" font-size="9.4" fill="#475569">Đại diện chất hữu cơ</text>

      <rect x="482" y="64" width="174" height="44" rx="10" fill="#F1F5F9" stroke="#475569" stroke-width="1.6" filter="url(#gDsSm)"/>
      <text x="569" y="83" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">FSS · Tro còn lại</text>
      <text x="569" y="98" text-anchor="middle" font-size="9.4" fill="#475569">Chất rắn vô cơ bền nhiệt</text>

      <rect x="482" y="118" width="174" height="42" rx="10" fill="#EFF6FF" stroke="#BAE6FD"/>
      <text x="569" y="135" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0B2545">TS = SS + TDS</text>
      <text x="569" y="151" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0B2545">SS = VSS + FSS</text>
    `, '0 0 680 184', 640, 'Hình 1.5. Sơ đồ phân tách các chỉ tiêu chất rắn theo lọc giấy chuẩn, sấy 103–105 °C và nung 550 °C.'),

    /* 6. H2O 3D + Density curve + Winter lake cutaway! */
    waterAnomaly: fig(`
      <rect x="8" y="8" width="232" height="214" rx="14" fill="url(#gSky)" stroke="#BAE6FD"/>
      <text x="124" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#0369A1">Phân tử H₂O &amp; 4 LK H</text>
      <!-- Lone pair lobes -->
      <ellipse cx="102" cy="74" rx="11" ry="20" fill="rgba(251,191,36,0.35)" stroke="#D97706" stroke-dasharray="2 2" transform="rotate(-38 102 74)"/>
      <ellipse cx="146" cy="74" rx="11" ry="20" fill="rgba(251,191,36,0.35)" stroke="#D97706" stroke-dasharray="2 2" transform="rotate(38 146 74)"/>
      <circle cx="96" cy="68" r="2.2" fill="#B45309"/><circle cx="104" cy="64" r="2.2" fill="#B45309"/>
      <circle cx="152" cy="68" r="2.2" fill="#B45309"/><circle cx="144" cy="64" r="2.2" fill="#B45309"/>
      <!-- H-bonds -->
      <line x1="88" y1="60" x2="62" y2="42" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="160" y1="60" x2="186" y2="42" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="72" y1="150" x2="46" y2="170" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="176" y1="150" x2="202" y2="170" stroke="#D97706" stroke-width="2" stroke-dasharray="4 3"/>
      <!-- Covalent bonds -->
      <line x1="124" y1="98" x2="84" y2="136" stroke="#0B2545" stroke-width="7" stroke-linecap="round"/>
      <line x1="124" y1="98" x2="164" y2="136" stroke="#0B2545" stroke-width="7" stroke-linecap="round"/>
      <!-- 3D Atoms -->
      <circle cx="124" cy="98" r="24" fill="url(#gBallO)" filter="url(#gDs)"/>
      <text x="124" y="104" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">O</text>
      <text x="124" y="51" text-anchor="middle" font-size="10.2" font-weight="800" fill="#E11D48">δ⁻ (sp³)</text>
      <circle cx="84" cy="136" r="15" fill="url(#gBallH)" stroke="#0284C7" stroke-width="1.5" filter="url(#gDsSm)"/>
      <text x="84" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="#0B2545">H</text>
      <circle cx="164" cy="136" r="15" fill="url(#gBallH)" stroke="#0284C7" stroke-width="1.5" filter="url(#gDsSm)"/>
      <text x="164" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="#0B2545">H</text>
      <path d="M104,118 A26,26 0 0,0 144,118" fill="none" stroke="#E11D48" stroke-width="2"/>
      <text x="124" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#E11D48">104,5°</text>
      <text x="124" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#0F172A">µ = 1,84 D · d ≈ 0,99 Å</text>
      <text x="124" y="198" text-anchor="middle" font-size="9.2" fill="#92400E" font-weight="700">2 cặp e tự do + tối đa 4 LK H</text>

      <!-- Middle: Density anomaly curve -->
      <rect x="252" y="8" width="234" height="214" rx="14" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="369" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2545">Đồ thị ρ(t) — Dị thường</text>
      <line x1="286" y1="48" x2="286" y2="174" stroke="#64748B" stroke-width="1.4"/>
      <line x1="286" y1="174" x2="470" y2="174" stroke="#64748B" stroke-width="1.4"/>
      <path d="M318,74 Q338,60 356,60 Q412,64 462,92 L462,174 L318,174 Z" fill="rgba(14,165,233,0.12)"/>
      <line x1="286" y1="150" x2="318" y2="152" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <text x="302" y="142" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369A1">0,917</text>
      <line x1="318" y1="152" x2="318" y2="74" stroke="#94A3B8" stroke-dasharray="3 3"/>
      <path d="M318,74 Q338,60 356,60 Q412,64 462,92" fill="none" stroke="#0284C7" stroke-width="3.2"/>
      <line x1="356" y1="60" x2="356" y2="174" stroke="#E11D48" stroke-dasharray="3 3"/>
      <circle cx="356" cy="60" r="5.5" fill="#E11D48" stroke="#fff" stroke-width="2"/>
      <text x="378" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#E11D48">3,98 °C (1,000)</text>
      <text x="318" y="188" text-anchor="middle" font-size="9.2" fill="#64748B">0°C</text>
      <text x="356" y="188" text-anchor="middle" font-size="9.2" font-weight="800" fill="#E11D48">4°C</text>
      <text x="454" y="188" text-anchor="middle" font-size="9.2" fill="#64748B">t →</text>
      <text x="369" y="206" text-anchor="middle" font-size="9.2" fill="#334155">0→4°C: phá mạng rỗng (co)</text>
      <text x="369" y="217" text-anchor="middle" font-size="9.2" fill="#334155">&gt;4°C: dao động nhiệt (giãn)</text>

      <!-- Right: Winter frozen lake cutaway -->
      <rect x="498" y="8" width="174" height="214" rx="14" fill="#F0F9FF" stroke="#BAE6FD"/>
      <text x="585" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369A1">Hồ mùa đông</text>
      <text x="585" y="50" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Không khí: −10 °C ❄️</text>
      <!-- Ice slab -->
      <rect x="514" y="60" width="142" height="28" rx="6" fill="url(#gIce)" stroke="#38BDF8" stroke-width="1.6"/>
      <text x="585" y="78" text-anchor="middle" font-size="10" font-weight="800" fill="#0369A1">Băng nổi (0 °C)</text>
      <!-- Stratified water -->
      <rect x="514" y="88" width="142" height="32" fill="#7DD3FC"/><text x="585" y="108" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0B2545">1 – 2 °C</text>
      <rect x="514" y="120" width="142" height="32" fill="#38BDF8"/><text x="585" y="140" text-anchor="middle" font-size="9.8" font-weight="700" fill="#fff">3 °C</text>
      <rect x="514" y="152" width="142" height="52" rx="6" fill="#0369A1"/>
      <text x="585" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FDE68A">4 °C (nặng nhất)</text>
      <!-- Cute fish silhouette -->
      <path d="M562,188 Q576,178 592,188 Q576,198 562,188 M592,188 L602,181 L602,195 Z" fill="#FBBF24"/>
      <circle cx="570" cy="187" r="1.5" fill="#0B2545"/>
      <text x="585" y="216" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0F766E">Cá sống sót qua mùa đông!</text>
    `, '0 0 680 230', 660, 'Hình 1.6. Cấu tạo 3D của H₂O với 2 cặp e tự do, đồ thị dị thường khối lượng riêng và ý nghĩa sinh thái hồ đóng băng.'),

    /* 7. Ionic cloud */
    ionicCloud: fig(`
      <rect x="12" y="10" width="310" height="148" rx="14" fill="#F0F9FF" stroke="#BAE6FD" filter="url(#gDsSm)"/>
      <text x="167" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0369A1">Nước rất loãng (TDS &lt; 500 mg/L)</text>
      <circle cx="167" cy="84" r="21" fill="url(#gBallO)" filter="url(#gDsSm)"/><text x="167" y="89" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Ca²⁺</text>
      <circle cx="68" cy="64" r="11" fill="#CBD5E1" stroke="#64748B"/><text x="68" y="68" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F172A">Cl⁻</text>
      <circle cx="268" cy="100" r="11" fill="#CBD5E1" stroke="#64748B"/><text x="268" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F172A">Cl⁻</text>
      <rect x="52" y="122" width="230" height="24" rx="12" fill="#CCFBF1"/><text x="167" y="138" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F766E">Ít cản trở → fᵢ ≈ 1 → aᵢ ≈ Cᵢ</text>

      <rect x="358" y="10" width="310" height="148" rx="14" fill="#FFFBEB" stroke="#FDE68A" filter="url(#gDsSm)"/>
      <text x="513" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">Nước khoáng / mặn (μ lớn)</text>
      <circle cx="513" cy="84" r="44" fill="rgba(217,119,6,0.12)"/>
      <circle cx="513" cy="84" r="32" fill="rgba(217,119,6,0.18)" stroke="#D97706" stroke-dasharray="4 3"/>
      <circle cx="513" cy="84" r="18" fill="url(#gBallO)"/><text x="513" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Ca²⁺</text>
      <g fill="#D97706" stroke="#fff" stroke-width="1.5">
        <circle cx="481" cy="68" r="9"/><circle cx="545" cy="68" r="9"/><circle cx="481" cy="100" r="9"/><circle cx="545" cy="100" r="9"/><circle cx="513" cy="48" r="9"/><circle cx="513" cy="120" r="9"/>
      </g>
      <g fill="#fff" font-size="11" font-weight="800" text-anchor="middle">
        <text x="481" y="72">−</text><text x="545" y="72">−</text><text x="481" y="104">−</text><text x="545" y="104">−</text><text x="513" y="52">−</text><text x="513" y="124">−</text>
      </g>
      <text x="513" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">"Đám mây ion" giữ chân → fᵢ &lt; 1 (Z² lớn!)</text>
    `, '0 0 680 168', 630, 'Hình 2.1. Hiệu ứng "đám mây ion" che chắn tĩnh điện làm giảm hoạt độ hiệu dụng aᵢ = fᵢ·Cᵢ (mạnh nhất với ion hóa trị cao như Ca²⁺).'),

    /* 8. Neutral pH vs T */
    neutralPh: fig(`
      <rect x="8" y="8" width="664" height="122" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="340" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#0B2545">pH trung tính (= pK_w / 2) GIẢM khi T tăng — nhưng vẫn luôn [H⁺] = [OH⁻]!</text>
      <defs><linearGradient id="gTherm" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0284C7"/><stop offset="50%" stop-color="#10B981"/><stop offset="100%" stop-color="#E11D48"/></linearGradient></defs>
      <rect x="76" y="64" width="528" height="8" rx="4" fill="url(#gTherm)"/>
      <circle cx="96" cy="68" r="11" fill="#0284C7" stroke="#fff" stroke-width="2.5" filter="url(#gDsSm)"/><text x="96" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369A1">7,47</text><text x="96" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">0 °C</text>
      <circle cx="218" cy="68" r="11" fill="#0EA5E9" stroke="#fff" stroke-width="2.5" filter="url(#gDsSm)"/><text x="218" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369A1">7,18</text><text x="218" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">15 °C</text>
      <circle cx="340" cy="68" r="14" fill="#059669" stroke="#D1FAE5" stroke-width="4" filter="url(#gDs)"/><text x="340" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065F46">7,00</text><text x="340" y="96" text-anchor="middle" font-size="10.2" font-weight="800" fill="#065F46">25 °C (chuẩn)</text>
      <circle cx="462" cy="68" r="11" fill="#F59E0B" stroke="#fff" stroke-width="2.5" filter="url(#gDsSm)"/><text x="462" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400E">6,84</text><text x="462" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">35 °C</text>
      <circle cx="584" cy="68" r="11" fill="#E11D48" stroke="#fff" stroke-width="2.5" filter="url(#gDsSm)"/><text x="584" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9F1239">6,63</text><text x="584" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">50 °C</text>
      <text x="340" y="116" text-anchor="middle" font-size="9.8" fill="#64748B">H₂O ⇌ H⁺ + OH⁻ thu nhiệt (ΔH° &gt; 0) → tăng T làm K_w tăng từ 1,14×10⁻¹⁵ lên 5,47×10⁻¹⁴.</text>
    `, '0 0 680 138', 630, 'Hình 2.0. Sự dịch chuyển của điểm pH trung tính theo nhiệt độ (Chương 2, mục 2.1.2).'),

    /* 9. Carbonate buffer */
    carbBuffer: fig(`
      <rect x="8" y="8" width="664" height="148" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
      <rect x="26" y="34" width="152" height="58" rx="12" fill="#FFFFFF" stroke="#E11D48" stroke-width="2.2" filter="url(#gDsSm)"/>
      <rect x="26" y="34" width="152" height="6" rx="3" fill="#E11D48"/>
      <text x="102" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#9F1239">H₂CO₃*</text>
      <text x="102" y="79" text-anchor="middle" font-size="9.8" fill="#475569">Ưu thế pH &lt; 6,35</text>

      <rect x="264" y="30" width="152" height="66" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.6" filter="url(#gDs)"/>
      <text x="340" y="60" text-anchor="middle" font-size="15" font-weight="800" fill="#0369A1">HCO₃⁻</text>
      <text x="340" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="#0B2545">95–98% ở pH 7–9</text>

      <rect x="502" y="34" width="152" height="58" rx="12" fill="#FFFFFF" stroke="#059669" stroke-width="2.2" filter="url(#gDsSm)"/>
      <rect x="502" y="34" width="152" height="6" rx="3" fill="#059669"/>
      <text x="578" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#065F46">CO₃²⁻</text>
      <text x="578" y="79" text-anchor="middle" font-size="9.8" fill="#475569">Ưu thế pH &gt; 10,33</text>

      <path d="M260,52 Q221,36 182,52" fill="none" stroke="#E11D48" stroke-width="2.4" marker-end="url(#gArrR)"/>
      <text x="221" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#E11D48">+ H⁺ (đệm acid)</text>
      <path d="M182,74 Q221,90 260,74" fill="none" stroke="#059669" stroke-width="2.4" marker-end="url(#gArrG)"/>
      <text x="221" y="96" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">+ OH⁻ (đệm kiềm)</text>

      <path d="M498,52 Q459,36 420,52" fill="none" stroke="#E11D48" stroke-width="2.4" marker-end="url(#gArrR)"/>
      <text x="459" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#E11D48">+ H⁺ (p-Alk)</text>
      <path d="M420,74 Q459,90 498,74" fill="none" stroke="#059669" stroke-width="2.4" marker-end="url(#gArrG)"/>

      <rect x="66" y="112" width="236" height="30" rx="8" fill="#FEF3C7" stroke="#F59E0B"/>
      <text x="184" y="131" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400E">🟠 m-Alk: chuẩn HCl → pH 4,3–4,5</text>
      <rect x="378" y="112" width="236" height="30" rx="8" fill="#FCE7F3" stroke="#EC4899"/>
      <text x="496" y="131" text-anchor="middle" font-size="10.2" font-weight="800" fill="#9D174D">🩷 p-Alk: chuẩn HCl → pH 8,3</text>
    `, '0 0 680 164', 640, 'Hình 2.2. Cơ chế đệm pH hai chiều của hệ Carbonat và 2 điểm kết thúc chuẩn độ độ kiềm (p-Alk, m-Alk).'),

    /* 10. Langelier with 3 pipe cross-sections! */
    langelier: fig(`
      <rect x="8" y="8" width="664" height="148" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
      <defs><linearGradient id="gIl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#E11D48"/><stop offset="48%" stop-color="#FDE68A"/><stop offset="50%" stop-color="#10B981"/><stop offset="52%" stop-color="#BAE6FD"/><stop offset="100%" stop-color="#0284C7"/></linearGradient></defs>
      <rect x="60" y="24" width="560" height="18" rx="9" fill="url(#gIl)" stroke="#CBD5E1"/>
      <line x1="340" y1="18" x2="340" y2="48" stroke="#0B2545" stroke-width="2.5"/>
      <!-- Pipe 1: Corroded -->
      <circle cx="155" cy="86" r="24" fill="#7F1D1D" stroke="#475569" stroke-width="5" stroke-dasharray="10 3 6 2"/>
      <circle cx="155" cy="86" r="17" fill="#FEE2E2"/>
      <text x="155" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#BE123C">I_L &lt; 0 (IAP &lt; K_sp)</text>
      <text x="155" y="142" text-anchor="middle" font-size="9.8" fill="#475569">Xâm thực · ĂN MÒN ống</text>
      <!-- Pipe 2: Clean -->
      <circle cx="340" cy="86" r="24" fill="#475569" filter="url(#gDsSm)"/>
      <circle cx="340" cy="86" r="18" fill="#E0F2FE"/>
      <text x="340" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065F46">I_L = 0 (Cân bằng)</text>
      <text x="340" y="142" text-anchor="middle" font-size="9.8" fill="#475569">Ống sạch · Ổn định</text>
      <!-- Pipe 3: Scaled -->
      <circle cx="525" cy="86" r="24" fill="#475569" filter="url(#gDsSm)"/>
      <circle cx="525" cy="86" r="18" fill="#FEF9C3" stroke="#EAB308" stroke-width="1"/>
      <circle cx="525" cy="86" r="10" fill="#BAE6FD"/>
      <text x="525" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369A1">I_L &gt; 0 (IAP &gt; K_sp)</text>
      <text x="525" y="142" text-anchor="middle" font-size="9.8" fill="#475569">Quá bão hòa · ĐÓNG CẶN CaCO₃</text>
    `, '0 0 680 164', 630, 'Hình 2.3. Thang chỉ số bão hòa Langelier (I_L = pH_thực − pH_s) minh họa trực tiếp trên mặt cắt đường ống nước.'),


    /* 11. Stratospheric Ozone Catalytic Cycle + Good vs Bad O3 */
    ozoneCycle: fig(`
      <defs>
        <linearGradient id="gStrat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B1120"/><stop offset="55%" stop-color="#1E1B4B"/><stop offset="100%" stop-color="#1D4ED8"/>
        </linearGradient>
        <radialGradient id="gBallCl" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#A7F3D0"/><stop offset="45%" stop-color="#10B981"/><stop offset="100%" stop-color="#064E3B"/>
        </radialGradient>
        <radialGradient id="gBallO3" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#E0F2FE"/><stop offset="45%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0369A1"/>
        </radialGradient>
      </defs>
      <!-- Left: Stratosphere catalytic cycle -->
      <rect x="8" y="8" width="406" height="218" rx="16" fill="url(#gStrat)" stroke="#312E81" filter="url(#gDs)"/>
      <!-- Subtle stars -->
      <circle cx="38" cy="30" r="1.3" fill="#E0E7FF" opacity="0.7"/><circle cx="116" cy="24" r="1" fill="#FDE68A" opacity="0.8"/>
      <circle cx="290" cy="28" r="1.4" fill="#E0E7FF" opacity="0.65"/><circle cx="378" cy="40" r="1.1" fill="#BAE6FD" opacity="0.75"/>
      <circle cx="52" cy="186" r="1" fill="#E0E7FF" opacity="0.5"/><circle cx="384" cy="176" r="1.2" fill="#E0E7FF" opacity="0.6"/>
      <text x="211" y="30" text-anchor="middle" font-size="11.8" font-weight="800" fill="#E0F2FE">Chu trình xúc tác Cl• phá hủy O₃ (Bình lưu)</text>

      <!-- UV arrow & CFC release -->
      <rect x="22" y="48" width="84" height="32" rx="8" fill="rgba(255,255,255,0.12)" stroke="#7DD3FC" stroke-width="1.2"/>
      <text x="64" y="68" text-anchor="middle" font-size="10.2" font-weight="800" fill="#FDE68A">CF₂Cl₂ (CFC)</text>
      <path d="M64,80 L64,98 L72,102 L60,108 L108,118" fill="none" stroke="#FBBF24" stroke-width="2" marker-end="url(#gArrA)"/>
      <text x="38" y="103" font-size="9.2" font-weight="800" fill="#FDE68A">UV (hν)</text>

      <!-- Main cycle loop -->
      <path d="M150,104 A72,50 0 0,1 278,104" fill="none" stroke="#FB7185" stroke-width="3" marker-end="url(#gArrR)"/>
      <path d="M278,142 A72,50 0 0,1 150,142" fill="none" stroke="#34D399" stroke-width="3" marker-end="url(#gArrG)"/>

      <!-- Top reaction: + O3 -> O2 -->
      <text x="214" y="62" text-anchor="middle" font-size="10.2" font-weight="800" fill="#FECDD3">+ O₃  →  O₂ ↑</text>
      <g transform="translate(152,50)">
        <circle cx="0" cy="8" r="5" fill="url(#gBallO3)"/><circle cx="7" cy="4" r="5" fill="url(#gBallO3)"/><circle cx="14" cy="8" r="5" fill="url(#gBallO3)"/>
      </g>
      <!-- Bottom reaction: + O. -> O2 -->
      <text x="214" y="191" text-anchor="middle" font-size="10.2" font-weight="800" fill="#A7F3D0">+ O•  →  O₂ ↑ (tái sinh Cl•)</text>

      <!-- Left radical: Cl. -->
      <circle cx="136" cy="123" r="24" fill="url(#gBallCl)" stroke="#A7F3D0" stroke-width="1.8" filter="url(#gDs)"/>
      <text x="136" y="128" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">Cl•</text>

      <!-- Right radical: ClO. -->
      <circle cx="292" cy="123" r="24" fill="url(#gBallRed)" stroke="#FECDD3" stroke-width="1.8" filter="url(#gDs)"/>
      <text x="292" y="128" text-anchor="middle" font-size="12.5" font-weight="800" fill="#FFFFFF">ClO•</text>

      <!-- Center badge -->
      <rect x="169" y="102" width="90" height="42" rx="10" fill="rgba(15,23,42,0.72)" stroke="#38BDF8" stroke-width="1.4"/>
      <text x="214" y="119" text-anchor="middle" font-size="9.6" font-weight="800" fill="#FDE68A">1 Cl• phá tới</text>
      <text x="214" y="135" text-anchor="middle" font-size="11.2" font-weight="800" fill="#38BDF8">100.000 O₃</text>

      <!-- Net reaction -->
      <rect x="86" y="200" width="256" height="19" rx="9" fill="rgba(56,189,248,0.2)" stroke="rgba(125,211,252,0.4)"/>
      <text x="214" y="213" text-anchor="middle" font-size="9.4" font-weight="700" fill="#E0F2FE">Tổng cộng: O₃ + O• → 2 O₂  (Cl• không bị mất đi)</text>

      <!-- Right: Good O3 vs Bad O3 -->
      <rect x="426" y="8" width="246" height="103" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="2" filter="url(#gDsSm)"/>
      <rect x="426" y="8" width="8" height="103" rx="4" fill="#059669"/>
      <!-- Shield icon -->
      <path d="M460,30 L476,36 L476,50 C476,60 469,67 460,71 C451,67 444,60 444,50 L444,36 Z" fill="#059669" filter="url(#gDsSm)"/>
      <text x="460" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">UV</text>
      <text x="488" y="34" font-size="12.2" font-weight="800" fill="#065F46">O₃ TỐT · Bình lưu</text>
      <text x="488" y="50" font-size="9.6" font-weight="700" fill="#047857">Độ cao 20 – 30 km (~90% O₃)</text>
      <text x="488" y="66" font-size="9.3" fill="#1E293B">• Hấp thụ 97–99% tia UV-B, UV-C</text>
      <text x="488" y="81" font-size="9.3" fill="#1E293B">• Bảo vệ ADN, sinh vật Trái Đất</text>
      <text x="488" y="96" font-size="9.1" font-weight="700" fill="#0F766E">✓ Nghị định thư Montreal (cấm CFC)</text>

      <rect x="426" y="123" width="246" height="103" rx="14" fill="#FFF1F2" stroke="#E11D48" stroke-width="2" filter="url(#gDsSm)"/>
      <rect x="426" y="123" width="8" height="103" rx="4" fill="#E11D48"/>
      <!-- Warning triangle icon -->
      <polygon points="460,145 478,179 442,179" fill="#E11D48" filter="url(#gDsSm)"/>
      <text x="460" y="174" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">!</text>
      <text x="488" y="149" font-size="12.2" font-weight="800" fill="#9F1239">O₃ XẤU · Đối lưu</text>
      <text x="488" y="165" font-size="9.6" font-weight="700" fill="#BE123C">Sát mặt đất (0 – 11 km)</text>
      <text x="488" y="181" font-size="9.3" fill="#1E293B">• Thứ cấp: NOₓ + VOCs + nắng</text>
      <text x="488" y="196" font-size="9.3" fill="#1E293B">• Gây mù quang hóa, hại phổi &amp; cây</text>
      <text x="488" y="211" font-size="9.1" font-weight="700" fill="#BE123C">✕ Cần kiểm soát khí thải xe cộ</text>
    `, '0 0 680 234', 660, 'Hình 3.1. Cơ chế xúc tác dây chuyền của gốc tự do Cl• (từ CFC) phá hủy tầng O₃ bình lưu và phân biệt O₃ tốt với O₃ xấu.'),

    /* 12. Particulate / Dust Collector Scale */
    dustScale: fig(`
      <defs>
        <linearGradient id="gDustBar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#4F46E5"/><stop offset="35%" stop-color="#0284C7"/><stop offset="70%" stop-color="#D97706"/><stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="664" height="218" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="340" y="29" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0B2545">4 thiết bị xử lý bụi theo kích thước hạt (từ bụi siêu mịn → bụi thô)</text>

      <!-- 1. ESP -->
      <rect x="20" y="42" width="152" height="128" rx="12" fill="#FFFFFF" stroke="#6366F1" stroke-width="1.8" filter="url(#gDsSm)"/>
      <rect x="20" y="42" width="152" height="24" rx="10" fill="#EEF2FF"/>
      <text x="96" y="58" text-anchor="middle" font-size="10.2" font-weight="800" fill="#3730A3">1. Tĩnh điện (ESP)</text>
      <!-- ESP casing & plates -->
      <rect x="48" y="75" width="96" height="44" rx="4" fill="#F1F5F9" stroke="#475569" stroke-width="1.6"/>
      <polygon points="48,119 144,119 112,130 80,130" fill="#CBD5E1" stroke="#475569" stroke-width="1.2"/>
      <line x1="66" y1="79" x2="66" y2="115" stroke="#1E293B" stroke-width="3"/>
      <line x1="96" y1="79" x2="96" y2="115" stroke="#1E293B" stroke-width="3"/>
      <line x1="126" y1="79" x2="126" y2="115" stroke="#1E293B" stroke-width="3"/>
      <line x1="81" y1="78" x2="81" y2="114" stroke="#E11D48" stroke-width="1.4" stroke-dasharray="2 2"/>
      <line x1="111" y1="78" x2="111" y2="114" stroke="#E11D48" stroke-width="1.4" stroke-dasharray="2 2"/>
      <circle cx="72" cy="90" r="1.8" fill="#4F46E5"/><circle cx="72" cy="102" r="1.8" fill="#4F46E5"/>
      <circle cx="102" cy="95" r="1.8" fill="#4F46E5"/><circle cx="120" cy="88" r="1.8" fill="#4F46E5"/>
      <text x="96" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#4338CA">d ≥ 0,01–0,1 µm</text>
      <text x="96" y="161" text-anchor="middle" font-size="8.4" fill="#475569">η &gt; 99% · Điện áp cao</text>

      <!-- 2. Baghouse -->
      <rect x="184" y="42" width="152" height="128" rx="12" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.8" filter="url(#gDsSm)"/>
      <rect x="184" y="42" width="152" height="24" rx="10" fill="#E0F2FE"/>
      <text x="260" y="58" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369A1">2. Lọc túi vải</text>
      <rect x="216" y="75" width="88" height="44" rx="4" fill="#F0F9FF" stroke="#475569" stroke-width="1.6"/>
      <polygon points="216,119 304,119 272,130 248,130" fill="#CBD5E1" stroke="#475569" stroke-width="1.2"/>
      <rect x="226" y="80" width="12" height="33" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
      <rect x="244" y="80" width="12" height="33" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
      <rect x="264" y="80" width="12" height="33" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
      <rect x="282" y="80" width="12" height="33" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
      <text x="260" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#0369A1">d ≥ 0,5 – 1 µm</text>
      <text x="260" y="161" text-anchor="middle" font-size="8.4" fill="#475569">η ~ 99% · Kỵ ẩm &amp; nóng</text>

      <!-- 3. Cyclone -->
      <rect x="348" y="42" width="152" height="128" rx="12" fill="#FFFFFF" stroke="#D97706" stroke-width="1.8" filter="url(#gDsSm)"/>
      <rect x="348" y="42" width="152" height="24" rx="10" fill="#FEF3C7"/>
      <text x="424" y="58" text-anchor="middle" font-size="10.2" font-weight="800" fill="#92400E">3. Cyclone (Ly tâm)</text>
      <rect x="394" y="76" width="22" height="10" fill="#FDE68A" stroke="#475569" stroke-width="1.2"/>
      <rect x="418" y="70" width="12" height="12" fill="#E2E8F0" stroke="#475569" stroke-width="1.2"/>
      <polygon points="404,76 444,76 444,96 430,130 418,130 404,96" fill="#FFFBEB" stroke="#475569" stroke-width="1.6"/>
      <path d="M408,84 C438,84 438,94 410,98 C434,102 432,110 418,116" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="424" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">d ≥ 5 – 10 µm</text>
      <text x="424" y="161" text-anchor="middle" font-size="8.4" fill="#475569">η 70–90% · Rẻ, bền nhiệt</text>

      <!-- 4. Gravity settling chamber -->
      <rect x="512" y="42" width="148" height="128" rx="12" fill="#FFFFFF" stroke="#92400E" stroke-width="1.8" filter="url(#gDsSm)"/>
      <rect x="512" y="42" width="148" height="24" rx="10" fill="#FFEDD5"/>
      <text x="586" y="58" text-anchor="middle" font-size="10.2" font-weight="800" fill="#7C2D12">4. Buồng lắng</text>
      <rect x="536" y="77" width="100" height="38" rx="3" fill="#FFF7ED" stroke="#475569" stroke-width="1.6"/>
      <line x1="586" y1="77" x2="586" y2="100" stroke="#475569" stroke-width="2"/>
      <polygon points="536,115 586,115 568,128 554,128" fill="#D6D3D1" stroke="#475569" stroke-width="1.2"/>
      <polygon points="586,115 636,115 618,128 604,128" fill="#D6D3D1" stroke="#475569" stroke-width="1.2"/>
      <circle cx="556" cy="94" r="2.8" fill="#92400E"/><circle cx="566" cy="107" r="3" fill="#78350F"/>
      <circle cx="606" cy="101" r="2.6" fill="#92400E"/><circle cx="614" cy="111" r="3" fill="#78350F"/>
      <text x="586" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#78350F">d &gt; 50 µm</text>
      <text x="586" y="161" text-anchor="middle" font-size="8.4" fill="#475569">η 40–60% · Lọc sơ cấp</text>

      <!-- Bottom logarithmic particle bar -->
      <rect x="46" y="184" width="588" height="10" rx="5" fill="url(#gDustBar)"/>
      <circle cx="60" cy="189" r="3" fill="#fff" stroke="#4F46E5" stroke-width="2"/>
      <circle cx="220" cy="189" r="4.5" fill="#fff" stroke="#0284C7" stroke-width="2"/>
      <circle cx="420" cy="189" r="6" fill="#fff" stroke="#D97706" stroke-width="2"/>
      <circle cx="612" cy="189" r="7.5" fill="#fff" stroke="#78350F" stroke-width="2"/>
      <text x="60" y="212" text-anchor="middle" font-size="9.3" font-weight="800" fill="#3730A3">0,01 µm (Khói)</text>
      <text x="220" y="212" text-anchor="middle" font-size="9.3" font-weight="800" fill="#0369A1">1 – 2,5 µm (PM₂.₅)</text>
      <text x="420" y="212" text-anchor="middle" font-size="9.3" font-weight="800" fill="#B45309">10 µm (PM₁₀)</text>
      <text x="612" y="212" text-anchor="middle" font-size="9.3" font-weight="800" fill="#78350F">&gt; 50 µm (Bụi thô)</text>
    `, '0 0 680 234', 660, 'Hình 3.2. So sánh dải kích thước hạt bụi, cấu tạo nguyên lý và hiệu suất của 4 thiết bị thu gom bụi công nghiệp.'),

    /* 13. Soil Colloid CEC + NH4+ Retention vs NO3- Leaching */
    soilColloid: fig(`
      <defs>
        <linearGradient id="gClayGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#D97706"/><stop offset="55%" stop-color="#92400E"/><stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
        <linearGradient id="gSubSoil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FEF3C7"/><stop offset="100%" stop-color="#FDE68A"/>
        </linearGradient>
        <linearGradient id="gAqGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0369A1"/>
        </linearGradient>
      </defs>
      <!-- Left: Clay-humus micelle & K+ displacement -->
      <rect x="8" y="8" width="346" height="220" rx="16" fill="#FFFBEB" stroke="#FDE68A" filter="url(#gDsSm)"/>
      <text x="181" y="30" text-anchor="middle" font-size="11.6" font-weight="800" fill="#92400E">Keo sét–mùn &amp; Trao đổi cation (CEC)</text>
      <!-- Micelle stacked core -->
      <ellipse cx="168" cy="116" rx="68" ry="44" fill="url(#gClayGrad)" stroke="#451A03" stroke-width="2" filter="url(#gDs)"/>
      <line x1="112" y1="104" x2="224" y2="104" stroke="rgba(254,243,199,0.45)" stroke-width="2"/>
      <line x1="106" y1="116" x2="230" y2="116" stroke="rgba(254,243,199,0.45)" stroke-width="2"/>
      <line x1="112" y1="128" x2="224" y2="128" stroke="rgba(254,243,199,0.45)" stroke-width="2"/>
      <text x="168" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">KEO ĐẤT</text>
      <text x="168" y="128" text-anchor="middle" font-size="9.2" font-weight="700" fill="#FDE68A">Sét + Mùn (−)</text>
      <!-- Negative surface signs -->
      <g fill="#FEF08A" font-size="12" font-weight="800" text-anchor="middle">
        <text x="116" y="92">−</text><text x="168" y="82">−</text><text x="220" y="92">−</text>
        <text x="110" y="138">−</text><text x="168" y="155">−</text><text x="224" y="138">−</text>
      </g>
      <!-- Adsorbed base cations -->
      <circle cx="106" cy="70" r="14" fill="url(#gBallO)" filter="url(#gDsSm)"/><text x="106" y="74" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">Ca²⁺</text>
      <circle cx="168" cy="56" r="14" fill="url(#gBallO)" filter="url(#gDsSm)"/><text x="168" y="60" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">Mg²⁺</text>
      <circle cx="94" cy="156" r="12" fill="#0D9488" filter="url(#gDsSm)"/><text x="94" y="160" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">Na⁺</text>
      <circle cx="168" cy="176" r="12" fill="#0284C7" filter="url(#gDsSm)"/><text x="168" y="180" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">K⁺</text>
      <!-- Incoming K+ displacing H+ and Al3+ -->
      <circle cx="236" cy="70" r="12" fill="#059669" stroke="#fff" stroke-width="1.6"/><text x="236" y="74" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">K⁺</text>
      <path d="M276,56 Q262,56 248,64" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#gArrG)"/>
      <text x="308" y="59" text-anchor="middle" font-size="9.1" font-weight="800" fill="#065F46">+ KCl 1M</text>

      <path d="M240,104 L288,92" fill="none" stroke="#E11D48" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#gArrR)"/>
      <circle cx="308" cy="89" r="13" fill="url(#gBallRed)"/><text x="308" y="93" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">H⁺</text>
      <path d="M240,132 L288,144" fill="none" stroke="#E11D48" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#gArrR)"/>
      <circle cx="308" cy="147" r="14" fill="url(#gBallRed)"/><text x="308" y="151" text-anchor="middle" font-size="9.2" font-weight="800" fill="#fff">Al³⁺</text>
      <text x="308" y="120" text-anchor="middle" font-size="8.8" font-weight="800" fill="#BE123C">bị đẩy ra!</text>

      <rect x="28" y="196" width="306" height="23" rx="11" fill="#FEF2F2" stroke="#FECDD3"/>
      <text x="181" y="211" text-anchor="middle" font-size="9.4" font-weight="800" fill="#9F1239">Vì K⁺ đẩy H⁺, Al³⁺ → luôn có pH_KCl &lt; pH_H₂O</text>

      <!-- Right: Soil profile NH4+ vs NO3- -->
      <rect x="366" y="8" width="306" height="220" rx="16" fill="#F0F9FF" stroke="#BAE6FD" filter="url(#gDsSm)"/>
      <text x="519" y="30" text-anchor="middle" font-size="11.6" font-weight="800" fill="#0369A1">Vì sao NO₃⁻ rửa trôi còn NH₄⁺ được giữ?</text>
      <!-- Grass & Soil layers -->
      <rect x="382" y="54" width="274" height="12" rx="4" fill="url(#gGrass)"/>
      <rect x="382" y="66" width="274" height="58" fill="#78350F" opacity="0.88"/>
      <rect x="382" y="124" width="274" height="48" fill="url(#gSubSoil)"/>
      <rect x="382" y="172" width="274" height="44" rx="6" fill="url(#gAqGrad)"/>
      <text x="519" y="200" text-anchor="middle" font-size="10.2" font-weight="800" fill="#FFFFFF">Tầng nước ngầm (ô nhiễm NO₃⁻!)</text>
      <text x="390" y="79" font-size="8.8" font-weight="700" fill="#FDE68A">Tầng đất mặt</text>

      <!-- Left side of profile: NH4+ held -->
      <ellipse cx="452" cy="100" rx="26" ry="15" fill="#451A03" stroke="#FDE68A" stroke-width="1.2"/>
      <text x="452" y="104" text-anchor="middle" font-size="8.8" font-weight="800" fill="#FDE68A">Keo (−)</text>
      <circle cx="420" cy="92" r="14" fill="#10B981" stroke="#fff" stroke-width="1.2"/><text x="420" y="95" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">NH₄⁺</text>
      <circle cx="484" cy="92" r="14" fill="#10B981" stroke="#fff" stroke-width="1.2"/><text x="484" y="95" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">NH₄⁺</text>
      <rect x="396" y="132" width="114" height="30" rx="8" fill="#ECFDF5" stroke="#10B981"/>
      <text x="453" y="145" text-anchor="middle" font-size="9" font-weight="800" fill="#065F46">+ hút − (Giữ chặt)</text>
      <text x="453" y="157" text-anchor="middle" font-size="8.8" fill="#047857">Ít bị rửa trôi</text>

      <!-- Right side of profile: NO3- repelled & leaching -->
      <ellipse cx="566" cy="98" rx="20" ry="12" fill="#451A03" stroke="#FDE68A" stroke-width="1.2"/>
      <text x="566" y="101" text-anchor="middle" font-size="8.8" font-weight="800" fill="#FDE68A">(−)</text>
      <circle cx="615" cy="92" r="14" fill="#E11D48" stroke="#fff" stroke-width="1.2"/><text x="615" y="95" text-anchor="middle" font-size="8.4" font-weight="800" fill="#fff">NO₃⁻</text>
      <path d="M588,96 L600,94" stroke="#FDE68A" stroke-width="1.6"/>
      <text x="594" y="84" text-anchor="middle" font-size="8.8" font-weight="800" fill="#FECDD3">Đẩy!</text>
      <path d="M614,106 Q624,128 610,148 Q602,160 612,174" fill="none" stroke="#E11D48" stroke-width="2.6" stroke-dasharray="4 3" marker-end="url(#gArrR)"/>
      <text x="565" y="148" text-anchor="middle" font-size="8.9" font-weight="800" fill="#BE123C">− đẩy −</text>
      <text x="565" y="160" text-anchor="middle" font-size="8.8" fill="#9F1239">Theo nước mưa</text>
    `, '0 0 680 236', 660, 'Hình 4.1. Cơ chế trao đổi cation trên keo sét–mùn âm (giải thích pH_KCl &lt; pH_H₂O) và sự khác biệt rửa trôi giữa NH₄⁺ với NO₃⁻.'),

    /* 14. Phytoremediation Tree Illustration */
    phytoTree: fig(`
      <defs>
        <linearGradient id="gCanopy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34D399"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#064E3B"/>
        </linearGradient>
        <radialGradient id="gContam" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(225,29,72,0.38)"/><stop offset="100%" stop-color="rgba(225,29,72,0)"/>
        </radialGradient>
      </defs>
      <rect x="8" y="8" width="664" height="150" rx="16" fill="url(#gSky)" stroke="#BAE6FD"/>
      <!-- Soft sun & clouds -->
      <circle cx="598" cy="44" r="20" fill="#FDE68A" opacity="0.85"/>
      <circle cx="598" cy="44" r="14" fill="#FBBF24"/>
      <path d="M58,52 Q58,42 69,42 Q75,34 86,38 Q96,38 96,48 Q103,50 99,56 L60,56 Z" fill="#FFFFFF" opacity="0.9"/>
      <!-- Grass & Soil -->
      <rect x="8" y="148" width="664" height="14" fill="url(#gGrass)"/>
      <rect x="8" y="162" width="664" height="86" rx="0" fill="url(#gSoil)"/>
      <rect x="8" y="236" width="664" height="12" rx="6" fill="#451A03"/>
      <!-- Contaminated plume around roots -->
      <ellipse cx="340" cy="202" rx="112" ry="34" fill="url(#gContam)"/>

      <!-- Tree roots -->
      <g fill="none" stroke="#78350F" stroke-linecap="round">
        <path d="M336,160 C330,185 300,192 278,208" stroke-width="5"/>
        <path d="M344,160 C350,185 380,192 402,208" stroke-width="5"/>
        <path d="M340,160 C338,190 326,214 316,232" stroke-width="4"/>
        <path d="M342,160 C346,188 358,214 368,232" stroke-width="4"/>
        <path d="M312,188 C298,204 294,218 288,228" stroke-width="2.5"/>
        <path d="M368,188 C382,204 386,218 392,228" stroke-width="2.5"/>
      </g>
      <!-- Tree trunk -->
      <path d="M326,162 C330,132 330,114 328,96 L352,96 C350,114 350,132 354,162 Z" fill="#78350F" stroke="#451A03" stroke-width="1.4"/>
      <path d="M336,102 L316,84" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <path d="M344,102 L364,84" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <!-- Lush layered canopy -->
      <circle cx="304" cy="84" r="32" fill="url(#gCanopy)" filter="url(#gDs)"/>
      <circle cx="376" cy="84" r="32" fill="url(#gCanopy)" filter="url(#gDs)"/>
      <circle cx="340" cy="60" r="38" fill="url(#gCanopy)" filter="url(#gDs)"/>
      <circle cx="340" cy="88" r="28" fill="#10B981" opacity="0.6"/>
      <circle cx="328" cy="48" r="14" fill="#6EE7B7" opacity="0.32"/>

      <!-- Vapor plumes (Phytovolatilization) -->
      <path d="M302,48 Q294,34 302,22" fill="none" stroke="#0284C7" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#gArrB)"/>
      <path d="M322,36 Q315,24 322,14" fill="none" stroke="#0284C7" stroke-width="2.2" stroke-dasharray="3 2" marker-end="url(#gArrB)"/>

      <!-- Enzyme stars (Phytodegradation) -->
      <circle cx="364" cy="66" r="5" fill="#FDE68A" stroke="#D97706" stroke-width="1.2"/>
      <circle cx="378" cy="82" r="4" fill="#FDE68A" stroke="#D97706" stroke-width="1.2"/>

      <!-- Upward uptake arrows inside trunk -->
      <path d="M340,186 L340,108" fill="none" stroke="#FB7185" stroke-width="2.8" stroke-dasharray="5 3" marker-end="url(#gArrR)"/>
      <!-- Immobilized metal dots near roots -->
      <circle cx="292" cy="202" r="3.6" fill="#E11D48" stroke="#fff" stroke-width="1"/>
      <circle cx="324" cy="212" r="3.6" fill="#E11D48" stroke="#fff" stroke-width="1"/>
      <circle cx="358" cy="210" r="3.6" fill="#E11D48" stroke="#fff" stroke-width="1"/>
      <circle cx="386" cy="200" r="3.6" fill="#E11D48" stroke="#fff" stroke-width="1"/>

      <!-- 4 Callout cards -->
      <rect x="20" y="20" width="218" height="52" rx="11" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.8" filter="url(#gDsSm)"/>
      <text x="32" y="39" font-size="10.2" font-weight="800" fill="#0369A1">1. Bay hơi (Phytovolatilization)</text>
      <text x="32" y="54" font-size="9" fill="#334155">Chuyển Hg, Se, VOCs → khí thoát qua lá</text>
      <line x1="238" y1="42" x2="292" y2="38" stroke="#0284C7" stroke-width="1.6" stroke-dasharray="3 2"/>

      <rect x="442" y="20" width="218" height="52" rx="11" fill="#FFFFFF" stroke="#D97706" stroke-width="1.8" filter="url(#gDsSm)"/>
      <text x="454" y="39" font-size="10.2" font-weight="800" fill="#92400E">2. Phân hủy (Phytodegradation)</text>
      <text x="454" y="54" font-size="9" fill="#334155">Enzyme cây cắt chất hữu cơ → CO₂, H₂O</text>
      <line x1="442" y1="54" x2="384" y2="68" stroke="#D97706" stroke-width="1.6" stroke-dasharray="3 2"/>

      <rect x="20" y="88" width="218" height="52" rx="11" fill="#FFFFFF" stroke="#E11D48" stroke-width="1.8" filter="url(#gDsSm)"/>
      <text x="32" y="107" font-size="10.2" font-weight="800" fill="#BE123C">3. Chiết hút (Phytoextraction)</text>
      <text x="32" y="122" font-size="9" fill="#334155">Hút As, Cd, Pb lên thân lá để thu hoạch</text>
      <line x1="238" y1="118" x2="328" y2="128" stroke="#E11D48" stroke-width="1.6" stroke-dasharray="3 2"/>

      <rect x="442" y="176" width="218" height="56" rx="11" fill="#FFFFFF" stroke="#059669" stroke-width="1.8" filter="url(#gDsSm)"/>
      <text x="454" y="195" font-size="10.2" font-weight="800" fill="#065F46">4. Cố định rễ (Phytostabilization)</text>
      <text x="454" y="210" font-size="9" fill="#334155">Khóa chặt KLN quanh rễ, chặn rửa trôi</text>
      <text x="454" y="223" font-size="8.8" font-weight="700" fill="#0F766E">+ VSV vùng rễ (Rhizodegradation)</text>
      <line x1="442" y1="204" x2="394" y2="202" stroke="#059669" stroke-width="1.6" stroke-dasharray="3 2"/>

      <rect x="20" y="182" width="218" height="44" rx="10" fill="rgba(255,255,255,0.92)" stroke="#FDE68A"/>
      <text x="129" y="200" text-anchor="middle" font-size="9.4" font-weight="800" fill="#92400E">★ Cây siêu tích tụ điển hình</text>
      <text x="129" y="215" text-anchor="middle" font-size="9" fill="#1E293B">Dương xỉ Pteris vittata (As &gt; 2000 mg/kg)</text>
    `, '0 0 680 256', 660, 'Hình 4.2. Bốn cơ chế xử lý đất ô nhiễm bằng thực vật (Phytoremediation) và ví dụ cây siêu tích tụ Asen.'),

    /* 15. ADME Pipeline + Biomagnification Pyramid */
    admeBio: fig(`
      <rect x="8" y="8" width="664" height="226" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="340" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0B2545">Chu trình độc động học ADME trong cơ thể</text>

      <!-- ADME 4 steps -->
      <rect x="24" y="38" width="136" height="52" rx="11" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.8" filter="url(#gDsSm)"/>
      <circle cx="44" cy="64" r="13" fill="#0284C7"/><text x="44" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">A</text>
      <text x="64" y="59" font-size="10.2" font-weight="800" fill="#0369A1">Hấp thu</text>
      <text x="64" y="73" font-size="8.8" fill="#475569">Miệng, phổi, da</text>
      <line x1="162" y1="64" x2="184" y2="64" stroke="#0284C7" stroke-width="2.2" marker-end="url(#gArrB)"/>

      <rect x="189" y="38" width="136" height="52" rx="11" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.8" filter="url(#gDsSm)"/>
      <circle cx="209" cy="64" r="13" fill="#0D9488"/><text x="209" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">D</text>
      <text x="229" y="59" font-size="10.2" font-weight="800" fill="#0F766E">Phân bố</text>
      <text x="229" y="73" font-size="8.8" fill="#475569">Máu → gan, mỡ</text>
      <line x1="327" y1="64" x2="349" y2="64" stroke="#059669" stroke-width="2.2" marker-end="url(#gArrG)"/>

      <rect x="354" y="38" width="136" height="52" rx="11" fill="#FFFFFF" stroke="#D97706" stroke-width="1.8" filter="url(#gDsSm)"/>
      <circle cx="374" cy="64" r="13" fill="#D97706"/><text x="374" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">M</text>
      <text x="394" y="59" font-size="10.2" font-weight="800" fill="#92400E">Chuyển hóa</text>
      <text x="394" y="73" font-size="8.8" fill="#475569">Pha I &amp; II (tăng tan)</text>
      <line x1="492" y1="64" x2="514" y2="64" stroke="#D97706" stroke-width="2.2" marker-end="url(#gArrA)"/>

      <rect x="519" y="38" width="137" height="52" rx="11" fill="#FFFFFF" stroke="#059669" stroke-width="1.8" filter="url(#gDsSm)"/>
      <circle cx="539" cy="64" r="13" fill="#059669"/><text x="539" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">E</text>
      <text x="559" y="59" font-size="10.2" font-weight="800" fill="#065F46">Thải trừ</text>
      <text x="559" y="73" font-size="8.8" fill="#475569">Thận, mật, phân</text>

      <!-- Divider -->
      <line x1="24" y1="102" x2="656" y2="102" stroke="#CBD5E1" stroke-dasharray="4 3"/>

      <!-- Bottom Left: 3 Bio-terms -->
      <rect x="24" y="114" width="286" height="106" rx="12" fill="#FFFFFF" stroke="#E2E8F0" filter="url(#gDsSm)"/>
      <text x="38" y="134" font-size="10.6" font-weight="800" fill="#0B2545">Phân biệt 3 khái niệm tích tụ:</text>
      <rect x="38" y="143" width="258" height="20" rx="5" fill="#E0F2FE"/>
      <text x="45" y="156" font-size="9" fill="#0369A1"><tspan font-weight="800">BCF (Bioconcentration):</tspan> Hấp thu từ NƯỚC</text>
      <rect x="38" y="167" width="258" height="20" rx="5" fill="#FEF3C7"/>
      <text x="45" y="180" font-size="9" fill="#92400E"><tspan font-weight="800">Bioaccumulation:</tspan> Từ MỌI nguồn (nước + ăn)</text>
      <rect x="38" y="191" width="258" height="20" rx="5" fill="#FFE4E6"/>
      <text x="45" y="204" font-size="9" fill="#9F1239"><tspan font-weight="800">Biomagnification:</tspan> Tăng vọt qua chuỗi thức ăn</text>

      <!-- Bottom Right: Ecological Trophic Pyramid for CH3Hg+ -->
      <text x="488" y="124" text-anchor="middle" font-size="10.4" font-weight="800" fill="#9F1239">Khuếch đại sinh học CH₃Hg⁺ (Minamata)</text>
      <!-- 4 trapezoid tiers -->
      <polygon points="348,216 588,216 566,193 370,193" fill="#0284C7" stroke="#fff" stroke-width="1.5"/>
      <text x="468" y="208" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">Nước mặt · 1×</text>

      <polygon points="370,193 566,193 544,170 392,170" fill="#0D9488" stroke="#fff" stroke-width="1.5"/>
      <text x="468" y="185" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">Phiêu sinh &amp; Tảo · ~10²×</text>

      <polygon points="392,170 544,170 522,147 414,147" fill="#F59E0B" stroke="#fff" stroke-width="1.5"/>
      <text x="468" y="162" text-anchor="middle" font-size="9.4" font-weight="800" fill="#fff">Cá nhỏ · ~10⁴×</text>

      <polygon points="414,147 522,147 468,128" fill="#E11D48" stroke="#fff" stroke-width="1.5"/>
      <text x="468" y="143" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fff">Cá lớn</text>

      <!-- Upward intensity arrow -->
      <line x1="606" y1="212" x2="606" y2="136" stroke="#E11D48" stroke-width="2.6" marker-end="url(#gArrR)"/>
      <text x="633" y="144" text-anchor="middle" font-size="9.4" font-weight="800" fill="#BE123C">×150.000</text>
      <text x="633" y="162" text-anchor="middle" font-size="8.8" fill="#475569">Nồng độ</text>
      <text x="633" y="174" text-anchor="middle" font-size="8.8" fill="#475569">tăng dần</text>
      <text x="633" y="186" text-anchor="middle" font-size="8.8" fill="#475569">(tan mỡ,</text>
      <text x="633" y="198" text-anchor="middle" font-size="8.8" fill="#475569">khó thải)</text>
    `, '0 0 680 242', 660, 'Hình 5.1. Chu trình độc động học ADME và tháp khuếch đại sinh học (Biomagnification) của metyl thủy ngân CH₃Hg⁺.'),

    /* 16. Winkler DO Titration — 5 Illustrated Erlenmeyer Flasks */
    winklerFlow: fig(`
      <rect x="8" y="8" width="664" height="214" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="340" y="29" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0B2545">5 bước chuyển màu chuẩn độ DO theo phương pháp Winkler (cải tiến Azide)</text>

      <!-- Flask 1: White Mn(OH)2 -->
      <g transform="translate(28,58)">
        <polygon points="18,44 62,44 74,78 6,78" fill="#E2E8F0"/>
        <ellipse cx="40" cy="44" rx="22" ry="3.5" fill="#F8FAFC"/>
        <circle cx="24" cy="68" r="2.8" fill="#FFFFFF"/><circle cx="38" cy="72" r="3.2" fill="#FFFFFF"/><circle cx="52" cy="69" r="2.8" fill="#FFFFFF"/><circle cx="44" cy="64" r="2.5" fill="#FFFFFF"/>
        <path d="M31,8 L49,8 L49,26 L75,78 Q77,82 72,82 L8,82 Q3,82 5,78 L31,26 Z" fill="none" stroke="#334155" stroke-width="2.2"/>
        <path d="M33,28 L12,78 L22,78 L36,28 Z" fill="url(#gGlass)"/>
        <rect x="28" y="5" width="24" height="4" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
      </g>
      <text x="68" y="156" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0B2545">1. Tủa trắng</text>
      <text x="68" y="169" text-anchor="middle" font-size="8.8" fill="#475569">Mn(OH)₂↓</text>

      <line x1="108" y1="104" x2="146" y2="104" stroke="#0284C7" stroke-width="2" marker-end="url(#gArrB)"/>
      <text x="127" y="96" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369A1">+ O₂</text>

      <!-- Flask 2: Brown MnO(OH)2 -->
      <g transform="translate(154,58)">
        <polygon points="18,44 62,44 74,78 6,78" fill="#D97706"/>
        <polygon points="11,64 69,64 74,78 6,78" fill="#78350F"/>
        <ellipse cx="40" cy="44" rx="22" ry="3.5" fill="#F59E0B"/>
        <path d="M31,8 L49,8 L49,26 L75,78 Q77,82 72,82 L8,82 Q3,82 5,78 L31,26 Z" fill="none" stroke="#334155" stroke-width="2.2"/>
        <path d="M33,28 L12,78 L22,78 L36,28 Z" fill="url(#gGlass)"/>
        <rect x="28" y="5" width="24" height="4" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
      </g>
      <text x="194" y="156" text-anchor="middle" font-size="9.6" font-weight="800" fill="#78350F">2. Tủa nâu</text>
      <text x="194" y="169" text-anchor="middle" font-size="8.8" fill="#475569">MnO(OH)₂↓</text>

      <line x1="234" y1="104" x2="278" y2="104" stroke="#D97706" stroke-width="2" marker-end="url(#gArrA)"/>
      <text x="256" y="96" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400E">+ H₂SO₄</text>

      <!-- Flask 3: Golden yellow I2 -->
      <g transform="translate(286,58)">
        <polygon points="18,44 62,44 74,78 6,78" fill="#FBBF24"/>
        <ellipse cx="40" cy="44" rx="22" ry="3.5" fill="#FDE68A"/>
        <path d="M31,8 L49,8 L49,26 L75,78 Q77,82 72,82 L8,82 Q3,82 5,78 L31,26 Z" fill="none" stroke="#334155" stroke-width="2.2"/>
        <path d="M33,28 L12,78 L22,78 L36,28 Z" fill="url(#gGlass)"/>
        <rect x="28" y="5" width="24" height="4" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
      </g>
      <text x="326" y="156" text-anchor="middle" font-size="9.6" font-weight="800" fill="#B45309">3. Vàng nâu I₂</text>
      <text x="326" y="169" text-anchor="middle" font-size="8.8" fill="#475569">Giải phóng I₂ (I₃⁻)</text>

      <line x1="366" y1="104" x2="414" y2="104" stroke="#0284C7" stroke-width="2" marker-end="url(#gArrB)"/>
      <text x="390" y="94" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1D4ED8">+ Tinh</text>
      <text x="390" y="117" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1D4ED8">bột</text>

      <!-- Flask 4: Royal Blue starch-I2 -->
      <g transform="translate(422,58)">
        <polygon points="18,44 62,44 74,78 6,78" fill="#1D4ED8"/>
        <ellipse cx="40" cy="44" rx="22" ry="3.5" fill="#3B82F6"/>
        <path d="M31,8 L49,8 L49,26 L75,78 Q77,82 72,82 L8,82 Q3,82 5,78 L31,26 Z" fill="none" stroke="#334155" stroke-width="2.2"/>
        <path d="M33,28 L12,78 L22,78 L36,28 Z" fill="url(#gGlass)"/>
        <rect x="28" y="5" width="24" height="4" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
      </g>
      <text x="462" y="156" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1E40AF">4. Xanh tím đậm</text>
      <text x="462" y="169" text-anchor="middle" font-size="8.8" fill="#475569">Khi vàng nhạt mới nhỏ</text>

      <line x1="502" y1="104" x2="554" y2="104" stroke="#059669" stroke-width="2" marker-end="url(#gArrG)"/>
      <text x="528" y="96" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065F46">Na₂S₂O₃</text>

      <!-- Flask 5: Clear endpoint with buret drop -->
      <g transform="translate(562,58)">
        <!-- Buret tip -->
        <polygon points="36,-18 44,-18 41.5,-4 38.5,-4" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.2"/>
        <path d="M40,0 C40,0 37,4 37,5.5 A3,3 0 0,0 43,5.5 C43,4 40,0 40,0 Z" fill="#0EA5E9"/>
        <polygon points="18,44 62,44 74,78 6,78" fill="#F0F9FF"/>
        <ellipse cx="40" cy="44" rx="22" ry="3.5" fill="#E0F2FE"/>
        <path d="M31,8 L49,8 L49,26 L75,78 Q77,82 72,82 L8,82 Q3,82 5,78 L31,26 Z" fill="none" stroke="#059669" stroke-width="2.4"/>
        <path d="M33,28 L12,78 L22,78 L36,28 Z" fill="url(#gGlass)"/>
        <rect x="28" y="5" width="24" height="4" rx="2" fill="#D1FAE5" stroke="#059669" stroke-width="1.2"/>
      </g>
      <text x="602" y="156" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065F46">5. Không màu ✓</text>
      <text x="602" y="169" text-anchor="middle" font-size="8.8" fill="#475569">I₂ → 2I⁻ (dừng ngay)</text>

      <!-- Bottom formula & azide strip -->
      <text x="68" y="51" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">+ Mn²⁺, I⁻/OH⁻</text>
      <rect x="28" y="184" width="624" height="27" rx="10" fill="#EFF6FF" stroke="#BAE6FD"/>
      <text x="340" y="201" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0B2545">1 mol O₂ ≡ 4 mol S₂O₃²⁻ (hệ số 8000 mg/eq)  ·  Thêm NaN₃ (Azide) để phá nhiễu NO₂⁻</text>
    `, '0 0 680 230', 660, 'Hình 6.1. Chuỗi biến đổi màu trong chuẩn độ DO Winkler–Azide (chú ý chỉ thêm hồ tinh bột khi dung dịch đã nhạt sang vàng rơm).'),

    /* 17. DO Sensors: Clark Membrane vs Optical Optode */
    doSensors: fig(`
      <defs>
        <linearGradient id="gProbeBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#475569"/><stop offset="25%" stop-color="#94A3B8"/><stop offset="75%" stop-color="#64748B"/><stop offset="100%" stop-color="#1E293B"/>
        </linearGradient>
      </defs>
      <!-- Left: Clark Electrode -->
      <rect x="8" y="8" width="324" height="222" rx="16" fill="#F0F9FF" stroke="#BAE6FD" filter="url(#gDsSm)"/>
      <text x="170" y="29" text-anchor="middle" font-size="11.4" font-weight="800" fill="#0369A1">1. Điện cực màng Clark (Điện hóa)</text>

      <!-- Top meter -->
      <circle cx="116" cy="52" r="11" fill="#0B2545"/><text x="116" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#38BDF8">i</text>
      <line x1="116" y1="63" x2="116" y2="76" stroke="#0B2545" stroke-width="2"/>
      <!-- Probe cutaway -->
      <rect x="76" y="76" width="80" height="82" rx="6" fill="url(#gProbeBody)"/>
      <rect x="84" y="82" width="64" height="72" rx="3" fill="#E0F2FE"/>
      <!-- KCl electrolyte -->
      <text x="116" y="96" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369A1">dd KCl</text>
      <!-- Ag/AgCl anode -->
      <rect x="88" y="104" width="11" height="36" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
      <rect x="133" y="104" width="11" height="36" rx="2" fill="#CBD5E1" stroke="#334155" stroke-width="1.2"/>
      <!-- Au/Pt cathode -->
      <rect x="110" y="102" width="12" height="46" rx="2" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
      <!-- PTFE Membrane -->
      <rect x="74" y="156" width="84" height="6" rx="2" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.8"/>
      <!-- O2 diffusing -->
      <circle cx="96" cy="176" r="4" fill="#0EA5E9"/><circle cx="116" cy="180" r="4" fill="#0EA5E9"/><circle cx="136" cy="176" r="4" fill="#0EA5E9"/>
      <path d="M116,174 L116,160" stroke="#0284C7" stroke-width="1.8" marker-end="url(#gArrB)"/>
      <text x="116" y="194" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369A1">O₂ khuếch tán qua màng PTFE</text>

      <!-- Labels right of Clark -->
      <text x="168" y="60" font-size="9.2" font-weight="800" fill="#0B2545">Thế phân cực −0,6 → −0,8 V</text>
      <text x="168" y="88" font-size="9.1" font-weight="800" fill="#475569">• Anode (Ag/AgCl):</text>
      <text x="174" y="102" font-size="8.8" fill="#334155">Ag + Cl⁻ → AgCl + e⁻</text>
      <text x="168" y="124" font-size="9.1" font-weight="800" fill="#B45309">• Cathode (Au/Pt):</text>
      <text x="174" y="138" font-size="8.8" fill="#334155">O₂ + 2H₂O + 4e⁻ → 4OH⁻</text>
      <rect x="168" y="150" width="150" height="24" rx="7" fill="#FEF3C7" stroke="#F59E0B"/>
      <text x="243" y="166" text-anchor="middle" font-size="9" font-weight="800" fill="#92400E">i = k · p_O₂ (tiêu thụ O₂)</text>

      <rect x="20" y="201" width="300" height="22" rx="9" fill="#FFFFFF" stroke="#BAE6FD"/>
      <text x="170" y="216" text-anchor="middle" font-size="9" font-weight="800" fill="#0F172A">Bắt buộc khuấy mẫu · Hiệu chuẩn 0% bằng Na₂SO₃</text>

      <!-- Right: Optical Optode -->
      <rect x="348" y="8" width="324" height="222" rx="16" fill="#EEF2FF" stroke="#C7D2FE" filter="url(#gDsSm)"/>
      <text x="510" y="29" text-anchor="middle" font-size="11.4" font-weight="800" fill="#3730A3">2. Đầu dò quang Optode (Phát quang)</text>

      <!-- Probe cutaway -->
      <rect x="372" y="64" width="82" height="90" rx="6" fill="url(#gProbeBody)"/>
      <rect x="380" y="70" width="66" height="78" rx="3" fill="#0F172A"/>
      <!-- Blue LED & Red Photodiode -->
      <rect x="386" y="77" width="22" height="14" rx="3" fill="#38BDF8"/>
      <text x="397" y="87" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0B2545">LED</text>
      <rect x="418" y="77" width="22" height="14" rx="3" fill="#FB7185"/>
      <text x="429" y="87" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fff">PD</text>
      <!-- Light beams -->
      <polygon points="392,90 402,90 422,146 392,146" fill="rgba(56,189,248,0.42)"/>
      <polygon points="408,146 434,146 434,90 424,90" fill="rgba(251,113,133,0.42)"/>
      <!-- Luminescent foil -->
      <rect x="370" y="148" width="86" height="9" rx="2" fill="#E11D48" stroke="#FDA4AF" stroke-width="1.4"/>
      <text x="413" y="172" text-anchor="middle" font-size="8.8" font-weight="800" fill="#9F1239">Màng nhuộm (Ru/Pt)</text>
      <circle cx="394" cy="186" r="3.8" fill="#0284C7"/><circle cx="416" cy="188" r="3.8" fill="#0284C7"/><circle cx="434" cy="184" r="3.8" fill="#0284C7"/>

      <!-- Phase shift sine wave plot -->
      <rect x="468" y="44" width="190" height="90" rx="10" fill="#FFFFFF" stroke="#C7D2FE"/>
      <text x="563" y="59" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1E293B">Độ lệch pha φ (tan φ = 2πfτ)</text>
      <line x1="480" y1="101" x2="646" y2="101" stroke="#CBD5E1" stroke-width="1"/>
      <path d="M482,101 C496,79 514,79 528,101 C542,123 560,123 574,101 C588,79 606,79 620,101" fill="none" stroke="#0284C7" stroke-width="2.4"/>
      <path d="M498,101 C512,82 530,82 544,101 C558,120 576,120 590,101 C604,82 622,82 636,101" fill="none" stroke="#E11D48" stroke-width="2.4" stroke-dasharray="4 2"/>
      <line x1="505" y1="81" x2="521" y2="81" stroke="#0B2545" stroke-width="1.8"/>
      <line x1="505" y1="78" x2="505" y2="84" stroke="#0B2545" stroke-width="1.2"/>
      <line x1="521" y1="78" x2="521" y2="84" stroke="#0B2545" stroke-width="1.2"/>
      <text x="513" y="75" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0B2545">φ</text>
      <text x="526" y="128" font-size="8.6" font-weight="700" fill="#0284C7">— Kích thích</text>
      <text x="590" y="128" font-size="8.6" font-weight="700" fill="#E11D48">-- Phát xạ</text>

      <rect x="468" y="144" width="190" height="44" rx="9" fill="#ECFDF5" stroke="#10B981"/>
      <text x="563" y="161" text-anchor="middle" font-size="9.2" font-weight="800" fill="#065F46">O₂↑ → Tắt huỳnh quang → τ↓, φ↓</text>
      <text x="563" y="176" text-anchor="middle" font-size="8.8" fill="#047857">Định luật Stern–Volmer</text>

      <rect x="360" y="201" width="300" height="22" rx="9" fill="#FFFFFF" stroke="#C7D2FE"/>
      <text x="510" y="216" text-anchor="middle" font-size="9" font-weight="800" fill="#0F172A">✓ KHÔNG tiêu thụ O₂ · KHÔNG cần khuấy mẫu</text>
    `, '0 0 680 238', 660, 'Hình 6.2. So sánh cấu tạo mặt cắt và nguyên lý đo của điện cực màng Clark với đầu dò quang phát quang (Optode).'),

    /* 18. BOD5 Bottles: Dilution vs Manometric Respirometer */
    bodCompare: fig(`
      <defs>
        <linearGradient id="gAmberGlass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#92400E"/><stop offset="40%" stop-color="#D97706"/><stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
      </defs>
      <!-- Left: Dilution BOD bottle -->
      <rect x="8" y="8" width="324" height="202" rx="16" fill="#F0F9FF" stroke="#BAE6FD" filter="url(#gDsSm)"/>
      <text x="170" y="29" text-anchor="middle" font-size="11.4" font-weight="800" fill="#0369A1">1. Phương pháp pha loãng (300 mL)</text>
      <!-- Dark incubator box hint -->
      <rect x="26" y="42" width="112" height="148" rx="10" fill="#0F172A" stroke="#334155" stroke-dasharray="4 3"/>
      <text x="82" y="57" text-anchor="middle" font-size="8.8" font-weight="700" fill="#94A3B8">Tủ tối · 20 °C</text>
      <!-- Ground glass stopper & flared lip -->
      <polygon points="73,66 91,66 87,90 77,90" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.2"/>
      <path d="M68,78 Q82,84 96,78" fill="none" stroke="#38BDF8" stroke-width="2.5"/>
      <!-- Bottle brim-full of water -->
      <path d="M74,82 L90,82 L90,98 L108,116 L108,176 Q108,182 102,182 L62,182 Q56,182 56,176 L56,116 L74,98 Z" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2"/>
      <path d="M76,84 L88,84 L88,98 L106,116 L106,176 L58,176 L58,116 L76,98 Z" fill="#0EA5E9" opacity="0.75"/>
      <rect x="64" y="118" width="9" height="54" rx="4" fill="url(#gGlass)"/>
      <text x="82" y="148" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fff">Đầy tràn</text>
      <text x="82" y="160" text-anchor="middle" font-size="8.8" fill="#E0F2FE">0 bọt khí</text>

      <!-- Details -->
      <text x="150" y="66" font-size="9.3" font-weight="800" fill="#0B2545">• Nút nhám + viền nước kín khí</text>
      <text x="150" y="84" font-size="9.3" fill="#334155">• Đo D₁ (ngày 0) và D₂ (ngày 5)</text>
      <rect x="150" y="98" width="166" height="32" rx="8" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.4"/>
      <text x="233" y="118" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369A1">BOD₅ = (D₁ − D₂) / P</text>
      <rect x="150" y="140" width="166" height="44" rx="8" fill="#FEF3C7" stroke="#F59E0B"/>
      <text x="233" y="156" text-anchor="middle" font-size="9" font-weight="800" fill="#92400E">2 điều kiện hợp lệ (bắt buộc):</text>
      <text x="233" y="172" text-anchor="middle" font-size="9.1" font-weight="800" fill="#78350F">D₁ − D₂ ≥ 2,0 · D₂ ≥ 1,0</text>

      <!-- Right: Manometric Respirometer -->
      <rect x="348" y="8" width="324" height="202" rx="16" fill="#FFFBEB" stroke="#FDE68A" filter="url(#gDsSm)"/>
      <text x="510" y="29" text-anchor="middle" font-size="11.4" font-weight="800" fill="#92400E">2. PP Hô hấp kế (Đo áp suất ΔP)</text>

      <!-- Digital sensor head -->
      <rect x="394" y="48" width="52" height="28" rx="6" fill="#1E293B" stroke="#0F172A" stroke-width="1.5"/>
      <rect x="401" y="54" width="38" height="14" rx="2" fill="#064E3B"/>
      <text x="420" y="65" text-anchor="middle" font-size="8.8" font-weight="800" fill="#34D399">ΔP ↓</text>
      <!-- Amber bottle -->
      <path d="M408,76 L432,76 L432,94 L454,114 L454,178 Q454,184 446,184 L394,184 Q386,184 386,178 L386,114 L408,94 Z" fill="url(#gAmberGlass)" stroke="#451A03" stroke-width="2"/>
      <!-- Cutaway interior -->
      <path d="M412,78 L428,78 L428,95 L448,115 L448,178 L392,178 L392,115 L412,95 Z" fill="#FEF3C7"/>
      <!-- Hanging KOH cup -->
      <path d="M412,86 L428,86 L425,104 L415,104 Z" fill="#FFFFFF" stroke="#475569" stroke-width="1.4"/>
      <text x="420" y="98" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0F172A">KOH</text>
      <!-- Sample water inside -->
      <rect x="392" y="132" width="56" height="46" fill="#0284C7" opacity="0.82"/>
      <text x="420" y="156" text-anchor="middle" font-size="8.8" font-weight="800" fill="#fff">Mẫu</text>
      <!-- CO2 up & O2 down arrows -->
      <path d="M404,130 L414,106" stroke="#E11D48" stroke-width="1.8" marker-end="url(#gArrR)"/>
      <path d="M436,108 L436,129" stroke="#0284C7" stroke-width="1.8" marker-end="url(#gArrB)"/>
      <!-- Magnetic stir bar -->
      <rect x="410" y="169" width="20" height="5" rx="2.5" fill="#FFFFFF"/>
      <text x="420" y="198" text-anchor="middle" font-size="8.8" font-weight="700" fill="#78350F">Chai nâu + cá từ khuấy</text>

      <!-- Details -->
      <text x="472" y="68" font-size="9.2" font-weight="800" fill="#0B2545">• VSV dùng O₂ → sinh CO₂</text>
      <text x="472" y="88" font-size="9.2" font-weight="800" fill="#BE123C">• Cốc KOH hấp thụ sạch CO₂↑</text>
      <text x="472" y="108" font-size="9.2" fill="#334155">→ Áp suất khoang khí giảm (ΔP↓)</text>
      <text x="472" y="124" font-size="9.2" fill="#334155">   tỉ lệ thuận với lượng O₂ đã dùng.</text>
      <rect x="472" y="140" width="186" height="44" rx="8" fill="#ECFDF5" stroke="#10B981"/>
      <text x="565" y="156" text-anchor="middle" font-size="9.1" font-weight="800" fill="#065F46">✓ Không cần pha loãng nhiều</text>
      <text x="565" y="172" text-anchor="middle" font-size="8.9" fill="#047857">Đo trực tiếp nước thải giàu HC</text>

      <!-- Bottom shared tip -->
      <rect x="48" y="216" width="584" height="20" rx="9" fill="#EEF2FF" stroke="#C7D2FE"/>
      <text x="340" y="230" text-anchor="middle" font-size="9.1" font-weight="800" fill="#3730A3">Lưu ý: Thêm chất ức chế ATU / TCMP khi muốn chặn nitrat hóa (chỉ đo cBOD₅).</text>
    `, '0 0 680 242', 660, 'Hình 6.3. So sánh chai BOD₅ phương pháp pha loãng chuẩn (đầy tràn, kín khí) và chai hô hấp kế đo độ sụt áp suất (có cốc KOH hút CO₂).'),

    /* 19. Nitrogen Fractions Map (TN = TKN + NO3- + NO2-) */
    nitrogenMap: fig(`
      <rect x="8" y="8" width="664" height="216" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>
      <!-- Top TN bar -->
      <rect x="24" y="20" width="632" height="42" rx="12" fill="url(#gNavy)" filter="url(#gDs)"/>
      <text x="340" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">TỔNG NITƠ (TN)  =  TKN  +  NO₃⁻-N  +  NO₂⁻-N</text>
      <text x="340" y="54" text-anchor="middle" font-size="9.2" fill="#BAE6FD">Luôn quy đổi tất cả các dạng về cùng một đơn vị: mg N/L trước khi cộng!</text>

      <!-- TKN container -->
      <rect x="24" y="72" width="332" height="100" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" filter="url(#gDsSm)"/>
      <text x="190" y="92" text-anchor="middle" font-size="11.2" font-weight="800" fill="#3730A3">TKN · Tổng Nitơ Kjeldahl (dạng khử)</text>
      <text x="190" y="106" text-anchor="middle" font-size="8.8" fill="#4338CA">Phá mẫu H₂SO₄ đặc + xúc tác → NH₄⁺ → chưng cất</text>
      <!-- N_hc -->
      <rect x="36" y="114" width="148" height="48" rx="9" fill="#FFFFFF" stroke="#818CF8" stroke-width="1.4"/>
      <text x="110" y="133" text-anchor="middle" font-size="10.2" font-weight="800" fill="#312E81">N hữu cơ (N_hc)</text>
      <text x="110" y="149" text-anchor="middle" font-size="8.8" fill="#475569">Protein, acid amin, urê</text>
      <!-- NH4+ -->
      <rect x="196" y="114" width="148" height="48" rx="9" fill="#FFFFFF" stroke="#818CF8" stroke-width="1.4"/>
      <text x="270" y="133" text-anchor="middle" font-size="10.2" font-weight="800" fill="#312E81">Amoni (NH₄⁺-N)</text>
      <text x="270" y="149" text-anchor="middle" font-size="8.8" fill="#475569">Indophenol · ISE (pH&gt;11)</text>

      <!-- NO3- card -->
      <rect x="368" y="72" width="142" height="100" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2" filter="url(#gDsSm)"/>
      <text x="439" y="96" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0369A1">Nitrat</text>
      <text x="439" y="113" text-anchor="middle" font-size="12" font-weight="800" fill="#0B2545">NO₃⁻-N</text>
      <text x="439" y="134" text-anchor="middle" font-size="8.8" fill="#1E293B">UV: A₂₂₀ − 2A₂₇₅</text>
      <text x="439" y="148" text-anchor="middle" font-size="8.8" fill="#1E293B">Cột Cd khử → NO₂⁻</text>
      <text x="439" y="162" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369A1">Dễ rửa trôi, bền nhất</text>

      <!-- NO2- card -->
      <rect x="522" y="72" width="134" height="100" rx="12" fill="#CCFBF1" stroke="#0D9488" stroke-width="2" filter="url(#gDsSm)"/>
      <text x="589" y="96" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0F766E">Nitrit</text>
      <text x="589" y="113" text-anchor="middle" font-size="12" font-weight="800" fill="#0B2545">NO₂⁻-N</text>
      <text x="589" y="134" text-anchor="middle" font-size="8.8" fill="#1E293B">Griess (540 nm)</text>
      <text x="589" y="148" text-anchor="middle" font-size="8.8" fill="#1E293B">Dạng trung gian</text>
      <text x="589" y="162" text-anchor="middle" font-size="8.8" font-weight="700" fill="#BE123C">Độc cá &amp; nhiễu DO/COD</text>

      <!-- Bottom conversion factors -->
      <rect x="24" y="182" width="632" height="30" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="40" y="201" font-size="9.4" font-weight="800" fill="#0B2545">Quy đổi → N:</text>
      <rect x="122" y="187" width="128" height="20" rx="6" fill="#EEF2FF"/><text x="186" y="200" text-anchor="middle" font-size="9" font-weight="800" fill="#3730A3">NH₄⁺ × 0,7765</text>
      <rect x="260" y="187" width="128" height="20" rx="6" fill="#E0F2FE"/><text x="324" y="200" text-anchor="middle" font-size="9" font-weight="800" fill="#0369A1">NO₃⁻ × 0,2259</text>
      <rect x="398" y="187" width="124" height="20" rx="6" fill="#CCFBF1"/><text x="460" y="200" text-anchor="middle" font-size="9" font-weight="800" fill="#0F766E">NO₂⁻ × 0,3045</text>
      <rect x="532" y="187" width="114" height="20" rx="6" fill="#FEF3C7"/><text x="589" y="200" text-anchor="middle" font-size="8.8" font-weight="800" fill="#92400E">NH₄⁺-N ≤ 0,3 (A)</text>
    `, '0 0 680 232', 660, 'Hình 6.4. Bản đồ phân chia các dạng Nitơ trong nước, phương pháp phân tích chính và hệ số quy đổi khối lượng về mg N/L.'),

    /* 20. Mohr Chloride Titration pH Window */
    mohrPh: fig(`
      <defs>
        <linearGradient id="gMohrBar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#EA580C"/><stop offset="48%" stop-color="#F59E0B"/><stop offset="50%" stop-color="#10B981"/><stop offset="71%" stop-color="#059669"/><stop offset="73%" stop-color="#78350F"/><stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="664" height="218" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="340" y="29" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0B2545">Cửa sổ pH bắt buộc (7 – 10) trong chuẩn độ Clorua theo phương pháp Mohr</text>

      <!-- Continuous pH bar -->
      <rect x="44" y="42" width="592" height="16" rx="8" fill="url(#gMohrBar)" stroke="#CBD5E1"/>
      <line x1="340" y1="36" x2="340" y2="64" stroke="#0B2545" stroke-width="2.4"/>
      <line x1="466" y1="36" x2="466" y2="64" stroke="#0B2545" stroke-width="2.4"/>
      <text x="52" y="74" font-size="8.8" font-weight="700" fill="#C2410C">pH 0</text>
      <text x="340" y="75" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065F46">pH 7</text>
      <text x="466" y="75" text-anchor="middle" font-size="9.6" font-weight="800" fill="#065F46">pH 10</text>
      <text x="628" y="74" text-anchor="end" font-size="8.8" font-weight="700" fill="#451A03">pH 14</text>

      <!-- Beaker 1: pH < 7 -->
      <rect x="24" y="86" width="198" height="106" rx="12" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.8" filter="url(#gDsSm)"/>
      <g transform="translate(38,108)">
        <rect x="4" y="18" width="44" height="36" rx="3" fill="#FB923C"/>
        <ellipse cx="26" cy="18" rx="22" ry="3" fill="#FDBA74"/>
        <path d="M2,4 L4,52 Q4,56 8,56 L44,56 Q48,56 48,52 L50,4" fill="none" stroke="#334155" stroke-width="2.2"/>
        <rect x="8" y="10" width="6" height="40" rx="2" fill="url(#gGlass)"/>
      </g>
      <text x="100" y="112" font-size="10.4" font-weight="800" fill="#C2410C">pH &lt; 7 (Acid)</text>
      <text x="100" y="128" font-size="8.9" fill="#334155">CrO₄²⁻ → Cr₂O₇²⁻</text>
      <text x="100" y="142" font-size="8.8" fill="#475569">Thiếu CrO₄²⁻ → tủa</text>
      <text x="100" y="154" font-size="8.8" fill="#475569">Ag₂CrO₄ chậm xuất hiện</text>
      <rect x="100" y="164" width="108" height="19" rx="6" fill="#FEE2E2"/>
      <text x="154" y="177" text-anchor="middle" font-size="9" font-weight="800" fill="#BE123C">Sai số DƯƠNG (+)</text>

      <!-- Beaker 2: pH 7-10 Optimal -->
      <rect x="236" y="82" width="208" height="114" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2.4" filter="url(#gDs)"/>
      <g transform="translate(250,108)">
        <rect x="4" y="18" width="44" height="36" rx="3" fill="#FDE047"/>
        <rect x="4" y="42" width="44" height="12" rx="2" fill="#F1F5F9"/>
        <circle cx="16" cy="49" r="3" fill="#B91C1C"/><circle cx="28" cy="47" r="3.2" fill="#DC2626"/><circle cx="38" cy="50" r="2.8" fill="#B91C1C"/>
        <ellipse cx="26" cy="18" rx="22" ry="3" fill="#FEF08A"/>
        <path d="M2,4 L4,52 Q4,56 8,56 L44,56 Q48,56 48,52 L50,4" fill="none" stroke="#065F46" stroke-width="2.4"/>
        <rect x="8" y="10" width="6" height="40" rx="2" fill="url(#gGlass)"/>
      </g>
      <text x="312" y="110" font-size="10.8" font-weight="800" fill="#065F46">pH 7 – 10 (Tối ưu ✓)</text>
      <text x="312" y="127" font-size="8.9" fill="#1E293B">1) AgCl↓ trắng trước</text>
      <text x="312" y="142" font-size="8.9" fill="#1E293B">2) Ag₂CrO₄↓ đỏ gạch</text>
      <text x="312" y="156" font-size="8.8" fill="#047857">   báo điểm kết thúc</text>
      <rect x="312" y="166" width="118" height="20" rx="6" fill="#059669"/>
      <text x="371" y="179" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">Kết quả chính xác</text>

      <!-- Beaker 3: pH > 10 -->
      <rect x="458" y="86" width="198" height="106" rx="12" fill="#FEF2F2" stroke="#78350F" stroke-width="1.8" filter="url(#gDsSm)"/>
      <g transform="translate(472,108)">
        <rect x="4" y="18" width="44" height="36" rx="3" fill="#92400E"/>
        <rect x="4" y="40" width="44" height="14" rx="2" fill="#451A03"/>
        <ellipse cx="26" cy="18" rx="22" ry="3" fill="#B45309"/>
        <path d="M2,4 L4,52 Q4,56 8,56 L44,56 Q48,56 48,52 L50,4" fill="none" stroke="#334155" stroke-width="2.2"/>
        <rect x="8" y="10" width="6" height="40" rx="2" fill="url(#gGlass)"/>
      </g>
      <text x="534" y="112" font-size="10.4" font-weight="800" fill="#78350F">pH &gt; 10 (Kiềm)</text>
      <text x="534" y="128" font-size="8.9" fill="#334155">2Ag⁺ + 2OH⁻ → Ag₂O↓</text>
      <text x="534" y="142" font-size="8.8" fill="#475569">Tủa nâu đen, tốn thêm</text>
      <text x="534" y="154" font-size="8.8" fill="#475569">AgNO₃ &amp; che màu chỉ thị</text>
      <rect x="534" y="164" width="108" height="19" rx="6" fill="#FEE2E2"/>
      <text x="588" y="177" text-anchor="middle" font-size="9" font-weight="800" fill="#BE123C">Sai số DƯƠNG (+)</text>

      <!-- Bottom note -->
      <rect x="52" y="201" width="576" height="19" rx="9" fill="#EFF6FF" stroke="#BAE6FD"/>
      <text x="340" y="214" text-anchor="middle" font-size="9" font-weight="800" fill="#0B2545">Chỉnh pH bằng NaHCO₃ / NaOH hoặc H₂SO₄ loãng (không dùng HCl!) · Dải đo: 5 – 150 mg Cl⁻/L</text>
    `, '0 0 680 234', 660, 'Hình 6.5. Ảnh hưởng của pH đến chuẩn độ Mohr: cả pH &lt; 7 lẫn pH &gt; 10 đều gây sai số dương (tính Cl⁻ cao hơn thực tế).'),

    /* 21. COD Closed Reflux & Titration Flow */
    codFlow: fig(`
      <defs>
        <linearGradient id="gCodTube" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F97316"/><stop offset="55%" stop-color="#EAB308"/><stop offset="100%" stop-color="#059669"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="664" height="214" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>
      <text x="340" y="29" text-anchor="middle" font-size="11.8" font-weight="800" fill="#0B2545">Quy trình 4 bước xác định COD (Phương pháp Dichromat — Hồi lưu kín)</text>

      <!-- Step 1: Masking -->
      <rect x="20" y="42" width="144" height="134" rx="12" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.8" filter="url(#gDsSm)"/>
      <text x="92" y="60" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0369A1">1. Thêm thuốc thử</text>
      <rect x="34" y="70" width="116" height="22" rx="6" fill="#FEE2E2"/><text x="92" y="85" text-anchor="middle" font-size="8.9" font-weight="800" fill="#9F1239">HgSO₄ (10:1 che Cl⁻)</text>
      <rect x="34" y="98" width="116" height="22" rx="6" fill="#FEF3C7"/><text x="92" y="113" text-anchor="middle" font-size="8.9" font-weight="800" fill="#92400E">Ag₂SO₄ (xúc tác oxh)</text>
      <rect x="34" y="126" width="116" height="22" rx="6" fill="#CCFBF1"/><text x="92" y="141" text-anchor="middle" font-size="8.9" font-weight="800" fill="#0F766E">Sulfamic (che NO₂⁻)</text>
      <text x="92" y="166" text-anchor="middle" font-size="8.8" fill="#475569">+ K₂Cr₂O₇ dư / H₂SO₄</text>

      <line x1="166" y1="109" x2="180" y2="109" stroke="#EA580C" stroke-width="2" marker-end="url(#gArrA)"/>

      <!-- Step 2: Reflux block -->
      <rect x="184" y="42" width="144" height="134" rx="12" fill="#FFFFFF" stroke="#EA580C" stroke-width="1.8" filter="url(#gDsSm)"/>
      <text x="256" y="60" text-anchor="middle" font-size="9.8" font-weight="800" fill="#C2410C">2. Phá mẫu kín</text>
      <!-- Heating block -->
      <rect x="218" y="110" width="76" height="32" rx="5" fill="#1E293B" stroke="#0F172A"/>
      <text x="256" y="130" text-anchor="middle" font-size="8.8" font-weight="800" fill="#FDBA74">150 °C · 2h</text>
      <!-- COD Vial -->
      <rect x="247" y="74" width="18" height="44" rx="4" fill="url(#gCodTube)" stroke="#334155" stroke-width="1.5"/>
      <rect x="245" y="68" width="22" height="7" rx="2" fill="#0284C7"/>
      <text x="256" y="156" text-anchor="middle" font-size="8.9" font-weight="800" fill="#EA580C">Cr₂O₇²⁻ (cam) → Cr³⁺</text>
      <text x="256" y="168" text-anchor="middle" font-size="8.8" fill="#059669">(xanh lục · oxh ~95–100%)</text>

      <line x1="330" y1="109" x2="344" y2="109" stroke="#059669" stroke-width="2" marker-end="url(#gArrG)"/>

      <!-- Step 3: Titration with FAS -->
      <rect x="348" y="42" width="144" height="134" rx="12" fill="#FFFFFF" stroke="#059669" stroke-width="1.8" filter="url(#gDsSm)"/>
      <text x="420" y="60" text-anchor="middle" font-size="9.8" font-weight="800" fill="#065F46">3. Chuẩn Cr₂O₇²⁻ dư</text>
      <!-- Mini flask transition -->
      <polygon points="402,110 438,110 448,136 392,136" fill="#10B981"/>
      <polygon points="420,110 438,110 448,136 420,136" fill="#B45309"/>
      <path d="M412,82 L428,82 L428,96 L448,136 Q449,139 445,139 L395,139 Q391,139 392,136 L412,96 Z" fill="none" stroke="#334155" stroke-width="2"/>
      <path d="M420,70 C420,70 417,74 417,75.5 A3,3 0 0,0 423,75.5 Z" fill="#0284C7"/>
      <text x="420" y="155" text-anchor="middle" font-size="8.9" font-weight="800" fill="#0F172A">FAS (Fe²⁺) + Ferroin</text>
      <text x="420" y="168" text-anchor="middle" font-size="8.8" fill="#92400E">Xanh lục → Đỏ nâu</text>

      <line x1="494" y1="109" x2="508" y2="109" stroke="#0284C7" stroke-width="2" marker-end="url(#gArrB)"/>

      <!-- Step 4: Calculation -->
      <rect x="512" y="42" width="148" height="134" rx="12" fill="url(#gNavy)" filter="url(#gDs)"/>
      <text x="586" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="#7DD3FC">4. Tính kết quả</text>
      <text x="586" y="92" text-anchor="middle" font-size="10.2" font-weight="800" fill="#FFFFFF">(V_t − V_m) · M · 8000</text>
      <line x1="528" y1="99" x2="644" y2="99" stroke="#7DD3FC" stroke-width="1.6"/>
      <text x="586" y="114" text-anchor="middle" font-size="10.2" font-weight="800" fill="#FFFFFF">V_mẫu</text>
      <rect x="524" y="128" width="124" height="36" rx="8" fill="rgba(255,255,255,0.12)"/>
      <text x="586" y="143" text-anchor="middle" font-size="8.8" font-weight="700" fill="#FDE68A">1 Cr₂O₇²⁻ ≡ 1,5 O₂</text>
      <text x="586" y="157" text-anchor="middle" font-size="8.8" fill="#E2E8F0">(Đơn vị: mg O₂/L)</text>

      <!-- Bottom reference strip -->
      <rect x="20" y="186" width="640" height="26" rx="10" fill="#FEF3C7" stroke="#F59E0B"/>
      <text x="340" y="203" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350F">Chuẩn KHP: 425 mg/L ≈ 500 mg O₂/L  ·  1 mg Cl⁻ không che gây sai dương +0,226 mg COD/L  ·  Thu gom rác độc Hg/Cr</text>
    `, '0 0 680 230', 660, 'Hình 6.6. Quy trình phân tích COD dichromat (chuẩn độ ngược bằng FAS) cùng vai trò của 3 thuốc thử phụ và chuẩn kiểm tra KHP.'),

    /* 22. Phosphorus Fractions Map (TP) */
    phosphorusMap: fig(`
      <defs>
        <linearGradient id="gMoBlue" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1E3A8A"/><stop offset="55%" stop-color="#1D4ED8"/><stop offset="100%" stop-color="#0284C7"/>
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="664" height="218" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>
      <!-- Header -->
      <rect x="24" y="20" width="632" height="42" rx="12" fill="url(#gNavy)" filter="url(#gDs)"/>
      <text x="236" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">TỔNG PHOTPHO (TP · mg P/L)</text>
      <rect x="424" y="28" width="218" height="26" rx="8" fill="rgba(56,189,248,0.22)" stroke="#7DD3FC" stroke-width="1"/>
      <text x="533" y="45" text-anchor="middle" font-size="9.1" font-weight="800" fill="#E0F2FE">Lọc 0,45 µm: Hòa tan ↔ Lơ lửng</text>

      <!-- 3 fraction cards -->
      <rect x="24" y="72" width="198" height="92" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2" filter="url(#gDsSm)"/>
      <text x="123" y="92" text-anchor="middle" font-size="10.8" font-weight="800" fill="#065F46">1. P phản ứng (Ortho-P)</text>
      <text x="123" y="108" text-anchor="middle" font-size="9.2" font-weight="700" fill="#047857">PO₄³⁻, HPO₄²⁻, H₂PO₄⁻</text>
      <rect x="38" y="117" width="170" height="20" rx="6" fill="#FFFFFF" stroke="#6EE7B7"/>
      <text x="123" y="130" text-anchor="middle" font-size="8.9" font-weight="800" fill="#065F46">Không cần phá mẫu</text>
      <text x="123" y="153" text-anchor="middle" font-size="8.8" fill="#334155">Tảo/cây hấp thu trực tiếp</text>

      <rect x="241" y="72" width="198" height="92" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2" filter="url(#gDsSm)"/>
      <text x="340" y="92" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0369A1">2. P thủy phân axit</text>
      <text x="340" y="108" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0284C7">Polyphotphat (chất tẩy rửa)</text>
      <rect x="255" y="117" width="170" height="20" rx="6" fill="#FFFFFF" stroke="#7DD3FC"/>
      <text x="340" y="130" text-anchor="middle" font-size="8.9" font-weight="800" fill="#0369A1">Đun sôi nhẹ + H₂SO₄/HNO₃</text>
      <text x="340" y="153" text-anchor="middle" font-size="8.8" fill="#334155">Thủy phân → PO₄³⁻</text>

      <rect x="458" y="72" width="198" height="92" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" filter="url(#gDsSm)"/>
      <text x="557" y="92" text-anchor="middle" font-size="10.8" font-weight="800" fill="#3730A3">3. P hữu cơ (Organic-P)</text>
      <text x="557" y="108" text-anchor="middle" font-size="9.2" font-weight="700" fill="#4338CA">ATP, ADN, phospholipid</text>
      <rect x="472" y="117" width="170" height="20" rx="6" fill="#FFFFFF" stroke="#A5B4FC"/>
      <text x="557" y="130" text-anchor="middle" font-size="8.8" font-weight="800" fill="#3730A3">Persulfat → HNO₃–H₂SO₄ → HClO₄</text>
      <text x="557" y="153" text-anchor="middle" font-size="8.8" fill="#334155">Phá mẫu oxy hóa mạnh → PO₄³⁻</text>

      <!-- Converging arrows -->
      <line x1="123" y1="164" x2="123" y2="177" stroke="#1D4ED8" stroke-width="2" marker-end="url(#gArrB)"/>
      <line x1="340" y1="164" x2="340" y2="177" stroke="#1D4ED8" stroke-width="2" marker-end="url(#gArrB)"/>
      <line x1="557" y1="164" x2="557" y2="177" stroke="#1D4ED8" stroke-width="2" marker-end="url(#gArrB)"/>

      <!-- Bottom Molybdenum Blue bar -->
      <rect x="24" y="180" width="632" height="36" rx="11" fill="url(#gMoBlue)" filter="url(#gDsSm)"/>
      <text x="260" y="196" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">Định lượng chung: Phức Xanh Molypden (Acid ascorbic + xt Sb)</text>
      <text x="260" y="210" text-anchor="middle" font-size="8.9" fill="#BAE6FD">Đo quang tại λ = 880 nm · Dải chuẩn 0,01 – 6 mg P/L · Nhiễu AsO₄³⁻ (dương giả)</text>
      <rect x="498" y="186" width="146" height="24" rx="7" fill="#FFFFFF"/>
      <text x="571" y="202" text-anchor="middle" font-size="9.6" font-weight="800" fill="#1E3A8A">P = 0,3261 × PO₄³⁻</text>
    `, '0 0 680 234', 660, 'Hình 6.7. Phân loại 3 dạng Photpho theo mức độ phá mẫu (tăng dần từ trái sang phải) và phép đo quang xanh molypden 880 nm.')
  };
})();
