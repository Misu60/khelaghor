// বহুভুজের কোণের সমষ্টি (分割多边形) — ত্রিভুজে ভাগ করে
Lab.register({
  id: 'polygon-angles', order: 38, name: 'বহুভুজের কোণের যোগফল', en: 'Polygon angle sums', zh: '分割多边形', cat: 'geometry', grades: [6, 7, 8, 9],
  desc: 'n বাহুর বহুভুজ = (n − ২)টা ত্রিভুজ = (n − ২) × ১৮০°', descEn: 'An n-gon splits into (n − 2) triangles = (n − 2) × 180°',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 6L58 24 48 56H16L6 24z" fill="#d0ebff" stroke="#1c7ed6" stroke-width="3"/><path d="M32 6L48 56M32 6L16 56" stroke="#e03131" stroke-width="2" stroke-dasharray="4 3"/></svg>',
  help: '<p><b>কী শিখবে:</b> ত্রিভুজের তিন কোণের যোগফল ১৮০°। যেকোনো বহুভুজকে একটা শীর্ষ থেকে কর্ণ টেনে ত্রিভুজে ভাগ করা যায়।</p><ul><li>n বাহুর বহুভুজে ত্রিভুজ হয় (n − ২)টা। তাই অন্তঃকোণের যোগফল = (n − ২) × ১৮০°।</li><li>সুষম বহুভুজের (সব বাহু সমান) প্রতিটা কোণ = (n − ২) × ১৮০° ÷ n।</li><li>বহিঃকোণের যোগফল সবসময় ৩৬০° — চারপাশে একবার ঘুরে আসার মতো!</li><li>মৌমাছির চাক ষড়ভুজ কেন? ১২০°-এর তিনটা কোণ মিলে ৩৬০° — ফাঁক ছাড়া জোড়া লাগে।</li></ul>',
  helpEn: '<p>A triangle’s angles add to 180°. Draw diagonals from one corner to split any polygon into triangles.</p><ul><li>An n-sided polygon makes (n − 2) triangles, so interior angles add to (n − 2) × 180°.</li><li>Each angle of a regular polygon = (n − 2) × 180° ÷ n.</li><li>Exterior angles always add to 360° — one full turn!</li><li>Why are honeycombs hexagons? Three 120° angles make 360° — no gaps.</li></ul>',
  mount(root, U) {
    const t = U.t; let n = 5, shown = 0, busy = 0;
    root.innerHTML = '<div class="row" id="pgS"></div><svg class="fig" viewBox="0 0 640 340" id="pg" style="max-width:640px"></svg><div class="box" id="pgO" style="font-size:18px"></div><div class="row" id="pgB"></div><div id="pgA"></div>';
    const svg = root.querySelector('#pg'), COL = ['#ffc9c9', '#ffec99', '#b2f2bb', '#a5d8ff', '#d0bfff', '#fcc2d7', '#ffd8a8', '#c3fae8', '#eebefa', '#d8f5a2'];
    function draw() {
      const P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [320 + 150 * Math.cos(a), 175 + 150 * Math.sin(a)]; });
      let h = '';
      for (let i = 1; i < n - 1 && i <= shown; i++) h += `<path d="M${P[0].join(' ')}L${P[i].join(' ')}L${P[i + 1].join(' ')}z" fill="${COL[(i - 1) % 10]}" stroke="#e03131" stroke-width="2" stroke-dasharray="6 4" style="animation:pop .4s"/>`;
      h += `<path d="M${P.map(p => p.join(' ')).join('L')}z" fill="none" stroke="#1c7ed6" stroke-width="4"/>`;
      P.forEach(([x, y], i) => h += `<circle cx="${x}" cy="${y}" r="${i ? 5 : 8}" fill="${i ? '#1c7ed6' : '#e03131'}"/>`);
      svg.innerHTML = h;
      const tri = n - 2, sum = tri * 180, each = sum / n;
      root.querySelector('#pgO').innerHTML = `<div class="kv"><span>${t('বাহু', 'Sides')} n</span><b>${U.bn(n)}</b><span>${t('ত্রিভুজ', 'Triangles')} (n − 2)</span><b>${shown >= n - 2 ? U.bn(tri) : '?'}</b><span>${t('অন্তঃকোণের যোগফল', 'Interior angle sum')}</span><b style="color:#e03131">${shown >= n - 2 ? `${U.bn(tri)} × ১৮০° = ${U.bn(sum)}°`.replace('১৮০', U.lang === 'en' ? '180' : '১৮০') : '?'}</b><span>${t('সুষম হলে প্রতিটা কোণ', 'Each angle if regular')}</span><b>${shown >= n - 2 ? U.num(each, 2) + '°' : '?'}</b><span>${t('প্রতিটা বহিঃকোণ', 'Each exterior angle')}</span><b>${U.num(360 / n, 2)}°</b></div>`;
    }
    root.querySelector('#pgS').append(U.slider(t('বাহুর সংখ্যা', 'Number of sides'), 3, 12, n, 1, v => { n = v; shown = 0; busy++; draw(); quiz(); }));
    root.querySelector('#pgB').append(U.btn(t('✂️ ত্রিভুজে ভাগ করো', '✂️ Split into triangles'), () => { const my = ++busy; shown = 0; const step = () => { if (my !== busy || !svg.isConnected) return; if (shown < n - 2) { shown++; Snd.play('pop', 1 + shown / 10); draw(); setTimeout(step, 500); } else Snd.play('magic'); }; step(); }, 'pri'));
    function quiz() { const A = root.querySelector('#pgA'); A.innerHTML = ''; U.ask(A, t(`${U.bn(n)} বাহুর বহুভুজের কোণগুলোর যোগফল কত ডিগ্রি?`, `Sum of the angles of a ${n}-sided polygon (degrees)?`), (n - 2) * 180, () => { shown = n - 2; draw(); }); }
    draw(); quiz();
  }
});
