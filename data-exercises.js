(function () {
  const F = window.F;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const rInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const rStep = (min, max, step) => {
    const n = Math.round((max - min) / step);
    return Number((min + rInt(0, n) * step).toFixed(6));
  };
  const vn = (x, d = 2) => Number(x).toFixed(d).replace('.', ',');

  // USGS / Benson-Krause freshwater reference table matching the lecturer's textbook
  const DO_TABLE = {
    10: { C: 11.29, pw: 9.2 },
    15: { C: 10.08, pw: 12.8 },
    20: { C: 9.09, pw: 17.5 },
    25: { C: 8.26, pw: 23.8 },
    30: { C: 7.56, pw: 31.8 }
  };

  function bkFresh(t) {
    const T = t + 273.15;
    return Math.exp(-139.34411 + 1.575701e5 / T - 6.642308e7 / (T * T) + 1.2438e10 / Math.pow(T, 3) - 8.621949e11 / Math.pow(T, 4));
  }
  function bkFs(t, S) {
    const T = t + 273.15;
    return Math.exp(-S * (0.017674 - 10.754 / T + 2140.7 / (T * T)));
  }
  function ols(xs, ys) {
    const n = xs.length;
    const mx = xs.reduce((a, b) => a + b, 0) / n;
    const my = ys.reduce((a, b) => a + b, 0) / n;
    let sxx = 0, sxy = 0, rss = 0, tss = 0;
    for (let i = 0; i < n; i++) {
      sxx += (xs[i] - mx) * (xs[i] - mx);
      sxy += (xs[i] - mx) * (ys[i] - my);
    }
    const slope = sxy / sxx;
    const intercept = my - slope * mx;
    for (let i = 0; i < n; i++) {
      const pred = slope * xs[i] + intercept;
      rss += (ys[i] - pred) * (ys[i] - pred);
      tss += (ys[i] - my) * (ys[i] - my);
    }
    const sy = Math.sqrt(rss / (n - 2));
    const r2 = 1 - rss / tss;
    return { slope, intercept, sy, r2, mx, my, sxx, sxy };
  }

  window.EXERCISE_TEMPLATES = [
    /* ===================== VD1 ===================== */
    {
      id: 'vd1', code: 'VD1', group: 'DO', groupLabel: 'Oxy hòa tan (DO) & So màu',
      title: 'C* theo áp suất khí quyển',
      build(orig) {
        const t = orig ? 20 : pick([10, 15, 20, 25, 30]);
        const P = orig ? 750 : pick([680, 700, 720, 735, 745, 750, 770]);
        const ref = DO_TABLE[t];
        const Cp = ref.C * (P - ref.pw) / (760 - ref.pw);
        return {
          prompt: `Tính nồng độ oxy bão hòa <strong>C*</strong> của nước ngọt ở <strong>${t} °C</strong>, áp suất khí quyển tại trạm <strong>P = ${P} mmHg</strong>.<br/><em>Cho biết ở ${t} °C: C*(760 mmHg) = ${vn(ref.C, 2)} mg/L; áp suất hơi nước bão hòa p<sub>w</sub> = ${vn(ref.pw, 1)} mmHg.</em>`,
          fields: [
            { id: 'cp', label: `C*(${t} °C, ${P} mmHg)`, unit: 'mg/L', expected: Number(Cp.toFixed(2)), tolAbs: 0.03, tolRel: 0.006, display: vn(Cp, 2) }
          ],
          hint: `Áp dụng công thức hiệu chỉnh áp suất từ định luật Henry: <strong>C*(P) = C*(760) · ${F('P − p<sub>w</sub>', '760 − p<sub>w</sub>')}</strong> (đồng bộ đơn vị mmHg).`,
          solution: `<ol>
            <li>Theo định luật Henry, C* tỉ lệ thuận với p<sub>O₂</sub> = 0,2095·(P − p<sub>w</sub>), nên ở cùng nhiệt độ ${t} °C:
              <div class="eq-box">C*(${P}) = C*(760) · ${F('P − p<sub>w</sub>', '760 − p<sub>w</sub>')} = ${vn(ref.C, 2)} × ${F(`${P} − ${vn(ref.pw, 1)}`, `760 − ${vn(ref.pw, 1)}`)} = ${vn(ref.C, 2)} × ${F(vn(P - ref.pw, 1), vn(760 - ref.pw, 1))} = <span class="ans-num">${vn(Cp, 2)} mg/L</span></div>
            </li>
            <li><em>Nhận xét:</em> Khi áp suất khí quyển ${P < 760 ? 'giảm xuống dưới' : 'tăng lên trên'} 760 mmHg, áp suất riêng phần O<sub>2</sub> ${P < 760 ? 'giảm' : 'tăng'} nên C* ${P < 760 ? 'giảm' : 'tăng'} tương ứng (sai khác với công thức Benson–Krause đầy đủ có hệ số θ nhỏ hơn 0,01 mg/L).</li>
          </ol>`
        };
      }
    },

    /* ===================== VD2 ===================== */
    {
      id: 'vd2', code: 'VD2', group: 'DO', groupLabel: 'Oxy hòa tan (DO) & So màu',
      title: 'C* theo độ mặn (salting-out)',
      build(orig) {
        const t = orig ? 20 : pick([15, 20, 25, 30]);
        const S = orig ? 35 : pick([10, 15, 20, 25, 30, 35, 38]);
        const T = t + 273.15;
        const C0 = orig ? 9.0924 : bkFresh(t);
        const C0show = DO_TABLE[t].C;
        const inner = 0.017674 - 10.754 / T + 2140.7 / (T * T);
        const Fs = bkFs(t, S);
        const Csea = C0 * Fs;
        const red = (1 - Fs) * 100;
        return {
          prompt: `Tính nồng độ oxy bão hòa <strong>C*</strong> (theo đơn vị <strong>mg/L</strong>, chuẩn USGS / Benson–Krause) của mẫu nước mặn có độ mặn <strong>S = ${S} ‰</strong> ở <strong>${t} °C</strong>, <strong>760 mmHg</strong>, và tính <strong>% giảm độ hòa tan</strong> so với nước ngọt.<br/><em>Cho biết nước ngọt ở ${t} °C, 760 mmHg có C<sub>0</sub>* = ${vn(C0show, 2)} mg/L.</em>`,
          fields: [
            { id: 'csea', label: `C*(${t} °C, S = ${S}‰)`, unit: 'mg/L', expected: Number(Csea.toFixed(2)), tolAbs: 0.04, tolRel: 0.008, display: vn(Csea, 2) },
            { id: 'red', label: 'Mức giảm so với nước ngọt', unit: '%', expected: Number(red.toFixed(1)), tolAbs: 0.5, tolRel: 0.03, display: vn(red, 1) }
          ],
          hint: `Đổi T = t + 273,15 (K). Tính hệ số độ mặn thể tích: <strong>F<sub>S</sub> = exp[−S·(0,017674 − 10,754/T + 2140,7/T²)]</strong>, rồi tính C* = C<sub>0</sub>*·F<sub>S</sub> và % giảm = (1 − F<sub>S</sub>)×100%.`,
          solution: `<ol>
            <li>Đổi nhiệt độ tuyệt đối: T = ${t} + 273,15 = <strong>${vn(T, 2)} K</strong>.</li>
            <li>Hệ số hiệu chỉnh độ mặn theo thể tích (USGS DOTABLES / Benson–Krause 1984):
              <div class="eq-box">F<sub>S</sub> = exp[−${S} × (0,017674 − ${F('10,754', vn(T, 2))} + ${F('2140,7', vn(T, 2) + '<sup>2</sup>')})] = exp(−${S} × ${vn(inner, 6)}) = <strong>${vn(Fs, 4)}</strong></div>
            </li>
            <li>Nồng độ bão hòa trong nước mặn:
              <div class="eq-box">C* = ${vn(C0, 3)} × ${vn(Fs, 4)} = <span class="ans-num">${vn(Csea, 2)} mg/L</span></div>
            </li>
            <li>Tỉ lệ so với nước ngọt là <strong>${vn(Fs, 3)} lần</strong> → độ hòa tan O<sub>2</sub> giảm <strong>(1 − ${vn(Fs, 4)}) × 100% = <span class="ans-num">${vn(red, 1)}%</span></strong> (hiệu ứng đẩy muối <em>salting-out</em>).</li>
          </ol>`,
          note: orig
            ? '<strong>Lưu ý đính chính VD2:</strong> File bài tập gốc của thầy ghi <strong>7,20 mg/L</strong> (giảm 21%) do dùng hệ số độ mặn theo khối lượng (7,22 mg/kg của Garcia–Gordon) mà chưa nhân khối lượng riêng nước biển ρ ≈ 1,0248 kg/L. Giá trị đúng theo <strong>mg/L</strong> là <strong>7,40 mg/L</strong> (giảm 18,7%).'
            : 'Mẹo: Nếu đi thi thầy cho sẵn giá trị F<sub>S</sub> trong đề hoặc yêu cầu dùng bảng mg/kg, hãy kiểm tra kỹ đơn vị (mg/L vs mg/kg).'
        };
      }
    },

    /* ===================== VD3 ===================== */
    {
      id: 'vd3', code: 'VD3', group: 'DO', groupLabel: 'Oxy hòa tan (DO) & So màu',
      title: 'Tính DO theo Winkler',
      build(orig) {
        const Vb = orig ? 300 : pick([250, 300]);
        const Vr = orig ? 4 : pick([2, 4]);
        const Vt = orig ? 203 : (Vb === 300 ? pick([203, 200, 150]) : pick([150, 200]));
        const N = orig ? 0.02500 : rStep(0.0240, 0.0260, 0.0005);
        const V = orig ? 7.57 : rStep(4.20, 9.60, 0.05);
        const uRel = orig ? 0.57 : rStep(0.45, 0.80, 0.05);
        const Vs = Vt * (Vb - Vr) / Vb;
        const VsCalc = orig ? 200 : Vs;
        const DO = V * N * 8000 / VsCalc;
        const DOexact = V * N * 8000 / Vs;
        const uDO = DO * (uRel / 100);
        return {
          prompt: `Dùng chai BOD dung tích <strong>V<sub>b</sub> = ${Vb} mL</strong>, thêm <strong>${Vr / 2} mL MnSO<sub>4</sub></strong> và <strong>${Vr / 2} mL thuốc thử kiềm–iodua–azide</strong> (V<sub>r</sub> = ${Vr} mL). Sau khi axit hóa, lấy <strong>V<sub>t</sub> = ${Vt} mL</strong> chuẩn độ bằng Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub> <strong>N = ${vn(N, 5)} N</strong>, tiêu tốn <strong>V = ${vn(V, 2)} mL</strong>. Biết độ không đảm bảo tương đối u<sub>rel</sub> = ${vn(uRel, 2)}%.<br/>Tính thể tích mẫu gốc tương đương <strong>V<sub>s</sub></strong>, nồng độ <strong>DO</strong> và độ không đảm bảo tuyệt đối <strong>±u(DO)</strong>.`,
          fields: [
            { id: 'vs', label: 'Thể tích mẫu tương đương Vₛ', unit: 'mL', expected: Number(Vs.toFixed(1)), tolAbs: 0.4, tolRel: 0.004, display: vn(Vs, 1) },
            { id: 'do', label: 'Nồng độ DO', unit: 'mg/L', expected: Number(DO.toFixed(2)), tolAbs: 0.03, tolRel: 0.006, display: vn(DO, 2) },
            { id: 'udo', label: 'Độ KĐB tuyệt đối u(DO)', unit: 'mg/L', expected: Number(uDO.toFixed(2)), tolAbs: 0.015, tolRel: 0.12, display: vn(uDO, 2) }
          ],
          hint: `V<sub>s</sub> = V<sub>t</sub>·(V<sub>b</sub> − V<sub>r</sub>)/V<sub>b</sub> (không cộng H<sub>2</sub>SO<sub>4</sub>). Sau đó DO = V·N·8000 / V<sub>s</sub>; u(DO) = DO × u<sub>rel</sub>.`,
          solution: `<ol>
            <li>Thể tích mẫu gốc tương đương:
              <div class="eq-box">V<sub>s</sub> = V<sub>t</sub> · ${F('V<sub>b</sub> − V<sub>r</sub>', 'V<sub>b</sub>')} = ${Vt} × ${F(`${Vb} − ${Vr}`, `${Vb}`)} = <span class="ans-num">${vn(Vs, 2)} mL</span>${orig ? ' ≈ 200 mL' : ''}</div>
            </li>
            <li>Nồng độ DO (1 đlg S<sub>2</sub>O<sub>3</sub><sup>2−</sup> ≡ 8000 mg O<sub>2</sub>):
              <div class="eq-box">DO = ${F('V · N · 8000', 'V<sub>s</sub>')} = ${F(`${vn(V, 2)} × ${vn(N, 5)} × 8000`, vn(VsCalc, 2))} = <span class="ans-num">${vn(DO, 2)} mg/L</span></div>
              ${orig ? `<em>(Nếu giữ nguyên V<sub>s</sub> = 200,29 mL không làm tròn: DO = ${vn(DOexact, 2)} mg/L, lệch chỉ 0,01 mg/L.)</em>` : ''}
            </li>
            <li>Độ không đảm bảo tuyệt đối: u(DO) = ${vn(DO, 2)} × ${vn(uRel, 2)}% = <span class="ans-num">±${vn(uDO, 2)} mg/L</span> → Báo cáo: <strong>${vn(DO, 2)} ± ${vn(uDO, 2)} mg/L</strong>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD4 ===================== */
    {
      id: 'vd4', code: 'VD4', group: 'DO', groupLabel: 'Oxy hòa tan (DO) & So màu',
      title: 'Chuẩn hóa Na₂S₂O₃ bằng KIO₃',
      build(orig) {
        const mK = orig ? 0.8917 : rStep(0.7500, 1.0700, 0.0200);
        const Vstd = orig ? 20.00 : pick([15.00, 20.00, 25.00]);
        const Nk = (mK / 214.00) * 6;
        const Vth = orig ? 19.85 : Number((Vstd * rStep(0.94, 1.06, 0.005)).toFixed(2));
        const Nth = (Vstd * Nk) / Vth;
        const Ntarg = orig ? 0.025 : pick([0.020, 0.025, 0.030, 0.050]);
        const mPha = Ntarg * 248.18;
        return {
          prompt: `<strong>a)</strong> Hòa tan <strong>${vn(mK, 4)} g KIO<sub>3</sub></strong> (M = 214,00 g/mol) thành <strong>1,000 L</strong> dung dịch chuẩn. Tính nồng độ đương lượng <strong>N<sub>KIO₃</sub></strong>.<br/>
          <strong>b)</strong> Chuẩn độ <strong>${vn(Vstd, 2)} mL</strong> dung dịch KIO<sub>3</sub> trên (sau khi thêm KI dư và axit) tiêu tốn <strong>${vn(Vth, 2)} mL</strong> Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>. Tính nồng độ thực <strong>N<sub>thio</sub></strong>.<br/>
          <strong>c)</strong> Tính khối lượng <strong>Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>·5H<sub>2</sub>O</strong> (M = 248,18 g/mol) cần để pha <strong>1,000 L</strong> dung dịch <strong>${vn(Ntarg, 3)} N</strong>.`,
          fields: [
            { id: 'nk', label: 'a) N(KIO₃)', unit: 'N', expected: Number(Nk.toFixed(5)), tolAbs: 0.00015, tolRel: 0.006, display: vn(Nk, 5) },
            { id: 'nth', label: 'b) N(Na₂S₂O₃) thực', unit: 'N', expected: Number(Nth.toFixed(5)), tolAbs: 0.00015, tolRel: 0.006, display: vn(Nth, 5) },
            { id: 'mpha', label: 'c) Khối lượng tinh thể pha 1 L', unit: 'g/L', expected: Number(mPha.toFixed(3)), tolAbs: 0.02, tolRel: 0.004, display: vn(mPha, 3) }
          ],
          hint: `IO<sub>3</sub><sup>−</sup> + 5I<sup>−</sup> + 6H<sup>+</sup> → 3I<sub>2</sub> + 3H<sub>2</sub>O ⇒ <strong>z(KIO<sub>3</sub>) = 6 đlg/mol</strong>. Với Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>, <strong>z = 1 đlg/mol</strong>.`,
          solution: `<ol>
            <li>Nồng độ đương lượng KIO<sub>3</sub> (z = 6): N<sub>KIO₃</sub> = ${F(`${vn(mK, 4)} × 6`, '214,00 × 1,000')} = <span class="ans-num">${vn(Nk, 5)} N</span>.</li>
            <li>Nồng độ thực Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>: N<sub>thio</sub> = ${F('V<sub>std</sub> · N<sub>std</sub>', 'V<sub>thio</sub>')} = ${F(`${vn(Vstd, 2)} × ${vn(Nk, 5)}`, vn(Vth, 2))} = <span class="ans-num">${vn(Nth, 5)} N</span>.</li>
            <li>Khối lượng Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>·5H<sub>2</sub>O (z = 1 ⇒ E = M): m = ${vn(Ntarg, 3)} × 248,18 = <span class="ans-num">${vn(mPha, 3)} g/L</span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD5 ===================== */
    {
      id: 'vd5', code: 'VD5', group: 'DO', groupLabel: 'Oxy hòa tan (DO) & So màu',
      title: 'Điện cực màng: DO từ dòng',
      build(orig) {
        const t = orig ? 25 : pick([15, 20, 25, 30]);
        const Cstar = DO_TABLE[t].C;
        const isat = orig ? 1.250 : rStep(0.950, 1.650, 0.050);
        const ix = orig ? 0.810 : Number((isat * rStep(0.35, 0.92, 0.02)).toFixed(3));
        const DOx = Cstar * ix / isat;
        const pct = (ix / isat) * 100;
        return {
          prompt: `Đầu đo điện cực màng hiệu chuẩn trong nước bão hòa không khí ở <strong>${t} °C, 760 mmHg</strong> (C* = <strong>${vn(Cstar, 2)} mg/L</strong>) cho dòng <strong>i<sub>sat</sub> = ${vn(isat, 3)} µA</strong>. Đo mẫu nước ngọt ở cùng điều kiện nhiệt độ và áp suất được <strong>i<sub>x</sub> = ${vn(ix, 3)} µA</strong>.<br/>Tính nồng độ <strong>DO<sub>x</sub></strong> và <strong>% bão hòa</strong> của mẫu (coi dòng nền i<sub>0</sub> ≈ 0).`,
          fields: [
            { id: 'dox', label: 'DOₓ của mẫu', unit: 'mg/L', expected: Number(DOx.toFixed(2)), tolAbs: 0.03, tolRel: 0.006, display: vn(DOx, 2) },
            { id: 'pct', label: '% bão hòa oxy', unit: '%', expected: Number(pct.toFixed(1)), tolAbs: 0.4, tolRel: 0.01, display: vn(pct, 1) }
          ],
          hint: `DO<sub>x</sub> = C* · (i<sub>x</sub> / i<sub>sat</sub>) ; % bão hòa = (i<sub>x</sub> / i<sub>sat</sub>) × 100%.`,
          solution: `<ol>
            <li>Nồng độ DO của mẫu: DO<sub>x</sub> = ${vn(Cstar, 2)} × ${F(vn(ix, 3), vn(isat, 3))} = <span class="ans-num">${vn(DOx, 2)} mg/L</span>.</li>
            <li>Phần trăm bão hòa: %BH = ${F(vn(ix, 3), vn(isat, 3))} × 100% = <span class="ans-num">${vn(pct, 1)}%</span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD6 ===================== */
    {
      id: 'vd6', code: 'VD6', group: 'DO', groupLabel: 'Oxy hòa tan (DO) & So màu',
      title: 'Đầu đo quang học (Stern–Volmer)',
      build(orig) {
        const t = orig ? 20 : pick([15, 20, 25]);
        const Cstar = DO_TABLE[t].C;
        const tau0 = orig ? 55 : pick([48, 52, 55, 60, 64]);
        const tau100 = orig ? 18.3 : Number((tau0 / rStep(2.6, 3.3, 0.1)).toFixed(1));
        const fKHz = orig ? 5 : pick([4, 5, 6]);
        const tau = orig ? 30 : Number(rStep(tau100 + 5, tau0 - 8, 1).toFixed(1));
        const Ksv = tau0 / tau100 - 1;
        const fHz = fKHz * 1000;
        const phi = Math.atan(2 * Math.PI * fHz * tau * 1e-6) * 180 / Math.PI;
        const phi0 = Math.atan(2 * Math.PI * fHz * tau0 * 1e-6) * 180 / Math.PI;
        const phi100 = Math.atan(2 * Math.PI * fHz * tau100 * 1e-6) * 180 / Math.PI;
        const sat = (tau0 / tau - 1) / Ksv;
        const DO = sat * Cstar;
        return {
          prompt: `Một đầu đo quang học huỳnh quang có <strong>τ<sub>0</sub> = ${vn(tau0, 1)} µs</strong> (0% bão hòa), <strong>τ<sub>100</sub> = ${vn(tau100, 1)} µs</strong> (100% bão hòa), tần số điều biến LED <strong>f = ${fKHz} kHz</strong>. Đo mẫu nước ngọt ở <strong>${t} °C, 760 mmHg</strong> (C* = ${vn(Cstar, 2)} mg/L) thu được <strong>τ = ${vn(tau, 1)} µs</strong>.<br/>Tính <strong>K<sub>SV</sub></strong>, góc trễ pha <strong>φ</strong> (độ), <strong>% bão hòa</strong> và <strong>DO</strong>.`,
          fields: [
            { id: 'ksv', label: 'Hằng số K_SV', unit: '—', expected: Number(Ksv.toFixed(3)), tolAbs: 0.015, tolRel: 0.008, display: vn(Ksv, 3) },
            { id: 'phi', label: 'Góc trễ pha φ', unit: '°', expected: Number(phi.toFixed(1)), tolAbs: 0.4, tolRel: 0.01, display: vn(phi, 1) },
            { id: 'sat', label: 'Độ bão hòa', unit: '%', expected: Number((sat * 100).toFixed(1)), tolAbs: 0.5, tolRel: 0.015, display: vn(sat * 100, 1) },
            { id: 'do', label: 'Nồng độ DO', unit: 'mg/L', expected: Number(DO.toFixed(2)), tolAbs: 0.04, tolRel: 0.012, display: vn(DO, 2) }
          ],
          hint: `Đổi f ra Hz và τ ra s (1 µs = 10<sup>−6</sup> s). K<sub>SV</sub> = τ<sub>0</sub>/τ<sub>100</sub> − 1 ; φ = arctan(2πfτ) ; %BH = (τ<sub>0</sub>/τ − 1)/K<sub>SV</sub> × 100%.`,
          solution: `<ol>
            <li>Hằng số Stern–Volmer: K<sub>SV</sub> = ${F(vn(tau0, 1), vn(tau100, 1))} − 1 = <span class="ans-num">${vn(Ksv, 3)}</span>.</li>
            <li>Góc trễ pha: tan φ = 2π × ${fHz} × ${vn(tau, 1)}×10<sup>−6</sup> = ${vn(2 * Math.PI * fHz * tau * 1e-6, 4)} ⇒ φ = <span class="ans-num">${vn(phi, 1)}°</span> <em>(nằm giữa φ<sub>0</sub> = ${vn(phi0, 1)}° và φ<sub>100</sub> = ${vn(phi100, 1)}° — hợp lý)</em>.</li>
            <li>Độ bão hòa: %BH = ${F(`${vn(tau0, 1)}/${vn(tau, 1)} − 1`, vn(Ksv, 4))} × 100% = <span class="ans-num">${vn(sat * 100, 1)}%</span>.</li>
            <li>Nồng độ DO: DO = ${vn(sat, 4)} × ${vn(Cstar, 2)} = <span class="ans-num">${vn(DO, 2)} mg/L</span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD8 ===================== */
    {
      id: 'vd8', code: 'VD8', group: 'DO', groupLabel: 'Oxy hòa tan (DO) & So màu',
      title: 'Đường chuẩn so màu, LOD/LOQ',
      build(orig) {
        const xs = [0, 100, 200, 400, 600];
        let ys, A;
        if (orig) {
          ys = [0.012, 0.083, 0.155, 0.298, 0.441];
          A = 0.250;
        } else {
          const sTrue = rStep(0.00058, 0.00086, 0.00004);
          const aTrue = rStep(0.008, 0.016, 0.002);
          ys = xs.map(x => Number((sTrue * x + aTrue + pick([-0.0006, -0.0003, 0, 0.0003, 0.0005])).toFixed(3)));
          A = Number((sTrue * rStep(150, 500, 25) + aTrue).toFixed(3));
        }
        const reg = ols(xs, ys);
        const lod = 3 * reg.sy / reg.slope;
        const loq = 10 * reg.sy / reg.slope;
        const C = (A - reg.intercept) / reg.slope;
        const rows = xs.map((x, i) => `<td>${x}</td>`).join('');
        const aRows = ys.map(y => `<td>${vn(y, 3)}</td>`).join('');
        return {
          prompt: `Đo độ hấp thụ <strong>A</strong> của 5 dung dịch chuẩn (µg/L) thu được bảng sau:
            <div class="data-table-wrap"><table class="data-table">
              <tr><th>C (µg/L)</th>${rows}</tr>
              <tr><th>A</th>${aRows}</tr>
            </table></div>
            <em>Hồi quy tuyến tính OLS cho phương trình: <strong>A = ${vn(reg.slope, 6)}·C + ${vn(reg.intercept, 4)}</strong> (R² = ${vn(reg.r2, 5)}), độ lệch chuẩn phần dư <strong>s<sub>y</sub> = ${vn(reg.sy, 5)}</strong>.</em><br/>
            Tính <strong>LOD</strong>, <strong>LOQ</strong> và nồng độ <strong>C</strong> của một mẫu có <strong>A = ${vn(A, 3)}</strong>.`,
          fields: [
            { id: 'lod', label: 'LOD', unit: 'µg/L', expected: Number(lod.toFixed(2)), tolAbs: 0.15, tolRel: 0.04, display: vn(lod, 1) },
            { id: 'loq', label: 'LOQ', unit: 'µg/L', expected: Number(loq.toFixed(2)), tolAbs: 0.3, tolRel: 0.04, display: vn(loq, 1) },
            { id: 'c', label: 'Nồng độ mẫu C', unit: 'µg/L', expected: Number(C.toFixed(1)), tolAbs: 2.0, tolRel: 0.01, display: vn(C, 0) }
          ],
          hint: `LOD = 3·s<sub>y</sub>/s ; LOQ = 10·s<sub>y</sub>/s ; C = (A − a)/s.`,
          solution: `<ol>
            <li>LOD = ${F(`3 × ${vn(reg.sy, 5)}`, vn(reg.slope, 6))} ≈ <span class="ans-num">${vn(lod, 1)} µg/L</span>.</li>
            <li>LOQ = ${F(`10 × ${vn(reg.sy, 5)}`, vn(reg.slope, 6))} ≈ <span class="ans-num">${vn(loq, 1)} µg/L</span>.</li>
            <li>Nồng độ mẫu (A = ${vn(A, 3)}): C = ${F(`${vn(A, 3)} − ${vn(reg.intercept, 4)}`, vn(reg.slope, 6))} = <span class="ans-num">${vn(C, 0)} µg/L</span> (nằm trong khoảng tuyến tính 0–600 µg/L).</li>
          </ol>`
        };
      }
    },

    /* ===================== VD9 ===================== */
    {
      id: 'vd9', code: 'VD9', group: 'BOD', groupLabel: 'Nhu cầu oxy sinh hóa (BOD₅)',
      title: 'BOD₅ mẫu không cấy',
      build(orig) {
        const Vb = orig ? 300 : pick([250, 300]);
        const Vm = orig ? 30 : pick([15, 20, 25, 30, 50, 60]);
        const D1 = orig ? 8.62 : rStep(8.10, 8.90, 0.05);
        const drop = orig ? 4.31 : rStep(2.40, 5.80, 0.10);
        const D2 = Number((D1 - drop).toFixed(2));
        const P = Vm / Vb;
        const bod = (D1 - D2) / P;
        return {
          prompt: `Lấy <strong>${Vm} mL</strong> nước thải vào chai BOD <strong>${Vb} mL</strong> (không cấy vi sinh). Đo được <strong>D<sub>1</sub> = ${vn(D1, 2)} mg/L</strong> và sau 5 ngày ủ ở 20 °C đo được <strong>D<sub>2</sub> = ${vn(D2, 2)} mg/L</strong>.<br/>Kiểm tra điều kiện hợp lệ và tính <strong>BOD<sub>5</sub></strong> của mẫu.`,
          fields: [
            { id: 'bod', label: 'BOD₅ của mẫu', unit: 'mg/L', expected: Number(bod.toFixed(1)), tolAbs: 0.4, tolRel: 0.01, display: vn(bod, 1) }
          ],
          hint: `Kiểm tra D<sub>1</sub> − D<sub>2</sub> ≥ 2,0 mg/L và D<sub>2</sub> ≥ 1,0 mg/L. Tính P = V<sub>mẫu</sub>/V<sub>chai</sub> (giữ phân số), rồi BOD<sub>5</sub> = (D<sub>1</sub> − D<sub>2</sub>)/P.`,
          solution: `<ol>
            <li><strong>Kiểm tra tiêu chí hợp lệ:</strong> D<sub>1</sub> − D<sub>2</sub> = ${vn(D1 - D2, 2)} mg/L ≥ 2,0 (Đạt); D<sub>2</sub> = ${vn(D2, 2)} mg/L ≥ 1,0 (Đạt).</li>
            <li>Phần thể tích mẫu: P = ${Vm}/${Vb} = <strong>${vn(P, 4)}</strong>.</li>
            <li>BOD<sub>5</sub> = ${F(`${vn(D1, 2)} − ${vn(D2, 2)}`, `${Vm}/${Vb}`)} = <span class="ans-num">${vn(bod, 1)} mg/L</span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD10 ===================== */
    {
      id: 'vd10', code: 'VD10', group: 'BOD', groupLabel: 'Nhu cầu oxy sinh hóa (BOD₅)',
      title: 'BOD₅ mẫu có cấy vi sinh',
      build(orig) {
        const Vb = 300;
        const Vm = orig ? 20 : pick([10, 15, 20, 25, 30]);
        const VsM = orig ? 2 : pick([1, 2, 3]);
        const VsB = orig ? 5 : pick([4, 5, 6, 8, 10]);
        const f = VsM / VsB;
        const B1 = orig ? 8.45 : rStep(8.20, 8.80, 0.05);
        const dB = orig ? 3.85 : rStep(2.40, 4.80, 0.10);
        const B2 = Number((B1 - dB).toFixed(2));
        const seedCorr = dB * f;
        const D1 = orig ? 8.40 : rStep(8.10, 8.80, 0.05);
        const dD = orig ? 4.45 : Number((seedCorr + rStep(2.00, Math.max(2.2, 5.2 - seedCorr), 0.10)).toFixed(2));
        const D2 = Number((D1 - dD).toFixed(2));
        const P = Vm / Vb;
        const bod = (dD - seedCorr) / P;
        return {
          prompt: `Thí nghiệm BOD<sub>5</sub> có cấy vi sinh dùng chai <strong>300 mL</strong>:<br/>
          • <strong>Chai mẫu:</strong> ${Vm} mL mẫu, ${VsM} mL hạt cấy; D<sub>1</sub> = ${vn(D1, 2)} mg/L, D<sub>2</sub> = ${vn(D2, 2)} mg/L.<br/>
          • <strong>Chai đối chứng hạt cấy:</strong> ${VsB} mL hạt cấy; B<sub>1</sub> = ${vn(B1, 2)} mg/L, B<sub>2</sub> = ${vn(B2, 2)} mg/L.<br/>
          Tính hệ số <strong>f</strong> và <strong>BOD<sub>5</sub></strong> của mẫu (giữ chính xác phân số P = ${Vm}/300).`,
          fields: [
            { id: 'f', label: 'Hệ số hạt cấy f', unit: '—', expected: Number(f.toFixed(3)), tolAbs: 0.01, tolRel: 0.02, display: vn(f, 2) },
            { id: 'bod', label: 'BOD₅ của mẫu', unit: 'mg/L', expected: Number(bod.toFixed(1)), tolAbs: 0.4, tolRel: 0.01, display: vn(bod, 1) }
          ],
          hint: `f = V<sub>seed,mẫu</sub> / V<sub>seed,ĐC</sub> ; BOD<sub>5</sub> = [(D<sub>1</sub> − D<sub>2</sub>) − (B<sub>1</sub> − B<sub>2</sub>)·f] / P.`,
          solution: `<ol>
            <li><strong>Kiểm tra hợp lệ:</strong> Chai mẫu ΔD = ${vn(dD, 2)} ≥ 2,0, D<sub>2</sub> = ${vn(D2, 2)} ≥ 1,0 (Đạt). Chai ĐC ΔB = ${vn(dB, 2)} ≥ 2,0, B<sub>2</sub> = ${vn(B2, 2)} ≥ 1,0 (Đạt).</li>
            <li>P = ${Vm}/300 ; f = ${VsM}/${VsB} = <span class="ans-num">${vn(f, 2)}</span>.</li>
            <li>BOD<sub>5</sub> = ${F(`(${vn(D1, 2)} − ${vn(D2, 2)}) − (${vn(B1, 2)} − ${vn(B2, 2)}) × ${vn(f, 3)}`, `${Vm}/300`)} = ${F(`${vn(dD, 2)} − ${vn(seedCorr, 2)}`, `${Vm}/300`)} = <span class="ans-num">${vn(bod, 1)} mg/L</span>.</li>
          </ol>`,
          note: seedCorr > 1.0 || seedCorr < 0.6
            ? `Lưu ý thực hành SM 5210 B: DO tiêu hao do hạt cấy trong chai mẫu là ${vn(seedCorr, 2)} mg/L (ngoài khoảng khuyến nghị 0,6–1,0 mg/L); tuy nhiên vẫn tính theo đề bài như VD10 gốc.`
            : undefined
        };
      }
    },

    /* ===================== VD11 ===================== */
    {
      id: 'vd11', code: 'VD11', group: 'BOD', groupLabel: 'Nhu cầu oxy sinh hóa (BOD₅)',
      title: 'Động học bậc 1 & nhiệt độ',
      build(orig) {
        const bod5 = orig ? 150 : pick([120, 140, 150, 180, 200, 240]);
        const k20 = orig ? 0.23 : pick([0.20, 0.23, 0.25, 0.28, 0.30]);
        const T1 = orig ? 25 : pick([24, 25, 28, 30]);
        const T2 = orig ? 15 : pick([12, 14, 15, 16]);
        const theta = 1.047;
        const L0 = bod5 / (1 - Math.exp(-k20 * 5));
        const k1 = k20 * Math.pow(theta, T1 - 20);
        const k2 = k20 * Math.pow(theta, T2 - 20);
        const b1 = L0 * (1 - Math.exp(-k1 * 5));
        const b2 = L0 * (1 - Math.exp(-k2 * 5));
        return {
          prompt: `Một mẫu nước có <strong>BOD<sub>5</sub> = ${bod5} mg/L</strong> ở 20 °C, hằng số tốc độ phân hủy cơ số <em>e</em> là <strong>k<sub>20</sub> = ${vn(k20, 2)} ngày<sup>−1</sup></strong>, hệ số nhiệt độ <strong>θ = 1,047</strong>.<br/>Tính BOD cuối cùng <strong>L<sub>0</sub></strong> và giá trị <strong>BOD<sub>5</sub></strong> nếu ủ ở <strong>${T1} °C</strong> và <strong>${T2} °C</strong>.`,
          fields: [
            { id: 'l0', label: 'BOD cuối cùng L₀', unit: 'mg/L', expected: Number(L0.toFixed(1)), tolAbs: 0.6, tolRel: 0.008, display: vn(L0, 1) },
            { id: 'b1', label: `BOD₅ ở ${T1} °C`, unit: 'mg/L', expected: Number(b1.toFixed(1)), tolAbs: 0.6, tolRel: 0.008, display: vn(b1, 1) },
            { id: 'b2', label: `BOD₅ ở ${T2} °C`, unit: 'mg/L', expected: Number(b2.toFixed(1)), tolAbs: 0.6, tolRel: 0.008, display: vn(b2, 1) }
          ],
          hint: `L<sub>0</sub> = BOD<sub>5</sub> / (1 − e<sup>−5·k₂₀</sup>) (không đổi theo nhiệt độ). Tính k<sub>T</sub> = k<sub>20</sub>·1,047<sup>T−20</sup>, rồi BOD<sub>5</sub>(T) = L<sub>0</sub>(1 − e<sup>−5·k_T</sup>).`,
          solution: `<ol>
            <li>L<sub>0</sub> = ${F(`${bod5}`, `1 − e<sup>−${vn(k20 * 5, 2)}</sup>`)} = ${F(`${bod5}`, vn(1 - Math.exp(-k20 * 5), 5))} = <span class="ans-num">${vn(L0, 1)} mg/L</span>.</li>
            <li>Ở <strong>${T1} °C</strong>: k<sub>${T1}</sub> = ${vn(k20, 2)} × 1,047<sup>${T1 - 20}</sup> = ${vn(k1, 4)} ngày<sup>−1</sup> ⇒ BOD<sub>5</sub> = ${vn(L0, 2)}·(1 − e<sup>−${vn(k1 * 5, 3)}</sup>) = <span class="ans-num">${vn(b1, 1)} mg/L</span>.</li>
            <li>Ở <strong>${T2} °C</strong>: k<sub>${T2}</sub> = ${vn(k20, 2)} × 1,047<sup>${T2 - 20}</sup> = ${vn(k2, 4)} ngày<sup>−1</sup> ⇒ BOD<sub>5</sub> = ${vn(L0, 2)}·(1 − e<sup>−${vn(k2 * 5, 3)}</sup>) = <span class="ans-num">${vn(b2, 1)} mg/L</span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD12 ===================== */
    {
      id: 'vd12', code: 'VD12', group: 'COD', groupLabel: 'Nhu cầu oxy hóa học (COD)',
      title: 'Chuẩn hóa FAS, COD & nhiễu Cl⁻',
      build(orig) {
        const Vcr = orig ? 10.00 : pick([10.00, 15.00]);
        const Vfas = orig ? 9.95 : Number((Vcr * rStep(0.95, 1.06, 0.005)).toFixed(2));
        const Mfas = (Vcr * 0.2500) / Vfas;
        const Vm = orig ? 20.00 : pick([10.00, 20.00, 25.00]);
        const A = orig ? 24.60 : rStep(24.00, 25.20, 0.20);
        const B = orig ? 14.35 : Number((A - rStep(5.50, 14.00, 0.25)).toFixed(2));
        const cod = (A - B) * Mfas * 8000 / Vm;
        const cl = orig ? 500 : pick([300, 400, 500, 800, 1000, 1200]);
        const dCodCl = cl * 0.226;
        const hgPerL = 10 * cl / 1000; // g/L
        const hgSample = hgPerL * Vm / 1000; // g for Vm mL
        return {
          prompt: `<strong>a)</strong> Chuẩn độ <strong>${vn(Vcr, 2)} mL</strong> K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> 0,04167 M (= 0,2500 N) hết <strong>${vn(Vfas, 2)} mL</strong> FAS. Tính <strong>M<sub>FAS</sub></strong>.<br/>
          <strong>b)</strong> Lấy <strong>${vn(Vm, 2)} mL</strong> nước thải đun hồi lưu; mẫu trắng tốn <strong>A = ${vn(A, 2)} mL</strong> FAS, mẫu tốn <strong>B = ${vn(B, 2)} mL</strong> FAS. Tính <strong>COD</strong>.<br/>
          <strong>c)</strong> Nếu mẫu chứa <strong>${cl} mg Cl<sup>−</sup>/L</strong>, tính đóng góp <strong>ΔCOD<sub>Cl⁻</sub></strong> (nếu không che) và khối lượng <strong>HgSO<sub>4</sub></strong> tối thiểu cần cho <strong>${vn(Vm, 0)} mL mẫu</strong> (tỉ lệ 10:1).`,
          fields: [
            { id: 'mfas', label: 'a) M(FAS)', unit: 'mol/L', expected: Number(Mfas.toFixed(4)), tolAbs: 0.0008, tolRel: 0.005, display: vn(Mfas, 4) },
            { id: 'cod', label: 'b) COD', unit: 'mg O₂/L', expected: Math.round(cod), tolAbs: 4, tolRel: 0.008, display: vn(cod, 0) },
            { id: 'dcl', label: 'c1) ΔCOD do Cl⁻', unit: 'mg O₂/L', expected: Number(dCodCl.toFixed(1)), tolAbs: 0.8, tolRel: 0.01, display: vn(dCodCl, 1) },
            { id: 'hg', label: `c2) HgSO₄ cho ${vn(Vm, 0)} mL mẫu`, unit: 'g', expected: Number(hgSample.toFixed(3)), tolAbs: 0.005, tolRel: 0.03, display: vn(hgSample, 2) }
          ],
          hint: `M<sub>FAS</sub> = V<sub>Cr</sub>×0,2500/V<sub>FAS</sub> ; COD = (A−B)·M<sub>FAS</sub>·8000/V<sub>mẫu</sub> ; ΔCOD<sub>Cl⁻</sub> = 0,226·C<sub>Cl⁻</sub> ; m<sub>HgSO₄</sub> ≥ 10·m<sub>Cl⁻</sub>.`,
          solution: `<ol>
            <li>M<sub>FAS</sub> = ${F(`${vn(Vcr, 2)} × 0,2500`, vn(Vfas, 2))} = <span class="ans-num">${vn(Mfas, 4)} mol/L</span>.</li>
            <li>COD = ${F(`(${vn(A, 2)} − ${vn(B, 2)}) × ${vn(Mfas, 5)} × 8000`, vn(Vm, 2))} = <span class="ans-num">${vn(cod, 0)} mg O<sub>2</sub>/L</span>.</li>
            <li>Đóng góp Cl<sup>−</sup>: ΔCOD<sub>Cl⁻</sub> = ${cl} × 0,226 = <span class="ans-num">${vn(dCodCl, 1)} mg/L</span> (≈ ${vn(dCodCl / cod * 100, 1)}% COD).<br/>
            Lượng Cl<sup>−</sup> trong 1 L là ${vn(cl / 1000, 2)} g → cần ≥ ${vn(hgPerL, 1)} g HgSO<sub>4</sub>/L. Cho ${vn(Vm, 0)} mL mẫu: ${vn(hgPerL, 1)} × ${vn(Vm / 1000, 3)} = <span class="ans-num">${vn(hgSample, 2)} g HgSO<sub>4</sub></span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD13 ===================== */
    {
      id: 'vd13', code: 'VD13', group: 'COD', groupLabel: 'Nhu cầu oxy hóa học (COD)',
      title: 'Kiểm tra độ đúng COD bằng KHP',
      build(orig) {
        const cKhp = orig ? 425 : pick([170, 255, 340, 425, 510, 680]);
        const codLt = cKhp * (7.5 * 32.0 / 204.22);
        const meas = orig ? 485 : Math.round(codLt * pick([0.92, 0.96, 1.03, 1.07, 1.14, 0.85]));
        const errPct = ((meas - codLt) / codLt) * 100;
        const pass = Math.abs(errPct) <= 10;
        return {
          prompt: `Pha dung dịch chuẩn kiểm tra kali hydrophtalat <strong>KHP</strong> (KHC<sub>8</sub>H<sub>4</sub>O<sub>4</sub>, M = 204,22 g/mol) có nồng độ <strong>${cKhp} mg/L</strong>. ${orig ? 'Giả sử phép đo thực nghiệm kiểm tra thu được COD = 485 mg O<sub>2</sub>/L.' : `Phép đo thực nghiệm thu được <strong>COD = ${meas} mg O<sub>2</sub>/L</strong>.`}<br/>Tính <strong>COD lý thuyết</strong> và <strong>% sai lệch tuyệt đối</strong> so với lý thuyết (biết giới hạn chấp nhận QC là ±10%).`,
          fields: [
            { id: 'lt', label: 'COD lý thuyết', unit: 'mg O₂/L', expected: Number(codLt.toFixed(1)), tolAbs: 1.5, tolRel: 0.008, display: vn(codLt, 0) },
            { id: 'err', label: '|% sai lệch|', unit: '%', expected: Number(Math.abs(errPct).toFixed(1)), tolAbs: 0.5, tolRel: 0.06, display: vn(Math.abs(errPct), 1) }
          ],
          hint: `1 mol KHP (204,22 g) cần 7,5 mol O<sub>2</sub> (240 g) ⇒ ThOD<sub>KHP</sub> = 240/204,22 = <strong>1,175 mg O<sub>2</sub>/mg KHP</strong>.`,
          solution: `<ol>
            <li>Phản ứng oxy hóa hoàn toàn: C<sub>8</sub>H<sub>5</sub>O<sub>4</sub><sup>−</sup> + 7,5 O<sub>2</sub> + H<sup>+</sup> → 8CO<sub>2</sub> + 3H<sub>2</sub>O.<br/>
            ThOD<sub>KHP</sub> = ${F('7,5 × 32,00', '204,22')} = <strong>1,175 mg O<sub>2</sub>/mg KHP</strong>.</li>
            <li>COD<sub>LT</sub> = ${cKhp} × 1,175 = ${vn(codLt, 1)} ≈ <span class="ans-num">${vn(codLt, 0)} mg O<sub>2</sub>/L</span>.</li>
            <li>Sai lệch: |${meas} − ${vn(codLt, 1)}| / ${vn(codLt, 1)} × 100% = <span class="ans-num">${vn(Math.abs(errPct), 1)}%</span> → <strong>${pass ? 'Đạt giới hạn QC (±10%)' : 'Không đạt QC (±10%) — phải kiểm tra lại thuốc thử và kỹ thuật!'}</strong></li>
          </ol>`
        };
      }
    },

    /* ===================== VD14 ===================== */
    {
      id: 'vd14', code: 'VD14', group: 'N', groupLabel: 'Các dạng Nitơ (NH₄⁺, TKN, TN)',
      title: 'Đường chuẩn Amoni & QCVN 08',
      build(orig) {
        const s = orig ? 0.4888 : rStep(0.4200, 0.5600, 0.0200);
        const a = orig ? 0.0033 : rStep(0.0015, 0.0055, 0.0005);
        const sy = orig ? 0.0012 : rStep(0.0008, 0.0018, 0.0002);
        const A = orig ? 0.236 : Number((s * rStep(0.15, 0.85, 0.05) + a).toFixed(3));
        const lod = 3 * sy / s;
        const cN = (A - a) / s;
        const cNH4 = cN / 0.7765;
        const over = cN > 0.3;
        return {
          prompt: `Đường chuẩn amoni (0–1,0 mg N/L) có phương trình <strong>A = ${vn(s, 4)}·C + ${vn(a, 4)}</strong> (R² = 0,99996), độ lệch chuẩn dư <strong>s<sub>y</sub> = ${vn(sy, 4)}</strong>. Một mẫu nước mặt đo được <strong>A = ${vn(A, 3)}</strong>.<br/>Tính <strong>LOD</strong>, nồng độ amoni theo <strong>mg N/L</strong> và <strong>mg NH<sub>4</sub><sup>+</sup>/L</strong> (biết hệ số NH<sub>4</sub><sup>+</sup> → N là 0,7765).`,
          fields: [
            { id: 'lod', label: 'LOD', unit: 'mg N/L', expected: Number(lod.toFixed(4)), tolAbs: 0.0005, tolRel: 0.04, display: vn(lod, 4) },
            { id: 'cn', label: 'C(NH₄⁺-N)', unit: 'mg N/L', expected: Number(cN.toFixed(3)), tolAbs: 0.005, tolRel: 0.01, display: vn(cN, 3) },
            { id: 'cnh4', label: 'C(NH₄⁺)', unit: 'mg NH₄⁺/L', expected: Number(cNH4.toFixed(3)), tolAbs: 0.006, tolRel: 0.01, display: vn(cNH4, 3) }
          ],
          hint: `LOD = 3·s<sub>y</sub>/s ; C<sub>N</sub> = (A − a)/s ; C<sub>NH₄⁺</sub> = C<sub>N</sub> / 0,7765.`,
          solution: `<ol>
            <li>LOD = ${F(`3 × ${vn(sy, 4)}`, vn(s, 4))} = <span class="ans-num">${vn(lod, 4)} mg N/L</span>.</li>
            <li>C<sub>NH₄⁺-N</sub> = ${F(`${vn(A, 3)} − ${vn(a, 4)}`, vn(s, 4))} = <span class="ans-num">${vn(cN, 3)} mg N/L</span>.</li>
            <li>C<sub>NH₄⁺</sub> = ${F(vn(cN, 4), '0,7765')} = <span class="ans-num">${vn(cNH4, 3)} mg NH<sub>4</sub><sup>+</sup>/L</span>.</li>
            <li><em>Đánh giá QCVN 08 (ngưỡng 0,3 mg N/L — loại A1 bản 2015 / Bảng 1 bản 2023):</em> Mẫu <strong>${over ? 'VƯỢT giới hạn (' + vn(cN / 0.3, 2) + ' lần)' : 'ĐẠT giới hạn (≤ 0,3 mg N/L)'}</strong>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD15 ===================== */
    {
      id: 'vd15', code: 'VD15', group: 'N', groupLabel: 'Các dạng Nitơ (NH₄⁺, TKN, TN)',
      title: 'TKN, Nitơ hữu cơ & Tổng N',
      build(orig) {
        const Vm = orig ? 100 : pick([50, 100]);
        const N = orig ? 0.02 : pick([0.01, 0.02]);
        const B = orig ? 0.15 : rStep(0.10, 0.30, 0.05);
        const A = orig ? 8.40 : rStep(5.00, 14.00, 0.20);
        const tkn = (A - B) * N * 14007 / Vm;
        const nh4 = orig ? 8.4 : Number((tkn * rStep(0.25, 0.55, 0.05)).toFixed(1));
        const norg = tkn - nh4;
        const no3 = orig ? 1.20 : rStep(0.50, 4.50, 0.25);
        const no2 = orig ? 0.05 : rStep(0.02, 0.30, 0.02);
        const tn = tkn + no3 + no2;
        return {
          prompt: `Lấy <strong>${Vm} mL</strong> mẫu phân tích TKN, chuẩn độ bằng H<sub>2</sub>SO<sub>4</sub> <strong>${vn(N, 2)} N</strong> tiêu tốn <strong>A = ${vn(A, 2)} mL</strong>, mẫu trắng <strong>B = ${vn(B, 2)} mL</strong>. Biết nồng độ đo riêng: <strong>NH<sub>4</sub><sup>+</sup>-N = ${vn(nh4, 1)} mg/L</strong>, <strong>NO<sub>3</sub><sup>−</sup>-N = ${vn(no3, 2)} mg/L</strong>, <strong>NO<sub>2</sub><sup>−</sup>-N = ${vn(no2, 2)} mg/L</strong>.<br/>Tính <strong>TKN</strong>, <strong>N<sub>hữu cơ</sub></strong> và <strong>TN</strong> (mg N/L).`,
          fields: [
            { id: 'tkn', label: 'TKN', unit: 'mg N/L', expected: Number(tkn.toFixed(1)), tolAbs: 0.2, tolRel: 0.008, display: vn(tkn, 1) },
            { id: 'norg', label: 'N hữu cơ', unit: 'mg N/L', expected: Number(norg.toFixed(1)), tolAbs: 0.2, tolRel: 0.01, display: vn(norg, 1) },
            { id: 'tn', label: 'Tổng nitơ TN', unit: 'mg N/L', expected: Number(tn.toFixed(1)), tolAbs: 0.2, tolRel: 0.008, display: vn(tn, 1) }
          ],
          hint: `TKN = (A − B)·N·14.007 / V<sub>mẫu</sub> ; N<sub>hc</sub> = TKN − NH<sub>4</sub><sup>+</sup>-N ; TN = TKN + NO<sub>3</sub><sup>−</sup>-N + NO<sub>2</sub><sup>−</sup>-N.`,
          solution: `<ol>
            <li>TKN = ${F(`(${vn(A, 2)} − ${vn(B, 2)}) × ${vn(N, 2)} × 14.007`, `${Vm}`)} = ${vn(tkn, 2)} ≈ <span class="ans-num">${vn(tkn, 1)} mg N/L</span>.</li>
            <li>N<sub>hữu cơ</sub> = ${vn(tkn, 2)} − ${vn(nh4, 1)} = <span class="ans-num">${vn(norg, 1)} mg N/L</span>.</li>
            <li>TN = ${vn(tkn, 2)} + ${vn(no3, 2)} + ${vn(no2, 2)} = ${vn(tn, 2)} ≈ <span class="ans-num">${vn(tn, 1)} mg N/L</span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD16 ===================== */
    {
      id: 'vd16', code: 'VD16', group: 'N', groupLabel: 'Các dạng Nitơ (NH₄⁺, TKN, TN)',
      title: 'Quy đổi ion Nitơ ↔ mg N/L',
      build(orig) {
        const no3 = orig ? 5.0 : pick([2.0, 5.0, 10.0, 15.0, 20.0, 45.0, 50.0]);
        const nh4N = orig ? 0.30 : pick([0.30, 0.50, 0.90, 1.50, 2.40, 5.00]);
        const no3N = no3 * 0.2259;
        const nh4 = nh4N / 0.7765;
        return {
          prompt: `Thực hiện các phép quy đổi sau (cho M<sub>N</sub> = 14,007; M<sub>NO₃⁻</sub> = 62,004; M<sub>NH₄⁺</sub> = 18,039 g/mol):<br/>
          <strong>a)</strong> <strong>${vn(no3, 1)} mg NO<sub>3</sub><sup>−</sup>/L</strong> tương đương bao nhiêu <strong>mg N/L</strong>?<br/>
          <strong>b)</strong> <strong>${vn(nh4N, 2)} mg NH<sub>4</sub><sup>+</sup>-N/L</strong> tương đương bao nhiêu <strong>mg NH<sub>4</sub><sup>+</sup>/L</strong>?`,
          fields: [
            { id: 'a', label: 'a) NO₃⁻-N', unit: 'mg N/L', expected: Number(no3N.toFixed(2)), tolAbs: 0.03, tolRel: 0.01, display: vn(no3N, 2) },
            { id: 'b', label: 'b) Ion NH₄⁺', unit: 'mg NH₄⁺/L', expected: Number(nh4.toFixed(2)), tolAbs: 0.02, tolRel: 0.01, display: vn(nh4, 2) }
          ],
          hint: `Ion → N: nhân (0,2259 cho NO<sub>3</sub><sup>−</sup>; 0,7765 cho NH<sub>4</sub><sup>+</sup>). N → Ion: chia cho hệ số đó.`,
          solution: `<ol>
            <li>NO<sub>3</sub><sup>−</sup>-N = ${vn(no3, 1)} × ${F('14,007', '62,004')} = ${vn(no3, 1)} × 0,2259 = <span class="ans-num">${vn(no3N, 2)} mg N/L</span>.</li>
            <li>NH<sub>4</sub><sup>+</sup> = ${vn(nh4N, 2)} × ${F('18,039', '14,007')} = ${vn(nh4N, 2)} / 0,7765 = <span class="ans-num">${vn(nh4, 2)} mg NH<sub>4</sub><sup>+</sup>/L</span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD17 ===================== */
    {
      id: 'vd17', code: 'VD17', group: 'P', groupLabel: 'Photpho (PO₄³⁻, TP)',
      title: 'Orthophosphat có pha loãng',
      build(orig) {
        const df = orig ? 5 : pick([2, 4, 5, 10]);
        const s = orig ? 0.8737 : rStep(0.7500, 0.9800, 0.0300);
        const a = orig ? 0.0033 : rStep(0.0015, 0.0050, 0.0005);
        const sy = orig ? 0.00118 : rStep(0.0009, 0.0016, 0.0001);
        const A = orig ? 0.210 : Number((s * rStep(0.18, 0.65, 0.04) + a).toFixed(3));
        const lod = 3 * sy / s;
        const cMeas = (A - a) / s;
        const cOrig = cMeas * df;
        const cPo4 = cOrig / 0.32614;
        return {
          prompt: `Sau khi pha loãng tỉ lệ <strong>1:${df}</strong> (hệ số pha loãng D<sub>f</sub> = ${df}), mẫu nước đo so màu xanh molypden cho <strong>A = ${vn(A, 3)}</strong>. Đường chuẩn (0–0,80 mg P/L): <strong>A = ${vn(s, 4)}·C + ${vn(a, 4)}</strong>, <strong>s<sub>y</sub> = ${vn(sy, 5)}</strong>.<br/>Tính <strong>LOD</strong> (dung dịch đo), nồng độ mẫu gốc theo <strong>mg P/L</strong> và <strong>mg PO<sub>4</sub><sup>3−</sup>/L</strong>.`,
          fields: [
            { id: 'lod', label: 'LOD (dd đo)', unit: 'mg P/L', expected: Number(lod.toFixed(4)), tolAbs: 0.0004, tolRel: 0.04, display: vn(lod, 4) },
            { id: 'cp', label: 'C(P) mẫu gốc', unit: 'mg P/L', expected: Number(cOrig.toFixed(2)), tolAbs: 0.03, tolRel: 0.01, display: vn(cOrig, 2) },
            { id: 'cpo4', label: 'C(PO₄³⁻) mẫu gốc', unit: 'mg PO₄³⁻/L', expected: Number(cPo4.toFixed(2)), tolAbs: 0.05, tolRel: 0.01, display: vn(cPo4, 2) }
          ],
          hint: `Tính C<sub>đo</sub> = (A − a)/s, nhân D<sub>f</sub> để ra mẫu gốc, rồi chia <strong>0,3261</strong> (M<sub>P</sub>/M<sub>PO₄³⁻</sub>) để đổi sang PO<sub>4</sub><sup>3−</sup>.`,
          solution: `<ol>
            <li>LOD = ${F(`3 × ${vn(sy, 5)}`, vn(s, 4))} = <span class="ans-num">${vn(lod, 4)} mg P/L</span>.</li>
            <li>C<sub>đo</sub> = ${F(`${vn(A, 3)} − ${vn(a, 4)}`, vn(s, 4))} = <strong>${vn(cMeas, 4)} mg P/L</strong>.</li>
            <li>C<sub>mẫu</sub> = ${vn(cMeas, 4)} × ${df} = ${vn(cOrig, 4)} ≈ <span class="ans-num">${vn(cOrig, 2)} mg P/L</span>.</li>
            <li>C<sub>PO₄³⁻</sub> = ${vn(cOrig, 4)} / 0,32614 = <span class="ans-num">${vn(cPo4, 2)} mg PO<sub>4</sub><sup>3−</sup>/L</span>.</li>
          </ol>`
        };
      }
    },

    /* ===================== VD18 ===================== */
    {
      id: 'vd18', code: 'VD18', group: 'P', groupLabel: 'Photpho (PO₄³⁻, TP)',
      title: 'Phân tách các dạng Photpho',
      build(orig) {
        const tp = orig ? 1.18 : rStep(0.80, 3.60, 0.12);
        const pr = orig ? 0.42 : Number((tp * rStep(0.20, 0.65, 0.05)).toFixed(2));
        const other = tp - pr;
        const pct = (other / tp) * 100;
        return {
          prompt: `Một mẫu nước có photpho phản ứng (orthophosphat, không phá mẫu) là <strong>${vn(pr, 2)} mg P/L</strong> và photpho tổng sau phá persulfat là <strong>TP = ${vn(tp, 2)} mg P/L</strong>.<br/>Tính phần <strong>photpho thủy phân + hữu cơ</strong> (gồm cả dạng hạt) và <strong>tỉ trọng (%)</strong> của nó trong tổng photpho.`,
          fields: [
            { id: 'oth', label: 'P(thủy phân + hữu cơ)', unit: 'mg P/L', expected: Number(other.toFixed(2)), tolAbs: 0.02, tolRel: 0.01, display: vn(other, 2) },
            { id: 'pct', label: 'Tỉ trọng trong TP', unit: '%', expected: Number(pct.toFixed(1)), tolAbs: 0.6, tolRel: 0.015, display: vn(pct, 1) }
          ],
          hint: `P<sub>thủy phân + hữu cơ</sub> = TP − P<sub>phản ứng</sub> ; % = (phần đó / TP) × 100%.`,
          solution: `<ol>
            <li>P<sub>thủy phân + hữu cơ</sub> = ${vn(tp, 2)} − ${vn(pr, 2)} = <span class="ans-num">${vn(other, 2)} mg P/L</span>.</li>
            <li>Tỉ trọng = ${F(vn(other, 2), vn(tp, 2))} × 100% = ${vn(pct, 1)}% (<span class="ans-num">≈ ${Math.round(pct)}%</span>).</li>
          </ol>`
        };
      }
    },

    /* ===================== VD19 ===================== */
    {
      id: 'vd19', code: 'VD19', group: 'CL', groupLabel: 'Clorua (Cl⁻)',
      title: 'Clorua bằng phương pháp Mohr',
      build(orig) {
        const Vm = orig ? 100 : pick([50, 100]);
        const N = orig ? 0.0141 : pick([0.0141, 0.0200, 0.0250]);
        const B = orig ? 0.20 : rStep(0.15, 0.35, 0.05);
        const A = orig ? 8.20 : Number((B + rStep(3.0, 14.0, 0.5)).toFixed(2));
        const cl = (A - B) * N * 35450 / Vm;
        const nacl = cl * (58.443 / 35.453);
        const inRange = cl >= 5 && cl <= 150;
        return {
          prompt: `Lấy <strong>${Vm} mL</strong> mẫu nước chuẩn độ clorua theo phương pháp Mohr bằng AgNO<sub>3</sub> <strong>${vn(N, 4)} N</strong>, tiêu tốn <strong>A = ${vn(A, 2)} mL</strong>; mẫu trắng tiêu tốn <strong>B = ${vn(B, 2)} mL</strong>.<br/>Tính nồng độ <strong>Cl<sup>−</sup></strong> (mg/L) và quy đổi tương đương theo <strong>NaCl</strong> (M<sub>NaCl</sub> = 58,443; M<sub>Cl</sub> = 35,453 g/mol).`,
          fields: [
            { id: 'cl', label: 'Nồng độ Cl⁻', unit: 'mg Cl⁻/L', expected: Number(cl.toFixed(1)), tolAbs: 0.25, tolRel: 0.008, display: vn(cl, 1) },
            { id: 'nacl', label: 'Tương đương NaCl', unit: 'mg NaCl/L', expected: Number(nacl.toFixed(1)), tolAbs: 0.35, tolRel: 0.01, display: vn(nacl, 1) }
          ],
          hint: `C<sub>Cl⁻</sub> = (A − B)·N·35.450 / V<sub>mẫu</sub> ; C<sub>NaCl</sub> = C<sub>Cl⁻</sub> × (58,443 / 35,453).`,
          solution: `<ol>
            <li>C<sub>Cl⁻</sub> = ${F(`(${vn(A, 2)} − ${vn(B, 2)}) × ${vn(N, 4)} × 35.450`, `${Vm}`)} = ${vn(cl, 2)} ≈ <span class="ans-num">${vn(cl, 1)} mg Cl<sup>−</sup>/L</span> (${inRange ? 'nằm trong dải tối ưu 5–150 mg/L của ISO 9297' : 'nằm ngoài dải 5–150 mg/L — nên pha loãng mẫu nếu &gt; 150'}).</li>
            <li>C<sub>NaCl</sub> = ${vn(cl, 2)} × ${F('58,443', '35,453')} = <span class="ans-num">${vn(nacl, 1)} mg NaCl/L</span>${orig ? ' <em>(file gốc dùng hệ số làm tròn 1,65 × 40,0 ≈ 66,0 mg/L)</em>' : ''}.</li>
          </ol>`
        };
      }
    },

    /* ===================== 6 BÀI MỞ RỘNG THAM KHẢO (CHƯƠNG 2–5) ===================== */
    {
      id: 'ex-ch2-mu', code: 'C2.1', group: 'BONUS', bonus: true, groupLabel: 'Mở rộng tham khảo (Ch.2–5)',
      title: 'Lực ion μ & Hoạt độ Ca²⁺',
      build(orig) {
        const cCa = orig ? 0.012 : rStep(0.005, 0.025, 0.005);
        const cCl = orig ? 0.024 : cCa * 2;
        const mu = 0.5 * (cCa * 4 + cCl * 1);
        const lgf = -0.5 * 4 * Math.sqrt(mu) / (1 + Math.sqrt(mu));
        const f = Math.pow(10, lgf);
        const aCa = f * cCa;
        return {
          prompt: `Một mẫu nước ngầm chứa <strong>Ca<sup>2+</sup> = ${vn(cCa, 3)} M</strong> và <strong>Cl<sup>−</sup> = ${vn(cCl, 3)} M</strong> (μ ≤ 0,1 M).<br/>Tính lực ion <strong>μ</strong>, hệ số hoạt độ <strong>f(Ca<sup>2+</sup>)</strong> (theo Debye–Hückel mở rộng) và hoạt độ <strong>a(Ca<sup>2+</sup>)</strong>.`,
          fields: [
            { id: 'mu', label: 'Lực ion μ', unit: 'M', expected: Number(mu.toFixed(4)), tolAbs: 0.001, tolRel: 0.015, display: vn(mu, 3) },
            { id: 'f', label: 'Hệ số hoạt độ f(Ca²⁺)', unit: '—', expected: Number(f.toFixed(3)), tolAbs: 0.01, tolRel: 0.02, display: vn(f, 3) },
            { id: 'a', label: 'Hoạt độ a(Ca²⁺)', unit: 'M', expected: Number(aCa.toFixed(5)), tolAbs: 0.0003, tolRel: 0.02, display: vn(aCa, 5) }
          ],
          hint: `μ = 0,5·Σ(C<sub>i</sub>·Z<sub>i</sub>²). Với Z = 2: lg f = −0,5 × 4 × √μ / (1 + √μ) ⇒ f = 10<sup>lg f</sup> ; a = f·C.`,
          solution: `<ol>
            <li>μ = 0,5 × [${vn(cCa, 3)}×4 + ${vn(cCl, 3)}×1] = <span class="ans-num">${vn(mu, 3)} M</span>.</li>
            <li>lg f(Ca<sup>2+</sup>) = −2,0 × ${F(vn(Math.sqrt(mu), 4), vn(1 + Math.sqrt(mu), 4))} = ${vn(lgf, 4)} ⇒ f = <span class="ans-num">${vn(f, 3)}</span>.</li>
            <li>a(Ca<sup>2+</sup>) = ${vn(f, 3)} × ${vn(cCa, 3)} = <span class="ans-num">${vn(aCa, 5)} M</span>.</li>
          </ol>`
        };
      }
    },
    {
      id: 'ex-ch2-alk', code: 'C2.2', group: 'BONUS', bonus: true, groupLabel: 'Mở rộng tham khảo (Ch.2–5)',
      title: 'Độ kiềm p-Alk & m-Alk',
      build(orig) {
        const Vm = orig ? 100 : pick([50, 100]);
        const Nhcl = orig ? 0.010 : pick([0.010, 0.020]);
        const vp = orig ? 2.0 : rStep(1.0, 5.0, 0.5);
        const vadd = orig ? 14.0 : rStep(8.0, 20.0, 1.0);
        const vtot = vp + vadd;
        const pAlk = vp * Nhcl * 1000 / Vm;
        const mAlk = vtot * Nhcl * 1000 / Vm;
        return {
          prompt: `Lấy <strong>${Vm} mL</strong> mẫu nước mặt chuẩn độ bằng HCl <strong>${vn(Nhcl, 3)} M</strong>. Đến phenolphtalein (pH 8,3) tốn <strong>${vn(vp, 1)} mL</strong>; chuẩn tiếp đến methyl cam (pH 4,3) tốn <em>thêm</em> <strong>${vn(vadd, 1)} mL</strong>.<br/>Tính <strong>p-Alk</strong> và <strong>m-Alk</strong> theo <strong>mg CaCO<sub>3</sub>/L</strong>.`,
          fields: [
            { id: 'p', label: 'p-Alk', unit: 'mg CaCO₃/L', expected: Number((pAlk * 50).toFixed(1)), tolAbs: 0.4, tolRel: 0.01, display: vn(pAlk * 50, 1) },
            { id: 'm', label: 'm-Alk (tổng)', unit: 'mg CaCO₃/L', expected: Number((mAlk * 50).toFixed(1)), tolAbs: 0.6, tolRel: 0.01, display: vn(mAlk * 50, 1) }
          ],
          hint: `Alk (mđl/L) = V<sub>HCl</sub>·N·1000 / V<sub>mẫu</sub>. Đổi sang mg CaCO<sub>3</sub>/L: <strong>nhân 50</strong>. Chú ý V<sub>tổng</sub> = V<sub>p</sub> + V<sub>thêm</sub>!`,
          solution: `<ol>
            <li>p-Alk = (${vn(vp, 1)} × ${vn(Nhcl, 3)} × 1000) / ${Vm} = ${vn(pAlk, 2)} mđl/L × 50 = <span class="ans-num">${vn(pAlk * 50, 1)} mg CaCO<sub>3</sub>/L</span>.</li>
            <li>V<sub>tổng</sub> = ${vn(vp, 1)} + ${vn(vadd, 1)} = ${vn(vtot, 1)} mL ⇒ m-Alk = ${vn(mAlk, 2)} mđl/L × 50 = <span class="ans-num">${vn(mAlk * 50, 1)} mg CaCO<sub>3</sub>/L</span>.</li>
          </ol>`
        };
      }
    },
    {
      id: 'ex-ch2-hard', code: 'C2.3', group: 'BONUS', bonus: true, groupLabel: 'Mở rộng tham khảo (Ch.2–5)',
      title: 'Độ cứng tạm thời & vĩnh cửu',
      build(orig) {
        const nCa = orig ? 4.0 : rStep(2.0, 6.0, 0.5);
        const nMg = orig ? 2.0 : rStep(1.0, 3.0, 0.5);
        const tot = nCa + nMg;
        const nHco3 = orig ? 4.0 : rStep(1.5, tot - 0.5, 0.5);
        const caMg = nCa * 20.04, mgMg = nMg * 12.16, hco3Mg = nHco3 * 61.0;
        const temp = Math.min(tot, nHco3);
        const perm = tot - temp;
        return {
          prompt: `Mẫu nước ngầm chứa <strong>Ca<sup>2+</sup> = ${vn(caMg, 2)} mg/L</strong>, <strong>Mg<sup>2+</sup> = ${vn(mgMg, 2)} mg/L</strong> và <strong>HCO<sub>3</sub><sup>−</sup> = ${vn(hco3Mg, 1)} mg/L</strong> (cho E<sub>Ca²⁺</sub> = 20,04; E<sub>Mg²⁺</sub> = 12,16; E<sub>HCO₃⁻</sub> = 61,0 mg/mđl).<br/>Tính <strong>tổng độ cứng</strong>, <strong>độ cứng tạm thời</strong> và <strong>vĩnh cửu</strong> theo <strong>mg CaCO<sub>3</sub>/L</strong>.`,
          fields: [
            { id: 't', label: 'Tổng độ cứng', unit: 'mg CaCO₃/L', expected: Number((tot * 50).toFixed(1)), tolAbs: 1.0, tolRel: 0.01, display: vn(tot * 50, 1) },
            { id: 'tt', label: 'Độ cứng tạm thời', unit: 'mg CaCO₃/L', expected: Number((temp * 50).toFixed(1)), tolAbs: 1.0, tolRel: 0.01, display: vn(temp * 50, 1) },
            { id: 'vc', label: 'Độ cứng vĩnh cửu', unit: 'mg CaCO₃/L', expected: Number((perm * 50).toFixed(1)), tolAbs: 1.0, tolRel: 0.01, display: vn(perm * 50, 1) }
          ],
          hint: `Đổi từng ion sang mđl/L = C(mg/L) / E. Tổng = N(Ca) + N(Mg); Tạm thời = min(Tổng, N(HCO₃⁻)); Vĩnh cửu = Tổng − Tạm thời. Nhân 50 ra mg CaCO₃/L.`,
          solution: `<ol>
            <li>N(Ca<sup>2+</sup>) = ${vn(nCa, 2)} ; N(Mg<sup>2+</sup>) = ${vn(nMg, 2)} ; N(HCO<sub>3</sub><sup>−</sup>) = ${vn(nHco3, 2)} mđl/L.</li>
            <li>Tổng = ${vn(tot, 2)} mđl/L = <span class="ans-num">${vn(tot * 50, 1)} mg CaCO<sub>3</sub>/L</span>.</li>
            <li>Tạm thời = ${vn(temp, 2)} mđl/L = <span class="ans-num">${vn(temp * 50, 1)} mg CaCO<sub>3</sub>/L</span> ; Vĩnh cửu = ${vn(perm, 2)} mđl/L = <span class="ans-num">${vn(perm * 50, 1)} mg CaCO<sub>3</sub>/L</span>.</li>
          </ol>`
        };
      }
    },
    {
      id: 'ex-ch3-gas', code: 'C3.1', group: 'BONUS', bonus: true, groupLabel: 'Mở rộng tham khảo (Ch.2–5)',
      title: 'Quy đổi SO₂ & Lọc nối tiếp',
      build(orig) {
        const ppm = orig ? 0.15 : rStep(0.08, 0.35, 0.03);
        const ug = (ppm * 64.06 / 24.45) * 1000;
        const e1 = orig ? 80 : pick([70, 75, 80, 85]);
        const e2 = orig ? 98 : pick([95, 97, 98, 99]);
        const etot = (1 - (1 - e1 / 100) * (1 - e2 / 100)) * 100;
        return {
          prompt: `<strong>a)</strong> Quy đổi nồng độ SO<sub>2</sub> = <strong>${vn(ppm, 2)} ppmv</strong> (25 °C, 1 atm; M = 64,06 g/mol; V<sub>mol</sub> = 24,45 L) sang <strong>µg/m³</strong>.<br/>
          <strong>b)</strong> Hệ thống lọc bụi nối tiếp Cyclone (η<sub>1</sub> = <strong>${e1}%</strong>) + ESP (η<sub>2</sub> = <strong>${e2}%</strong>). Tính hiệu suất toàn phần <strong>η<sub>tổng</sub></strong> (%).`,
          fields: [
            { id: 'ug', label: 'a) C(SO₂)', unit: 'µg/m³', expected: Math.round(ug), tolAbs: 3, tolRel: 0.01, display: vn(ug, 0) },
            { id: 'et', label: 'b) η_tổng', unit: '%', expected: Number(etot.toFixed(2)), tolAbs: 0.1, tolRel: 0.005, display: vn(etot, 2) }
          ],
          hint: `C(mg/m³) = ppmv × M / 24,45 (× 1000 ra µg/m³). η<sub>tổng</sub> = 1 − (1 − η<sub>1</sub>)(1 − η<sub>2</sub>).`,
          solution: `<ol>
            <li>C(SO<sub>2</sub>) = (${vn(ppm, 2)} × 64,06) / 24,45 = ${vn(ug / 1000, 3)} mg/m³ = <span class="ans-num">${vn(ug, 0)} µg/m³</span>.</li>
            <li>η<sub>tổng</sub> = [1 − (1 − ${vn(e1 / 100, 2)})×(1 − ${vn(e2 / 100, 2)})] × 100% = <span class="ans-num">${vn(etot, 2)}%</span>.</li>
          </ol>`
        };
      }
    },
    {
      id: 'ex-ch4-cec', code: 'C4.1', group: 'BONUS', bonus: true, groupLabel: 'Mở rộng tham khảo (Ch.2–5)',
      title: 'CEC & Độ bão hòa bazơ (%BS)',
      build(orig) {
        const ca = orig ? 8.0 : rStep(5.0, 12.0, 1.0);
        const mg = orig ? 2.4 : rStep(1.5, 4.0, 0.5);
        const k = orig ? 0.6 : rStep(0.3, 1.2, 0.3);
        const na = orig ? 0.2 : rStep(0.1, 0.5, 0.1);
        const h = orig ? 1.5 : rStep(0.8, 3.0, 0.2);
        const al = orig ? 2.3 : rStep(1.0, 4.0, 0.5);
        const teb = ca + mg + k + na;
        const cec = teb + h + al;
        const bs = (teb / cec) * 100;
        return {
          prompt: `Phân tích 100 g đất khô thu được các cation trao đổi (meq/100g): <strong>Ca<sup>2+</sup> = ${vn(ca, 1)}</strong>; <strong>Mg<sup>2+</sup> = ${vn(mg, 1)}</strong>; <strong>K<sup>+</sup> = ${vn(k, 1)}</strong>; <strong>Na<sup>+</sup> = ${vn(na, 1)}</strong>; <strong>H<sup>+</sup> = ${vn(h, 1)}</strong>; <strong>Al<sup>3+</sup> = ${vn(al, 1)}</strong>.<br/>Tính <strong>CEC</strong> và <strong>độ bão hòa bazơ (%BS)</strong>.`,
          fields: [
            { id: 'cec', label: 'CEC', unit: 'meq/100g', expected: Number(cec.toFixed(1)), tolAbs: 0.15, tolRel: 0.01, display: vn(cec, 1) },
            { id: 'bs', label: '%BS', unit: '%', expected: Number(bs.toFixed(2)), tolAbs: 0.3, tolRel: 0.01, display: vn(bs, 2) }
          ],
          hint: `CEC = tổng tất cả 6 cation. %BS = [(Ca + Mg + K + Na) / CEC] × 100%.`,
          solution: `<ol>
            <li>CEC = ${vn(ca, 1)} + ${vn(mg, 1)} + ${vn(k, 1)} + ${vn(na, 1)} + ${vn(h, 1)} + ${vn(al, 1)} = <span class="ans-num">${vn(cec, 1)} meq/100g</span>.</li>
            <li>TEB = ${vn(teb, 1)} meq/100g ⇒ %BS = (${vn(teb, 1)} / ${vn(cec, 1)}) × 100% = <span class="ans-num">${vn(bs, 2)}%</span> (${bs > 50 ? 'đất khá phì nhiêu' : 'đất nghèo bazơ, chua'}).</li>
          </ol>`
        };
      }
    },
    {
      id: 'ex-ch5-hq', code: 'C5.1', group: 'BONUS', bonus: true, groupLabel: 'Mở rộng tham khảo (Ch.2–5)',
      title: 'Rủi ro HQ & Sinh thái RQ',
      build(orig) {
        const bw = orig ? 60 : pick([20, 50, 60, 70]);
        const ir = orig ? 2.0 : pick([1.5, 2.0]);
        const cAs = orig ? 0.05 : rStep(0.02, 0.08, 0.01);
        const add = cAs * ir / bw;
        const hq = add / 0.0003;
        const mec = orig ? 0.005 : rStep(0.002, 0.012, 0.002);
        const lc50 = orig ? 0.010 : pick([0.010, 0.020, 0.050]);
        const pnec = lc50 / 1000;
        const rq = mec / pnec;
        return {
          prompt: `<strong>a)</strong> Người nặng <strong>${bw} kg</strong> uống <strong>${vn(ir, 1)} L/ngày</strong> nước chứa Arsen <strong>${vn(cAs, 2)} mg/L</strong> (RfD = 0,0003 mg/kg·ngày). Tính thương số rủi ro <strong>HQ</strong>.<br/>
          <strong>b)</strong> Chlorpyrifos trong nước có <strong>MEC = ${vn(mec, 3)} mg/L</strong>, <strong>LC<sub>50</sub> = ${vn(lc50, 3)} mg/L</strong>, AF = 1000. Tính <strong>RQ</strong>.`,
          fields: [
            { id: 'hq', label: 'a) HQ (Arsen)', unit: '—', expected: Number(hq.toFixed(2)), tolAbs: 0.08, tolRel: 0.02, display: vn(hq, 2) },
            { id: 'rq', label: 'b) RQ sinh thái', unit: '—', expected: Math.round(rq), tolAbs: 2, tolRel: 0.015, display: vn(rq, 0) }
          ],
          hint: `ADD = (C × IR) / BW ; HQ = ADD / RfD. PNEC = LC<sub>50</sub> / AF ; RQ = MEC / PNEC.`,
          solution: `<ol>
            <li>ADD = (${vn(cAs, 2)} × ${vn(ir, 1)}) / ${bw} = ${vn(add, 5)} mg/kg·ngày ⇒ HQ = ${vn(add, 5)} / 0,0003 = <span class="ans-num">${vn(hq, 2)}</span> (${hq > 1 ? 'vượt ngưỡng an toàn!' : 'an toàn'}).</li>
            <li>PNEC = ${vn(lc50, 3)} / 1000 = ${vn(pnec, 6)} mg/L ⇒ RQ = ${vn(mec, 3)} / ${vn(pnec, 6)} = <span class="ans-num">${vn(rq, 0)}</span>.</li>
          </ol>`
        };
      }
    }
  ];
})();
