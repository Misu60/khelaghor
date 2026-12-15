/*
 * formula-world.js — সূত্রের জগৎ: গণিত, ক্যালকুলাস, পদার্থবিজ্ঞান, রসায়নের সূত্র চলমান ছবিতে
 *  প্রতিটা সূত্রে: স্লাইডারে মান বদলাও → অ্যানিমেশন আর ফল সাথে সাথে বদলায়;
 *  "🌍 বাস্তব জীবনে" (কোথায় কাজে লাগে) আর "💡 কেন এল" (কোন সমস্যা মেটাতে, কে/কখন)।
 *  প্রতিটা দৃশ্য সময়ের সূত্র থেকে আঁকা হয় (t দিলে অবস্থান) — তাই ধীর ফোনেও মসৃণ, আর আসল পদার্থবিজ্ঞান মেনে চলে।
 *  লেখা এই প্রকল্পের নিজের; সূত্র ও তথ্য পাঠ্যবইয়ের সর্বজনীন জ্ঞান।
 */
(function () {
  const SUBJ = [['math', '📐 গণিত', '📐 Math'], ['calc', '∫ ক্যালকুলাস', '∫ Calculus'], ['phys', '⚛️ পদার্থবিজ্ঞান', '⚛️ Physics'], ['chem', '🧪 রসায়ন', '🧪 Chemistry']];
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, sqrt = Math.sqrt, abs = Math.abs, min = Math.min, max = Math.max, pow = Math.pow, exp = Math.exp, log10 = Math.log10;
  const tri = (x, L) => { const m = ((x % (2 * L)) + 2 * L) % (2 * L); return m < L ? m : 2 * L - m; }; // বাক্সে বল লাফানোর (প্রতিফলন) সূত্র
  const rnd = i => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };      // নির্দিষ্ট "এলোমেলো" সংখ্যা
  const fmt = (x, d) => { if (!isFinite(x)) return '∞'; const a = abs(x); if (a !== 0 && (a >= 1e6 || a < 1e-3)) { const e = Math.floor(log10(a)); return (x / pow(10, e)).toFixed(2) + '×10^' + e; } return (+x.toFixed(d == null ? 2 : d)).toString(); };

  // ---------- আঁকার সাহায্যকারী ----------
  let FS = 1; // ছোট পর্দায় ছবির ভেতরের লেখা বড় করার গুণক
  const D = {
    bg(g, W, H) { g.fillStyle = '#f8f9fa'; g.fillRect(0, 0, W, H); },
    grid(g, W, H, s) { g.strokeStyle = '#e9ecef'; g.lineWidth = 1; g.beginPath(); for (let x = 0; x < W; x += s) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = 0; y < H; y += s) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); },
    ground(g, W, y) { g.fillStyle = '#c3e6cb'; g.fillRect(0, y, W, 6); g.fillStyle = '#d8c3a5'; g.fillRect(0, y + 6, W, 60); },
    ball(g, x, y, r, c) { const gr = g.createRadialGradient(x - r / 3, y - r / 3, r / 5, x, y, r); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, c); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill(); },
    line(g, x1, y1, x2, y2, c, w, dash) { g.strokeStyle = c; g.lineWidth = w || 2; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); },
    arrow(g, x1, y1, x2, y2, c, lab) { const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; D.line(g, x1, y1, x2, y2, c, 3); g.fillStyle = c; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 12 * cos(a - .4), y2 - 12 * sin(a - .4)); g.lineTo(x2 - 12 * cos(a + .4), y2 - 12 * sin(a + .4)); g.fill(); if (lab) D.text(g, lab, x2 + 6 * cos(a), y2 + 6 * sin(a) - 6, { c, b: 1 }); },
    text(g, s, x, y, o) { o = o || {}; g.fillStyle = o.c || '#212529'; g.font = `${o.b ? 'bold ' : ''}${Math.round((o.s || 15) * FS)}px system-ui,sans-serif`; g.textAlign = o.a || 'left'; g.textBaseline = 'middle'; g.fillText(s, x, y); },
    box(g, x, y, w, h, c, lab) { g.fillStyle = c; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.5; g.strokeRect(x, y, w, h); if (lab) D.text(g, lab, x + w / 2, y + h / 2, { a: 'center', c: '#fff', b: 1 }); },
    car(g, x, y, c) { g.fillStyle = c; g.beginPath(); g.roundRect ? g.roundRect(x - 34, y - 26, 68, 18, 6) : g.rect(x - 34, y - 26, 68, 18); g.fill(); g.fillRect(x - 18, y - 38, 34, 14); g.fillStyle = '#cfe8ff'; g.fillRect(x - 14, y - 35, 13, 9); g.fillRect(x + 2, y - 35, 11, 9); D.ball(g, x - 20, y - 6, 8, '#343a40'); D.ball(g, x + 20, y - 6, 8, '#343a40'); },
    bar(g, x, y, w, h, frac, c, lab) { g.fillStyle = '#dee2e6'; g.fillRect(x, y, w, h); g.fillStyle = c; g.fillRect(x, y + h * (1 - frac), w, h * frac); if (lab) D.text(g, lab, x + w / 2, y + h + 12, { a: 'center', s: 12 }); },
    plot(g, f, x0, x1, X, Y, c, w) { g.strokeStyle = c; g.lineWidth = w || 2.5; g.beginPath(); let st = 0; for (let i = 0; i <= 200; i++) { const x = x0 + (x1 - x0) * i / 200, y = f(x); if (!isFinite(y)) { st = 0; continue; } const px = X(x), py = Y(y); if (py < -500 || py > 1500) { st = 0; continue; } st ? g.lineTo(px, py) : g.moveTo(px, py); st = 1; } g.stroke(); },
    axes(g, W, H, X, Y) { D.line(g, 0, Y(0), W, Y(0), '#868e96', 1.5); D.line(g, X(0), 0, X(0), H, '#868e96', 1.5); },
    particles(g, n, x, y, w, h, speed, t, c, r) { for (let i = 0; i < n; i++) { const vx = (rnd(i) - .5) * 2 * speed, vy = (rnd(i + 99) - .5) * 2 * speed; D.ball(g, x + r + tri(rnd(i + 7) * w + vx * t, w - 2 * r), y + r + tri(rnd(i + 3) * h + vy * t, h - 2 * r), r, c); } }
  };

  // ---------- সূত্রের তালিকা ----------
  // v: [চাবি, বাংলা নাম, English, min, max, step, শুরু, একক]
  const F = [
    // ===== গণিত =====
    { id: 'pythag', s: 'math', bn: 'পিথাগোরাসের উপপাদ্য', en: 'Pythagoras', f: 'a² + b² = c²', v: [['a', 'ভূমি a', 'base a', 1, 8, 1, 3, ''], ['b', 'লম্ব b', 'height b', 1, 8, 1, 4, '']],
      out: v => [['অতিভুজ c', 'hypotenuse c', sqrt(v.a * v.a + v.b * v.b), ''], ['a² + b²', 'a² + b²', v.a * v.a + v.b * v.b, '']],
      draw(g, W, H, v, t) { const k = min(20, 120 / max(v.a, v.b)), ox = 200, oy = 200, a = v.a * k, b = v.b * k, p = (sin(t * 1.2) + 1) / 2;
        g.globalAlpha = .85; D.box(g, ox, oy, a, a * 1, '#4dabf7'); D.box(g, ox - b, oy - b, b, b, '#ff8787'); g.globalAlpha = 1;
        // অতিভুজের ওপর বর্গ: P1=(ox+a,oy), P2=(ox,oy−b), বাইরের দিকে (b, −a)
        g.fillStyle = `rgba(81,207,102,${.35 + .5 * p})`; g.beginPath(); g.moveTo(ox + a, oy); g.lineTo(ox, oy - b); g.lineTo(ox + b, oy - b - a); g.lineTo(ox + a + b, oy - a); g.closePath(); g.fill();
        g.fillStyle = '#ffe066'; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + a, oy); g.lineTo(ox, oy - b); g.closePath(); g.fill(); g.stroke();
        D.text(g, `a² = ${v.a * v.a}`, ox + a / 2, oy + a / 2, { a: 'center', b: 1, c: '#fff' }); D.text(g, `b² = ${v.b * v.b}`, ox - b / 2, oy - b / 2, { a: 'center', b: 1, c: '#fff' });
        D.text(g, `c² = ${v.a * v.a + v.b * v.b}`, ox + (a + b) / 2, oy - (a + b) / 2, { a: 'center', b: 1, c: '#fff', s: 17 }); },
      life: ['মিস্ত্রি দেয়ালের কোণ ঠিক ৯০° কিনা মাপে ৩-৪-৫ দড়ি দিয়ে; মোবাইলের পর্দার মাপ (কোণাকুণি ইঞ্চি), মই কত দূরে রাখবে, ম্যাপে দুই জায়গার সোজা দূরত্ব — সব এই সূত্রে।', 'Builders check right angles with a 3-4-5 rope; screen sizes (diagonal inches), ladder placement, straight-line distance on maps.'],
      why: ['প্রাচীন মিশর আর ব্যাবিলনে জমি মাপতে এর ব্যবহার ছিল; গ্রিক গণিতবিদ পিথাগোরাসের (খ্রিস্টপূর্ব ৬ষ্ঠ শতক) নামে পরিচিত, কারণ তাঁর দলের কাছ থেকে প্রমাণটা ছড়ায়। সবুজ বর্গের ক্ষেত্রফল = লাল + নীল।', 'Used for land surveying in ancient Egypt and Babylon; named after Pythagoras (6th c. BCE), whose school spread a proof. Green square = red + blue.'] },
    { id: 'circle', s: 'math', bn: 'বৃত্তের পরিধি ও ক্ষেত্রফল', en: 'Circle', f: 'C = 2πr,  A = πr²', v: [['r', 'ব্যাসার্ধ r', 'radius r', 1, 6, .5, 3, 'সেমি']],
      out: v => [['পরিধি C', 'circumference', 2 * PI * v.r, 'সেমি'], ['ক্ষেত্রফল A', 'area', PI * v.r * v.r, 'বর্গসেমি']],
      draw(g, W, H, v, t) { const k = 22, R = v.r * k, cx = 140, cy = 160, p = min(1, (t % 6) / 4);
        g.fillStyle = '#d0ebff'; g.beginPath(); g.arc(cx, cy, R, 0, 2 * PI); g.fill(); D.line(g, cx, cy, cx + R, cy, '#1c7ed6', 2); D.text(g, 'r', cx + R / 2, cy - 10, { b: 1 });
        g.strokeStyle = '#e8590c'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, R, PI / 2, PI / 2 + 2 * PI * (1 - p)); g.stroke();
        const L = 2 * PI * R * p, x0 = cx; D.line(g, x0, cy + R, x0 + L, cy + R, '#e8590c', 5); D.text(g, L > 30 ? `${fmt(2 * PI * v.r * p, 1)} সেমি` : '', x0 + L / 2, cy + R + 16, { a: 'center', c: '#e8590c', b: 1 });
        D.text(g, 'পরিধি খুলে সোজা করলে = 2π × r ≈ 6.28 × r', 330, 40, { s: 14 }); D.text(g, 'বৃত্তকে টুকরো করে সাজালে আয়তক্ষেত্র: πr × r', 330, 66, { s: 14 }); },
      life: ['সাইকেলের চাকা এক পাক ঘুরলে ঠিক পরিধির সমান দূরত্ব যায়; পিজ্জা কোনটা বড়, পানির পাইপ দিয়ে কত পানি যায়, গোল পুকুরের চারপাশে বেড়া — সব এখানে।', 'A wheel moves exactly one circumference per turn; pizza sizes, pipe flow, fencing a round pond.'],
      why: ['π ≈ ৩.১৪১৫৯ — যেকোনো বৃত্তের পরিধি ÷ ব্যাস সবসময় একই। আর্কিমিডিস (খ্রিস্টপূর্ব ৩য় শতক) বহুভুজ দিয়ে π-এর মান বের করেছিলেন; আর্যভট (৪৯৯ খ্রিস্টাব্দ) ৩.১৪১৬ দিয়েছিলেন।', 'π ≈ 3.14159 — circumference ÷ diameter is the same for every circle. Archimedes bounded π with polygons; Aryabhata (499 CE) gave 3.1416.'] },
    { id: 'tri-area', s: 'math', bn: 'ত্রিভুজের ক্ষেত্রফল', en: 'Triangle area', f: 'A = ½ × ভূমি × উচ্চতা', v: [['b', 'ভূমি', 'base', 2, 10, 1, 6, 'মি'], ['h', 'উচ্চতা', 'height', 1, 7, 1, 4, 'মি']],
      out: v => [['ক্ষেত্রফল', 'area', v.b * v.h / 2, 'বর্গমি']],
      draw(g, W, H, v, t) { const k = 30, x0 = 120, y0 = 280, b = v.b * k, h = v.h * k, tx = x0 + b / 2 + sin(t) * b * .9;
        g.strokeStyle = '#adb5bd'; g.setLineDash([5, 5]); g.strokeRect(x0, y0 - h, b, h); g.setLineDash([]);
        g.fillStyle = 'rgba(112,72,232,.75)'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + b, y0); g.lineTo(tx, y0 - h); g.closePath(); g.fill();
        D.line(g, tx, y0 - h, tx, y0, '#e8590c', 2, [4, 4]); D.text(g, 'h', tx + 8, y0 - h / 2, { b: 1, c: '#e8590c' }); D.text(g, 'ভূমি', x0 + b / 2, y0 + 16, { a: 'center' });
        D.text(g, 'চূড়া সরালেও ক্ষেত্রফল একই থাকে!', 360, 40, { b: 1, s: 15 }); D.text(g, 'আয়তক্ষেত্রের ঠিক অর্ধেক', 360, 66, { s: 14 }); },
      life: ['ত্রিভুজাকার জমির দাম, ঘরের চালের টিন কত লাগবে, পালতোলা নৌকার পালের কাপড় — ত্রিভুজের ক্ষেত্রফল লাগে। জমি মাপার সময় যেকোনো আকারকে ত্রিভুজে ভাগ করা হয়।', 'Pricing a triangular plot, roof sheets, sail cloth. Surveyors split any shape into triangles.'],
      why: ['যেকোনো ত্রিভুজ একটা আয়তক্ষেত্রের ঠিক অর্ধেক — তাই ½। চূড়া একই উচ্চতায় ডানে-বাঁয়ে সরালেও ক্ষেত্রফল বদলায় না (অ্যানিমেশন দেখো)।', 'Every triangle is half of a rectangle — hence ½. Sliding the apex at the same height keeps the area (watch).'] },
    { id: 'line', s: 'math', bn: 'সরলরেখার সমীকরণ', en: 'Straight line', f: 'y = mx + c', v: [['m', 'ঢাল m', 'slope m', -3, 3, .5, 1, ''], ['c', 'ছেদক c', 'intercept c', -4, 4, 1, 1, '']],
      out: v => [['x = 2 হলে y', 'y at x = 2', v.m * 2 + v.c, '']],
      draw(g, W, H, v, t) { const X = x => 300 + x * 30, Y = y => 170 - y * 30; D.grid(g, W, H, 30); D.axes(g, W, H, X, Y); D.plot(g, x => v.m * x + v.c, -10, 10, X, Y, '#1c7ed6', 3);
        const x = sin(t * .8) * 6, y = v.m * x + v.c; D.ball(g, X(x), Y(y), 8, '#e8590c'); D.line(g, X(x), Y(y), X(x + 1), Y(y), '#2b8a3e', 2, [4, 3]); D.line(g, X(x + 1), Y(y), X(x + 1), Y(y + v.m), '#c92a2a', 2, [4, 3]);
        D.text(g, `ডানে ১ → ওপরে ${fmt(v.m, 1)}`, X(x + 1) + 6, Y(y + v.m / 2), { c: '#c92a2a', s: 13 }); D.text(g, `(${fmt(x, 1)}, ${fmt(y, 1)})`, X(x) + 10, Y(y) - 14, { s: 13 }); },
      life: ['ট্যাক্সি ভাড়া = প্রতি কিমি ভাড়া × দূরত্ব + শুরুর ভাড়া; মোবাইল বিল, বেতন + বোনাস, পানির ট্যাংক ভরা — যেখানে প্রতিবার সমান হারে বাড়ে।', 'Taxi fare = rate × km + base fare; phone bills, wages, a tank filling at a steady rate.'],
      why: ['রেনে দেকার্ত (১৬৩৭) দেখালেন জ্যামিতির রেখাকে সংখ্যার সমীকরণে লেখা যায় — স্থানাঙ্ক জ্যামিতির জন্ম। m বলে কত খাড়া, c বলে কোথায় y-অক্ষ কাটে।', 'Descartes (1637) showed lines can be written as equations — coordinate geometry. m is steepness, c is where it meets the y-axis.'] },
    { id: 'quadratic', s: 'math', bn: 'দ্বিঘাত সমীকরণ', en: 'Quadratic', f: 'x = (−b ± √(b²−4ac)) / 2a', v: [['a', 'a', 'a', -2, 2, .5, 1, ''], ['b', 'b', 'b', -6, 6, 1, -2, ''], ['c', 'c', 'c', -8, 8, 1, -3, '']],
      out: v => { const a = v.a || .5, d = v.b * v.b - 4 * a * v.c; return d < 0 ? [['নিশ্চায়ক b²−4ac', 'discriminant', d, ''], ['মূল', 'roots', NaN, 'বাস্তব নেই']] : [['নিশ্চায়ক b²−4ac', 'discriminant', d, ''], ['x₁', 'x₁', (-v.b + sqrt(d)) / (2 * a), ''], ['x₂', 'x₂', (-v.b - sqrt(d)) / (2 * a), '']]; },
      draw(g, W, H, v, t) { const a = v.a || .5, X = x => 300 + x * 28, Y = y => 180 - y * 14; D.grid(g, W, H, 28); D.axes(g, W, H, X, Y); D.plot(g, x => a * x * x + v.b * x + v.c, -11, 11, X, Y, '#7048e8', 3);
        const d = v.b * v.b - 4 * a * v.c; if (d >= 0) [(-v.b + sqrt(d)) / (2 * a), (-v.b - sqrt(d)) / (2 * a)].forEach(r => { D.ball(g, X(r), Y(0), 7 + 2 * sin(t * 4), '#e03131'); });
        const vx = -v.b / (2 * a); D.ball(g, X(vx), Y(a * vx * vx + v.b * vx + v.c), 6, '#2b8a3e'); D.text(g, d > 0 ? 'দুটো মূল (লাল)' : d === 0 ? 'একটা মূল' : 'x-অক্ষ ছোঁয় না → বাস্তব মূল নেই', 20, 22, { b: 1 }); },
      life: ['ছোড়া বলের পথ, সেতুর বাঁকা খিলান, ডিশ অ্যান্টেনা আর গাড়ির হেডলাইটের আয়না — সব প্যারাবোলা। ব্যবসায় লাভ সবচেয়ে বেশি কোন দামে, সেটাও দ্বিঘাত থেকে বের হয়।', 'A thrown ball, bridge arches, satellite dishes and headlight mirrors are parabolas; best price for maximum profit.'],
      why: ['ব্যাবিলনীয়রা খ্রিস্টপূর্ব ২০০০ সালেই জমির মাপের সমস্যায় এমন সমীকরণ সমাধান করত; ভারতীয় গণিতবিদ ব্রহ্মগুপ্ত (৬২৮) আর পারস্যের আল-খোয়ারিজমি (৮২০) সাধারণ নিয়ম লেখেন — “অ্যালজেব্রা” শব্দটাই তাঁর বই থেকে।', 'Babylonians solved these around 2000 BCE; Brahmagupta (628) and al-Khwarizmi (820) wrote general rules — “algebra” comes from his book.'] },
    { id: 'trig', s: 'math', bn: 'সাইন ও কোসাইন', en: 'Sine & cosine', f: 'sin θ = লম্ব/অতিভুজ,  cos θ = ভূমি/অতিভুজ', v: [['w', 'ঘোরার গতি', 'spin speed', .2, 2, .1, .7, '']],
      out: v => [['এক পাক', 'one turn', 360, '°']],
      draw(g, W, H, v, t) { const cx = 120, cy = 170, R = 90, th = t * v.w; g.strokeStyle = '#adb5bd'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 2 * PI); g.stroke(); D.line(g, cx - R - 10, cy, cx + R + 10, cy, '#ced4da', 1); D.line(g, cx, cy - R - 10, cx, cy + R + 10, '#ced4da', 1);
        const px = cx + R * cos(th), py = cy - R * sin(th); D.line(g, cx, cy, px, py, '#212529', 2); D.line(g, px, py, px, cy, '#e03131', 3); D.line(g, cx, cy, px, cy, '#1c7ed6', 3); D.ball(g, px, py, 7, '#f59f00');
        const x0 = 250; D.line(g, x0, cy, W - 10, cy, '#ced4da', 1); g.strokeStyle = '#e03131'; g.lineWidth = 2.5; g.beginPath(); for (let i = 0; i <= 330; i++) { const a = th - i / 50, y = cy - R * sin(a); i ? g.lineTo(x0 + i, y) : g.moveTo(x0, y); } g.stroke();
        D.line(g, px, py, x0, py, '#e03131', 1, [3, 3]); D.text(g, `θ = ${Math.round(((th * 180 / PI) % 360 + 360) % 360)}°`, 20, 24, { b: 1 }); D.text(g, `sin θ = ${fmt(sin(th))}`, 20, 48, { c: '#e03131' }); D.text(g, `cos θ = ${fmt(cos(th))}`, 20, 70, { c: '#1c7ed6' }); },
      life: ['ঘূর্ণন থেকে ঢেউ: বিদ্যুতের AC লাইন (বাংলাদেশে প্রতি সেকেন্ডে ৫০ বার), শব্দ ও রেডিও তরঙ্গ, মোবাইলের GPS, গেমে চরিত্র ঘোরানো, পাহাড়ের উচ্চতা মাপা।', 'From rotation to waves: AC mains (50 times a second in Bangladesh), sound and radio, GPS, rotating game characters, measuring heights.'],
      why: ['বৃত্তে ঘোরা বিন্দুর উচ্চতাই sin — তাই ঘূর্ণন থেকে ঢেউয়ের আকার আসে। হিপার্কাস (খ্রিস্টপূর্ব ২য় শতক) জ্যোতির্বিদ্যার জন্য প্রথম সারণি বানান; “সাইন” শব্দ এসেছে সংস্কৃত “জ্যা” থেকে আরবি হয়ে।', 'The height of a point spinning on a circle is sin — rotation makes waves. Hipparchus made the first tables for astronomy; “sine” comes from Sanskrit “jya” via Arabic.'] },
    { id: 'interest', s: 'math', bn: 'চক্রবৃদ্ধি মুনাফা', en: 'Compound interest', f: 'A = P(1 + r/100)ⁿ', v: [['P', 'আসল P', 'principal P', 1000, 10000, 1000, 5000, '৳'], ['r', 'হার r', 'rate r', 1, 15, 1, 8, '%'], ['n', 'বছর n', 'years n', 1, 20, 1, 10, '']],
      out: v => [['শেষে মোট A', 'final A', v.P * pow(1 + v.r / 100, v.n), '৳'], ['সরল মুনাফায় হতো', 'simple interest gives', v.P * (1 + v.r * v.n / 100), '৳']],
      draw(g, W, H, v, t) { const N = v.n, k = min(N, Math.floor(t * 3) % (N + 4)), top = v.P * pow(1 + v.r / 100, N), bw = (W - 60) / (N + 1);
        for (let i = 0; i <= min(k, N); i++) { const a = v.P * pow(1 + v.r / 100, i), s = v.P * (1 + v.r * i / 100), hA = 250 * a / top, hS = 250 * s / top, x = 40 + i * bw;
          g.fillStyle = '#ffd43b'; g.fillRect(x, 290 - hA, bw * .45, hA); g.fillStyle = '#adb5bd'; g.fillRect(x + bw * .45, 290 - hS, bw * .4, hS); if (N <= 12 || i % 2 === 0) D.text(g, String(i), x + bw / 2, 302, { a: 'center', s: 11 }); }
        D.text(g, '■ চক্রবৃদ্ধি', 40, 20, { c: '#e67700', b: 1 }); D.text(g, '■ সরল', 160, 20, { c: '#868e96', b: 1 }); D.text(g, 'মুনাফার ওপরেও মুনাফা — তাই পরে লাফিয়ে বাড়ে', 40, 44, { s: 13 }); },
      life: ['ব্যাংকে সঞ্চয়, ডিপিএস, ঋণের কিস্তি, জনসংখ্যা বৃদ্ধি। ঋণে উল্টোটা — সুদের ওপর সুদ জমে ঋণ দ্রুত বাড়ে, তাই সময়মতো শোধ করা জরুরি।', 'Savings, deposit schemes, loan EMIs, population growth. With debt it works against you — interest on interest.'],
      why: ['প্রাচীন ব্যাবিলনেও ঋণে এটা ছিল। জ্যাকব বার্নুলি (১৬৮৩) প্রশ্ন করেছিলেন বারবার যোগ করলে কী হয় — সেখান থেকেই বিখ্যাত সংখ্যা e ≈ ২.৭১৮।', 'Known in Babylon; Jacob Bernoulli (1683) asked what happens with ever-more-frequent compounding — which gave the number e ≈ 2.718.'] },
    { id: 'series', s: 'math', bn: '১ থেকে n পর্যন্ত যোগফল', en: 'Sum 1 to n', f: '1 + 2 + … + n = n(n+1)/2', v: [['n', 'n', 'n', 3, 15, 1, 8, '']],
      out: v => [['যোগফল', 'sum', v.n * (v.n + 1) / 2, '']],
      draw(g, W, H, v, t) { const n = v.n, s = min(18, 240 / (n + 1)), x0 = 60, y0 = 300, p = min(1, max(0, (t % 6 - 1.5) / 2));
        for (let i = 1; i <= n; i++) for (let j = 0; j < i; j++) D.box(g, x0 + (i - 1) * s, y0 - (j + 1) * s, s - 1, s - 1, '#4dabf7');
        for (let i = 1; i <= n; i++) for (let j = 0; j < i; j++) { const fx = x0 + (n - i) * s, fy = y0 - (n + 1 - j) * s; D.box(g, fx + (1 - p) * 300, fy + (1 - p) * 0, s - 1, s - 1, `rgba(255,135,135,${p})`); }
        D.text(g, `দুটো সিঁড়ি জোড়া দিলে ${n} × ${n + 1} আয়তক্ষেত্র → অর্ধেক = ${n * (n + 1) / 2}`, 30, 24, { b: 1, s: 14 }); },
      life: ['মঞ্চের সিঁড়ির ইট, হলের সারিতে চেয়ার (প্রতি সারিতে একটা বেশি), দিনে দিনে বাড়ানো সঞ্চয় — মুহূর্তে মোট বের হয়। প্রোগ্রামে কত ধাপ লাগবে সেটার হিসাবেও এটা লাগে।', 'Bricks in a staircase, seats in growing rows, savings that increase daily; counting steps in algorithms.'],
      why: ['গল্প আছে: শিশু গাউস (১৭৮০-র দশকে) শিক্ষকের দেওয়া ১ থেকে ১০০ যোগ মুহূর্তে করেছিল — ১+১০০, ২+৯৯ … প্রতিটা জোড়া ১০১, এমন ৫০টা জোড়া = ৫০৫০।', 'Young Gauss reportedly summed 1–100 instantly: 1+100, 2+99… fifty pairs of 101 = 5050.'] },
    { id: 'binom', s: 'math', bn: '(a + b)² সূত্র', en: '(a + b)²', f: '(a + b)² = a² + 2ab + b²', v: [['a', 'a', 'a', 1, 6, 1, 4, ''], ['b', 'b', 'b', 1, 6, 1, 2, '']],
      out: v => [['(a+b)²', '(a+b)²', pow(v.a + v.b, 2), ''], ['a²+2ab+b²', 'a²+2ab+b²', v.a * v.a + 2 * v.a * v.b + v.b * v.b, '']],
      draw(g, W, H, v, t) { const k = 26, a = v.a * k, b = v.b * k, x0 = 80, y0 = 40, p = (sin(t) + 1) / 2 * 14;
        D.box(g, x0, y0, a, a, '#4dabf7', 'a²'); D.box(g, x0 + a + p, y0, b, a, '#ffa94d', 'ab'); D.box(g, x0, y0 + a + p, a, b, '#ffa94d', 'ab'); D.box(g, x0 + a + p, y0 + a + p, b, b, '#ff8787', 'b²');
        D.text(g, `বড় বর্গের বাহু a + b = ${v.a + v.b}`, 380, 60, { b: 1 }); D.text(g, `= ${v.a * v.a} + 2×${v.a * v.b} + ${v.b * v.b}`, 380, 90); D.text(g, `= ${pow(v.a + v.b, 2)}`, 380, 120, { b: 1, c: '#2b8a3e' }); },
      life: ['মনে মনে বড় গুণ: 103² = (100+3)² = 10000 + 600 + 9 = 10609। ঘরের মেঝে বাড়ালে টাইলস কত বাড়বে, ছবির ফ্রেমের বর্ডার — এখানেই।', 'Mental math: 103² = 10000 + 600 + 9. How many tiles when a floor grows, picture-frame borders.'],
      why: ['গ্রিক গণিতবিদ ইউক্লিড (খ্রিস্টপূর্ব ৩০০) এটা বর্গ ভাগ করে ছবিতেই প্রমাণ করেছিলেন — ঠিক অ্যানিমেশনের মতো। বীজগণিতের চিহ্ন তখনো ছিল না!', 'Euclid (c. 300 BCE) proved it with a split square — exactly like the animation — before algebra symbols existed.'] },
    { id: 'probability', s: 'math', bn: 'সম্ভাবনা', en: 'Probability', f: 'P = অনুকূল ফল ÷ মোট ফল', v: [['face', 'কোন সংখ্যা চাই', 'target face', 1, 6, 1, 6, '']],
      out: v => [['তাত্ত্বিক P', 'theoretical P', 1 / 6, ''], ['শতাংশে', 'percent', 100 / 6, '%']],
      draw(g, W, H, v, t) { const N = min(600, Math.floor(t * 30)), c = [0, 0, 0, 0, 0, 0, 0]; for (let i = 0; i < N; i++) c[1 + Math.floor(rnd(i * 3 + 1) * 6)]++;
        for (let f = 1; f <= 6; f++) { const h = N ? 230 * c[f] / N * 3 : 0, x = 60 + (f - 1) * 80; g.fillStyle = f === v.face ? '#e8590c' : '#74c0fc'; g.fillRect(x, 290 - h, 56, h); D.text(g, '⚀⚁⚂⚃⚄⚅'[f - 1], x + 28, 306, { a: 'center', s: 22 }); }
        D.line(g, 50, 290 - 230 / 6 * 3, 540, 290 - 230 / 6 * 3, '#2b8a3e', 2, [6, 4]); D.text(g, `${N} বার ছক্কা ছোড়া হলো: ${v.face} এসেছে ${c[v.face]} বার = ${N ? fmt(100 * c[v.face] / N, 1) : 0}%`, 20, 22, { b: 1, s: 14 }); D.text(g, 'বেশি বার ছুড়লে সবুজ দাগের (১/৬) কাছে যায়', 20, 46, { s: 13 }); },
      life: ['আবহাওয়ার “৭০% বৃষ্টির সম্ভাবনা”, বীমা, লটারি কেন প্রায় সবসময় হারায়, ওষুধ কতটা কাজ করে — আর আজকের এআই প্রতিটা পরের শব্দ বাছে সম্ভাবনা দিয়ে।', 'Weather forecasts, insurance, why lotteries lose, how well medicines work — and AI picks each next word by probability.'],
      why: ['১৬৫৪ সালে জুয়ার একটা প্রশ্ন নিয়ে ব্লেজ পাস্কাল আর পিয়ের দ্য ফের্মার চিঠি চালাচালিতে সম্ভাবনা-তত্ত্বের জন্ম। অনেকবার করলে ফল তাত্ত্বিক মানের কাছে যায় — বড় সংখ্যার নিয়ম।', 'Born in 1654 from letters between Pascal and Fermat about a gambling problem. Many trials approach the theory — the law of large numbers.'] },
    { id: 'distance', s: 'math', bn: 'দুই বিন্দুর দূরত্ব', en: 'Distance formula', f: 'd = √((x₂−x₁)² + (y₂−y₁)²)', v: [['x2', 'x₂', 'x₂', -6, 6, 1, 4, ''], ['y2', 'y₂', 'y₂', -4, 4, 1, 3, '']],
      out: v => [['দূরত্ব d', 'distance d', sqrt((v.x2 + 3) ** 2 + (v.y2 + 1) ** 2), '']],
      draw(g, W, H, v, t) { const X = x => 300 + x * 34, Y = y => 170 - y * 34; D.grid(g, W, H, 34); D.axes(g, W, H, X, Y); const x1 = -3, y1 = -1, p = (t % 4) / 4;
        D.line(g, X(x1), Y(y1), X(v.x2), Y(y1), '#1c7ed6', 3); D.line(g, X(v.x2), Y(y1), X(v.x2), Y(v.y2), '#e03131', 3); D.line(g, X(x1), Y(y1), X(v.x2), Y(v.y2), '#2b8a3e', 3);
        D.ball(g, X(x1 + (v.x2 - x1) * p), Y(y1 + (v.y2 - y1) * p), 7, '#f59f00'); D.ball(g, X(x1), Y(y1), 6, '#212529'); D.ball(g, X(v.x2), Y(v.y2), 6, '#212529');
        D.text(g, '(−3, −1)', X(x1) - 10, Y(y1) + 18, { a: 'right', s: 13 }); D.text(g, `(${v.x2}, ${v.y2})`, X(v.x2) + 8, Y(v.y2) - 12, { s: 13 }); D.text(g, 'এটাই পিথাগোরাস — নীল² + লাল² = সবুজ²', 20, 22, { b: 1, s: 14 }); },
      life: ['গুগল ম্যাপ, রাইড-শেয়ারিং অ্যাপে কাছের গাড়ি খোঁজা, গেমে শত্রু কত দূরে, মোবাইলের টাচ কোন বোতামের কাছে — সব এই হিসাব।', 'Maps and ride-sharing apps finding the nearest car, game enemies’ distance, which button your touch is closest to.'],
      why: ['দেকার্তের স্থানাঙ্ক আর পিথাগোরাসের উপপাদ্য মিলিয়ে এটা আসে: অনুভূমিক আর উল্লম্ব পার্থক্যই সমকোণী ত্রিভুজের দুই বাহু।', 'Descartes’ coordinates + Pythagoras: the horizontal and vertical differences are the legs of a right triangle.'] },

    // ===== ক্যালকুলাস =====
    { id: 'derivative', s: 'calc', bn: 'অন্তরজ (ঢাল / পরিবর্তনের হার)', en: 'Derivative', f: "f′(x) = lim(h→0) [f(x+h) − f(x)] / h", v: [['h', 'শুরুর h', 'start h', .5, 3, .5, 2, '']],
      out: v => [['f(x)=x² হলে x=1-এ ঢাল', 'slope of x² at x=1', 2, '']],
      draw(g, W, H, v, t) { const X = x => 120 + x * 120, Y = y => 300 - y * 60, f = x => x * x, x0 = 1, h = v.h * pow(.5, (t % 8) * 1.2); D.grid(g, W, H, 30); D.axes(g, W, H, X, Y); D.plot(g, f, -1, 3.6, X, Y, '#7048e8', 3);
        const m = (f(x0 + h) - f(x0)) / h; D.plot(g, x => f(x0) + m * (x - x0), -1, 3.6, X, Y, '#f59f00', 2); D.plot(g, x => 1 + 2 * (x - 1), -1, 3.6, X, Y, 'rgba(43,138,62,.5)', 2);
        D.ball(g, X(x0), Y(f(x0)), 7, '#212529'); D.ball(g, X(x0 + h), Y(f(x0 + h)), 7, '#e8590c'); D.text(g, `h = ${fmt(h, 3)} → ছেদকের ঢাল = ${fmt(m, 3)}`, 20, 22, { b: 1 }); D.text(g, 'h ছোট হতে হতে ঢাল 2-এর দিকে যায় (সবুজ স্পর্শক)', 20, 46, { s: 13 }); },
      life: ['গাড়ির স্পিডোমিটার = দূরত্বের অন্তরজ; ব্যবসায় আর একটা জিনিস বেশি বানালে লাভ কত বাড়ে; এআই শেখে গ্র্যাডিয়েন্ট (অন্তরজ) দিয়ে ভুল কমিয়ে।', 'A speedometer is the derivative of distance; marginal profit in business; AI learns by following gradients (derivatives).'],
      why: ['আইজ্যাক নিউটন (১৬৬৬) গ্রহের গতি বুঝতে আর গটফ্রিড লাইবনিৎস (১৬৭৫) আলাদাভাবে ক্যালকুলাস আবিষ্কার করেন। প্রশ্নটা ছিল: “ঠিক এই মুহূর্তে” গতি কত? উত্তর — খুব ছোট সময়ে কতটা বদলায়।', 'Newton (1666, for planetary motion) and Leibniz (1675) invented calculus independently. Question: what is speed “at this instant”? Answer: change over a vanishingly small interval.'] },
    { id: 'integral', s: 'calc', bn: 'যোগজ (বক্ররেখার নিচের ক্ষেত্রফল)', en: 'Integral', f: '∫₀² x² dx = 8/3 ≈ 2.667', v: [['k', 'আয়ত সংখ্যা বাড়ার গতি', 'refinement speed', 1, 5, 1, 2, '']],
      out: v => [['আসল ক্ষেত্রফল', 'exact area', 8 / 3, '']],
      draw(g, W, H, v, t) { const X = x => 80 + x * 220, Y = y => 300 - y * 60, f = x => x * x, n = min(200, 1 + Math.floor(pow(2, (t * v.k / 3) % 8))); let S = 0;
        for (let i = 0; i < n; i++) { const a = 2 * i / n, w = 2 / n, hh = f(a + w / 2); S += hh * w; g.fillStyle = 'rgba(77,171,247,.55)'; g.fillRect(X(a), Y(hh), X(w) - X(0), Y(0) - Y(hh)); if (n <= 40) { g.strokeStyle = '#1971c2'; g.strokeRect(X(a), Y(hh), X(w) - X(0), Y(0) - Y(hh)); } }
        D.axes(g, W, H, X, Y); D.plot(g, f, 0, 2.2, X, Y, '#c92a2a', 3); D.text(g, `${n}টা আয়তক্ষেত্র → যোগফল = ${fmt(S, 4)}`, 20, 22, { b: 1 }); D.text(g, 'যত সরু, তত আসল ক্ষেত্রফলের (২.৬৬৭) কাছে', 20, 46, { s: 13 }); },
      life: ['গতি জানলে মোট দূরত্ব, বিদ্যুতের ক্ষমতা থেকে মাসের মোট ইউনিট (kWh), বাঁধের পেছনে কত পানি, ওষুধ শরীরে মোট কতটা গেল — সব যোগজ।', 'Total distance from speed, monthly kWh from power, water behind a dam, total drug dose absorbed.'],
      why: ['আর্কিমিডিস (খ্রিস্টপূর্ব ২৫০) সরু টুকরো যোগ করে ক্ষেত্রফল বের করেছিলেন; নিউটন-লাইবনিৎস দেখালেন যোগজ আর অন্তরজ একে অপরের উল্টো — ক্যালকুলাসের মূল উপপাদ্য।', 'Archimedes summed thin slices; Newton and Leibniz showed integration undoes differentiation — the fundamental theorem of calculus.'] },
    { id: 'limit', s: 'calc', bn: 'সীমা: sin x / x', en: 'Limit: sin x / x', f: 'lim(x→0) sin x / x = 1', v: [['s', 'কাছে যাওয়ার গতি', 'approach speed', 1, 4, 1, 2, '']],
      out: v => [['সীমা', 'limit', 1, '']],
      draw(g, W, H, v, t) { const X = x => 300 + x * 36, Y = y => 260 - y * 180, f = x => sin(x) / x; D.grid(g, W, H, 36); D.axes(g, W, H, X, Y); D.plot(g, x => abs(x) < 1e-6 ? NaN : f(x), -8, 8, X, Y, '#1c7ed6', 3);
        const x = 6 * pow(.6, (t * v.s) % 12); [x, -x].forEach(z => D.ball(g, X(z), Y(f(z)), 7, '#e8590c')); g.strokeStyle = '#212529'; g.lineWidth = 2; g.beginPath(); g.arc(X(0), Y(1), 6, 0, 2 * PI); g.stroke();
        D.text(g, `x = ${fmt(x, 5)} → sin x / x = ${fmt(f(x), 6)}`, 20, 22, { b: 1 }); D.text(g, 'x = 0-তে মান নেই (ফাঁকা বৃত্ত), কিন্তু কাছে গেলে 1', 20, 46, { s: 13 }); },
      life: ['ক্যামেরা আর মোবাইলের ছবি ছোট করার (কম্প্রেশন) গণিত, ঘড়ির দোলকের সরল সূত্রে (ছোট কোণে sin θ ≈ θ), প্রকৌশলে আনুমানিক হিসাব — সবখানে।', 'Image compression maths, the small-angle pendulum rule (sin θ ≈ θ), engineering approximations.'],
      why: ['“কোনো মান না ছুঁয়েও তার কতটা কাছে যাওয়া যায়” — এই ধারণা ক্যালকুলাসকে শক্ত ভিত দেয়। ১৮২১ সালে অগাস্তাঁ-লুই কোশি সীমার আধুনিক সংজ্ঞা দেন।', '“How close can you get without touching?” gave calculus a firm footing; Cauchy (1821) gave the modern definition.'] },
    { id: 'taylor', s: 'calc', bn: 'টেইলর ধারা: sin x', en: 'Taylor series', f: 'sin x = x − x³/3! + x⁵/5! − …', v: [['n', 'পদ সংখ্যা', 'terms', 1, 8, 1, 3, '']],
      out: v => [['sin(2) আসল', 'sin(2) exact', sin(2), ''], ['ধারায়', 'series', (() => { let s = 0, x = 2; for (let k = 0; k < v.n; k++) { let f = 1; for (let i = 2; i <= 2 * k + 1; i++) f *= i; s += pow(-1, k) * pow(x, 2 * k + 1) / f; } return s; })(), '']],
      draw(g, W, H, v, t) { const X = x => 300 + x * 34, Y = y => 170 - y * 60; D.grid(g, W, H, 34); D.axes(g, W, H, X, Y); D.plot(g, sin, -9, 9, X, Y, '#adb5bd', 5);
        const m = 1 + Math.floor(t * .8) % v.n, T = x => { let s = 0; for (let k = 0; k < m; k++) { let f = 1; for (let i = 2; i <= 2 * k + 1; i++) f *= i; s += pow(-1, k) * pow(x, 2 * k + 1) / f; } return s; };
        D.plot(g, T, -9, 9, X, Y, '#e8590c', 3); D.text(g, `${m}টা পদ: যত পদ, তত বড় অংশে মিলে যায়`, 20, 22, { b: 1 }); },
      life: ['ক্যালকুলেটর আর কম্পিউটার আসলে sin, log, eˣ এভাবেই কয়েকটা যোগ-গুণ দিয়ে হিসাব করে; পদার্থবিজ্ঞানে কঠিন সমীকরণ সহজ করা হয়।', 'Calculators compute sin, log and eˣ with a few additions and multiplications like this; physicists simplify hard equations.'],
      why: ['ব্রুক টেইলর (১৭১৫) দেখালেন যেকোনো মসৃণ বক্ররেখাকে বহুপদীর যোগফলে লেখা যায়। আরও আগে কেরালার মাধব (১৪শ শতক) sin-এর এই ধারা জানতেন!', 'Brook Taylor (1715) showed smooth curves are sums of powers; Madhava of Kerala knew this series for sin in the 14th century!'] },
    { id: 'expgrowth', s: 'calc', bn: 'সূচকীয় বৃদ্ধি ও ক্ষয়', en: 'Exponential growth', f: 'N = N₀ eᵏᵗ  (dN/dt = kN)', v: [['k', 'হার k', 'rate k', -.8, .8, .1, .4, '']],
      out: v => [['৫ সময় পরে (N₀=10)', 'after 5 (N₀=10)', 10 * exp(v.k * 5), ''], ['দ্বিগুণ/অর্ধেক হতে সময়', 'doubling/halving time', abs(Math.LN2 / (v.k || 1e-9)), '']],
      draw(g, W, H, v, t) { const X = x => 40 + x * 52, Y = y => 300 - y * 2.5, tt = (t % 10), N = 10 * exp(v.k * tt); D.grid(g, W, H, 26); D.plot(g, x => 10 * exp(v.k * x), 0, 10, X, Y, '#2b8a3e', 3);
        D.ball(g, X(tt), Y(min(N, 130)), 7, '#e8590c'); const n = min(120, Math.round(N)); for (let i = 0; i < n; i++) D.ball(g, 360 + (i % 12) * 16, 40 + Math.floor(i / 12) * 16, 5, v.k >= 0 ? '#51cf66' : '#ff8787');
        D.text(g, `সময় ${fmt(tt, 1)}: N = ${fmt(N, 1)}`, 20, 22, { b: 1 }); D.text(g, 'যত বেশি আছে, তত দ্রুত বাড়ে (বা কমে)', 20, 46, { s: 13 }); },
      life: ['ব্যাকটেরিয়া আর ভাইরাসের ছড়ানো, ভাইরাল ভিডিও, জনসংখ্যা, চা ঠান্ডা হওয়া, ওষুধ রক্ত থেকে চলে যাওয়া, তেজস্ক্রিয় ক্ষয় — সবই এই বক্ররেখা।', 'Bacteria and epidemics, viral videos, population, tea cooling, drugs leaving the blood, radioactive decay.'],
      why: ['eˣ এমন একমাত্র ফাংশন যার বাড়ার হার তার নিজের সমান (dN/dt = kN)। লিওনার্ড অয়লার (১৭৪৮) e-এর মান আর ব্যবহার জনপ্রিয় করেন।', 'eˣ is the function whose rate of change equals itself (dN/dt = kN). Euler (1748) popularised e.'] },
    { id: 'optimize', s: 'calc', bn: 'সবচেয়ে বড় বাক্স (অপ্টিমাইজেশন)', en: 'Optimisation: biggest box', f: 'V = x(L − 2x)²,  dV/dx = 0', v: [['L', 'টিনের পাতের মাপ L', 'sheet size L', 10, 30, 2, 20, 'সেমি']],
      out: v => [['সেরা কাটা x = L/6', 'best cut x = L/6', v.L / 6, 'সেমি'], ['সর্বোচ্চ আয়তন', 'max volume', (v.L / 6) * pow(v.L - v.L / 3, 2), 'ঘনসেমি']],
      draw(g, W, H, v, t) { const L = v.L, x = (L / 2) * (.05 + .9 * (sin(t * .7) + 1) / 2), V = x * pow(L - 2 * x, 2), Vm = (L / 6) * pow(2 * L / 3, 2), k = 200 / L;
        D.box(g, 30, 40, L * k, L * k, '#ced4da'); ['#ff8787'].forEach(c => { [[0, 0], [L - x, 0], [0, L - x], [L - x, L - x]].forEach(([a, b]) => D.box(g, 30 + a * k, 40 + b * k, x * k, x * k, c)); });
        const X = s => 290 + s / (L / 2) * 280, Y = y => 280 - y / Vm * 220; D.plot(g, s => s * pow(L - 2 * s, 2), 0, L / 2, X, Y, '#7048e8', 3); D.ball(g, X(x), Y(V), 7, '#e8590c'); D.line(g, X(L / 6), Y(Vm), X(L / 6), 280, '#2b8a3e', 2, [4, 4]);
        D.text(g, `কোণ কাটা x = ${fmt(x, 1)} → আয়তন ${fmt(V, 0)}`, 290, 22, { b: 1, s: 14 }); D.text(g, 'চূড়ায় ঢাল শূন্য — সেখানেই সবচেয়ে বড়', 290, 300, { s: 13, c: '#2b8a3e' }); },
      life: ['কম টিনে বেশি দুধ ধরে এমন কৌটা, সবচেয়ে কম তেলে ডেলিভারির পথ, সবচেয়ে বেশি লাভের দাম, এআই প্রশিক্ষণে ভুল সবচেয়ে কম — সবই অপ্টিমাইজেশন।', 'Cans holding most with least metal, shortest delivery routes, best price, minimum error when training AI.'],
      why: ['ফের্মা (১৬৩৮) লক্ষ করেন সর্বোচ্চ বা সর্বনিম্ন বিন্দুতে বক্ররেখা এক মুহূর্তের জন্য সমতল — ঢাল শূন্য। ক্যালকুলাস সেটাকে নিয়ম বানাল।', 'Fermat (1638) noticed curves are momentarily flat at a maximum or minimum — slope zero. Calculus made it a rule.'] },

    // ===== পদার্থবিজ্ঞান =====
    { id: 'speed', s: 'phys', bn: 'বেগ = দূরত্ব ÷ সময়', en: 'Speed', f: 'v = s / t', v: [['v', 'বেগ', 'speed', 5, 30, 5, 15, 'মি/সে']],
      out: v => [['১০ সেকেন্ডে দূরত্ব', 'distance in 10 s', v.v * 10, 'মি'], ['কিমি/ঘণ্টায়', 'in km/h', v.v * 3.6, 'কিমি/ঘ']],
      draw(g, W, H, v, t) { const tt = t % (300 / v.v + 1), x = min(300, v.v * tt), k = 1.7; D.ground(g, W, 260); for (let m = 0; m <= 300; m += 50) { D.line(g, 40 + m * k, 250, 40 + m * k, 270, '#495057', 2); D.text(g, `${m}মি`, 40 + m * k, 282, { a: 'center', s: 11 }); }
        D.car(g, 40 + x * k, 260, '#e03131'); D.text(g, `সময় t = ${fmt(min(tt, 300 / v.v), 1)} সে`, 20, 30, { b: 1 }); D.text(g, `দূরত্ব s = ${fmt(x, 0)} মি`, 20, 56, { b: 1 }); D.text(g, `প্রতি সেকেন্ডে ${v.v} মি`, 20, 82, { c: '#e03131' }); },
      life: ['ঢাকা থেকে চট্টগ্রাম (প্রায় ২৫০ কিমি) ৫০ কিমি/ঘণ্টায় গেলে ৫ ঘণ্টা; ট্রাফিক সিগন্যালের সময়, দৌড়ের রেকর্ড, ইন্টারনেট স্পিড (প্রতি সেকেন্ডে কত মেগাবিট) — সব একই ধারণা।', 'Dhaka to Chattogram (~250 km) at 50 km/h takes 5 h; race records, internet speed in megabits per second.'],
      why: ['গ্যালিলিও (১৬৩৮) প্রথম বেগ আর ত্বরণ পরিষ্কারভাবে মাপার পদ্ধতি দেন — ঢালু তক্তায় বল গড়িয়ে আর পানির ঘড়িতে সময় মেপে।', 'Galileo (1638) first measured speed and acceleration properly, rolling balls down ramps timed with water clocks.'] },
    { id: 'accel', s: 'phys', bn: 'ত্বরণ: v = u + at', en: 'Acceleration', f: 'v = u + at,  s = ut + ½at²', v: [['u', 'শুরুর বেগ u', 'initial u', 0, 10, 1, 0, 'মি/সে'], ['a', 'ত্বরণ a', 'accel a', 1, 6, .5, 2, 'মি/সে²']],
      out: v => [['৮ সে পরে বেগ', 'speed after 8 s', v.u + v.a * 8, 'মি/সে'], ['৮ সে-এ দূরত্ব', 'distance in 8 s', v.u * 8 + .5 * v.a * 64, 'মি']],
      draw(g, W, H, v, t) { const tt = t % 9, T = min(tt, 8), s = v.u * T + .5 * v.a * T * T, smax = v.u * 8 + 32 * v.a, k = 480 / smax, sp = v.u + v.a * T; D.ground(g, W, 250);
        for (let i = 0; i <= Math.floor(T); i++) { const si = v.u * i + .5 * v.a * i * i; D.line(g, 50 + si * k, 236, 50 + si * k, 262, '#7048e8', 2); D.text(g, `${i}s`, 50 + si * k, 274, { a: 'center', s: 11, c: '#7048e8' }); }
        D.car(g, 50 + s * k, 250, '#1c7ed6'); const cx = 470, cy = 110; g.strokeStyle = '#495057'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, 60, PI * .8, PI * 2.2); g.stroke(); const ang = PI * .8 + PI * 1.4 * min(1, sp / (v.u + v.a * 8)); D.line(g, cx, cy, cx + 50 * cos(ang), cy + 50 * sin(ang), '#e03131', 4);
        D.text(g, `${fmt(sp, 1)} মি/সে`, cx, cy + 30, { a: 'center', b: 1 }); D.text(g, 'প্রতি সেকেন্ডে দাগ দূরে দূরে — বেগ বাড়ছে', 20, 28, { b: 1, s: 14 }); },
      life: ['গাড়ি ০ থেকে ১০০ কিমি/ঘণ্টা কত সেকেন্ডে, উড়োজাহাজ রানওয়েতে কত দূর গেলে উড়বে, ব্রেক করলে থামতে কত দূর লাগবে — ট্রাফিক নিরাপত্তার মূল হিসাব।', '0–100 km/h times, runway length for take-off, braking distance — the core of road safety.'],
      why: ['গ্যালিলিও দেখান সমান ত্বরণে প্রতি সেকেন্ডে বেগ সমান পরিমাণ বাড়ে, আর দূরত্ব বাড়ে সময়ের বর্গে (১, ৪, ৯, ১৬…)।', 'Galileo showed that with constant acceleration speed grows equally each second and distance grows with time squared (1, 4, 9, 16…).'] },
    { id: 'freefall', s: 'phys', bn: 'মুক্তভাবে পড়া', en: 'Free fall', f: 'h = ½gt²,  v = gt', v: [['h', 'উচ্চতা', 'height', 5, 80, 5, 45, 'মি'], ['g', 'g (গ্রহ)', 'g (planet)', 1.6, 24.8, .1, 9.8, 'মি/সে²']],
      out: v => [['মাটিতে পড়তে সময়', 'time to fall', sqrt(2 * v.h / v.g), 'সে'], ['মাটিতে বেগ', 'impact speed', sqrt(2 * v.g * v.h), 'মি/সে']],
      draw(g, W, H, v, t) { const T = sqrt(2 * v.h / v.g), sl = max(1, T / 2.5), tt = (t * 1 / sl) % (T + .8 / sl) * 1, T2 = min(tt * sl, T) / 1, fall = .5 * v.g * pow(min(tt * sl, T), 2), k = 260 / v.h;
        D.ground(g, W, 300); g.fillStyle = '#868e96'; g.fillRect(200, 40, 40, 260); for (let m = 0; m <= v.h; m += v.h / 5) D.text(g, `${fmt(v.h - m, 0)}মি`, 196, 40 + m * k, { a: 'right', s: 11 });
        for (let i = 0; i <= T; i += .5) if (i <= T2) { const y = 40 + .5 * v.g * i * i * k; D.ball(g, 300, y, 5, 'rgba(232,89,12,.4)'); }
        D.ball(g, 300, 40 + fall * k - 12, 12, '#e8590c'); D.text(g, `t = ${fmt(min(tt * sl, T), 2)} সে`, 360, 60, { b: 1 }); D.text(g, `বেগ = ${fmt(v.g * min(tt * sl, T), 1)} মি/সে`, 360, 86); D.text(g, 'বাতাস না থাকলে ভারী-হালকা সব একসাথে পড়ে', 360, 120, { s: 12 }); },
      life: ['উঁচু দালান থেকে কিছু পড়লে কতটা বিপজ্জনক, প্যারাশুট কখন খুলতে হবে, পাহাড়ি ঝরনা, পানির ট্যাংক কত উঁচুতে বসালে কতটা চাপ পাবে।', 'How dangerous a fall from a building is, when to open a parachute, waterfalls, tank height for water pressure.'],
      why: ['গ্যালিলিও দেখান বাতাসের বাধা না থাকলে ভারী আর হালকা বস্তু একই সময়ে পড়ে। ১৯৭১ সালে চাঁদে নভোচারী ডেভিড স্কট হাতুড়ি আর পালক একসাথে ফেলে এটা দেখিয়েছিলেন।', 'Galileo showed heavy and light objects fall together without air. Astronaut David Scott dropped a hammer and a feather on the Moon in 1971 to prove it.'] },
    { id: 'newton2', s: 'phys', bn: 'নিউটনের দ্বিতীয় সূত্র', en: 'Newton’s 2nd law', f: 'F = ma', v: [['F', 'বল F', 'force F', 2, 40, 2, 20, 'নিউটন'], ['m', 'ভর m', 'mass m', 1, 20, 1, 5, 'কেজি']],
      out: v => [['ত্বরণ a = F/m', 'acceleration a', v.F / v.m, 'মি/সে²'], ['৩ সে-এ দূরত্ব', 'distance in 3 s', .5 * v.F / v.m * 9, 'মি']],
      draw(g, W, H, v, t) { const a = v.F / v.m, tt = t % 3.5, T = min(tt, 3), s = .5 * a * T * T, k = 480 / (.5 * 40 * 9), sz = 30 + v.m * 2.5, x = 50 + s * k; D.ground(g, W, 260);
        D.box(g, x, 260 - sz, sz, sz, '#7048e8', `${v.m}kg`); D.arrow(g, x - 10 - v.F * 2.5, 260 - sz / 2, x - 4, 260 - sz / 2, '#e03131', `F`); D.arrow(g, x + sz / 2, 260 - sz - 14, x + sz / 2 + a * 10, 260 - sz - 14, '#2b8a3e', 'a');
        D.text(g, `a = ${v.F} ÷ ${v.m} = ${fmt(a, 2)} মি/সে²`, 20, 30, { b: 1 }); D.text(g, 'বেশি বল → বেশি ত্বরণ;  বেশি ভর → কম ত্বরণ', 20, 56, { s: 13 }); },
      life: ['ভরা ট্রাক থামতে খালি ট্রাকের চেয়ে বেশি দূরত্ব লাগে; রকেট যত হালকা, তত দ্রুত গতি বাড়ে; ক্রিকেটে ব্যাট জোরে চালালে বল বেশি দূরে যায়।', 'A loaded truck needs longer to stop; lighter rockets speed up faster; a harder bat swing sends the ball further.'],
      why: ['আইজ্যাক নিউটন ১৬৮৭ সালে “প্রিন্সিপিয়া” বইয়ে গতির তিন সূত্র দেন — আকাশের গ্রহ আর মাটির আপেল একই নিয়মে চলে, এটা প্রথম দেখানো হলো। বলের একক তাই “নিউটন”।', 'Newton’s Principia (1687) gave the three laws of motion, showing planets and apples obey the same rules. Force is measured in newtons.'] },
    { id: 'energy', s: 'phys', bn: 'গতিশক্তি ও বিভবশক্তি', en: 'Kinetic & potential energy', f: 'Eₖ = ½mv²,  Eₚ = mgh', v: [['m', 'ভর', 'mass', 1, 10, 1, 2, 'কেজি'], ['h', 'উচ্চতা', 'height', 2, 20, 1, 10, 'মি']],
      out: v => [['মোট শক্তি mgh', 'total energy mgh', v.m * 9.8 * v.h, 'জুল'], ['নিচে বেগ √(2gh)', 'speed at bottom', sqrt(2 * 9.8 * v.h), 'মি/সে']],
      draw(g, W, H, v, t) { const A = 1.2, th = A * cos(t * 1.4), R = 180, cx = 240, cy = 60, x = cx + R * sin(th), y = cy + R * cos(th), hh = (1 - cos(th)) / (1 - cos(A)), E = v.m * 9.8 * v.h;
        g.strokeStyle = '#adb5bd'; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R + 14, PI / 2 - A - .1, PI / 2 + A + .1); g.stroke(); D.ball(g, x, y + 0, 14, '#e03131');
        D.bar(g, 470, 60, 34, 200, hh, '#1c7ed6', 'Eₚ'); D.bar(g, 520, 60, 34, 200, 1 - hh, '#e8590c', 'Eₖ'); D.text(g, `Eₚ = ${fmt(E * hh, 0)} J`, 20, 28, { c: '#1c7ed6', b: 1 }); D.text(g, `Eₖ = ${fmt(E * (1 - hh), 0)} J`, 20, 52, { c: '#e8590c', b: 1 }); D.text(g, `মোট সবসময় ${fmt(E, 0)} J`, 20, 76, { b: 1 }); },
      life: ['জলবিদ্যুৎ কেন্দ্র (কাপ্তাই বাঁধ): উঁচু পানির বিভবশক্তি → টারবাইনের গতিশক্তি → বিদ্যুৎ। দোলনা, রোলার কোস্টার, গাড়ির গতি দ্বিগুণ হলে দুর্ঘটনার শক্তি চারগুণ!', 'Hydropower (Kaptai dam): high water’s potential energy → turbine motion → electricity. Swings, roller coasters; double the speed = four times the crash energy!'],
      why: ['শক্তি সৃষ্টি বা ধ্বংস হয় না, শুধু রূপ বদলায় — জেমস জুল (১৮৪৩-৪৫) ঘোরানো চাকায় পানি গরম করে দেখান যান্ত্রিক কাজ আর তাপ একই জিনিস। শক্তির একক তাই “জুল”।', 'Energy is never created or destroyed, only changes form — Joule (1840s) showed work and heat are the same thing. Energy is measured in joules.'] },
    { id: 'momentum', s: 'phys', bn: 'ভরবেগের সংরক্ষণ', en: 'Conservation of momentum', f: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', v: [['m1', 'বাঁয়ের বলের ভর', 'left mass', 1, 8, 1, 2, 'কেজি'], ['m2', 'ডানের বলের ভর', 'right mass', 1, 8, 1, 4, 'কেজি']],
      out: v => { const u = 4, v1 = (v.m1 - v.m2) / (v.m1 + v.m2) * u, v2 = 2 * v.m1 / (v.m1 + v.m2) * u; return [['ধাক্কার আগে মোট p', 'total p before', v.m1 * u, 'কেজি·মি/সে'], ['পরে বাঁয়ের বেগ', 'left after', v1, 'মি/সে'], ['পরে ডানের বেগ', 'right after', v2, 'মি/সে']]; },
      draw(g, W, H, v, t) { const u = 4, v1 = (v.m1 - v.m2) / (v.m1 + v.m2) * u, v2 = 2 * v.m1 / (v.m1 + v.m2) * u, r1 = 10 + v.m1 * 3, r2 = 10 + v.m2 * 3, tt = t % 5, tc = 1.6, k = 60;
        let x1, x2; if (tt < tc) { x1 = 60 + u * k * tt; x2 = 60 + u * k * tc + r1 + r2; } else { const d = tt - tc; x1 = 60 + u * k * tc + v1 * k * d; x2 = 60 + u * k * tc + r1 + r2 + v2 * k * d; }
        D.ground(g, W, 240); D.ball(g, x1, 240 - r1, r1, '#e03131'); D.ball(g, x2, 240 - r2, r2, '#1c7ed6'); D.text(g, tt < tc ? 'ধাক্কার আগে' : 'ধাক্কার পরে', 20, 28, { b: 1 });
        D.text(g, `p = ${v.m1}×${tt < tc ? u : fmt(v1, 2)} + ${v.m2}×${tt < tc ? 0 : fmt(v2, 2)} = ${v.m1 * u}`, 20, 54, { s: 14 }); D.text(g, 'মোট ভরবেগ সবসময় একই', 20, 80, { s: 13, c: '#2b8a3e' }); },
      life: ['বন্দুক ছুড়লে পেছনে ধাক্কা, রকেট পেছনে গ্যাস ছুড়ে সামনে যায়, ক্যারাম আর বিলিয়ার্ডের গুটি, গাড়ির সংঘর্ষের তদন্ত — সব এখানে।', 'Gun recoil, rockets pushing gas backwards, carrom and billiards, crash investigations.'],
      why: ['দেকার্ত আর পরে নিউটনের তৃতীয় সূত্র থেকে: দুটো বস্তু একে অপরকে সমান-বিপরীত ধাক্কা দেয়, তাই একটা যত পায় অন্যটা ঠিক তত হারায়।', 'From Newton’s third law: objects push each other equally and oppositely, so what one gains the other loses.'] },
    { id: 'projectile', s: 'phys', bn: 'প্রক্ষেপ্তের পাল্লা', en: 'Projectile range', f: 'R = v² sin 2θ / g', v: [['v', 'বেগ', 'speed', 5, 40, 1, 20, 'মি/সে'], ['th', 'কোণ θ', 'angle θ', 10, 80, 5, 45, '°']],
      out: v => { const a = v.th * PI / 180; return [['পাল্লা R', 'range R', v.v * v.v * sin(2 * a) / 9.8, 'মি'], ['সর্বোচ্চ উচ্চতা', 'max height', pow(v.v * sin(a), 2) / 19.6, 'মি'], ['উড়ার সময়', 'flight time', 2 * v.v * sin(a) / 9.8, 'সে']]; },
      draw(g, W, H, v, t) { const a = v.th * PI / 180, T = 2 * v.v * sin(a) / 9.8, R = v.v * v.v * sin(2 * a) / 9.8, Hm = pow(v.v * sin(a), 2) / 19.6, k = min(520 / max(R, 1), 230 / max(Hm, 1)), sl = T / 2.2, tt = min((t % 3) / 2.2 * T, T);
        D.ground(g, W, 290); g.strokeStyle = 'rgba(232,89,12,.35)'; g.lineWidth = 2; g.setLineDash([4, 4]); g.beginPath(); for (let i = 0; i <= 60; i++) { const s = T * i / 60, x = 40 + v.v * cos(a) * s * k, y = 290 - (v.v * sin(a) * s - 4.9 * s * s) * k; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
        const x = 40 + v.v * cos(a) * tt * k, y = 290 - (v.v * sin(a) * tt - 4.9 * tt * tt) * k; D.ball(g, x, y - 8, 9, '#e8590c'); D.arrow(g, x, y - 8, x + v.v * cos(a) * 2, y - 8 - (v.v * sin(a) - 9.8 * tt) * 2, '#1c7ed6');
        D.text(g, `R = ${fmt(R, 1)} মি`, 40 + R * k, 306, { a: 'center', b: 1 }); D.text(g, '৪৫° কোণে পাল্লা সবচেয়ে বেশি', 20, 24, { s: 13 }); },
      life: ['ক্রিকেটে ছক্কা, ফুটবলের ফ্রি কিক, পানির ফোয়ারা, বাগানে পানি ছিটানোর পাইপ, অগ্নিনির্বাপক পানির নল কোন কোণে ধরতে হবে।', 'Cricket sixes, free kicks, fountains, garden sprinklers, the angle to hold a fire hose.'],
      why: ['গ্যালিলিও দেখান অনুভূমিক গতি সমান থাকে আর উল্লম্ব গতিতে অভিকর্ষ কাজ করে — দুটো মিলে প্যারাবোলা পথ। আগে মানুষ ভাবত গোলা সোজা গিয়ে হঠাৎ পড়ে!', 'Galileo showed horizontal motion stays steady while gravity acts vertically — together a parabola. People used to think cannonballs flew straight then dropped!'] },
    { id: 'pendulum-f', s: 'phys', bn: 'দোলকের দোলনকাল', en: 'Pendulum period', f: 'T = 2π√(L/g)', v: [['L', 'দৈর্ঘ্য L', 'length L', .2, 2.5, .1, 1, 'মি']],
      out: v => [['দোলনকাল T', 'period T', 2 * PI * sqrt(v.L / 9.8), 'সে']],
      draw(g, W, H, v, t) { const T = 2 * PI * sqrt(v.L / 9.8), th = .45 * cos(2 * PI * t / T), Lp = 100 + v.L * 80, px = 300, py = 20, x = px + Lp * sin(th), y = py + Lp * cos(th);
        D.line(g, 200, py, 400, py, '#495057', 6); D.line(g, px, py, x, y, '#212529', 2); D.ball(g, x, y, 16, '#7048e8'); D.text(g, `T = ${fmt(T, 2)} সে`, 20, 30, { b: 1 }); D.text(g, `সময়: ${fmt(t % 60, 1)} সে`, 20, 56); D.text(g, 'ভর বা দোলনের মাপ বদলালেও T একই!', 20, 82, { s: 13 }); },
      life: ['দেয়ালঘড়ির দোলক সময় রাখে; ভূমিকম্প মাপার যন্ত্র, দোলনা, উঁচু দালানে বাতাসে দোল কমানোর বিশাল ভারী দোলক (তাইপে ১০১)।', 'Pendulum clocks; seismometers; swings; giant tuned dampers in skyscrapers (Taipei 101).'],
      why: ['গ্যালিলিও গির্জায় দুলতে থাকা বাতি দেখে লক্ষ করেন দোলনের সময় একই থাকে (১৫৮৩)। ক্রিস্টিয়ান হাইগেনস ১৬৫৬-তে প্রথম দোলক-ঘড়ি বানান — ঘড়ি দিনে ১৫ মিনিট থেকে ১৫ সেকেন্ডের ভুলে নামে।', 'Galileo noticed a swinging church lamp kept steady time (1583). Huygens built the first pendulum clock (1656), cutting errors from 15 minutes to 15 seconds a day.'] },
    { id: 'hooke', s: 'phys', bn: 'হুকের সূত্র ও স্প্রিং', en: 'Hooke’s law & spring', f: 'F = kx,  T = 2π√(m/k)', v: [['k', 'স্প্রিং ধ্রুবক k', 'spring constant k', 10, 100, 10, 40, 'N/মি'], ['m', 'ভর m', 'mass m', .5, 5, .5, 1, 'কেজি']],
      out: v => [['দোলনকাল T', 'period T', 2 * PI * sqrt(v.m / v.k), 'সে'], ['১০ সেমি টানলে বল', 'force at 10 cm', v.k * .1, 'নিউটন']],
      draw(g, W, H, v, t) { const T = 2 * PI * sqrt(v.m / v.k), x = 60 * cos(2 * PI * t / T), top = 30, base = 160, y = base + x, n = 14;
        D.line(g, 220, top, 380, top, '#495057', 6); g.strokeStyle = '#495057'; g.lineWidth = 3; g.beginPath(); g.moveTo(300, top); for (let i = 1; i <= n; i++) g.lineTo(300 + (i % 2 ? 16 : -16), top + (y - top) * i / (n + 1)); g.lineTo(300, y); g.stroke();
        const s = 30 + v.m * 8; D.box(g, 300 - s / 2, y, s, s, '#e8590c', `${v.m}kg`); D.line(g, 200, base + s / 2, 420, base + s / 2, '#adb5bd', 1, [4, 4]); D.arrow(g, 450, y + s / 2, 450, y + s / 2 - x * .8, '#2b8a3e', 'F');
        D.text(g, `T = ${fmt(T, 2)} সে`, 20, 30, { b: 1 }); D.text(g, 'টান বাড়লে ফেরানোর বল বাড়ে', 20, 56, { s: 13 }); },
      life: ['দাঁড়িপাল্লা আর ওজন মাপার যন্ত্র, গাড়ি-মোটরসাইকেলের শক অ্যাবজর্বার, গদি, কলমের ভেতরের স্প্রিং, মোবাইলের কম্পন-সেন্সর।', 'Spring scales, shock absorbers, mattresses, pen springs, phone motion sensors.'],
      why: ['রবার্ট হুক (১৬৭৮) দেখান স্প্রিং যত টানা হয়, ফেরত টানার বল ঠিক ততগুণ — যতক্ষণ না বেশি টেনে নষ্ট করা হয়।', 'Robert Hooke (1678): the restoring force is proportional to the stretch — until it is overstretched.'] },
    { id: 'circular', s: 'phys', bn: 'বৃত্তাকার গতি (কেন্দ্রমুখী বল)', en: 'Circular motion', f: 'F = mv²/r', v: [['v', 'বেগ', 'speed', 1, 10, 1, 5, 'মি/সে'], ['r', 'ব্যাসার্ধ', 'radius', 1, 5, .5, 2, 'মি']],
      out: v => [['কেন্দ্রমুখী বল (m=1)', 'central force (m=1)', v.v * v.v / v.r, 'নিউটন'], ['এক পাকের সময়', 'time per turn', 2 * PI * v.r / v.v, 'সে']],
      draw(g, W, H, v, t) { const R = 30 + v.r * 22, cx = 220, cy = 170, w = v.v / v.r, a = w * t, x = cx + R * cos(a), y = cy + R * sin(a);
        g.strokeStyle = '#ced4da'; g.lineWidth = 2; g.setLineDash([5, 5]); g.beginPath(); g.arc(cx, cy, R, 0, 2 * PI); g.stroke(); g.setLineDash([]); D.line(g, cx, cy, x, y, '#495057', 2); D.ball(g, x, y, 12, '#e03131');
        D.arrow(g, x, y, x - (x - cx) / R * v.v * v.v / v.r * 3, y - (y - cy) / R * v.v * v.v / v.r * 3, '#2b8a3e', 'F'); D.arrow(g, x, y, x - sin(a) * v.v * 7, y + cos(a) * v.v * 7, '#1c7ed6', 'v');
        D.text(g, 'বল সবসময় কেন্দ্রের দিকে (সবুজ)', 380, 40, { s: 13, b: 1 }); D.text(g, 'বেগ স্পর্শক বরাবর (নীল)', 380, 64, { s: 13 }); D.text(g, 'দড়ি ছাড়লে সোজা চলে যাবে', 380, 88, { s: 13 }); },
      life: ['মোড় ঘোরার সময় গাড়ি বাইরে ছিটকে যেতে চায় (তাই রাস্তা কাত করা), ওয়াশিং মেশিনের স্পিন, ঘূর্ণি নাগরদোলা, উপগ্রহ পৃথিবীর চারপাশে ঘোরে।', 'Cars sliding outward on bends (hence banked roads), washing-machine spin, merry-go-rounds, satellites orbiting.'],
      why: ['হাইগেনস (১৬৭৩) আর নিউটন বুঝলেন বৃত্তে ঘুরতে হলে সারাক্ষণ কেন্দ্রের দিকে টান লাগে — চাঁদের ক্ষেত্রে সেই টানই পৃথিবীর অভিকর্ষ।', 'Huygens (1673) and Newton realised circling needs a constant pull to the centre — for the Moon, Earth’s gravity.'] },
    { id: 'gravity', s: 'phys', bn: 'মহাকর্ষ সূত্র', en: 'Law of gravitation', f: 'F = G m₁m₂ / r²', v: [['r', 'দূরত্ব r', 'distance r', 1, 5, .5, 2, 'একক']],
      out: v => [['বল (r=1-এর তুলনায়)', 'force vs r=1', 1 / (v.r * v.r), 'গুণ']],
      draw(g, W, H, v, t) { const R = 40 + v.r * 25, cx = 300, cy = 170, w = 2.2 / pow(v.r, 1.5), x = cx + R * cos(w * t), y = cy + R * .55 * sin(w * t);
        for (let i = 0; i < 40; i++) D.ball(g, rnd(i) * W, rnd(i + 50) * H, 1, '#adb5bd'); D.ball(g, cx, cy, 26, '#1c7ed6'); D.ball(g, x, y, 9, '#adb5bd');
        D.arrow(g, x, y, x + (cx - x) * .25 / (v.r * v.r) * 3, y + (cy - y) * .25 / (v.r * v.r) * 3, '#e03131', 'F'); D.text(g, `দূরত্ব দ্বিগুণ → বল ¼;  এখন ${fmt(1 / (v.r * v.r), 3)} গুণ`, 20, 24, { b: 1, s: 14 }); D.text(g, 'দূরের উপগ্রহ ধীরে ঘোরে', 20, 48, { s: 13 }); },
      life: ['জোয়ার-ভাটা (চাঁদের টান), উপগ্রহ আর জিপিএস-এর কক্ষপথ, বঙ্গবন্ধু স্যাটেলাইট-১ নিরক্ষরেখার ওপরে ঠিক ৩৫,৭৮৬ কিমি উঁচুতে পৃথিবীর সাথে তাল মিলিয়ে ঘোরে।', 'Tides, GPS and satellite orbits — Bangabandhu Satellite-1 sits about 35,786 km above the equator, turning with the Earth.'],
      why: ['নিউটন (১৬৮৭) বুঝলেন আপেল পড়ার টান আর চাঁদকে ঘোরানো টান একই — দূরত্বের বর্গের উল্টো হারে কমে। হেনরি ক্যাভেন্ডিশ (১৭৯৮) পরীক্ষাগারে G মাপেন।', 'Newton (1687) saw the pull on an apple and on the Moon is the same, weakening with distance squared. Cavendish measured G in 1798.'] },
    { id: 'pressure-f', s: 'phys', bn: 'চাপ', en: 'Pressure', f: 'P = F / A', v: [['F', 'বল (ওজন)', 'force (weight)', 100, 800, 100, 500, 'N'], ['A', 'ক্ষেত্রফল', 'area', 1, 50, 1, 10, 'বর্গসেমি']],
      out: v => [['চাপ', 'pressure', v.F / (v.A / 10000), 'প্যাসকেল'], ['kPa-তে', 'in kPa', v.F / (v.A / 10000) / 1000, 'kPa']],
      draw(g, W, H, v, t) { const P = v.F / v.A, sink = min(70, P * 1.4) * (.5 + .5 * min(1, (t % 4) / 2)), w = 20 + v.A * 6; g.fillStyle = '#ffe8cc'; g.fillRect(40, 200, W - 80, 120);
        g.fillStyle = '#f8f9fa'; g.fillRect(300 - w / 2, 200, w, sink); D.box(g, 300 - w / 2, 200 + sink - 90, w, 90, '#495057', `${v.F}N`);
        D.text(g, 'বালিতে/নরম মাটিতে ডুবে যাওয়া', 40, 24, { b: 1 }); D.text(g, 'সরু তলা = বেশি চাপ = বেশি দাবে', 40, 48, { s: 13 }); },
      life: ['ছুরির ধারালো দিক দিয়ে সহজে কাটে, সুচ ফোটে, উটের চওড়া পা বালিতে ডোবে না, ট্রাক্টরের চওড়া চাকা, ইনজেকশন, টায়ারের হাওয়ার চাপ।', 'Sharp knives, needles, camels’ wide feet on sand, tractor tyres, injections, tyre pressure.'],
      why: ['ব্লেজ পাস্কাল (১৬৪৭-৫৩) তরল আর বায়ুর চাপ নিয়ে পরীক্ষা করেন; চাপের একক তাই “প্যাসকেল”। একই বল ছোট জায়গায় পড়লে চাপ বেশি।', 'Pascal (1640s–50s) studied pressure in fluids and air — the unit is the pascal. The same force on a smaller area means more pressure.'] },
    { id: 'density-f', s: 'phys', bn: 'ঘনত্ব: ভাসবে না ডুববে', en: 'Density: float or sink', f: 'ρ = m / V', v: [['rho', 'বস্তুর ঘনত্ব', 'object density', 200, 2000, 100, 700, 'kg/m³']],
      out: v => [['পানির ঘনত্ব', 'water density', 1000, 'kg/m³'], ['পানির নিচে থাকবে', 'fraction submerged', min(1, v.rho / 1000) * 100, '%']],
      draw(g, W, H, v, t) { const f = min(1, v.rho / 1000), wl = 160, s = 90, bob = 4 * sin(t * 2); g.fillStyle = '#a5d8ff'; g.fillRect(100, wl, 400, 180); g.strokeStyle = '#495057'; g.lineWidth = 3; g.strokeRect(100, 40, 400, 300);
        const y = v.rho >= 1000 ? min(340 - s, wl + (t % 4) * 60) : wl - s * (1 - f) + bob; D.box(g, 255, y, s, s, v.rho > 1000 ? '#868e96' : '#c08a52', `${v.rho}`);
        D.text(g, v.rho > 1000 ? 'পানির চেয়ে ভারী → ডুবে যায়' : v.rho === 1000 ? 'সমান → যেখানে রাখো ভাসে' : `${Math.round(f * 100)}% পানির নিচে ভাসে`, 20, 24, { b: 1 }); },
      life: ['লোহার জাহাজ ভাসে কারণ ভেতরে বাতাস থাকায় গড় ঘনত্ব কম; লাইফ জ্যাকেট, বরফ পানিতে ভাসে (তাই পুকুরের মাছ শীতে বাঁচে), দুধে পানি মেশানো ধরা।', 'Steel ships float because the air inside lowers average density; life jackets; ice floats (so fish survive winter); spotting watered-down milk.'],
      why: ['আর্কিমিডিস (খ্রিস্টপূর্ব ২৫০) রাজার মুকুটে খাদ আছে কিনা পানি সরানো দেখে বের করেন — গল্পে তিনি চিৎকার করেছিলেন “ইউরেকা!”', 'Archimedes tested whether a king’s crown was pure gold by the water it displaced — “Eureka!”'] },
    { id: 'heat', s: 'phys', bn: 'তাপ: Q = mcΔT', en: 'Heat', f: 'Q = m c ΔT', v: [['m', 'পানির ভর', 'water mass', .5, 3, .5, 1, 'কেজি'], ['P', 'চুলার ক্ষমতা', 'burner power', 500, 2000, 250, 1000, 'ওয়াট']],
      out: v => [['২৫°→১০০° লাগবে Q', 'heat needed 25→100°', v.m * 4186 * 75 / 1000, 'কিলোজুল'], ['সময়', 'time', v.m * 4186 * 75 / v.P / 60, 'মিনিট']],
      draw(g, W, H, v, t) { const need = v.m * 4186 * 75 / v.P, sec = (t % 8) / 6 * need, T = min(100, 25 + v.P * min(sec, need) / (v.m * 4186)); g.fillStyle = '#495057'; g.fillRect(180, 100, 160, 170);
        g.fillStyle = `rgb(${120 + T}, ${180 - T}, ${240 - T * 1.5})`; g.fillRect(186, 270 - 150 * min(1, v.m / 3) - 0, 148, 150 * min(1, v.m / 3)); for (let i = 0; i < 6; i++) { const fy = 285 + 8 * sin(t * 9 + i); g.fillStyle = i % 2 ? '#ff922b' : '#ffd43b'; g.beginPath(); g.moveTo(190 + i * 27, 300); g.lineTo(203 + i * 27, fy - 14); g.lineTo(216 + i * 27, 300); g.fill(); }
        if (T >= 100) for (let i = 0; i < 8; i++) D.ball(g, 200 + rnd(i) * 120, 260 - ((t * 60 + i * 30) % 120), 4, '#e7f5ff'); D.bar(g, 400, 80, 26, 200, (T - 20) / 80, '#e03131', `${Math.round(T)}°C`);
        D.text(g, `সময় ${fmt(min(sec, need) / 60, 1)} মিনিট`, 20, 28, { b: 1 }); D.text(g, 'পানির c = ৪১৮৬ J/kg°C — অনেক বেশি!', 20, 54, { s: 13 }); },
      life: ['বিদ্যুৎ বিল: কেটলিতে কতক্ষণে পানি ফুটবে, রাইস কুকার, ইঞ্জিন ঠান্ডা রাখতে পানি (তাপ ধরে রাখে অনেক), সমুদ্রের পাশে আবহাওয়া মৃদু থাকে কেন।', 'Electric bills and kettles, rice cookers, water cooling engines, why seaside climates are mild.'],
      why: ['জোসেফ ব্ল্যাক (১৭৬০-এর দশক) “তাপ” আর “তাপমাত্রা” আলাদা করেন — একই তাপে আলাদা জিনিস আলাদা গরম হয়; সেটাই আপেক্ষিক তাপ c।', 'Joseph Black (1760s) separated heat from temperature — the same heat warms different materials differently: specific heat c.'] },
    { id: 'ohm', s: 'phys', bn: 'ওহমের সূত্র', en: 'Ohm’s law', f: 'V = IR', v: [['V', 'ভোল্টেজ V', 'voltage V', 1, 12, 1, 6, 'ভোল্ট'], ['R', 'রোধ R', 'resistance R', 1, 20, 1, 4, 'ওহম']],
      out: v => [['প্রবাহ I = V/R', 'current I', v.V / v.R, 'অ্যাম্পিয়ার'], ['ক্ষমতা P = VI', 'power P', v.V * v.V / v.R, 'ওয়াট']],
      draw(g, W, H, v, t) { const I = v.V / v.R, x0 = 100, y0 = 70, w = 380, h = 200, per = 2 * (w + h); g.strokeStyle = '#f59f00'; g.lineWidth = 5; g.strokeRect(x0, y0, w, h);
        D.box(g, x0 - 20, y0 + h / 2 - 30, 40, 60, '#212529', `${v.V}V`); g.fillStyle = '#fff'; g.fillRect(x0 + w / 2 - 50, y0 - 14, 100, 28); g.strokeStyle = '#495057'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 10; i++) g.lineTo(x0 + w / 2 - 50 + i * 10, y0 + (i % 2 ? -10 : 10)); g.stroke(); D.text(g, `${v.R}Ω`, x0 + w / 2, y0 - 26, { a: 'center', b: 1 });
        const br = min(1, I / 6); g.fillStyle = `rgba(255,212,59,${.15 + .8 * br})`; g.beginPath(); g.arc(x0 + w, y0 + h / 2, 22 + 18 * br, 0, 2 * PI); g.fill(); D.ball(g, x0 + w, y0 + h / 2, 14, '#fff3bf');
        for (let i = 0; i < 24; i++) { let d = ((i / 24) * per + t * I * 40) % per, x, y; if (d < w) { x = x0 + d; y = y0; } else if ((d -= w) < h) { x = x0 + w; y = y0 + d; } else if ((d -= h) < w) { x = x0 + w - d; y = y0 + h; } else { d -= w; x = x0; y = y0 + h - d; } D.ball(g, x, y, 4, '#1c7ed6'); }
        D.text(g, `I = ${v.V} ÷ ${v.R} = ${fmt(I, 2)} A`, 20, 24, { b: 1 }); D.text(g, 'নীল বিন্দু = ইলেকট্রন (বেশি প্রবাহ, দ্রুত চলা)', 20, 310, { s: 13 }); },
      life: ['মোবাইল চার্জার, ফিউজ আর সার্কিট ব্রেকার, বাল্ব কতটা উজ্জ্বল, তার মোটা না সরু হবে, ঘরের ওয়্যারিং নিরাপদ কিনা — সব হিসাবের শুরু এখান থেকে।', 'Phone chargers, fuses and breakers, bulb brightness, choosing wire thickness, safe house wiring.'],
      why: ['জর্জ সাইমন ওহম (১৮২৭) দেখান তারে প্রবাহ ভোল্টেজের সমানুপাতিক আর রোধের ব্যস্তানুপাতিক। প্রথমে লোকে বিশ্বাস করেনি; এখন রোধের একক তাঁর নামে — ওহম (Ω)।', 'Georg Ohm (1827) showed current is proportional to voltage and inversely to resistance. Doubted at first — now the unit of resistance bears his name.'] },
    { id: 'wave-f', s: 'phys', bn: 'তরঙ্গের বেগ', en: 'Wave speed', f: 'v = f λ', v: [['f', 'কম্পাঙ্ক f', 'frequency f', .5, 3, .25, 1, 'Hz'], ['lam', 'তরঙ্গদৈর্ঘ্য λ', 'wavelength λ', 50, 250, 25, 150, 'px']],
      out: v => [['বেগ v = fλ', 'speed v', v.f * v.lam, 'px/সে'], ['শব্দে (λ=০.৩৪মি, f=১০০০Hz)', 'sound (λ=0.34 m, 1 kHz)', 340, 'মি/সে']],
      draw(g, W, H, v, t) { const A = 60, cy = 170, k = 2 * PI / v.lam, w = 2 * PI * v.f; g.strokeStyle = '#1c7ed6'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= W; x += 3) { const y = cy - A * sin(k * x - w * t); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
        for (let i = 0; i < 12; i++) { const x = 25 + i * 50; D.ball(g, x, cy - A * sin(k * x - w * t), 6, '#e8590c'); } const x0 = 100; D.line(g, x0, 60, x0 + v.lam, 60, '#2b8a3e', 2); D.text(g, 'λ', x0 + v.lam / 2, 48, { a: 'center', b: 1, c: '#2b8a3e' });
        D.text(g, 'কমলা কণাগুলো শুধু ওঠানামা করে — শক্তি ডানে যায়', 20, 310, { s: 13 }); },
      life: ['রেডিও/টিভি স্টেশনের কম্পাঙ্ক (যেমন FM ৮৮–১০৮ MHz), মোবাইলের 4G/5G, মাইক্রোওয়েভ, আলট্রাসাউন্ড, গিটারের তার — সব তরঙ্গ।', 'Radio frequencies (FM 88–108 MHz), 4G/5G, microwaves, ultrasound scans, guitar strings.'],
      why: ['ক্রিস্টিয়ান হাইগেনস (১৬৭৮) আলোকে তরঙ্গ ভাবেন; জেমস ক্লার্ক ম্যাক্সওয়েল (১৮৬৫) দেখান আলোই বিদ্যুৎ-চুম্বকীয় তরঙ্গ — রেডিও আর মোবাইলের ভিত্তি।', 'Huygens (1678) treated light as a wave; Maxwell (1865) showed light is an electromagnetic wave — the basis of radio and mobile.'] },
    { id: 'snell', s: 'phys', bn: 'আলোর প্রতিসরণ (স্নেলের সূত্র)', en: 'Refraction (Snell)', f: 'n₁ sin θ₁ = n₂ sin θ₂', v: [['th', 'আপতন কোণ θ₁', 'incidence θ₁', 0, 80, 5, 40, '°'], ['n2', 'দ্বিতীয় মাধ্যম n₂', 'second medium n₂', 1, 2.4, .1, 1.5, '']],
      out: v => { const s = sin(v.th * PI / 180) / v.n2; return [['প্রতিসরণ কোণ θ₂', 'refraction θ₂', Math.asin(s) * 180 / PI, '°']]; },
      draw(g, W, H, v, t) { const cx = 300, cy = 170, a1 = v.th * PI / 180, a2 = Math.asin(sin(a1) / v.n2); g.fillStyle = '#e7f5ff'; g.fillRect(0, cy, W, H - cy); D.line(g, 0, cy, W, cy, '#495057', 2); D.line(g, cx, 20, cx, 320, '#adb5bd', 1, [5, 5]);
        const p = (t % 3) / 3, L = 160, sx = cx - L * sin(a1), sy = cy - L * cos(a1), ex = cx + L * sin(a2), ey = cy + L * cos(a2); D.line(g, sx, sy, cx, cy, '#f59f00', 4); D.line(g, cx, cy, ex, ey, '#f59f00', 4);
        const q = p < .5 ? [sx + (cx - sx) * p * 2, sy + (cy - sy) * p * 2] : [cx + (ex - cx) * (p - .5) * 2, cy + (ey - cy) * (p - .5) * 2]; D.ball(g, q[0], q[1], 7, '#ffd43b');
        D.text(g, 'বাতাস n₁ = 1', 20, 24, { b: 1 }); D.text(g, `কাচ/পানি n₂ = ${v.n2}`, 20, cy + 24, { b: 1 }); D.text(g, `θ₂ = ${fmt(a2 * 180 / PI, 1)}°`, cx + 20, cy + 60, { c: '#e8590c', b: 1 }); },
      life: ['চশমা আর ক্যামেরার লেন্স, পানিতে লাঠি বাঁকা দেখায়, হীরা ঝলমল করে (n = 2.42), ইন্টারনেটের অপটিক্যাল ফাইবার কেবল আলোকে ভেতরে ধরে রাখে।', 'Glasses and camera lenses, a stick looking bent in water, diamonds sparkling (n = 2.42), optical fibres carrying the internet.'],
      why: ['ইবনে সাহল (৯৮৪, বাগদাদ) প্রথম সঠিক নিয়মটা লেখেন; পরে উইলেব্রর্ড স্নেল (১৬২১) আবার আবিষ্কার করেন। আলো ঘন মাধ্যমে ধীরে চলে, তাই বাঁকে।', 'Ibn Sahl (984, Baghdad) first wrote the correct law; Snell rediscovered it (1621). Light slows in denser media, so it bends.'] },
    { id: 'emc2', s: 'phys', bn: 'ভর-শক্তি সমতুল্যতা', en: 'Mass–energy', f: 'E = mc²', v: [['m', 'ভর', 'mass', 1, 100, 1, 1, 'মিলিগ্রাম']],
      out: v => [['শক্তি E', 'energy E', v.m * 1e-6 * 9e16, 'জুল'], ['কত ঘর ১ দিন চলবে (১০ kWh/দিন)', 'homes for a day (10 kWh)', v.m * 1e-6 * 9e16 / 3.6e7, 'টি']],
      draw(g, W, H, v, t) { const p = (t % 5) / 5; D.ball(g, 120, 170, 10 + v.m * .1, '#868e96'); D.text(g, `${v.m} মিগ্রা`, 120, 210, { a: 'center' }); D.arrow(g, 170, 170, 260, 170, '#e03131', '× c²');
        const n = min(200, Math.round(v.m * 1e-6 * 9e16 / 3.6e7 / 5)); for (let i = 0; i < n; i++) { const on = rnd(i) < p * 1.4; g.fillStyle = on ? '#ffd43b' : '#dee2e6'; g.fillRect(290 + (i % 20) * 14, 60 + Math.floor(i / 20) * 24, 10, 14); }
        D.text(g, 'c = ৩০ কোটি মি/সে — খুব বড় সংখ্যা!', 20, 24, { b: 1 }); D.text(g, 'প্রতিটা হলুদ ঘর = ৫টা বাড়ির এক দিনের বিদ্যুৎ', 290, 320, { s: 12 }); },
      life: ['সূর্য প্রতি সেকেন্ডে প্রায় ৪০ লাখ টন ভরকে আলো-তাপে বদলায়; পারমাণবিক বিদ্যুৎকেন্দ্র (রূপপুর); হাসপাতালের PET স্ক্যান; জিপিএস-এর ঘড়িতে আপেক্ষিকতার সংশোধন।', 'The Sun converts about 4 million tonnes of mass to energy every second; nuclear plants (Rooppur); PET scans; relativity corrections in GPS clocks.'],
      why: ['আলবার্ট আইনস্টাইন ১৯০৫ সালে বিশেষ আপেক্ষিকতা থেকে দেখান ভর নিজেই জমানো শক্তি। খুব সামান্য ভরেও বিপুল শক্তি, কারণ আলোর বেগের বর্গ বিশাল।', 'Einstein (1905) showed mass is stored energy. A tiny mass holds huge energy because the speed of light squared is enormous.'] },

    // ===== রসায়ন =====
    { id: 'idealgas', s: 'chem', bn: 'আদর্শ গ্যাস সমীকরণ', en: 'Ideal gas law', f: 'PV = nRT', v: [['V', 'আয়তন V', 'volume V', 10, 40, 2, 24, 'লিটার'], ['T', 'তাপমাত্রা T', 'temperature T', 200, 600, 20, 300, 'K']],
      out: v => [['চাপ P (n=1)', 'pressure P (n=1)', 1 * 0.0821 * v.T / v.V, 'atm']],
      draw(g, W, H, v, t) { const w = 120 + v.V * 9, x0 = 60, y0 = 70, h = 220, sp = sqrt(v.T) * 9; g.strokeStyle = '#495057'; g.lineWidth = 4; g.strokeRect(x0, y0, w, h); D.box(g, x0 + w, y0 - 10, 16, h + 20, '#868e96'); D.line(g, x0 + w + 16, y0 + h / 2, x0 + w + 80, y0 + h / 2, '#868e96', 8);
        D.particles(g, 30, x0 + 2, y0 + 2, w - 4, h - 4, sp, t, v.T > 450 ? '#e03131' : v.T > 320 ? '#f08c00' : '#1c7ed6', 6);
        const P = 0.0821 * v.T / v.V; D.text(g, `P = ${fmt(P, 2)} atm`, 20, 26, { b: 1 }); D.text(g, 'গরম → কণা দ্রুত → দেয়ালে বেশি ধাক্কা → বেশি চাপ', 20, 50, { s: 13 }); D.text(g, 'আয়তন কম → ধাক্কা ঘন ঘন → বেশি চাপ', 20, 320, { s: 13 }); },
      life: ['টায়ারে রোদে চাপ বাড়ে, প্রেশার কুকারে রান্না দ্রুত হয়, বেলুন ঠান্ডায় চুপসে যায়, গাড়ির এয়ারব্যাগ মুহূর্তে ফোলে, ডুবুরির অক্সিজেন সিলিন্ডার।', 'Tyres in the sun, pressure cookers, balloons shrinking in the cold, airbags inflating, divers’ cylinders.'],
      why: ['বয়েল (১৬৬২: চাপ×আয়তন স্থির), চার্লস (১৭৮৭: আয়তন∝তাপমাত্রা), অ্যাভোগাড্রো (১৮১১) — তিনটে সূত্র মিলে ১৮৩৪-এ এমিল ক্লাপেরন এই এক সমীকরণ লেখেন।', 'Boyle (1662), Charles (1787) and Avogadro (1811) combined into one equation by Clapeyron in 1834.'] },
    { id: 'mole', s: 'chem', bn: 'মোল ও অণুর সংখ্যা', en: 'Moles', f: 'n = m / M,  N = n × 6.022×10²³', v: [['m', 'পানির ভর', 'water mass', 1, 54, 1, 18, 'গ্রাম']],
      out: v => [['মোল n = m/18', 'moles n = m/18', v.m / 18, 'মোল'], ['অণুর সংখ্যা N', 'molecules N', v.m / 18 * 6.022e23, 'টি']],
      draw(g, W, H, v, t) { const n = v.m / 18, k = min(60, Math.round(n * 20)); g.fillStyle = '#d0ebff'; g.fillRect(60, 260 - v.m * 3, 140, v.m * 3); g.strokeStyle = '#495057'; g.lineWidth = 3; g.strokeRect(60, 80, 140, 180); D.text(g, `${v.m} গ্রাম`, 130, 276, { a: 'center', b: 1 });
        for (let i = 0; i < k; i++) { const x = 260 + (i % 10) * 30 + 3 * sin(t * 3 + i), y = 70 + Math.floor(i / 10) * 34 + 3 * cos(t * 3 + i); D.ball(g, x, y, 9, '#e03131'); D.ball(g, x - 9, y + 8, 5, '#f8f9fa'); D.ball(g, x + 9, y + 8, 5, '#f8f9fa'); }
        D.text(g, 'প্রতিটা ছবি = অনেক অনেক অণু (১ মোলে ৬০২,২০০ কোটি কোটি কোটি!)', 20, 24, { s: 13, b: 1 }); },
      life: ['ওষুধের মাত্রা, সার কতটা দিতে হবে, রান্নায় লবণ গলানো, শিল্পে কতটা কাঁচামাল লাগবে, বাতাসে দূষণ কতটা — রসায়নবিদ “মোল” দিয়ে গোনেন।', 'Medicine doses, fertiliser amounts, industrial raw materials, air pollution levels — chemists count in moles.'],
      why: ['পরমাণু এত ছোট যে গোনা অসম্ভব — তাই ১৮ গ্রাম পানিতে কত অণু, সেই বিশাল সংখ্যাকে “এক মোল” ধরা হয়। আমেদেও অ্যাভোগাড্রোর (১৮১১) নামে এই সংখ্যা।', 'Atoms are too tiny to count, so chemists bundle them: one mole = the number of molecules in 18 g of water, named after Avogadro (1811).'] },
    { id: 'conc', s: 'chem', bn: 'ঘনমাত্রা ও তরলীকরণ', en: 'Concentration & dilution', f: 'C = n / V,  C₁V₁ = C₂V₂', v: [['n', 'লবণ (মোল)', 'solute (mol)', .1, 2, .1, .5, 'মোল'], ['V', 'পানি', 'water', .5, 4, .5, 1, 'লিটার']],
      out: v => [['ঘনমাত্রা C', 'concentration C', v.n / v.V, 'মোল/লিটার']],
      draw(g, W, H, v, t) { const C = v.n / v.V, h = 50 * v.V, a = min(.9, C / 2); g.strokeStyle = '#495057'; g.lineWidth = 3; g.strokeRect(180, 60, 220, 230); g.fillStyle = `rgba(112,72,232,${.08 + a})`; g.fillRect(182, 288 - h, 216, h);
        const k = Math.round(v.n * 20); for (let i = 0; i < k; i++) D.ball(g, 190 + tri(rnd(i) * 200 + t * 20 * (rnd(i + 5) - .5), 200), 288 - h + 6 + tri(rnd(i + 9) * h + t * 15 * (rnd(i + 2) - .5), max(1, h - 12)), 4, '#7048e8');
        D.text(g, `C = ${fmt(v.n, 1)} ÷ ${v.V} = ${fmt(C, 2)} মোল/লি`, 20, 26, { b: 1 }); D.text(g, 'পানি বাড়ালে কণা একই, কিন্তু ছড়িয়ে যায় → হালকা রং', 20, 50, { s: 13 }); },
      life: ['স্যালাইন (০.৯% লবণ), ওআরএস ঠিক মাপে বানানো, শরবতে চিনি, জীবাণুনাশক পাতলা করা, রক্ত পরীক্ষায় গ্লুকোজ (mmol/L) — সব ঘনমাত্রা।', 'Saline (0.9% salt), mixing ORS correctly, diluting disinfectant, blood glucose in mmol/L.'],
      why: ['একই পরিমাণ জিনিস কম পানিতে থাকলে বেশি “ঘন”। ওআরএস আবিষ্কারে (১৯৬০-এর দশক, ঢাকার কলেরা হাসপাতাল, এখনকার icddr,b) ঠিক ঘনমাত্রাই লক্ষ লক্ষ প্রাণ বাঁচিয়েছে।', 'The same amount in less water is more concentrated. Getting ORS concentration right — developed in 1960s Dhaka at what is now icddr,b — has saved millions of lives.'] },
    { id: 'ph', s: 'chem', bn: 'pH: অম্ল না ক্ষার', en: 'pH', f: 'pH = −log₁₀[H⁺]', v: [['p', 'pH', 'pH', 0, 14, .5, 7, '']],
      out: v => [['[H⁺]', '[H⁺]', pow(10, -v.p), 'মোল/লি'], ['pH 7-এর তুলনায় অম্লতা', 'acidity vs pH 7', pow(10, 7 - v.p), 'গুণ']],
      draw(g, W, H, v, t) { const cols = ['#e03131', '#f03e3e', '#ff6b6b', '#ff922b', '#fcc419', '#ffd43b', '#94d82d', '#51cf66', '#20c997', '#22b8cf', '#339af0', '#5c7cfa', '#7048e8', '#862e9c', '#5f3dc4'];
        for (let i = 0; i <= 14; i++) { g.fillStyle = cols[i]; g.fillRect(30 + i * 37, 230, 36, 40); D.text(g, String(i), 48 + i * 37, 284, { a: 'center', s: 12 }); }
        const x = 48 + v.p * 37; D.arrow(g, x, 200, x, 226, '#212529'); const items = [[1, 'পাকস্থলীর রস'], [2.5, 'লেবু'], [4, 'টমেটো'], [7, 'বিশুদ্ধ পানি'], [7.4, 'রক্ত'], [9, 'বেকিং সোডা'], [12.5, 'চুন'], [13.5, 'কস্টিক সোডা']];
        items.forEach(([p, n], i) => D.text(g, `${n} ${p}`, 30 + (i % 4) * 140, 300 + Math.floor(i / 4) * 18 + 12, { s: 12, c: abs(p - v.p) < 1 ? '#c92a2a' : '#495057', b: abs(p - v.p) < 1 }));
        const n = Math.round(30 * pow(10, -v.p) / pow(10, -v.p / 2 - 3.5)); for (let i = 0; i < min(80, max(1, Math.round(80 * (14 - v.p) / 14))); i++) D.ball(g, 80 + tri(rnd(i) * 440 + t * 30 * (rnd(i + 4) - .5), 440), 40 + tri(rnd(i + 8) * 140 + t * 20 * (rnd(i + 1) - .5), 140), 4, '#e03131');
        D.text(g, `pH ${v.p}: ${v.p < 7 ? 'অম্ল' : v.p > 7 ? 'ক্ষার' : 'নিরপেক্ষ'} (লাল বিন্দু = H⁺)`, 20, 20, { b: 1 }); },
      life: ['মাটির pH দেখে চাষি চুন দেন, পুকুরে মাছ চাষে pH ঠিক রাখা, শ্যাম্পু আর সাবান, পাকস্থলীর অম্লে অ্যান্টাসিড, অ্যাসিড বৃষ্টি, সুইমিং পুলের পানি।', 'Farmers lime acidic soil, fish ponds, shampoos and soaps, antacids, acid rain, swimming pools.'],
      why: ['ডেনমার্কের সোরেন সোরেনসেন (১৯০৯) বিয়ার কারখানায় কাজের সময় বিশাল ছোট সংখ্যাগুলো সহজে লিখতে লগারিদম ব্যবহার করেন — pH ১ কমলে অম্লতা ১০ গুণ বাড়ে!', 'Søren Sørensen (1909), working at a brewery lab, used logarithms to tame tiny numbers — each pH step down is ten times more acidic!'] },
    { id: 'halflife', s: 'chem', bn: 'অর্ধায়ু (তেজস্ক্রিয় ক্ষয়)', en: 'Half-life', f: 'N = N₀ (½)^(t/T½)', v: [['T', 'অর্ধায়ু T½', 'half-life T½', 1, 6, 1, 2, 'একক সময়']],
      out: v => [['৬ একক পরে বাকি', 'left after 6 units', 100 * pow(.5, 6 / v.T), '%']],
      draw(g, W, H, v, t) { const tt = t % 14, N0 = 100, X = s => 330 + s * 18, Y = y => 280 - y * 2.2; for (let i = 0; i < N0; i++) { const alive = rnd(i * 13 + 1) > 1 - pow(.5, tt / v.T) ? 1 : 0; D.ball(g, 30 + (i % 10) * 26, 40 + Math.floor(i / 10) * 26, 9, alive ? '#51cf66' : '#ced4da'); }
        D.plot(g, s => 100 * pow(.5, s / v.T), 0, 14, X, Y, '#2b8a3e', 3); D.ball(g, X(tt), Y(100 * pow(.5, tt / v.T)), 6, '#e8590c'); D.line(g, X(0), Y(50), X(v.T), Y(50), '#adb5bd', 1, [4, 4]); D.line(g, X(v.T), Y(50), X(v.T), Y(0), '#adb5bd', 1, [4, 4]);
        D.text(g, `সময় ${fmt(tt, 1)}: বাকি ${fmt(100 * pow(.5, tt / v.T), 0)}%`, 330, 24, { b: 1 }); D.text(g, 'প্রতি T½ সময়ে অর্ধেক', 330, 48, { s: 13 }); },
      life: ['কার্বন-১৪ (অর্ধায়ু ৫,৭৩০ বছর) দিয়ে পুরোনো হাড়-কাঠের বয়স নির্ণয়, ক্যান্সারের রেডিওথেরাপি, হাসপাতালে আয়োডিন-১৩১, পারমাণবিক বর্জ্য কতদিন বিপজ্জনক।', 'Carbon-14 dating (half-life 5,730 years), radiotherapy, iodine-131 in hospitals, how long nuclear waste stays dangerous.'],
      why: ['আর্নেস্ট রাদারফোর্ড আর ফ্রেডেরিক সডি (১৯০২) দেখান তেজস্ক্রিয় পরমাণু এলোমেলোভাবে ভাঙে, কিন্তু অনেকগুলো একসাথে থাকলে নির্দিষ্ট সময়ে ঠিক অর্ধেক ভাঙে। উইলার্ড লিবি ১৯৪৯-এ কার্বন ডেটিং বানান।', 'Rutherford and Soddy (1902): each atom decays randomly, yet half of many decay in a fixed time. Libby invented carbon dating in 1949.'] },
    { id: 'rate', s: 'chem', bn: 'বিক্রিয়ার হার ও তাপমাত্রা', en: 'Reaction rate & temperature', f: 'k = A e^(−Eₐ/RT)', v: [['T', 'তাপমাত্রা', 'temperature', 280, 400, 10, 300, 'K']],
      out: v => [['৩০০K-এর তুলনায় হার', 'rate vs 300 K', exp(-50000 / 8.314 * (1 / v.T - 1 / 300)), 'গুণ']],
      draw(g, W, H, v, t) { const sp = (v.T - 250) * .9, n = 24, P = []; for (let i = 0; i < n; i++) { const x = 40 + tri(rnd(i) * 500 + (rnd(i + 3) - .5) * 2 * sp * t, 500), y = 50 + tri(rnd(i + 6) * 220 + (rnd(i + 9) - .5) * 2 * sp * t, 220); P.push([x, y, i % 2]); }
        let hits = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (P[i][2] !== P[j][2] && Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) < 20) { hits++; g.fillStyle = 'rgba(255,212,59,.8)'; g.beginPath(); g.arc((P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2, 16, 0, 2 * PI); g.fill(); }
        P.forEach(p => D.ball(g, p[0], p[1], 8, p[2] ? '#e03131' : '#1c7ed6')); D.text(g, `তাপ বাড়ালে কণা দ্রুত → বেশি জোরালো ধাক্কা → দ্রুত বিক্রিয়া`, 20, 22, { s: 13, b: 1 }); D.text(g, `হার: ${fmt(exp(-50000 / 8.314 * (1 / v.T - 1 / 300)), 2)} গুণ`, 20, 318, { b: 1 }); },
      life: ['ফ্রিজে খাবার পচে ধীরে, প্রেশার কুকারে রান্না দ্রুত, গরমে দুধ তাড়াতাড়ি নষ্ট, ওষুধের মোড়কে “ঠান্ডা জায়গায় রাখুন” — সব এই কারণে।', 'Fridges slow spoilage, pressure cookers speed cooking, milk spoils fast in heat, “store in a cool place” on medicines.'],
      why: ['সুইডেনের স্বান্তে আরহেনিয়াস (১৮৮৯) দেখান শুধু যথেষ্ট শক্তি নিয়ে ধাক্কা লাগলে (Eₐ) বিক্রিয়া হয়; তাপ সামান্য বাড়লেই এমন ধাক্কা অনেক বাড়ে — মোটামুটি ১০°C বাড়লে হার প্রায় দ্বিগুণ।', 'Arrhenius (1889): only collisions with enough energy (Eₐ) react; a little more heat greatly increases them — roughly double the rate per 10 °C.'] },
    { id: 'conservation', s: 'chem', bn: 'ভরের সংরক্ষণ (সমীকৃত বিক্রিয়া)', en: 'Conservation of mass', f: '2H₂ + O₂ → 2H₂O', v: [['k', 'কত সেট', 'how many sets', 1, 3, 1, 1, '']],
      out: v => [['বাঁয়ে H পরমাণু', 'H atoms left', 4 * v.k, ''], ['ডানে H পরমাণু', 'H atoms right', 4 * v.k, ''], ['O দুই পাশে', 'O both sides', 2 * v.k, '']],
      draw(g, W, H, v, t) { const p = min(1, max(0, ((t % 6) - 1.5) / 2)); for (let s = 0; s < v.k; s++) { const oy = 60 + s * 95;
          const H = [[60, oy], [86, oy], [60, oy + 40], [86, oy + 40]], O = [[180, oy + 10], [206, oy + 10]], Ht = [[400, oy], [430, oy], [470, oy + 40], [500, oy + 40]], Ot = [[415, oy + 20], [485, oy + 60]];
          H.forEach((a, i) => D.ball(g, a[0] + (Ht[i][0] - a[0]) * p, a[1] + (Ht[i][1] - a[1]) * p, 10, '#f8f9fa')); O.forEach((a, i) => D.ball(g, a[0] + (Ot[i][0] - a[0]) * p, a[1] + (Ot[i][1] - a[1]) * p, 15, '#e03131')); }
        D.text(g, p < 1 ? '2H₂ + O₂' : '2H₂O', 20, 24, { b: 1, s: 18 }); D.text(g, 'পরমাণু হারায় না, শুধু নতুন করে জোড়া লাগে', 20, 318, { s: 13 }); },
      life: ['রকেটের জ্বালানি (তরল হাইড্রোজেন + অক্সিজেন), হাইড্রোজেন গাড়ি যার ধোঁয়া শুধু পানি, রান্নার গ্যাসে কতটা অক্সিজেন লাগে, ওষুধ কারখানায় সঠিক অনুপাত।', 'Rocket fuel (liquid hydrogen + oxygen), hydrogen cars emitting only water, gas burners, exact ratios in pharma plants.'],
      why: ['আঁতোয়ান লাভোয়াজিয়ে (১৭৮৯) সিল করা পাত্রে পুড়িয়ে ওজন মেপে দেখান বিক্রিয়ার আগে-পরে মোট ভর একই — আধুনিক রসায়নের শুরু।', 'Lavoisier (1789) weighed reactions in sealed vessels: total mass is unchanged — the start of modern chemistry.'] }
  ];

  Lab.register({
    id: 'formula-world', order: 1, name: 'সূত্রের জগৎ', en: 'Formula world', zh: '公式世界', cat: 'algebra', grades: [6, 7, 8, 9, 10, 11, 12],
    icon: '<svg viewBox="0 0 64 64"><rect x="6" y="8" width="52" height="48" rx="8" fill="#fff4e6" stroke="#e8590c" stroke-width="3"/><text x="32" y="30" font-size="13" text-anchor="middle" font-weight="700" fill="#e8590c">E=mc²</text><path d="M12 50q10-14 20-6t20-8" stroke="#1c7ed6" stroke-width="3" fill="none"/><circle cx="52" cy="36" r="4" fill="#e03131"/></svg>',
    desc: 'গণিত, ক্যালকুলাস, পদার্থ আর রসায়নের ৪০টা সূত্র চলমান ছবিতে — কীভাবে কাজ করে, কোথায় লাগে, কেন এল', descEn: '40 formulas from maths, calculus, physics and chemistry, animated — how they work, where they’re used, why they came about',
    help: '<p>ওপর থেকে বিষয় বাছো, তারপর একটা সূত্র। স্লাইডার নাড়ালে ছবি আর উত্তর সাথে সাথে বদলায়। নিচে “বাস্তব জীবনে” আর “কেন এল” পড়ো। ▶/⏸ দিয়ে থামাও, 🔊 দিয়ে শোনো।</p>',
    helpEn: '<p>Pick a subject, then a formula. Move the sliders — the animation and the answer change instantly. Read “In real life” and “Why it exists” below. ▶/⏸ pauses, 🔊 reads it aloud.</p>',
    mount(root, U) {
      const t = U.t; let subj = U.store.get('fwSubj', 'phys'), cur = null, vals = {}, raf = 0, t0 = performance.now(), paused = false, pt = 0;
      if (!SUBJ.some(s => s[0] === subj)) subj = 'phys';
      root.innerHTML = `<div class="fw"><div id="fwS"></div><div class="fwList" id="fwL"></div>
        <div class="fwMain"><div class="fwHead"><b id="fwN"></b><div class="formula" id="fwF"></div></div>
        <canvas id="fwC" class="fwCv" width="600" height="340" role="img"></canvas>
        <div class="row fwCtl" id="fwB"></div><div id="fwV" class="fwVars"></div><div class="kv fwOut" id="fwO"></div>
        <div class="fwInfo"><div class="fwLife"><b>🌍 ${t('বাস্তব জীবনে', 'In real life')}</b><p id="fwLi"></p></div><div class="fwWhy"><b>💡 ${t('কেন এল, কীভাবে কাজ করে', 'Why it exists, how it works')}</b><p id="fwWh"></p></div></div></div></div>`;
      const q = s => root.querySelector(s), cv = q('#fwC'), g = cv.getContext('2d');
      const resize = () => { const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = 600 * dpr; cv.height = 340 * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
      resize();
      q('#fwS').append(U.seg(SUBJ.map(s => [s[0], t(s[1], s[2])]), subj, v => { subj = v; U.store.set('fwSubj', v); list(); pick(F.find(f => f.s === v)); }));
      function list() { const L = q('#fwL'); L.innerHTML = ''; F.filter(f => f.s === subj).forEach(f => { const b = U.el('button', { class: 'fwChip' + (cur === f ? ' on' : ''), 'data-id': f.id }, U.esc(t(f.bn, f.en))); b.onclick = () => { Snd.play('click'); pick(f); }; L.append(b); }); }
      function outs() { q('#fwO').innerHTML = cur.out(vals).map(([lb, le, val, unit]) => `<span>${U.esc(t(lb, le))}</span><b>${isNaN(val) ? U.esc(unit) : U.esc(Lab.lang === 'en' ? fmt(val) : fmt(val).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d])) + ' ' + U.esc(isNaN(val) ? '' : unit)}</b>`).join(''); }
      function pick(f) {
        if (!f) return; cur = f; vals = {}; f.v.forEach(x => vals[x[0]] = x[6]); t0 = performance.now(); pt = 0;
        root.querySelectorAll('.fwChip').forEach(b => b.classList.toggle('on', b.dataset.id === f.id));
        q('#fwN').textContent = t(f.bn, f.en); q('#fwF').textContent = f.f; cv.setAttribute('aria-label', t(f.bn, f.en) + ': ' + f.f);
        q('#fwLi').textContent = t(f.life[0], f.life[1]); q('#fwWh').textContent = t(f.why[0], f.why[1]);
        const V = q('#fwV'); V.innerHTML = '';
        f.v.forEach(([k, bn, en, mn, mx, st, dv, unit]) => V.append(U.slider(t(bn, en) + (unit ? ` (${unit})` : ''), mn, mx, dv, st, val => { vals[k] = val; outs(); t0 = performance.now(); pt = 0; }, val => U.num(val, st < 1 ? (st < .1 ? 2 : 1) : 0))));
        outs(); U.store.set('fwLast', f.id);
        const ch = root.querySelector('.fwChip.on'); if (ch) ch.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      }
      const B = q('#fwB'), pb = U.btn('⏸ ' + t('থামাও', 'Pause'), () => { paused = !paused; if (paused) pt = (performance.now() - t0) / 1000; else t0 = performance.now() - pt * 1000; pb.textContent = paused ? '▶ ' + t('চালাও', 'Play') : '⏸ ' + t('থামাও', 'Pause'); });
      B.append(pb, U.btn('↺ ' + t('আবার শুরু', 'Restart'), () => { t0 = performance.now(); pt = 0; }), U.btn('🔊 ' + t('শোনো', 'Listen'), () => { const was = Lab.voiceOn; Lab.voiceOn = true; U.say(t(cur.bn, cur.en) + '। ' + t(cur.why[0], cur.why[1])); Lab.voiceOn = was; }));
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      function frame(now) {
        if (!cv.isConnected) return; const tt = paused ? pt : reduce ? 2.2 : (now - t0) / 1000;
        FS = Math.min(1.7, Math.max(1, 600 / (cv.clientWidth || 600)));
        try { D.bg(g, 600, 340); cur.draw(g, 600, 340, vals, tt); } catch (e) { }
        raf = requestAnimationFrame(frame);
      }
      list(); pick(F.find(f => f.id === U.store.get('fwLast', '')) && F.find(f => f.id === U.store.get('fwLast', '')).s === subj ? F.find(f => f.id === U.store.get('fwLast', '')) : F.find(f => f.s === subj));
      raf = requestAnimationFrame(frame);
      return () => cancelAnimationFrame(raf);
    }
  });
  window.FORMULAS = F; // পরীক্ষার জন্য
})();
