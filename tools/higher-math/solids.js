// পরিমিতি — ঘনবস্তুর আয়তন ও পৃষ্ঠতল
Lab.register({
  id: 'solids', order: 130, name: 'ঘনবস্তুর আয়তন ও তল', en: 'Volume & surface area', zh: '立体图形的体积', cat: 'mensuration', grades: [7, 8, 9, 10],
  desc: 'ঘনক, বেলন, কোণক, গোলক…',
  icon: '<svg viewBox="0 0 64 64"><ellipse cx="20" cy="14" rx="12" ry="4" fill="#63e6be" stroke="#1d2340" stroke-width="1.5"/><path d="M8 14v34a12 4 0 0 0 24 0V14" fill="#20c997" stroke="#1d2340" stroke-width="1.5"/><path d="M38 52L48 12L58 52Z" fill="#ffd43b" stroke="#1d2340" stroke-width="1.5"/><ellipse cx="48" cy="52" rx="10" ry="3.5" fill="#fab005" stroke="#1d2340" stroke-width="1.5"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রতিটি ঘনবস্তুর আয়তন (ভেতরে কতটা জায়গা) আর সমগ্রতলের ক্ষেত্রফল (বাইরে মোড়াতে কত কাগজ লাগবে)।</p><ul><li>আকার বাছো, স্লাইডারে মাপ বদলাও — ছবি আর হিসাব দুটোই বদলাবে।</li><li>আর্কিমিডিসের আবিষ্কার: একই ব্যাসার্ধ ও উচ্চতার কোণক : গোলক : বেলন = ১ : ২ : ৩ (যখন h = 2r)।</li></ul>',
  mount(root, U) {
    let shape = 'cyl', r = 3, h = 6, l = 5, w = 4;
    const F = {
      cube: { n: 'ঘনক', p: ['a'], V: () => l ** 3, S: () => 6 * l * l, fv: 'a³', fs: '৬a²' },
      cuboid: { n: 'আয়তাকার ঘনবস্তু', p: ['l', 'w', 'h'], V: () => l * w * h, S: () => 2 * (l * w + w * h + h * l), fv: 'l × w × h', fs: '২(lw + wh + hl)' },
      cyl: { n: 'বেলন (সিলিন্ডার)', p: ['r', 'h'], V: () => Math.PI * r * r * h, S: () => 2 * Math.PI * r * (r + h), fv: 'πr²h', fs: '২πr(r + h)' },
      cone: { n: 'কোণক', p: ['r', 'h'], V: () => Math.PI * r * r * h / 3, S: () => Math.PI * r * (r + Math.hypot(r, h)), fv: '⅓πr²h', fs: 'πr(r + ℓ), ℓ = √(r² + h²)' },
      sphere: { n: 'গোলক', p: ['r'], V: () => 4 / 3 * Math.PI * r ** 3, S: () => 4 * Math.PI * r * r, fv: '⁴⁄₃πr³', fs: '৪πr²' },
      pyramid: { n: 'বর্গভূমিক পিরামিড', p: ['a', 'h'], V: () => l * l * h / 3, S: () => l * l + 2 * l * Math.hypot(l / 2, h), fv: '⅓a²h', fs: 'a² + ২a × হেলানো উচ্চতা' }
    };
    root.innerHTML = '<div class="row" id="soM"></div><div class="col2"><svg class="fig" viewBox="0 0 480 440" id="so"></svg><div class="box"><div id="soS"></div><div id="soI" style="font-size:18px"></div></div></div>';
    const svg = root.querySelector('#so'), P = (d, a) => U.svg('path', Object.assign({ d, stroke: '#1d2340', 'stroke-width': 2, 'stroke-linejoin': 'round' }, a), svg);
    function draw() {
      svg.innerHTML = ''; const k = 300 / Math.max(2 * r, h, l, w, 1) * .9, cx = 240, by = 380;
      if (shape === 'cyl') { const R = r * k, H = h * k; P(`M${cx - R} ${by - H}V${by}A${R} ${R * .3} 0 0 0 ${cx + R} ${by}V${by - H}`, { fill: '#20c997' }); U.svg('ellipse', { cx, cy: by - H, rx: R, ry: R * .3, fill: '#63e6be', stroke: '#1d2340', 'stroke-width': 2 }, svg); P(`M${cx} ${by - H}h${R}`, { stroke: '#e03131', 'stroke-width': 3 }); P(`M${cx + R + 16} ${by}v${-H}`, { stroke: '#1c7ed6', 'stroke-width': 3 }); }
      else if (shape === 'cone') { const R = r * k, H = h * k; P(`M${cx - R} ${by}L${cx} ${by - H}L${cx + R} ${by}A${R} ${R * .3} 0 0 1 ${cx - R} ${by}Z`, { fill: '#ffd43b' }); P(`M${cx - R} ${by}A${R} ${R * .3} 0 0 1 ${cx + R} ${by}`, { fill: 'none', 'stroke-dasharray': '6 5' }); P(`M${cx} ${by}V${by - H}`, { stroke: '#1c7ed6', 'stroke-width': 3, 'stroke-dasharray': '6 4' }); P(`M${cx} ${by}h${R}`, { stroke: '#e03131', 'stroke-width': 3 }); }
      else if (shape === 'sphere') { const R = r * k * .9, cy = by - R - 10; U.svg('circle', { cx, cy, r: R, fill: 'url(#sg)', stroke: '#1d2340', 'stroke-width': 2 }, svg); svg.insertAdjacentHTML('afterbegin', '<defs><radialGradient id="sg" cx=".35" cy=".35"><stop offset="0" stop-color="#d0bfff"/><stop offset="1" stop-color="#7048e8"/></radialGradient></defs>'); U.svg('ellipse', { cx, cy, rx: R, ry: R * .25, fill: 'none', stroke: '#1d2340', 'stroke-dasharray': '6 5' }, svg); P(`M${cx} ${cy}h${R}`, { stroke: '#e03131', 'stroke-width': 3 }); }
      else { const L = (shape === 'cuboid' ? l : l) * k, W = (shape === 'cuboid' ? w : l) * k * .5, H = (shape === 'cube' ? l : h) * k, x = cx - L / 2 - W / 2, y = by;
        if (shape === 'pyramid') { const top = [x + L / 2 + W / 2, y - H - W / 2]; P(`M${x} ${y}h${L}l${W} ${-W}L${top}Z`, { fill: '#ffa94d' }); P(`M${x} ${y}h${L}L${top}Z`, { fill: '#ffc078' }); P(`M${x} ${y}l${W} ${-W}h${L}`, { fill: 'none', 'stroke-dasharray': '6 5' }); P(`M${x + W} ${y - W}L${top}`, { fill: 'none', 'stroke-dasharray': '6 5' }); }
        else { P(`M${x} ${y}h${L}v${-H}h${-L}Z`, { fill: '#74c0fc' }); P(`M${x} ${y - H}l${W} ${-W}h${L}l${-W} ${W}Z`, { fill: '#a5d8ff' }); P(`M${x + L} ${y}l${W} ${-W}v${-H}l${-W} ${W}Z`, { fill: '#4dabf7' }); } }
      const f = F[shape], fmt = v => U.num(v, 2);
      root.querySelector('#soI').innerHTML = `<b style="font-size:21px">${f.n}</b><div class="kv" style="margin-top:6px"><span>আয়তন =</span><b class="formula">${f.fv}</b><span></span><b style="color:#2b8a3e;font-size:22px">${fmt(f.V())} ঘন একক</b><span>সমগ্রতল =</span><b class="formula">${f.fs}</b><span></span><b style="color:#e67700;font-size:22px">${fmt(f.S())} বর্গ একক</b></div>${['cyl', 'cone', 'sphere'].includes(shape) ? `<p class="hint">একই r আর h = 2r হলে: কোণক = ${fmt(Math.PI * r * r * 2 * r / 3)}, গোলক = ${fmt(4 / 3 * Math.PI * r ** 3)}, বেলন = ${fmt(Math.PI * r * r * 2 * r)} → ১ : ২ : ৩</p>` : ''}`;
    }
    function sliders() { const S = root.querySelector('#soS'); S.innerHTML = ''; const map = { a: ['a (বাহু)', () => l, v => l = v], l: ['l (দৈর্ঘ্য)', () => l, v => l = v], w: ['w (প্রস্থ)', () => w, v => w = v], h: ['h (উচ্চতা)', () => h, v => h = v], r: ['r (ব্যাসার্ধ)', () => r, v => r = v] };
      F[shape].p.forEach(k => { const [lab, g, s] = map[k]; S.append(U.slider(lab, 1, 10, g(), 1, v => { s(v); draw(); })); }); }
    root.querySelector('#soM').append(U.seg(Object.keys(F).map(k => [k, F[k].n.split(' ')[0]]), shape, v => { shape = v; Snd.play('whoosh'); sliders(); draw(); }));
    sliders(); draw();
  }
});
