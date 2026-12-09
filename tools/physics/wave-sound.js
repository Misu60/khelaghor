// তরঙ্গ ও শব্দ — বিস্তার, কম্পাঙ্ক, তরঙ্গদৈর্ঘ্য; আসল সুর শোনো
Lab.register({
  id: 'wave-sound', order: 230, name: 'তরঙ্গ ও শব্দ', en: 'Waves & sound', zh: '波 · 声音', cat: 'wave', grades: [8, 9, 10, 11],
  desc: 'কম্পাঙ্ক বাড়লে সুর চড়া হয় — শুনে দেখো',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 32c6-20 10-20 14 0s8 20 14 0 8-20 14 0 8 20 14 0" fill="none" stroke="#1098ad" stroke-width="4"/><path d="M10 52h18" stroke="#e03131" stroke-width="3"/><path d="M10 48v8M28 48v8" stroke="#e03131" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> তরঙ্গের বেগ v = কম্পাঙ্ক f × তরঙ্গদৈর্ঘ্য λ। শব্দে কম্পাঙ্ক মানে সুরের তীক্ষ্ণতা (চড়া/খাদ), বিস্তার মানে শব্দের জোর।</p><ul><li>“🔊 শোনো” চাপো, তারপর কম্পাঙ্ক বদলাও — সুর কীভাবে চড়া হয় শোনো।</li><li>বিস্তার বাড়ালে শব্দ জোরে হয়, কিন্তু সুর বদলায় না।</li><li>মানুষ মোটামুটি ২০ Hz থেকে ২০,০০০ Hz শুনতে পায়।</li></ul>',
  mount(root, U) {
    let f = 440, A = .6, ctx, osc, gain, raf, t = 0, playing = false;
    const v = 340;
    root.innerHTML = '<svg class="fig" viewBox="0 0 860 300" id="ws"></svg><div class="col2"><div><div id="wsS"></div><div class="row" id="wsC"></div></div><div class="box" id="wsI" style="font-size:17px"></div></div>';
    const svg = root.querySelector('#ws');
    function draw() {
      const lamPx = 860 / (f / 110) , y0 = 150, amp = A * 110; svg.innerHTML = '';
      U.svg('line', { x1: 0, x2: 860, y1: y0, y2: y0, stroke: 'var(--line)', 'stroke-width': 2 }, svg);
      let d = ''; for (let x = 0; x <= 860; x += 3) d += (x ? 'L' : 'M') + x + ' ' + (y0 - amp * Math.sin(2 * Math.PI * (x / lamPx - t))); U.svg('path', { d, fill: 'none', stroke: '#1098ad', 'stroke-width': 4 }, svg);
      for (let x = 20; x < 860; x += 40) { const y = y0 - amp * Math.sin(2 * Math.PI * (x / lamPx - t)); U.svg('circle', { cx: x, cy: y, r: 5, fill: '#e03131' }, svg); }
      const x1 = lamPx * (.25 + (t % 1)) % lamPx + 10; if (lamPx < 700) { U.svg('line', { x1, x2: x1 + lamPx, y1: 280, y2: 280, stroke: '#e03131', 'stroke-width': 3 }, svg); const tx = U.svg('text', { x: x1 + lamPx / 2, y: 272, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: '#e03131' }, svg); tx.textContent = 'λ'; }
      U.svg('line', { x1: 840, x2: 840, y1: y0, y2: y0 - amp, stroke: '#7048e8', 'stroke-width': 3 }, svg);
      root.querySelector('#wsI').innerHTML = `<div class="formula">v = f × λ</div><div class="kv"><span>কম্পাঙ্ক f =</span><b>${U.bn(f)} Hz</b><span>বাতাসে শব্দের বেগ v ≈</span><b>৩৪০ মি/সে</b><span>তরঙ্গদৈর্ঘ্য λ = v / f =</span><b style="color:#e03131">${U.num(v / f, 3)} মি</b><span>পর্যায়কাল T = 1/f =</span><b>${U.num(1000 / f, 2)} মি.সে.</b></div><p class="hint">${f < 200 ? 'খাদ সুর (ঢাক, পুরুষ কণ্ঠ)' : f < 600 ? 'মাঝারি সুর (মানুষের কথা, ৪৪০ Hz = সংগীতের “লা”)' : 'চড়া সুর (বাঁশি, পাখির ডাক)'}</p>`;
    }
    const loop = () => { if (!svg.isConnected) { stop(); return; } t += f / 110 / 60 * .25; draw(); raf = requestAnimationFrame(loop); };
    function start() { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); osc = ctx.createOscillator(); gain = ctx.createGain(); osc.type = 'sine'; osc.frequency.value = f; gain.gain.value = 0; osc.connect(gain); gain.connect(ctx.destination); osc.start(); gain.gain.linearRampToValueAtTime(A * .25, ctx.currentTime + .05); playing = true; } catch (e) { U.bad('এই ব্রাউজারে সুর বাজানো যাচ্ছে না'); } }
    function stop() { try { if (osc) { gain.gain.linearRampToValueAtTime(0, ctx.currentTime + .05); osc.stop(ctx.currentTime + .08); } } catch (e) {} osc = null; playing = false; }
    const pb = U.btn('🔊 শোনো', () => { playing ? stop() : start(); pb.textContent = playing ? '■ থামাও' : '🔊 শোনো'; }, 'pri');
    root.querySelector('#wsS').append(U.slider('কম্পাঙ্ক f (Hz)', 110, 1760, f, 10, x => { f = x; if (osc) osc.frequency.setTargetAtTime(f, ctx.currentTime, .02); }), U.slider('বিস্তার (জোর)', .1, 1, A, .1, x => { A = x; if (gain) gain.gain.setTargetAtTime(A * .25, ctx.currentTime, .02); }, x => U.num(x, 1)));
    const C = root.querySelector('#wsC'); C.append(pb); [['সা (C)', 262], ['রে (D)', 294], ['গা (E)', 330], ['মা (F)', 349], ['পা (G)', 392], ['ধা (A)', 440], ['নি (B)', 494], ['সা̇ (C)', 523]].forEach(([n, hz]) => C.append(U.btn(n, () => { f = hz; root.querySelector('#wsS input').value = hz; root.querySelector('#wsS b').textContent = U.bn(hz); if (!playing) { start(); setTimeout(() => { stop(); pb.textContent = '🔊 শোনো'; }, 450); } else osc.frequency.setTargetAtTime(f, ctx.currentTime, .02); })));
    loop();
    return () => { cancelAnimationFrame(raf); stop(); };
  }
});
