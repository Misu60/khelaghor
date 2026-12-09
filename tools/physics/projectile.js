// প্রক্ষেপক গতি — কামান ছোড়ো, লক্ষ্যভেদ করো
Lab.register({
  id: 'projectile', order: 200, name: 'প্রক্ষেপক গতি', en: 'Projectile motion', zh: '抛体运动', cat: 'motion', grades: [9, 10, 11, 12],
  desc: 'কোণ আর বেগ ঠিক করে লক্ষ্যভেদ',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 56h56" stroke="#1d2340" stroke-width="3"/><path d="M10 50Q30 0 54 52" fill="none" stroke="#7048e8" stroke-width="3" stroke-dasharray="4 3"/><rect x="4" y="44" width="14" height="8" rx="3" fill="#495057"/><circle cx="54" cy="50" r="5" fill="#e03131"/></svg>',
  help: '<p><b>কী শিখবে:</b> তির্যকভাবে ছোড়া বস্তু অধিবৃত্ত পথে চলে। অনুভূমিক বেগ ধ্রুব থাকে, উল্লম্ব বেগ অভিকর্ষে বদলায়।</p><ul><li>পাল্লা R = u² sin2θ / g · সর্বোচ্চ উচ্চতা H = u² sin²θ / 2g · উড্ডয়ন কাল T = 2u sinθ / g</li><li>৪৫° কোণে পাল্লা সবচেয়ে বেশি। ৩০° আর ৬০°-এ পাল্লা একই — চেষ্টা করে দেখো!</li><li>লাল পতাকায় লাগাতে পারলে জিতবে। চাঁদ বা মঙ্গলে g বদলে দেখো।</li></ul>',
  mount(root, U) {
    let th = 45, u = 20, g = 9.8, target = 30, shots = [], raf, flying = false;
    root.innerHTML = '<div class="row" id="pjM"></div><svg class="fig" viewBox="0 0 800 400" id="pj"></svg><div class="col2"><div id="pjS"></div><div class="box" id="pjI" style="font-size:17px"></div></div><div class="row" id="pjC"></div>';
    const svg = root.querySelector('#pj'), gx = 50, gy = 360;
    const scale = () => 700 / 80;
    function scene(ball) {
      const k = scale(); svg.innerHTML = `<rect width="800" height="${gy}" fill="#e7f5ff"/><rect y="${gy}" width="800" height="40" fill="#8ce99a"/>`;
      for (let m = 10; m <= 80; m += 10) { const t = U.svg('text', { x: gx + m * k, y: gy + 26, 'text-anchor': 'middle', 'font-size': 13, fill: '#2b8a3e' }, svg); t.textContent = U.bn(m) + 'মি'; }
      U.svg('path', { d: `M${gx + target * k} ${gy}v-50l26 10-26 10`, fill: '#e03131', stroke: '#1d2340', 'stroke-width': 2 }, svg); U.svg('rect', { x: gx + target * k - 22, y: gy - 6, width: 44, height: 6, fill: '#e03131' }, svg);
      shots.forEach((s, i) => U.svg('path', { d: s, fill: 'none', stroke: i === shots.length - 1 ? '#7048e8' : '#adb5bd', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, svg));
      const a = th * Math.PI / 180; U.svg('rect', { x: gx - 10, y: gy - 12, width: 60, height: 14, rx: 6, fill: '#495057', transform: `rotate(${-th} ${gx} ${gy - 5})` }, svg); U.svg('circle', { cx: gx, cy: gy - 4, r: 14, fill: '#343a40' }, svg);
      if (ball) U.svg('circle', { cx: ball[0], cy: ball[1], r: 9, fill: '#e8590c', stroke: '#1d2340', 'stroke-width': 2 }, svg);
      const R = u * u * Math.sin(2 * a) / g, H = (u * Math.sin(a)) ** 2 / (2 * g), T = 2 * u * Math.sin(a) / g;
      root.querySelector('#pjI').innerHTML = `<div class="kv"><span>পাল্লা R =</span><b>${U.num(R, 1)} মি</b><span>সর্বোচ্চ উচ্চতা H =</span><b>${U.num(H, 1)} মি</b><span>উড্ডয়ন কাল T =</span><b>${U.num(T, 2)} সে</b><span>লক্ষ্য =</span><b>${U.bn(target)} মি</b></div>`;
    }
    function fire() {
      if (flying) return; flying = true; Snd.play('whoosh'); const a = th * Math.PI / 180, k = scale(), vx = u * Math.cos(a), vy = u * Math.sin(a), T = 2 * vy / g; let t = 0, d = `M${gx} ${gy}`; const t0 = performance.now();
      const step = now => { if (!svg.isConnected) return; t = Math.min(T, (now - t0) / 1000 * 1.6); const x = vx * t, y = vy * t - g * t * t / 2, px = gx + x * k, py = gy - y * k; d += `L${px.toFixed(1)} ${py.toFixed(1)}`; shots[shots.length] = d; scene([px, py]); shots.pop();
        if (t < T && px < 800) raf = requestAnimationFrame(step); else { shots.push(d); if (shots.length > 6) shots.shift(); flying = false; const R = vx * T; scene([gx + R * k, gy]); Snd.play('drop', .6);
          if (Math.abs(R - target) <= 1.5) { U.win('লক্ষ্যভেদ! 🎯'); target = U.rand(15, 70); setTimeout(() => scene(), 1600); } else U.toast(R < target ? 'একটু কম — ' + U.num(target - R, 1) + ' মি বাকি' : 'একটু বেশি — ' + U.num(R - target, 1) + ' মি পার', 'bad'); } };
      raf = requestAnimationFrame(step);
    }
    root.querySelector('#pjS').append(U.slider('কোণ θ', 5, 85, th, 1, v => { th = v; scene(); }, v => U.bn(v) + '°'), U.slider('আদিবেগ u (মি/সে)', 5, 30, u, 1, v => { u = v; scene(); }));
    root.querySelector('#pjM').append(U.seg([['9.8', 'পৃথিবী g = ৯.৮'], ['1.62', 'চাঁদ ১.৬২'], ['3.71', 'মঙ্গল ৩.৭১']], '9.8', v => { g = +v; shots = []; scene(); }));
    root.querySelector('#pjC').append(U.btn('🔥 ছোড়ো', fire, 'pri'), U.btn('নতুন লক্ষ্য', () => { target = U.rand(15, 70); shots = []; scene(); }), U.btn('পথ মুছো', () => { shots = []; scene(); }));
    scene();
    return () => cancelAnimationFrame(raf);
  }
});
