// ত্রিভুজের বাহু (三角边关系) — কোন তিনটা কাঠি দিয়ে ত্রিভুজ হয়?
Lab.register({
  id: 'triangle-sides', order: 35, name: 'ত্রিভুজের বাহু', en: 'Triangle sides', zh: '三角边关系', cat: 'geometry', grades: [4, 5],
  desc: 'দুই বাহুর যোগ > তৃতীয় বাহু',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 54L32 10L56 54Z" fill="none" stroke-width="5" stroke-linejoin="round" stroke="#1c7ed6"/><circle cx="8" cy="54" r="4" fill="#e03131"/><circle cx="32" cy="10" r="4" fill="#e03131"/><circle cx="56" cy="54" r="4" fill="#e03131"/></svg>',
  help: '<p><b>কী শিখবে:</b> ত্রিভুজের যেকোনো দুই বাহুর যোগফল তৃতীয় বাহুর চেয়ে বড় হতে হয়। আর তিন কোণের যোগফল সবসময় ১৮০°।</p><ul><li>তিনটা কাঠির দৈর্ঘ্য বদলাও। জোড়া না লাগলে লাল দাগে দেখাবে কেন হচ্ছে না।</li><li>ত্রিভুজের ধরন (সমবাহু, সমদ্বিবাহু, বিষমবাহু; সূক্ষ্ম/সমকোণী/স্থূলকোণী) নিজে থেকে বলে দেবে।</li></ul>',
  mount(root, U) {
    let a = 6, b = 5, c = 7;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 520 400" id="ts"></svg><div class="box" id="tsS"><div id="tsI" style="font-size:18px"></div></div></div>';
    const svg = root.querySelector('#ts'), box = root.querySelector('#tsS');
    const sl = [U.slider('ক (লাল)', 1, 12, a, 1, v => { a = v; draw(); }), U.slider('খ (নীল)', 1, 12, b, 1, v => { b = v; draw(); }), U.slider('গ (সবুজ)', 1, 12, c, 1, v => { c = v; draw(); })];
    box.prepend(...sl);
    let was = null;
    function draw() {
      svg.innerHTML = ''; const k = 30, ok = a + b > c && a + c > b && b + c > a, ox = 260 - c * k / 2, oy = 330;
      U.svg('path', { d: `M${ox} ${oy}h${c * k}`, stroke: '#0ca678', 'stroke-width': 10, 'stroke-linecap': 'round' }, svg);
      let A = 0, B = 0, C = 0;
      if (ok) { const x = (b * b - a * a + c * c) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)); const px = ox + x * k, py = oy - y * k;
        U.svg('path', { d: `M${ox} ${oy}L${px} ${py}L${ox + c * k} ${oy}Z`, fill: 'rgba(28,126,214,.12)' }, svg);
        U.svg('path', { d: `M${ox} ${oy}L${px} ${py}`, stroke: '#1c7ed6', 'stroke-width': 10, 'stroke-linecap': 'round' }, svg); U.svg('path', { d: `M${ox + c * k} ${oy}L${px} ${py}`, stroke: '#e03131', 'stroke-width': 10, 'stroke-linecap': 'round' }, svg);
        const ang = (p, q, r) => Math.acos(U.clamp((p * p + q * q - r * r) / (2 * p * q), -1, 1)) * 180 / Math.PI; A = ang(b, c, a); B = ang(a, c, b); C = 180 - A - B;
        [[ox, oy, A, 20], [ox + c * k, oy, B, -60], [px, py, C, -10]].forEach(([x, y, v, dx]) => { const t = U.svg('text', { x: x + dx, y: y + (y === oy ? -12 : 34), 'font-size': 16, 'font-weight': 700, fill: 'var(--ink)' }, svg); t.textContent = U.bn(Math.round(v)) + '°'; });
      } else { U.svg('path', { d: `M${ox} ${oy}l${-b * k * .7} ${-b * k * .7}`, stroke: '#1c7ed6', 'stroke-width': 10, 'stroke-linecap': 'round' }, svg); U.svg('path', { d: `M${ox + c * k} ${oy}l${a * k * .7} ${-a * k * .7}`, stroke: '#e03131', 'stroke-width': 10, 'stroke-linecap': 'round' }, svg);
        const t = U.svg('text', { x: 260, y: 60, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#e03131' }, svg); t.textContent = 'জোড়া লাগছে না!'; }
      const s = [a, b, c].sort((x, y) => x - y), type = a === b && b === c ? 'সমবাহু' : a === b || b === c || a === c ? 'সমদ্বিবাহু' : 'বিষমবাহু', mx = Math.max(A, B, C), at = Math.abs(mx - 90) < .5 ? 'সমকোণী' : mx > 90 ? 'স্থূলকোণী' : 'সূক্ষ্মকোণী';
      root.querySelector('#tsI').innerHTML = ok ? `<b style="color:var(--ok)">✓ ত্রিভুজ হয়!</b><br>${U.bn(s[0])} + ${U.bn(s[1])} = ${U.bn(s[0] + s[1])} &gt; ${U.bn(s[2])}<br>ধরন: <b>${type}, ${at}</b><br>কোণের যোগফল = ${U.bn(Math.round(A))}° + ${U.bn(Math.round(B))}° + ${U.bn(Math.round(C))}° = ১৮০°` : `<b style="color:#e03131">✗ ত্রিভুজ হয় না</b><br>ছোট দুটো: ${U.bn(s[0])} + ${U.bn(s[1])} = ${U.bn(s[0] + s[1])}, যা ${U.bn(s[2])}-এর ${s[0] + s[1] === s[2] ? 'সমান (চ্যাপ্টা হয়ে যায়)' : 'চেয়ে ছোট'}।`;
      if (was !== null && was !== ok) Snd.play(ok ? 'good' : 'bad'); was = ok;
    }
    draw();
  }
});
