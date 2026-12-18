window.LAB_DEFINITIONS = [
  { id: 'carbonate', label: '1. Hệ Carbonat (α vs pH)' },
  { id: 'do', label: '2. DO bão hòa C*(t, S, P)' },
  { id: 'bod', label: '3. Động học BOD & Nhiệt độ' },
  { id: 'titration', label: '4. Chuẩn độ Winkler & Mohr' },
  { id: 'redox', label: '5. Thang Redox & pE–pH' },
  { id: 'toxic', label: '6. Liều–Đáp ứng & Rủi ro' },
  { id: 'atmo-soil', label: '7. Khí quyển & 4 pha Đất' }
];

window.renderLab = function (labId, container) {
  if (labId === 'carbonate') return renderCarbonateLab(container);
  if (labId === 'do') return renderDOLab(container);
  if (labId === 'bod') return renderBODLab(container);
  if (labId === 'titration') return renderTitrationLab(container);
  if (labId === 'redox') return renderRedoxLab(container);
  if (labId === 'toxic') return renderToxicLab(container);
  if (labId === 'atmo-soil') return renderAtmoSoilLab(container);
};

function fmtVN(n, d = 2) {
  return Number(n).toFixed(d).replace('.', ',');
}

/* 1. CARBONATE SPECIATION LAB */
function renderCarbonateLab(el) {
  el.innerHTML = `
    <div class="lab-card">
      <h3>Biểu đồ phân bố hệ Carbonat (CO<sub>2</sub>* – HCO<sub>3</sub><sup>−</sup> – CO<sub>3</sub><sup>2−</sup>) ở 25 °C</h3>
      <p class="muted">pK<sub>1</sub> = 6,35 · pK<sub>2</sub> = 10,33. Kéo thanh trượt pH hoặc bấm các mốc môi trường nước tự nhiên.</p>
      <div class="lab-grid">
        <div class="lab-controls">
          <div class="slider-group">
            <label>Giá trị pH <span id="carbPhVal">7,50</span></label>
            <input id="carbPh" type="range" min="1" max="13.5" step="0.05" value="7.5" />
            <div class="preset-row">
              <button class="preset-btn" data-ph="4.2">Mưa acid (4,2)</button>
              <button class="preset-btn" data-ph="5.6">Mưa sạch (5,6)</button>
              <button class="preset-btn" data-ph="6.35">pK₁ (6,35)</button>
              <button class="preset-btn" data-ph="7.5">Nước sông (7,5)</button>
              <button class="preset-btn" data-ph="8.2">Nước biển (8,2)</button>
              <button class="preset-btn" data-ph="10.33">pK₂ (10,33)</button>
            </div>
          </div>
          <div class="lab-readout" id="carbReadout"></div>
          <div class="callout callout-deep" style="margin:0;font-size:0.84rem;" id="carbNote"></div>
        </div>
        <div class="lab-chart-wrap" id="carbSvgWrap"></div>
      </div>
    </div>`;

  const K1 = Math.pow(10, -6.35);
  const K2 = Math.pow(10, -10.33);
  const alphas = (ph) => {
    const h = Math.pow(10, -ph);
    const D = h * h + K1 * h + K1 * K2;
    return [h * h / D, K1 * h / D, K1 * K2 / D];
  };

  // Prebuild static paths
  const W = 560, H = 310, ml = 48, mr = 20, mt = 20, mb = 40;
  const pw = W - ml - mr, phH = H - mt - mb;
  const xOf = (ph) => ml + (ph / 14) * pw;
  const yOf = (a) => mt + (1 - a) * phH;

  let p0 = '', p1 = '', p2 = '';
  for (let i = 0; i <= 140; i++) {
    const ph = i * 0.1;
    const [a0, a1, a2] = alphas(ph);
    const cmd = i === 0 ? 'M' : 'L';
    p0 += `${cmd}${xOf(ph).toFixed(1)},${yOf(a0).toFixed(1)} `;
    p1 += `${cmd}${xOf(ph).toFixed(1)},${yOf(a1).toFixed(1)} `;
    p2 += `${cmd}${xOf(ph).toFixed(1)},${yOf(a2).toFixed(1)} `;
  }

  let ticks = '';
  for (let ph = 0; ph <= 14; ph += 2) {
    ticks += `<line x1="${xOf(ph)}" y1="${mt}" x2="${xOf(ph)}" y2="${mt + phH}" stroke="#E2E8F0"/>`;
    ticks += `<text x="${xOf(ph)}" y="${H - 16}" text-anchor="middle" font-size="11" fill="#64748B">${ph}</text>`;
  }
  for (let a = 0; a <= 1; a += 0.25) {
    ticks += `<line x1="${ml}" y1="${yOf(a)}" x2="${ml + pw}" y2="${yOf(a)}" stroke="#E2E8F0"/>`;
    ticks += `<text x="${ml - 8}" y="${yOf(a) + 4}" text-anchor="end" font-size="11" fill="#64748B">${Math.round(a * 100)}%</text>`;
  }

  el.querySelector('#carbSvgWrap').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}">
      <rect x="${xOf(7)}" y="${mt}" width="${xOf(9) - xOf(7)}" height="${phH}" fill="rgba(14,165,233,0.08)"/>
      <text x="${xOf(8)}" y="${mt + 14}" text-anchor="middle" font-size="10" fill="#0369A1" font-weight="700">Nước ngọt</text>
      ${ticks}
      <line x1="${xOf(6.35)}" y1="${mt}" x2="${xOf(6.35)}" y2="${mt + phH}" stroke="#94A3B8" stroke-dasharray="4 3"/>
      <text x="${xOf(6.35)}" y="${mt - 5}" text-anchor="middle" font-size="10" fill="#475569" font-weight="700">pK₁=6,35</text>
      <line x1="${xOf(10.33)}" y1="${mt}" x2="${xOf(10.33)}" y2="${mt + phH}" stroke="#94A3B8" stroke-dasharray="4 3"/>
      <text x="${xOf(10.33)}" y="${mt - 5}" text-anchor="middle" font-size="10" fill="#475569" font-weight="700">pK₂=10,33</text>
      <path d="${p0}" fill="none" stroke="#E11D48" stroke-width="2.8"/>
      <path d="${p1}" fill="none" stroke="#0284C7" stroke-width="2.8"/>
      <path d="${p2}" fill="none" stroke="#059669" stroke-width="2.8"/>
      <text x="${xOf(2.4)}" y="${yOf(0.88)}" font-size="12" font-weight="700" fill="#E11D48">α₀: H₂CO₃*</text>
      <text x="${xOf(8.3)}" y="${yOf(0.82)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0284C7">α₁: HCO₃⁻</text>
      <text x="${xOf(12.2)}" y="${yOf(0.88)}" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">α₂: CO₃²⁻</text>
      <line id="carbCursor" x1="0" y1="${mt}" x2="0" y2="${mt + phH}" stroke="#0B2545" stroke-width="1.8"/>
      <circle id="carbDot0" r="5" fill="#E11D48" stroke="#fff" stroke-width="1.5"/>
      <circle id="carbDot1" r="5" fill="#0284C7" stroke="#fff" stroke-width="1.5"/>
      <circle id="carbDot2" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>
      <text x="${ml + pw / 2}" y="${H - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2545">pH</text>
    </svg>`;

  const slider = el.querySelector('#carbPh');
  const update = () => {
    const ph = parseFloat(slider.value);
    const [a0, a1, a2] = alphas(ph);
    el.querySelector('#carbPhVal').textContent = fmtVN(ph, 2);
    const cx = xOf(ph);
    el.querySelector('#carbCursor').setAttribute('x1', cx);
    el.querySelector('#carbCursor').setAttribute('x2', cx);
    el.querySelector('#carbDot0').setAttribute('cx', cx);
    el.querySelector('#carbDot0').setAttribute('cy', yOf(a0));
    el.querySelector('#carbDot1').setAttribute('cx', cx);
    el.querySelector('#carbDot1').setAttribute('cy', yOf(a1));
    el.querySelector('#carbDot2').setAttribute('cx', cx);
    el.querySelector('#carbDot2').setAttribute('cy', yOf(a2));

    el.querySelector('#carbReadout').innerHTML = `
      <div class="lab-readout-row"><span style="color:#E11D48;font-weight:700">α₀ (H₂CO₃* / CO₂)</span><strong>${fmtVN(a0 * 100, 1)}%</strong></div>
      <div class="lab-readout-row"><span style="color:#0284C7;font-weight:700">α₁ (HCO₃⁻)</span><strong>${fmtVN(a1 * 100, 1)}%</strong></div>
      <div class="lab-readout-row"><span style="color:#059669;font-weight:700">α₂ (CO₃²⁻)</span><strong>${fmtVN(a2 * 100, 1)}%</strong></div>`;

    let msg = '';
    if (ph < 4.5) msg = '<strong>Miền acid mạnh (pH &lt; 4,5):</strong> Hầu như toàn bộ DIC tồn tại dạng CO₂/H₂CO₃*. Đây chính là điểm kết thúc chuẩn độ độ kiềm tổng (m-Alk, methyl cam).';
    else if (Math.abs(ph - 6.35) < 0.12) msg = '<strong>Tại pH = pK₁ = 6,35:</strong> [H₂CO₃*] = [HCO₃⁻] = 50%. Khả năng đệm cực đại quanh vùng pH này!';
    else if (ph >= 6.8 && ph <= 9.0) msg = '<strong>Miền nước tự nhiên (pH 7–9):</strong> Ion HCO₃⁻ chiếm ưu thế áp đảo (như nước sông, nước biển 8,2). Tại pH 8,3 là điểm đổi màu phenolphtalein (p-Alk).';
    else if (Math.abs(ph - 10.33) < 0.12) msg = '<strong>Tại pH = pK₂ = 10,33:</strong> [HCO₃⁻] = [CO₃²⁻] = 50%.';
    else if (ph > 12) msg = '<strong>Miền kiềm mạnh (pH &gt; 12):</strong> Gần như 100% ở dạng ion CO₃²⁻.';
    else if (ph < 6.35) msg = 'H₂CO₃* chiếm ưu thế hơn HCO₃⁻; khi chuẩn độ về pH này, HCO₃⁻ đang chuyển dần thành H₂CO₃*.';
    else if (ph < 10.33) msg = 'HCO₃⁻ vẫn chiếm ưu thế nhưng CO₃²⁻ tăng nhanh (hồ tảo nở hoa buổi trưa có thể đạt pH &gt; 9).';
    else msg = 'CO₃²⁻ đã vượt lên chiếm ưu thế so với HCO₃⁻.';
    el.querySelector('#carbNote').innerHTML = msg;
  };
  slider.addEventListener('input', update);
  el.querySelectorAll('.preset-btn').forEach(b => b.addEventListener('click', () => { slider.value = b.dataset.ph; update(); }));
  update();
}

/* 2. DO SATURATION LAB */
function doBensonKrause(tC, S, PmmHg) {
  const T = tC + 273.15;
  const lnC0 = -139.34411 + 1.575701e5 / T - 6.642308e7 / (T * T) + 1.243800e10 / Math.pow(T, 3) - 8.621949e11 / Math.pow(T, 4);
  const C0 = Math.exp(lnC0);
  const Fs = Math.exp(-S * (0.017674 - 10.754 / T + 2140.7 / (T * T)));
  const u = Math.exp(11.8571 - 3840.70 / T - 216961 / (T * T)); // atm
  const Patm = PmmHg / 760;
  const theta = 0.000975 - 1.426e-5 * tC + 6.436e-8 * tC * tC;
  const Fp = ((Patm - u) * (1 - theta * Patm)) / ((1 - u) * (1 - theta));
  return { C: C0 * Fs * Fp, C0, Fs, Fp, pw: u * 760 };
}

function renderDOLab(el) {
  el.innerHTML = `
    <div class="lab-card">
      <h3>Mô phỏng Nồng độ Oxy bão hòa C*(t, S, P) — Benson–Krause (USGS)</h3>
      <p class="muted">So sánh đường cong nước ngọt chuẩn (S = 0‰, 760 mmHg) với điều kiện bạn chọn. Lưu ý VD2: ở 20 °C, S = 35‰ → <strong>7,40 mg/L</strong>.</p>
      <div class="lab-grid">
        <div class="lab-controls">
          <div class="slider-group">
            <label>Nhiệt độ t <span id="doTVal">20 °C</span></label>
            <input id="doT" type="range" min="0" max="40" step="0.5" value="20" />
          </div>
          <div class="slider-group">
            <label>Độ mặn S <span id="doSVal">35 ‰</span></label>
            <input id="doS" type="range" min="0" max="40" step="1" value="35" />
          </div>
          <div class="slider-group">
            <label>Áp suất khí quyển P <span id="doPVal">760 mmHg</span></label>
            <input id="doP" type="range" min="600" max="780" step="2" value="760" />
          </div>
          <div class="preset-row">
            <button class="preset-btn" data-t="20" data-s="0" data-p="760">Chuẩn 20 °C</button>
            <button class="preset-btn" data-t="20" data-s="0" data-p="750">VD1 (750 mmHg)</button>
            <button class="preset-btn" data-t="20" data-s="35" data-p="760">VD2 (Biển 35‰)</button>
            <button class="preset-btn" data-t="15" data-s="0" data-p="640">Vùng núi (1500m)</button>
          </div>
          <div class="lab-readout" id="doReadout"></div>
        </div>
        <div class="lab-chart-wrap" id="doSvgWrap"></div>
      </div>
    </div>`;

  const W = 560, H = 310, ml = 50, mr = 20, mt = 20, mb = 40;
  const pw = W - ml - mr, ph = H - mt - mb;
  const xOf = (t) => ml + (t / 40) * pw;
  const yOf = (c) => mt + (1 - c / 16) * ph;

  let refPath = '';
  for (let t = 0; t <= 40; t++) {
    refPath += `${t === 0 ? 'M' : 'L'}${xOf(t).toFixed(1)},${yOf(doBensonKrause(t, 0, 760).C).toFixed(1)} `;
  }
  let grid = '';
  for (let t = 0; t <= 40; t += 5) {
    grid += `<line x1="${xOf(t)}" y1="${mt}" x2="${xOf(t)}" y2="${mt + ph}" stroke="#E2E8F0"/>`;
    grid += `<text x="${xOf(t)}" y="${H - 16}" text-anchor="middle" font-size="11" fill="#64748B">${t}°</text>`;
  }
  for (let c = 0; c <= 16; c += 2) {
    grid += `<line x1="${ml}" y1="${yOf(c)}" x2="${ml + pw}" y2="${yOf(c)}" stroke="#E2E8F0"/>`;
    grid += `<text x="${ml - 8}" y="${yOf(c) + 4}" text-anchor="end" font-size="11" fill="#64748B">${c}</text>`;
  }

  el.querySelector('#doSvgWrap').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}">
      ${grid}
      <path d="${refPath}" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="${xOf(29)}" y="${yOf(9.2)}" font-size="11" fill="#64748B">Nước ngọt (0‰, 760)</text>
      <path id="doCurPath" fill="none" stroke="#0284C7" stroke-width="3"/>
      <line id="doVx" stroke="#0B2545" stroke-dasharray="3 3" stroke-width="1.2"/>
      <line id="doHy" stroke="#0B2545" stroke-dasharray="3 3" stroke-width="1.2"/>
      <circle id="doDot" r="6" fill="#0284C7" stroke="#fff" stroke-width="2"/>
      <text id="doDotLbl" font-size="12" font-weight="800" fill="#0B2545"></text>
      <text x="${ml + pw / 2}" y="${H - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2545">Nhiệt độ t (°C)</text>
      <text x="14" y="${mt + ph / 2}" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2545" transform="rotate(-90 14 ${mt + ph / 2})">C* (mg/L)</text>
    </svg>`;

  const sT = el.querySelector('#doT'), sS = el.querySelector('#doS'), sP = el.querySelector('#doP');
  const update = () => {
    const t = parseFloat(sT.value), S = parseFloat(sS.value), P = parseFloat(sP.value);
    el.querySelector('#doTVal').textContent = `${fmtVN(t, 1)} °C`;
    el.querySelector('#doSVal').textContent = `${S} ‰`;
    el.querySelector('#doPVal').textContent = `${P} mmHg`;
    let p = '';
    for (let ti = 0; ti <= 40; ti++) {
      p += `${ti === 0 ? 'M' : 'L'}${xOf(ti).toFixed(1)},${yOf(doBensonKrause(ti, S, P).C).toFixed(1)} `;
    }
    el.querySelector('#doCurPath').setAttribute('d', p);
    const r = doBensonKrause(t, S, P);
    const cx = xOf(t), cy = yOf(r.C);
    el.querySelector('#doDot').setAttribute('cx', cx);
    el.querySelector('#doDot').setAttribute('cy', cy);
    el.querySelector('#doVx').setAttribute('x1', cx); el.querySelector('#doVx').setAttribute('x2', cx);
    el.querySelector('#doVx').setAttribute('y1', cy); el.querySelector('#doVx').setAttribute('y2', mt + ph);
    el.querySelector('#doHy').setAttribute('x1', ml); el.querySelector('#doHy').setAttribute('x2', cx);
    el.querySelector('#doHy').setAttribute('y1', cy); el.querySelector('#doHy').setAttribute('y2', cy);
    const lbl = el.querySelector('#doDotLbl');
    lbl.setAttribute('x', t > 30 ? cx - 68 : cx + 10);
    lbl.setAttribute('y', cy - 8);
    lbl.textContent = `${fmtVN(r.C, 2)} mg/L`;

    const redPct = (1 - r.C / r.C0) * 100;
    el.querySelector('#doReadout').innerHTML = `
      <div class="lab-readout-row"><span>C* kết quả (mg/L)</span><strong style="color:#0284C7;font-size:1.05rem">${fmtVN(r.C, 2)} mg/L</strong></div>
      <div class="lab-readout-row"><span>Nước ngọt (0‰, 760) cùng t</span><strong>${fmtVN(r.C0, 2)} mg/L</strong></div>
      <div class="lab-readout-row"><span>Hệ số độ mặn F<sub>S</sub></span><strong>${fmtVN(r.Fs, 4)}</strong></div>
      <div class="lab-readout-row"><span>Áp suất hơi bão hòa p<sub>w</sub></span><strong>${fmtVN(r.pw, 1)} mmHg</strong></div>
      <div class="lab-readout-row"><span>So với nước ngọt chuẩn</span><strong>${redPct >= 0 ? 'Giảm ' + fmtVN(redPct, 1) : 'Tăng ' + fmtVN(-redPct, 1)}%</strong></div>`;
  };
  [sT, sS, sP].forEach(s => s.addEventListener('input', update));
  el.querySelectorAll('.preset-btn').forEach(b => b.addEventListener('click', () => {
    sT.value = b.dataset.t; sS.value = b.dataset.s; sP.value = b.dataset.p; update();
  }));
  update();
}

/* 3. BOD KINETICS LAB */
function renderBODLab(el) {
  el.innerHTML = `
    <div class="lab-card">
      <h3>Mô phỏng Động học bậc 1 của BOD &amp; Sai lệch khi ủ sai nhiệt độ</h3>
      <p class="muted">BOD<sub>t</sub> = L<sub>0</sub>(1 − e<sup>−k<sub>T</sub>t</sup>) và k<sub>T</sub> = k<sub>20</sub>·1,047<sup>T−20</sup>. Lưu ý L<sub>0</sub> không đổi theo nhiệt độ — chỉ tốc độ k thay đổi!</p>
      <div class="lab-grid">
        <div class="lab-controls">
          <div class="slider-group">
            <label>BOD cuối cùng L₀ <span id="bodL0Val">219,5 mg/L</span></label>
            <input id="bodL0" type="range" min="100" max="400" step="0.5" value="219.5" />
          </div>
          <div class="slider-group">
            <label>Hằng số k₂₀ (cơ số e) <span id="bodKVal">0,23 ngày⁻¹</span></label>
            <input id="bodK" type="range" min="0.10" max="0.50" step="0.01" value="0.23" />
          </div>
          <div class="slider-group">
            <label>Nhiệt độ ủ T <span id="bodTVal">25 °C</span></label>
            <input id="bodT" type="range" min="10" max="35" step="1" value="25" />
          </div>
          <div class="preset-row">
            <button class="preset-btn" data-t="15">VD11 (15 °C)</button>
            <button class="preset-btn" data-t="20">Chuẩn (20 °C)</button>
            <button class="preset-btn" data-t="25">VD11 (25 °C)</button>
            <button class="preset-btn" data-t="30">Mùa hè (30 °C)</button>
          </div>
          <div class="lab-readout" id="bodReadout"></div>
        </div>
        <div class="lab-chart-wrap" id="bodSvgWrap"></div>
      </div>
    </div>`;

  const W = 560, H = 310, ml = 52, mr = 20, mt = 20, mb = 40;
  const pw = W - ml - mr, ph = H - mt - mb;
  const xOf = (d) => ml + (d / 25) * pw;

  const sL = el.querySelector('#bodL0'), sK = el.querySelector('#bodK'), sT = el.querySelector('#bodT');
  const update = () => {
    const L0 = parseFloat(sL.value), k20 = parseFloat(sK.value), T = parseFloat(sT.value);
    const kT = k20 * Math.pow(1.047, T - 20);
    const yMax = Math.ceil(L0 / 50) * 50 + 20;
    const yOf = (v) => mt + (1 - v / yMax) * ph;

    el.querySelector('#bodL0Val').textContent = `${fmtVN(L0, 1)} mg/L`;
    el.querySelector('#bodKVal').textContent = `${fmtVN(k20, 2)} ngày⁻¹`;
    el.querySelector('#bodTVal').textContent = `${T} °C`;

    let p20 = '', pT = '', pLt = '';
    for (let d = 0; d <= 25; d += 0.5) {
      const cmd = d === 0 ? 'M' : 'L';
      p20 += `${cmd}${xOf(d).toFixed(1)},${yOf(L0 * (1 - Math.exp(-k20 * d))).toFixed(1)} `;
      pT += `${cmd}${xOf(d).toFixed(1)},${yOf(L0 * (1 - Math.exp(-kT * d))).toFixed(1)} `;
      pLt += `${cmd}${xOf(d).toFixed(1)},${yOf(L0 * Math.exp(-k20 * d)).toFixed(1)} `;
    }
    let grid = '';
    for (let d = 0; d <= 25; d += 5) {
      grid += `<line x1="${xOf(d)}" y1="${mt}" x2="${xOf(d)}" y2="${mt + ph}" stroke="#E2E8F0"/>`;
      grid += `<text x="${xOf(d)}" y="${H - 16}" text-anchor="middle" font-size="11" fill="#64748B">${d}d</text>`;
    }
    for (let v = 0; v <= yMax; v += 50) {
      grid += `<line x1="${ml}" y1="${yOf(v)}" x2="${ml + pw}" y2="${yOf(v)}" stroke="#E2E8F0"/>`;
      grid += `<text x="${ml - 8}" y="${yOf(v) + 4}" text-anchor="end" font-size="11" fill="#64748B">${v}</text>`;
    }

    const b5_20 = L0 * (1 - Math.exp(-k20 * 5));
    const b5_T = L0 * (1 - Math.exp(-kT * 5));
    const b20_20 = L0 * (1 - Math.exp(-k20 * 20));
    const diffPct = ((b5_T - b5_20) / b5_20) * 100;

    el.querySelector('#bodSvgWrap').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}">
        ${grid}
        <line x1="${ml}" y1="${yOf(L0)}" x2="${ml + pw}" y2="${yOf(L0)}" stroke="#0B2545" stroke-dasharray="4 4"/>
        <text x="${ml + pw - 4}" y="${yOf(L0) - 5}" text-anchor="end" font-size="11" font-weight="700" fill="#0B2545">L₀ = ${fmtVN(L0, 1)} mg/L</text>
        <line x1="${xOf(5)}" y1="${mt}" x2="${xOf(5)}" y2="${mt + ph}" stroke="#CBD5E1" stroke-width="1.5"/>
        <path d="${pLt}" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="3 3"/>
        <path d="${p20}" fill="none" stroke="#0284C7" stroke-width="2.6"/>
        <path d="${pT}" fill="none" stroke="#E11D48" stroke-width="2.8"/>
        <circle cx="${xOf(5)}" cy="${yOf(b5_20)}" r="5" fill="#0284C7" stroke="#fff" stroke-width="1.5"/>
        <circle cx="${xOf(5)}" cy="${yOf(b5_T)}" r="5.5" fill="#E11D48" stroke="#fff" stroke-width="1.5"/>
        <text x="${xOf(15)}" y="${yOf(L0 * 0.28)}" font-size="10.5" fill="#64748B">L_t còn lại (20 °C)</text>
        <text x="${xOf(11)}" y="${H - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="#0B2545">Thời gian ủ t (ngày)</text>
        <rect x="${ml + 8}" y="${mt + ph - 52}" width="175" height="44" rx="6" fill="rgba(255,255,255,0.92)" stroke="#E2E8F0"/>
        <line x1="${ml + 16}" y1="${mt + ph - 36}" x2="${ml + 36}" y2="${mt + ph - 36}" stroke="#0284C7" stroke-width="2.8"/>
        <text x="${ml + 42}" y="${mt + ph - 32}" font-size="11" fill="#0F172A">BOD chuẩn (20 °C)</text>
        <line x1="${ml + 16}" y1="${mt + ph - 18}" x2="${ml + 36}" y2="${mt + ph - 18}" stroke="#E11D48" stroke-width="2.8"/>
        <text x="${ml + 42}" y="${mt + ph - 14}" font-size="11" fill="#0F172A">BOD tại ${T} °C</text>
      </svg>`;

    el.querySelector('#bodReadout').innerHTML = `
      <div class="lab-readout-row"><span>k<sub>T</sub> tại ${T} °C</span><strong>${fmtVN(kT, 4)} ngày⁻¹</strong></div>
      <div class="lab-readout-row"><span style="color:#0284C7;font-weight:700">BOD₅ chuẩn (20 °C)</span><strong>${fmtVN(b5_20, 1)} mg/L (${fmtVN(b5_20 / L0 * 100, 1)}% L₀)</strong></div>
      <div class="lab-readout-row"><span style="color:#E11D48;font-weight:700">BOD₅ tại ${T} °C</span><strong>${fmtVN(b5_T, 1)} mg/L</strong></div>
      <div class="lab-readout-row"><span>Sai lệch do nhiệt độ</span><strong>${diffPct >= 0 ? '+' : ''}${fmtVN(diffPct, 1)}%</strong></div>
      <div class="lab-readout-row"><span>BOD₂₀ chuẩn (20 °C)</span><strong>${fmtVN(b20_20, 1)} mg/L (${fmtVN(b20_20 / L0 * 100, 1)}% L₀)</strong></div>`;
  };
  [sL, sK, sT].forEach(s => s.addEventListener('input', update));
  el.querySelectorAll('.preset-btn').forEach(b => b.addEventListener('click', () => { sT.value = b.dataset.t; update(); }));
  update();
}

/* 4. REDOX LADDER & pE-pH LAB */
function renderRedoxLab(el) {
  const steps = [
    {
      name: '1. Oxy hóa hiếu khí (O₂)', pe: '+13,7 → +7,0', env: 'Sông, hồ mặt thoáng giàu O₂', color: '#0284C7',
      rxn: '{CH₂O} + O₂ → CO₂ + H₂O',
      desc: 'Cho năng lượng cao nhất. Vi sinh vật hiếu khí luôn tiêu thụ O₂ trước tiên. Khi O₂ cạn, pE bắt đầu sụt xuống bậc 2.'
    },
    {
      name: '2. Khử Nitrat (NO₃⁻)', pe: '+7,0 → +4,0', env: 'Vùng thiếu khí (anoxic), nước thải xử lý nitơ', color: '#0D9488',
      rxn: '4NO₃⁻ + 5{CH₂O} + 4H⁺ → 2N₂↑ + 5CO₂ + 7H₂O',
      desc: 'Biến nitrat thành khí N₂ bay lên khí quyển — cơ sở khử nitơ sinh học trong trạm xử lý nước thải.'
    },
    {
      name: '3. Khử Mn(IV) & Fe(III)', pe: '+4,0 → −1,0', env: 'Nước ngầm sâu, lớp mặt bùn đáy', color: '#D97706',
      rxn: '4Fe³⁺ + {CH₂O} + H₂O → 4Fe²⁺ + CO₂ + 4H⁺',
      desc: 'Chuyển oxit/hydroxit sắt bất động thành <strong>Fe²⁺ hòa tan</strong> — nguyên nhân chính làm nước giếng khoan bị nhiễm sắt (khi bơm lên gặp O₂ hóa vàng đục Fe(OH)₃↓).'
    },
    {
      name: '4. Khử Sulfat (SO₄²⁻)', pe: '−2,0 → −4,0', env: 'Bùn đáy kỵ khí, nước thải giàu sulfat', color: '#7C3AED',
      rxn: 'SO₄²⁻ + 2{CH₂O} + 2H⁺ → H₂S↑ + 2CO₂ + 2H₂O',
      desc: 'Do vi khuẩn <em>Desulfovibrio</em> thực hiện. Sinh khí <strong>H₂S mùi trứng thối</strong> và kết tủa FeS màu đen (làm bùn sông ô nhiễm có màu đen kịt!).'
    },
    {
      name: '5. Lên men Mêtan (Methanogenesis)', pe: '&lt; −4,0', env: 'Kỵ khí tuyệt đối, hầm biogas, đáy đầm lầy', color: '#E11D48',
      rxn: '2{CH₂O} → CH₄↑ + CO₂↑',
      desc: 'Bậc năng lượng thấp nhất — tự oxy hóa khử chất hữu cơ sinh khí CH₄ (khí nhà kính mạnh, cũng là nguồn khí sinh học biogas).'
    }
  ];

  // Simple pE-pH stability SVG
  const W = 400, H = 310, ml = 46, mr = 18, mt = 18, mb = 36;
  const pw = W - ml - mr, ph = H - mt - mb;
  const xOf = (p) => ml + (p / 14) * pw;
  const yOf = (pe) => mt + ((22 - pe) / 38) * ph; // pE from -16 to +22

  el.innerHTML = `
    <div class="lab-card">
      <h3>Thang Oxy hóa – Khử (Redox Ladder) &amp; Miền bền của nước (pE–pH, 25 °C)</h3>
      <p class="muted">Bấm vào từng bậc bên trái để xem phản ứng và vị trí tương ứng tại pH = 7 trên giản đồ pE–pH bên phải.</p>
      <div class="two-col-grid" style="margin-top:14px;">
        <div>
          <div id="redoxBtns">${steps.map((s, i) => `
            <div class="redox-step ${i === 0 ? 'active' : ''}" data-idx="${i}" style="border-left:4px solid ${s.color}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong style="color:#0B2545;font-size:0.9rem">${s.name}</strong>
                <span class="tag tag-slate">pE ≈ ${s.pe}</span>
              </div>
              <div style="font-size:0.8rem;color:#64748B;margin-top:2px">${s.env}</div>
            </div>`).join('')}</div>
          <div class="callout callout-deep" id="redoxDetail" style="margin-top:10px"></div>
        </div>
        <div class="lab-chart-wrap">
          <svg viewBox="0 0 ${W} ${H}">
            <polygon points="${xOf(0)},${yOf(20.68)} ${xOf(14)},${yOf(6.68)} ${xOf(14)},${yOf(-14)} ${xOf(0)},${yOf(0)}" fill="rgba(14,165,233,0.12)" stroke="none"/>
            <line x1="${xOf(7)}" y1="${yOf(13.68)}" x2="${xOf(7)}" y2="${yOf(-7)}" stroke="#94A3B8" stroke-dasharray="3 3"/>
            <line x1="${xOf(0)}" y1="${yOf(20.68)}" x2="${xOf(14)}" y2="${yOf(6.68)}" stroke="#0284C7" stroke-width="2.5"/>
            <text x="${xOf(7.2)}" y="${yOf(14.5)}" font-size="10.5" font-weight="700" fill="#0369A1" transform="rotate(16 ${xOf(7.2)} ${yOf(14.5)})">pE = 20,68 − pH (sinh O₂)</text>
            <line x1="${xOf(0)}" y1="${yOf(0)}" x2="${xOf(14)}" y2="${yOf(-14)}" stroke="#E11D48" stroke-width="2.5"/>
            <text x="${xOf(4.6)}" y="${yOf(-6.8)}" font-size="10.5" font-weight="700" fill="#BE123C" transform="rotate(16 ${xOf(4.6)} ${yOf(-6.8)})">pE = −pH (sinh H₂)</text>
            <line x1="${ml}" y1="${yOf(0)}" x2="${ml + pw}" y2="${yOf(0)}" stroke="#CBD5E1"/>
            <line x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt + ph}" stroke="#64748B"/>
            <line x1="${ml}" y1="${mt + ph}" x2="${ml + pw}" y2="${mt + ph}" stroke="#64748B"/>
            ${[0, 4, 7, 10, 14].map(p => `<text x="${xOf(p)}" y="${H - 16}" text-anchor="middle" font-size="10.5" fill="#64748B">${p}</text>`).join('')}
            ${[-14, -7, 0, 7, 14, 20].map(pe => `<text x="${ml - 6}" y="${yOf(pe) + 4}" text-anchor="end" font-size="10.5" fill="#64748B">${pe}</text>`).join('')}
            <text x="${xOf(3.2)}" y="${yOf(10)}" font-size="10.5" font-weight="700" fill="#0284C7">HIẾU KHÍ</text>
            <text x="${xOf(10.8)}" y="${yOf(-4)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#E11D48">KỴ KHÍ</text>
            <circle id="redoxMarker" cx="${xOf(7)}" cy="${yOf(11)}" r="7" fill="#0284C7" stroke="#fff" stroke-width="2.5"/>
            <text x="${ml + pw / 2}" y="${H - 2}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B2545">pH (chấm minh họa tại pH = 7)</text>
            <text x="14" y="${mt + ph / 2}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B2545" transform="rotate(-90 14 ${mt + ph / 2})">pE</text>
          </svg>
        </div>
      </div>
    </div>`;

  const peCenters = [10.5, 5.5, 1.2, -3.0, -5.2];
  const show = (i) => {
    const s = steps[i];
    el.querySelectorAll('.redox-step').forEach((n, idx) => n.classList.toggle('active', idx === i));
    el.querySelector('#redoxDetail').innerHTML = `
      <div class="callout-title">${s.name}</div>
      <div class="rxn" style="margin:6px 0">${s.rxn}</div>
      <p style="margin:0">${s.desc}</p>`;
    const m = el.querySelector('#redoxMarker');
    m.setAttribute('cy', yOf(peCenters[i]));
    m.setAttribute('fill', s.color);
  };
  el.querySelectorAll('.redox-step').forEach(n => n.addEventListener('click', () => show(parseInt(n.dataset.idx, 10))));
  show(0);
}

/* 5. ATMOSPHERE & SOIL PHASES */
function renderAtmoSoilLab(el) {
  el.innerHTML = `
    <div class="two-col-grid">
      <div class="lab-card">
        <h3>Mặt cắt nhiệt độ 5 tầng Khí quyển (Chương 3)</h3>
        <p class="muted">Nhớ nhịp đổi chiều: <strong>Giảm → Tăng → Giảm → Tăng</strong> theo độ cao.</p>
        <div class="lab-chart-wrap" style="margin-top:10px">
          <svg viewBox="0 0 380 300">
            <rect x="44" y="12" width="318" height="44" fill="#EEF2FF"/>
            <rect x="44" y="56" width="318" height="60" fill="#FFE4E6"/>
            <rect x="44" y="116" width="318" height="58" fill="#E0F2FE"/>
            <rect x="44" y="174" width="318" height="58" fill="#FEF3C7"/>
            <rect x="44" y="232" width="318" height="42" fill="#D1FAE5"/>
            <rect x="44" y="196" width="318" height="16" fill="rgba(2,132,199,0.22)"/>
            <text x="355" y="208" text-anchor="end" font-size="9.5" font-weight="700" fill="#0369A1">Tầng Ozone (20–30 km)</text>
            <!-- Temperature profile -->
            <polyline points="230,274 140,232 205,174 96,116 320,56" fill="none" stroke="#E11D48" stroke-width="3" stroke-linejoin="round"/>
            <text x="50" y="38" font-size="11" font-weight="700" fill="#3730A3">5. Ngoại quyển (&gt;500 km · H, He)</text>
            <text x="50" y="90" font-size="11" font-weight="700" fill="#9F1239">4. Nhiệt / Điện li (85–500 km · ↗ 500–1200°C)</text>
            <text x="50" y="148" font-size="11" font-weight="700" fill="#0369A1">3. Trung lưu (50–85 km · ↘ −92°C)</text>
            <text x="50" y="191" font-size="11" font-weight="700" fill="#92400E">2. Bình lưu (12–50 km · ↗ −2°C)</text>
            <text x="50" y="257" font-size="11" font-weight="700" fill="#065F46">1. Đối lưu (0–11 km · ↘ −56°C · HO•)</text>
            <text x="40" y="274" text-anchor="end" font-size="9.5" fill="#64748B">0</text>
            <text x="40" y="232" text-anchor="end" font-size="9.5" fill="#64748B">12</text>
            <text x="40" y="174" text-anchor="end" font-size="9.5" fill="#64748B">50</text>
            <text x="40" y="116" text-anchor="end" font-size="9.5" fill="#64748B">85</text>
            <text x="40" y="56" text-anchor="end" font-size="9.5" fill="#64748B">500</text>
            <text x="200" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#0B2545">Nhiệt độ tăng dần sang phải →</text>
          </svg>
        </div>
      </div>

      <div class="lab-card">
        <h3>Cấu trúc 4 pha của Đất (Chương 4)</h3>
        <p class="muted">Tỷ lệ thể tích lý tưởng: <strong>50% pha rắn</strong> (45% khoáng + 5% mùn) và <strong>50% khe rỗng</strong> (25% lỏng + 25% khí).</p>
        <div style="display:flex;align-items:center;justify-content:center;gap:20px;flex-wrap:wrap;margin-top:16px;">
          <svg viewBox="0 0 180 180" width="175" height="175">
            <!-- Donut chart using stroke-dasharray, r=65, C=408.4 -->
            <circle cx="90" cy="90" r="65" fill="none" stroke="#D97706" stroke-width="28" stroke-dasharray="183.8 408.4" transform="rotate(-90 90 90)"/>
            <circle cx="90" cy="90" r="65" fill="none" stroke="#78350F" stroke-width="28" stroke-dasharray="20.4 408.4" stroke-dashoffset="-183.8" transform="rotate(-90 90 90)"/>
            <circle cx="90" cy="90" r="65" fill="none" stroke="#0284C7" stroke-width="28" stroke-dasharray="102.1 408.4" stroke-dashoffset="-204.2" transform="rotate(-90 90 90)"/>
            <circle cx="90" cy="90" r="65" fill="none" stroke="#94A3B8" stroke-width="28" stroke-dasharray="102.1 408.4" stroke-dashoffset="-306.3" transform="rotate(-90 90 90)"/>
            <text x="90" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="#0B2545">4 PHA</text>
            <text x="90" y="102" text-anchor="middle" font-size="10.5" fill="#64748B">Thể tích</text>
          </svg>
          <div style="font-size:0.86rem;flex:1;min-width:170px;">
            <p><span style="display:inline-block;width:11px;height:11px;background:#D97706;border-radius:3px;margin-right:6px"></span><strong>45% Khoáng vô cơ:</strong> Cát, bụi, sét (Kaolinite 1:1, Montmorillonite 2:1).</p>
            <p><span style="display:inline-block;width:11px;height:11px;background:#78350F;border-radius:3px;margin-right:6px"></span><strong>5% Mùn hữu cơ:</strong> Fulvic, Humic, Humin (giàu −COOH, −OH).</p>
            <p><span style="display:inline-block;width:11px;height:11px;background:#0284C7;border-radius:3px;margin-right:6px"></span><strong>25% Pha lỏng:</strong> Dung dịch đất hòa tan ion dinh dưỡng.</p>
            <p><span style="display:inline-block;width:11px;height:11px;background:#94A3B8;border-radius:3px;margin-right:6px"></span><strong>25% Pha khí:</strong> CO₂ cao gấp <strong>10–100 lần</strong> khí quyển!</p>
          </div>
        </div>
        <div class="callout callout-trap" style="margin-top:12px;font-size:0.84rem;">
          <strong>Ảnh hưởng pH đất đến KLN:</strong> pH &lt; 5 → H⁺/Al³⁺ đẩy KLN ra dung dịch (<strong>độc tăng</strong>); pH &gt; 6,5 → kết tủa M(OH)<sub>n</sub>↓ / MCO<sub>3</sub>↓ (<strong>độc giảm</strong>).
        </div>
      </div>
    </div>`;
}

/* 6. WINKLER & MOHR LIVE COLOR TITRATION LAB */
function renderTitrationLab(el) {
  el.innerHTML = `
    <div class="two-col-grid">
      <div class="lab-card">
        <h3>Chuẩn độ DO Winkler (V<sub>s</sub> = 200 mL, N = 0,025 N)</h3>
        <p class="muted">Mẫu giả lập có <strong>DO thực = 7,57 mg/L</strong> (như VD3). Kéo thể tích Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> từ buret để quan sát màu bình tam giác đổi theo từng bước!</p>
        <div class="lab-controls" style="margin-top:12px">
          <div class="slider-group">
            <label>Thể tích Na₂S₂O₃ nhỏ vào <span id="wkVolVal">0,00 mL</span></label>
            <input id="wkVol" type="range" min="0" max="10" step="0.05" value="0" />
          </div>
          <label class="check-pill" style="margin:0"><input type="checkbox" id="wkStarch"/> Thêm 1–2 mL hồ tinh bột (nên thêm khi vàng rơm nhạt ~6 mL!)</label>
        </div>
        <div style="display:flex;align-items:center;gap:18px;margin-top:14px;flex-wrap:wrap;">
          <svg viewBox="0 0 140 155" width="126" height="140">
            <rect x="64" y="4" width="12" height="36" rx="2" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
            <polygon id="wkLiquid" points="48,78 92,78 122,138 18,138" fill="#CA8A04"/>
            <path d="M54,44 L86,44 L86,62 L124,136 A10,10 0 0 1 115,148 L25,148 A10,10 0 0 1 16,136 L54,62 Z" fill="none" stroke="#334155" stroke-width="3"/>
          </svg>
          <div style="flex:1;min-width:170px;" id="wkStatus"></div>
        </div>
      </div>

      <div class="lab-card">
        <h3>Cửa sổ pH &amp; Chuẩn độ Clorua Mohr</h3>
        <p class="muted">Mẫu 100 mL chứa 40 mg Cl<sup>−</sup>/L (AgNO<sub>3</sub> 0,0141 N, điểm cuối thực ≈ 8,20 mL). Thử thay đổi <strong>pH mẫu</strong> và thể tích AgNO<sub>3</sub>!</p>
        <div class="lab-controls" style="margin-top:12px">
          <div class="slider-group">
            <label>pH dung dịch mẫu <span id="mhPhVal">8,0</span></label>
            <input id="mhPh" type="range" min="3" max="12.5" step="0.5" value="8" />
          </div>
          <div class="slider-group">
            <label>Thể tích AgNO₃ nhỏ vào <span id="mhVolVal">4,00 mL</span></label>
            <input id="mhVol" type="range" min="0" max="12" step="0.1" value="4" />
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:18px;margin-top:14px;flex-wrap:wrap;">
          <svg viewBox="0 0 140 155" width="126" height="140">
            <rect x="64" y="4" width="12" height="36" rx="2" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
            <polygon id="mhLiquid" points="48,78 92,78 122,138 18,138" fill="#FEF08A"/>
            <ellipse id="mhPpt" cx="70" cy="140" rx="40" ry="5" fill="#FFFFFF"/>
            <path d="M54,44 L86,44 L86,62 L124,136 A10,10 0 0 1 115,148 L25,148 A10,10 0 0 1 16,136 L54,62 Z" fill="none" stroke="#334155" stroke-width="3"/>
          </svg>
          <div style="flex:1;min-width:170px;" id="mhStatus"></div>
        </div>
      </div>
    </div>`;

  const wkV = el.querySelector('#wkVol'), wkS = el.querySelector('#wkStarch');
  const updateWk = () => {
    const v = parseFloat(wkV.value), starch = wkS.checked, ep = 7.57;
    el.querySelector('#wkVolVal').textContent = `${fmtVN(v, 2)} mL`;
    let col = '#CA8A04', msg = '', title = '';
    if (v >= ep) {
      col = '#F8FAFC'; title = '✅ Đạt điểm cuối — Trong suốt!';
      msg = `V = <strong>${fmtVN(v, 2)} mL</strong> (tương ứng DO = ${fmtVN(v, 2)} mg/L). ${v > ep + 0.15 ? '<span style="color:#E11D48">Bạn đã nhỏ quá tay (dư Na₂S₂O₃ → sai số dương)!</span>' : 'Dừng đọc buret ngay ở lần mất màu xanh đầu tiên!'}`;
    } else if (starch && v < 5.0) {
      col = '#1E1B4B'; title = '⚠️ Xanh đen — Thêm hồ tinh bột quá sớm!';
      msg = 'I<sub>2</sub> còn quá đặc dễ gắn chặt vào tinh bột tạo phức bền làm mờ điểm cuối. Hãy đợi đến màu <strong>vàng rơm nhạt (~6–6,5 mL)</strong>!';
    } else if (starch) {
      col = v > 7.1 ? '#60A5FA' : '#1D4ED8'; title = '🔵 Xanh dương (Phức I₂–hồ tinh bột)';
      msg = 'Rất chuẩn! Nhỏ chậm từng giọt Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> cho đến giọt vừa mất màu xanh.';
    } else if (v < 4.5) {
      col = '#CA8A04'; title = '🟡 Vàng nâu đậm (I₂ / I₃⁻ nhiều)';
      msg = 'Tiếp tục chuẩn độ, chưa thêm hồ tinh bột.';
    } else {
      col = '#FEF08A'; title = '💛 Vàng rơm nhạt — Thời điểm thêm hồ tinh bột!';
      msg = 'Hãy tích ô <strong>Thêm 1–2 mL hồ tinh bột</strong> để nhận biết điểm cuối sắc nét.';
    }
    el.querySelector('#wkLiquid').setAttribute('fill', col);
    el.querySelector('#wkStatus').innerHTML = `<div class="lab-readout"><strong>${title}</strong><p style="margin-top:6px;font-size:0.84rem">${msg}</p></div>`;
  };
  wkV.addEventListener('input', updateWk); wkS.addEventListener('change', updateWk); updateWk();

  const mhP = el.querySelector('#mhPh'), mhV = el.querySelector('#mhVol');
  const updateMh = () => {
    const ph = parseFloat(mhP.value), v = parseFloat(mhV.value), ep = 8.20;
    el.querySelector('#mhPhVal').textContent = fmtVN(ph, 1);
    el.querySelector('#mhVolVal').textContent = `${fmtVN(v, 2)} mL`;
    let liq = '#FEF08A', ppt = '#FFFFFF', msg = '';
    if (ph > 10) {
      liq = '#78350F'; ppt = '#451A03';
      msg = '<strong style="color:#E11D48">❌ pH &gt; 10: Kết tủa Ag₂O↓ nâu đen!</strong><br/>2Ag⁺ + 2OH⁻ → Ag₂O↓ tiêu tốn AgNO₃ và che lấp điểm cuối → <strong>sai số dương</strong>.';
    } else if (ph < 7) {
      const delay = ep + (7 - ph) * 0.75;
      liq = v >= delay ? '#EA580C' : '#FDBA74';
      ppt = v >= delay ? '#9A3412' : '#FFFFFF';
      msg = `<strong style="color:#D97706">⚠️ pH &lt; 7: CrO₄²⁻ → Cr₂O₇²⁻ (cam)!</strong><br/>Thiếu CrO₄²⁻ nên điểm cuối bị trễ sang ~${fmtVN(delay, 1)} mL (thực tế 8,2 mL) → <strong>sai số dương</strong>.`;
    } else {
      if (v < ep) {
        liq = '#FEF08A'; ppt = '#FFFFFF';
        msg = '<strong>✅ pH 7–10 (Chuẩn): Đang kết tủa AgCl↓ trắng.</strong><br/>Màu vàng là của chỉ thị K₂CrO₄.';
      } else {
        liq = '#FECACA'; ppt = '#991B1B';
        msg = `<strong style="color:#059669">🔴 Xuất hiện Ag₂CrO₄↓ nâu đỏ (Điểm cuối)!</strong><br/>Hết Cl⁻, Ag⁺ dư kết hợp CrO₄²⁻. ${v > ep + 0.3 ? 'Đã hơi dư AgNO₃!' : 'Dừng đọc A = 8,20 mL.'}`;
      }
    }
    el.querySelector('#mhLiquid').setAttribute('fill', liq);
    el.querySelector('#mhPpt').setAttribute('fill', ppt);
    el.querySelector('#mhStatus').innerHTML = `<div class="lab-readout" style="font-size:0.84rem">${msg}</div>`;
  };
  mhP.addEventListener('input', updateMh); mhV.addEventListener('input', updateMh); updateMh();
}

/* 7. DOSE-RESPONSE SIGMOID & RISK CALCULATOR LAB */
function renderToxicLab(el) {
  el.innerHTML = `
    <div class="lab-card">
      <h3>Đường cong Liều–Đáp ứng (Sigmoid) &amp; Tính nhanh Rủi ro HHRA (Chương 5)</h3>
      <p class="muted">So sánh đường cong <strong>Có ngưỡng</strong> (phi ung thư, có NOAEL) và <strong>Không ngưỡng</strong> (ung thư, qua gốc 0). Kéo thanh trượt liều LD<sub>50</sub> để thấy: <strong>đường càng lệch trái (LD<sub>50</sub> nhỏ) → chất càng độc!</strong></p>
      <div class="lab-grid">
        <div class="lab-controls">
          <div class="slider-group">
            <label>LD₅₀ chất X (mg/kg) <span id="txLdVal">50 mg/kg</span></label>
            <input id="txLd" type="range" min="10" max="150" step="5" value="50" />
          </div>
          <div class="slider-group">
            <label>Nồng độ Arsen nước uống <span id="txCVal">0,05 mg/L</span></label>
            <input id="txC" type="range" min="0.002" max="0.10" step="0.002" value="0.05" />
          </div>
          <div class="slider-group">
            <label>Cân nặng BW <span id="txBwVal">60 kg</span></label>
            <input id="txBw" type="range" min="15" max="80" step="5" value="60" />
          </div>
          <div class="lab-readout" id="txReadout"></div>
        </div>
        <div class="lab-chart-wrap" id="txSvgWrap"></div>
      </div>
    </div>`;

  const sLd = el.querySelector('#txLd'), sC = el.querySelector('#txC'), sBw = el.querySelector('#txBw');
  const update = () => {
    const ld = parseFloat(sLd.value), C = parseFloat(sC.value), bw = parseFloat(sBw.value);
    el.querySelector('#txLdVal').textContent = `${ld} mg/kg`;
    el.querySelector('#txCVal').textContent = `${fmtVN(C, 3)} mg/L`;
    el.querySelector('#txBwVal').textContent = `${bw} kg`;

    // Arsen example (IR = 2 L/d, RfD = 0.0003, SF = 1.5, lifetime)
    const IR = 2.0, rfd = 0.0003, sf = 1.5;
    const add = (C * IR) / bw;
    const hq = add / rfd;
    const cr = add * sf;

    el.querySelector('#txReadout').innerHTML = `
      <div class="lab-readout-row"><span>Liều ADD (2 L/ngày)</span><strong>${add.toExponential(2)} mg/kg·d</strong></div>
      <div class="lab-readout-row"><span>HQ = ADD / RfD (0,0003)</span><strong style="color:${hq > 1 ? '#E11D48' : '#059669'}">${fmtVN(hq, 2)} (${hq > 1 ? 'Vượt ngưỡng!' : 'An toàn ≤1'})</strong></div>
      <div class="lab-readout-row"><span>CR = LADD × SF (1,5)</span><strong style="color:${cr > 1e-4 ? '#E11D48' : '#059669'}">${cr.toExponential(2)} (${cr > 1e-4 ? '&gt; 10⁻⁴!' : 'Chấp nhận'})</strong></div>
      <div class="lab-readout-row"><span>So sánh QCVN 01-1 (0,01)</span><strong>${C > 0.01 ? 'Vượt ' + fmtVN(C / 0.01, 1) + ' lần' : 'Đạt chuẩn'}</strong></div>`;

    const W = 540, H = 280, ml = 48, mr = 20, mt = 18, mb = 38;
    const pw = W - ml - mr, ph = H - mt - mb;
    const xOf = (d) => ml + (d / 200) * pw;
    const yOf = (r) => mt + (1 - r / 100) * ph;
    const thresh = ld * 0.35;
    let pThresh = '', pNon = '';
    for (let d = 0; d <= 200; d += 2) {
      const rT = d <= thresh ? 0 : 100 / (1 + Math.exp(-(d - ld) / (ld * 0.16)));
      const rN = 100 * (1 - Math.exp(-d / (ld * 1.44)));
      const cmd = d === 0 ? 'M' : 'L';
      pThresh += `${cmd}${xOf(d).toFixed(1)},${yOf(rT).toFixed(1)} `;
      pNon += `${cmd}${xOf(d).toFixed(1)},${yOf(rN).toFixed(1)} `;
    }
    el.querySelector('#txSvgWrap').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}">
        ${[0, 25, 50, 75, 100].map(r => `<line x1="${ml}" y1="${yOf(r)}" x2="${ml + pw}" y2="${yOf(r)}" stroke="#E2E8F0"/><text x="${ml - 6}" y="${yOf(r) + 4}" text-anchor="end" font-size="10.5" fill="#64748B">${r}%</text>`).join('')}
        ${[0, 50, 100, 150, 200].map(d => `<line x1="${xOf(d)}" y1="${mt}" x2="${xOf(d)}" y2="${mt + ph}" stroke="#E2E8F0"/><text x="${xOf(d)}" y="${H - 15}" text-anchor="middle" font-size="10.5" fill="#64748B">${d}</text>`).join('')}
        <line x1="${ml}" y1="${yOf(50)}" x2="${xOf(ld)}" y2="${yOf(50)}" stroke="#94A3B8" stroke-dasharray="4 3"/>
        <line x1="${xOf(ld)}" y1="${yOf(50)}" x2="${xOf(ld)}" y2="${mt + ph}" stroke="#0284C7" stroke-dasharray="4 3"/>
        <path d="${pNon}" fill="none" stroke="#E11D48" stroke-width="2.5" stroke-dasharray="6 4"/>
        <path d="${pThresh}" fill="none" stroke="#0284C7" stroke-width="3"/>
        <circle cx="${xOf(thresh)}" cy="${yOf(0)}" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>
        <text x="${xOf(thresh)}" y="${yOf(0) - 9}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065F46">NOAEL≈${Math.round(thresh)}</text>
        <circle cx="${xOf(ld)}" cy="${yOf(50)}" r="5.5" fill="#0284C7" stroke="#fff" stroke-width="1.5"/>
        <text x="${xOf(ld) + 8}" y="${yOf(50) + 4}" font-size="10.5" font-weight="800" fill="#0369A1">LD₅₀ = ${ld}</text>
        <rect x="${ml + pw - 210}" y="${mt + ph - 50}" width="202" height="42" rx="6" fill="rgba(255,255,255,0.92)" stroke="#E2E8F0"/>
        <line x1="${ml + pw - 200}" y1="${mt + ph - 35}" x2="${ml + pw - 178}" y2="${mt + ph - 35}" stroke="#0284C7" stroke-width="3"/>
        <text x="${ml + pw - 172}" y="${mt + ph - 31}" font-size="10.5" fill="#0F172A">Có ngưỡng (phi ung thư)</text>
        <line x1="${ml + pw - 200}" y1="${mt + ph - 17}" x2="${ml + pw - 178}" y2="${mt + ph - 17}" stroke="#E11D48" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="${ml + pw - 172}" y="${mt + ph - 13}" font-size="10.5" fill="#0F172A">Không ngưỡng (ung thư)</text>
        <text x="${ml + pw / 2}" y="${H - 2}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0B2545">Liều lượng (mg/kg thể trọng)</text>
      </svg>`;
  };
  [sLd, sC, sBw].forEach(s => s.addEventListener('input', update));
  update();
}
