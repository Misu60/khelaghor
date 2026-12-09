// গ্যাসের সূত্র — কণার নড়াচড়া দেখে চাপ, আয়তন, তাপমাত্রা বোঝো (PV = nRT)
Lab.register({
  id: 'gas-law', order: 330, name: 'গ্যাসের সূত্র', en: 'Gas laws', zh: '气体定律', cat: 'gas', grades: [9, 10, 11, 12],
  desc: 'তাপ বাড়ালে কণা ছোটে, চাপ বাড়ে',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="10" width="40" height="46" fill="#e7f5ff" stroke="#1d2340" stroke-width="3"/><rect x="46" y="10" width="6" height="46" fill="#868e96"/><path d="M52 33h10" stroke="#1d2340" stroke-width="4"/><g fill="#1c7ed6"><circle cx="16" cy="20" r="3"/><circle cx="30" cy="28" r="3"/><circle cx="20" cy="42" r="3"/><circle cx="36" cy="48" r="3"/><circle cx="38" cy="18" r="3"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> গ্যাসের চাপ আসে কণাগুলো দেয়ালে ধাক্কা দেওয়া থেকে। আদর্শ গ্যাস সমীকরণ <b>PV = nRT</b>।</p><ul><li><b>বয়েলের সূত্র:</b> তাপমাত্রা স্থির রেখে আয়তন অর্ধেক করো → চাপ দ্বিগুণ।</li><li><b>চার্লসের সূত্র:</b> চাপ স্থির হলে আয়তন ∝ পরম তাপমাত্রা (কেলভিন)।</li><li>পিস্টন (ডানের ধূসর দেয়াল) টেনে আয়তন বদলাও, তাপমাত্রা ও কণার সংখ্যা স্লাইডারে।</li></ul>',
  mount(root, U) {
    let T = 300, N = 40, Vw = 360, parts = [], raf, hits = 0, Pm = 0, tAcc = 0;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 520 380" id="gl" style="touch-action:none"></svg><div class="box"><div id="glS"></div><div id="glI" style="font-size:17px"></div></div></div>';
    const svg = root.querySelector('#gl'), X0 = 40, Y0 = 40, H = 300;
    const spd = () => Math.sqrt(T / 300) * 2.2;
    function seed() { while (parts.length < N) { const a = Math.random() * 2 * Math.PI; parts.push({ x: X0 + 10 + Math.random() * (Vw - 20), y: Y0 + 10 + Math.random() * (H - 20), vx: Math.cos(a), vy: Math.sin(a) }); } parts.length = N; }
    function step() { if (!svg.isConnected) return; const s = spd(); hits = 0;
      parts.forEach(p => { p.x += p.vx * s; p.y += p.vy * s; if (p.x < X0 + 5) { p.x = X0 + 5; p.vx *= -1; } if (p.x > X0 + Vw - 5) { p.x = X0 + Vw - 5; p.vx = -Math.abs(p.vx); hits++; } if (p.y < Y0 + 5) { p.y = Y0 + 5; p.vy *= -1; } if (p.y > Y0 + H - 5) { p.y = Y0 + H - 5; p.vy *= -1; } });
      tAcc++; Pm = Pm * .97 + hits * s * .03; if (hits && Math.random() < .08) Snd.play('tick', 1.5 + T / 1000);
      const hot = Math.min(1, (T - 100) / 600); svg.innerHTML = `<rect x="${X0}" y="${Y0}" width="${Vw}" height="${H}" fill="rgb(${231 + 24 * hot},${245 - 60 * hot},${255 - 120 * hot})" stroke="var(--ink)" stroke-width="4"/>`;
      U.svg('rect', { x: X0 + Vw, y: Y0 - 10, width: 16, height: H + 20, fill: '#868e96', class: 'drag' }, svg); U.svg('rect', { x: X0 + Vw + 16, y: Y0 + H / 2 - 8, width: 80, height: 16, fill: '#868e96' }, svg);
      parts.forEach(p => U.svg('circle', { cx: p.x, cy: p.y, r: 5, fill: hot > .5 ? '#e03131' : '#1c7ed6' }, svg));
      const P = N * T / Vw / 40 * 1.2;
      root.querySelector('#glI').innerHTML = `<div class="formula">PV = nRT</div><div class="kv"><span>তাপমাত্রা T =</span><b>${U.bn(T)} K (${U.bn(T - 273)}°সে)</b><span>আয়তন V =</span><b>${U.num(Vw / 120, 2)} লিটার</b><span>কণা n =</span><b>${U.bn(N)}</b><span style="color:#e03131">চাপ P ∝ nT/V =</span><b style="color:#e03131;font-size:22px">${U.num(P, 2)} atm</b><span>P × V =</span><b>${U.num(P * Vw / 120, 2)}</b></div><div style="background:var(--line);height:14px;border-radius:7px;overflow:hidden;margin-top:6px"><i style="display:block;height:100%;width:${Math.min(100, P * 20)}%;background:#e03131"></i></div><p class="hint">লাল দণ্ড = ডানের দেয়ালে কণার ধাক্কা থেকে মাপা চাপ।</p>`;
      raf = requestAnimationFrame(step); }
    U.drag(svg, { start(e) { if (!e.target.closest('.drag')) return false; }, move(e) { const p = U.pt(svg, e); const nv = U.clamp(p.x - X0, 90, 440); if (Math.abs(nv - Vw) > 4) { Vw = nv; Snd.play('slide', 2 - Vw / 440); } } });
    root.querySelector('#glS').append(U.slider('তাপমাত্রা (K)', 100, 900, T, 10, v => { T = v; }), U.slider('কণার সংখ্যা n', 5, 120, N, 5, v => { N = v; seed(); }), U.slider('আয়তন', 90, 440, Vw, 10, v => { Vw = v; }, v => U.num(v / 120, 2) + 'L'));
    seed(); step();
    return () => cancelAnimationFrame(raf);
  }
});
