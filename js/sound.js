/*
 * sound.js — সব সাউন্ড কোড দিয়ে তৈরি (অডিও ফাইল লাগে না)।
 * কোডে তরঙ্গ বানিয়ে Web Audio দিয়ে বাজানো হয় (iPhone-এ <audio> দিয়ে, যাতে সাইলেন্ট সুইচেও বাজে)।
 * কোনো ফাইল বা লিংক লাগে না, তাই ফোনে সরাসরি খোলা HTML ফাইলেও কাজ করে।
 * নতুন সাউন্ড যোগ করতে RECIPES-এ একটা লাইন লেখো: [MIDI নোট, শুরু(সে.), দৈর্ঘ্য, ভলিউম, ধরন]
 *   ধরন: 'bell' (ঘণ্টা) | 'soft' (নরম) | 'pluck' (টুং) | 'noise' (শোঁ শব্দ)
 */
(function () {
  const RATE = 22050, hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const RECIPES = {
    click: [[84, 0, .05, .25, 'pluck']],
    pop: [[79, 0, .09, .4, 'pluck', 12]],
    drop: [[72, 0, .12, .4, 'pluck', -12]],
    tick: [[96, 0, .03, .2, 'pluck']],
    good: [[79, 0, .3, .45], [83, .07, .3, .4], [86, .14, .6, .45], [98, .2, .4, .1]],
    good2: [[84, 0, .12, .4, 'pluck'], [88, .07, .12, .4, 'pluck'], [91, .14, .5, .45], [96, .22, .5, .2], [103, .3, .3, .08]],
    good3: [[76, 0, .2, .4], [81, .08, .2, .4], [85, .16, .2, .4], [88, .24, .6, .45], [100, .3, .4, .1]],
    on: [[72, 0, .18, .45], [79, .09, .18, .45], [84, .18, .45, .5], [96, .24, .35, .12]],
    off: [[79, 0, .16, .35, 'soft'], [72, .1, .3, .3, 'soft', -2]],
    bad: [[64, 0, .22, .45, 'soft', -2], [60, .16, .3, .4, 'soft', -1], [67, .5, .3, .2], [72, .62, .5, .24]],
    win: [[72, 0, .35, .4], [76, .11, .35, .4], [79, .22, .35, .4], [84, .33, .5, .45], [72, .5, 1.3, .2], [76, .5, 1.3, .2], [79, .5, 1.3, .2], [84, .5, 1.3, .22], [88, .5, 1.3, .18]],
    whoosh: [[60, 0, .35, .25, 'noise']],
    slide: [[67, 0, .12, .25, 'soft', 5]],
    water: [[76, 0, .08, .3, 'pluck', -7], [81, .07, .08, .25, 'pluck', -7], [72, .15, .1, .25, 'pluck', -7]],
    step: [[60, 0, .06, .3, 'pluck']],
    magic: [[84, 0, .15, .3], [88, .06, .15, .3], [91, .12, .15, .3], [96, .18, .4, .3]]
  };
  function render(notes) {
    const len = Math.ceil(RATE * (Math.max(...notes.map(n => n[1] + n[2])) + .05)), buf = new Float32Array(len);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
    notes.forEach(([note, at, dur, vol, kind, slide]) => {
      const s0 = Math.floor(at * RATE), N = Math.floor(dur * RATE), f0 = hz(note), f1 = hz(note + (slide || 0));
      const parts = kind === 'soft' ? [[1, 1], [2, .12]] : kind === 'pluck' ? [[1, 1], [2, .5], [3, .2]] : [[1, 1], [2, .35], [3, .12], [4.2, .05]];
      const ph = parts.map(() => 0); let lp = 0;
      for (let i = 0; i < N && s0 + i < len; i++) {
        const t = i / RATE, k = i / N, f = f0 + (f1 - f0) * k;
        const att = Math.min(1, t / (kind === 'soft' ? .03 : kind === 'noise' ? .08 : .004));
        const env = att * (kind === 'soft' ? Math.pow(1 - k, 1.6) : kind === 'noise' ? Math.sin(Math.PI * k) : kind === 'pluck' ? Math.exp(-t * 30 * (.06 / dur)) * (1 - k) : Math.exp(-t * 6 / dur) * (1 - k));
        let v = 0;
        if (kind === 'noise') { lp += (rnd() - lp) * (0.05 + 0.25 * k); v = lp * 3; }
        else parts.forEach(([m, a], j) => { ph[j] += 2 * Math.PI * f * m / RATE; v += a * Math.sin(ph[j]); });
        buf[s0 + i] += v * env * vol;
      }
    });
    let peak = 0; for (const x of buf) peak = Math.max(peak, Math.abs(x)); const g = peak > .95 ? .95 / peak : 1;
    for (let i = 0; i < len; i++) buf[i] *= g;
    return { f32: buf, rate: RATE };
  }
  // ---------- সাউন্ড বাজানোর যন্ত্র (সব জায়গায় কাজ করে) ----------
  // ১) Android, কম্পিউটার: Web Audio — কোনো ফাইল/লিংক লাগে না, তাই ফোনে সরাসরি খোলা
  //    HTML ফাইলেও (content://, file://) বাজে।
  // ২) iPhone/iPad: <audio> + data: লিংক — সাইলেন্ট সুইচ অন থাকলেও বাজে।
  // ৩) একটা ব্যর্থ হলে আরেকটা চেষ্টা করে।
  const OUT = (function () {
    const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const AC = window.AudioContext || window.webkitAudioContext;
    let ctx = null, gain = null, vol = 0.85;
    const pool = []; let pi = 0;
    function getCtx() { if (!AC) return null; if (!ctx) { try { ctx = new AC(); gain = ctx.createGain(); gain.gain.value = vol; gain.connect(ctx.destination); } catch (e) { ctx = null; } } return ctx; }
    function dataURL(s) {
      if (s.data) return s.data; const b = s.f32, n = b.length, R = s.rate;
      const dv = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, t) => { for (let i = 0; i < t.length; i++) dv.setUint8(o + i, t.charCodeAt(i)); };
      w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, R, true); dv.setUint32(28, R * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * 2, true);
      for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, b[i])) * 32767, true);
      const u8 = new Uint8Array(dv.buffer); let bin = ''; for (let i = 0; i < u8.length; i += 8192) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 8192));
      return (s.data = 'data:audio/wav;base64,' + btoa(bin));
    }
    function viaCtx(s, rate) {
      const c = getCtx(); if (!c) return false;
      if (c.state !== 'running') { try { c.resume(); } catch (e) {} if (c.state !== 'running') return false; }
      if (!s.ab) { s.ab = c.createBuffer(1, s.f32.length, s.rate); s.ab.getChannelData(0).set(s.f32); }
      const src = c.createBufferSource(); src.buffer = s.ab; src.playbackRate.value = rate || 1; src.connect(gain); src.start(); return true;
    }
    function viaTag(s, rate) {
      if (!pool.length) for (let i = 0; i < 6; i++) { const a = new Audio(); a.setAttribute('playsinline', ''); a.preload = 'auto'; pool.push(a); }
      const a = pool[pi++ % pool.length]; a.src = dataURL(s); a.volume = vol; a.playbackRate = rate || 1;
      const p = a.play(); if (p && p.catch) p.catch(() => { if (!IOS) viaCtx(s, rate); });
      return true;
    }
    function play(s, rate) { try { if (IOS) return viaTag(s, rate); return viaCtx(s, rate) || viaTag(s, rate); } catch (e) { try { return viaTag(s, rate); } catch (e2) { return false; } } }
    function unlock() {
      const c = getCtx(); if (c) { try { c.resume(); const b = c.createBuffer(1, 64, 22050), src = c.createBufferSource(); src.buffer = b; src.connect(c.destination); src.start(); } catch (e) {} }
      if (IOS) { const silent = { f32: new Float32Array(400), rate: 22050 }; for (let i = 0; i < 6; i++) viaTag(silent); }
    }
    ['pointerdown', 'touchstart', 'touchend', 'keydown', 'click'].forEach(e => addEventListener(e, unlock, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} } });
    return { play, unlock, setVol(v) { vol = v; if (gain) gain.gain.value = v; }, state: () => (ctx ? ctx.state : 'none') + (IOS ? '/ios' : '') };
  })();

  const cache = {}; let on = true;
  const snd = n => cache[n] || (cache[n] = render(RECIPES[n] || RECIPES.click));
  function play(name, rate) { if (!on) return; OUT.play(snd(name), rate); }
  function unlock() { OUT.unlock(); }
  setTimeout(() => Object.keys(RECIPES).forEach(snd), 300); // আগে থেকে তৈরি রাখা
  window.Snd = { play, unlock, setOn(v) { on = v; }, isOn: () => on, setVol(v) { OUT.setVol(v); }, state: OUT.state, add(name, notes) { RECIPES[name] = notes; delete cache[name]; } };
})();
