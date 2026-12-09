// ঘনকের জাল (长方体展开) — ভাঁজ করে ঘনক বানাও (৩D অ্যানিমেশন)
Lab.register({
  id: 'cube-net', order: 34, name: 'ঘনকের জাল', en: 'Cube net', zh: '正方体展开', cat: 'geometry', grades: [4, 5, 6],
  desc: 'সমতল জাল ভাঁজ করে ঘনক',
  icon: '<svg viewBox="0 0 64 64"><g stroke="#1d2340" stroke-width="1.5"><rect x="22" y="4" width="14" height="14" fill="#ffd43b"/><rect x="8" y="18" width="14" height="14" fill="#74c0fc"/><rect x="22" y="18" width="14" height="14" fill="#ff8787"/><rect x="36" y="18" width="14" height="14" fill="#69db7c"/><rect x="22" y="32" width="14" height="14" fill="#b197fc"/><rect x="22" y="46" width="14" height="14" fill="#ffa94d"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> ঘনকের ৬টা তল কীভাবে একটা সমতল “জাল” থেকে আসে; লুডুর ছক্কায় বিপরীত তলের যোগফল সবসময় ৭।</p><ul><li>স্লাইডার দিয়ে ধীরে ধীরে ভাঁজ করো, বা “ভাঁজ করো” চাপো।</li><li>ঘনকটা আঙুল/মাউস দিয়ে টেনে ঘোরাও।</li></ul>',
  mount(root, U) {
    let f = 0, rx = 30, ry = -30, raf;
    const S = 110, faces = [
      { n: 'নিচ', c: '#b197fc', d: 1 }, { n: 'সামনে', c: '#ff8787', d: 2 }, { n: 'বাঁ', c: '#74c0fc', d: 3 }, { n: 'ডান', c: '#69db7c', d: 4 }, { n: 'পেছন', c: '#ffa94d', d: 5 }, { n: 'উপর', c: '#ffd43b', d: 6 }];
    root.innerHTML = '<div id="cnS"></div><div style="perspective:900px;height:440px;display:grid;place-items:center;overflow:hidden;touch-action:none" id="cnW"><div id="cnR" style="position:relative;width:110px;height:110px;transform-style:preserve-3d"></div></div><div class="row" id="cnC"></div><p class="hint" id="cnT"></p>';
    const R = root.querySelector('#cnR');
    const dots = n => { const P = { 1: [[50, 50]], 2: [[25, 25], [75, 75]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[25, 25], [75, 25], [25, 75], [75, 75]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]], 6: [[25, 22], [75, 22], [25, 50], [75, 50], [25, 78], [75, 78]] }[n]; return P.map(([x, y]) => `<i style="position:absolute;left:${x}%;top:${y}%;width:18%;height:18%;margin:-9% 0 0 -9%;border-radius:50%;background:#1d2340"></i>`).join(''); };
    const face = (i, pos, inner) => `<div style="position:absolute;width:${S}px;height:${S}px;${pos};background:${faces[i].c};border:2px solid #1d2340;border-radius:8px;box-sizing:border-box;transform-style:preserve-3d;backface-visibility:visible">${dots(faces[i].d)}<span style="position:absolute;bottom:2px;right:6px;font-size:12px;font-weight:700;color:#1d2340">${faces[i].n}</span>${inner || ''}</div>`;
    function build() {
      const a = f * 90;
      // নিচের তল কেন্দ্রে; বাকি চারটা তার কিনারায় কব্জা দিয়ে লাগানো; "উপর" তলটা "পেছন"-এর সাথে লাগানো
      R.innerHTML = face(0, 'left:0;top:0',
        face(1, `left:0;top:${S}px;transform-origin:top;transform:rotateX(${a}deg)`) +
        face(2, `left:${-S}px;top:0;transform-origin:right;transform:rotateY(${a}deg)`) +
        face(3, `left:${S}px;top:0;transform-origin:left;transform:rotateY(${-a}deg)`) +
        face(4, `left:0;top:${-S}px;transform-origin:bottom;transform:rotateX(${-a}deg)`, face(5, `left:0;top:${-S}px;transform-origin:bottom;transform:rotateX(${-a}deg)`)));
      R.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(${-f * S / 2}px)`;
      root.querySelector('#cnT').textContent = f > .99 ? 'ঘনক তৈরি! ছক্কার বিপরীত তল: ১↔৬, ২↔৫, ৩↔৪ — যোগফল সবসময় ৭।' : 'সমতল জাল — ৬টা বর্গ। ভাঁজ করলে কোন তল কার বিপরীতে যাবে, আগে অনুমান করো!';
    }
    root.querySelector('#cnS').append(U.slider('ভাঁজ', 0, 100, 0, 1, v => { f = v / 100; build(); }, v => U.bn(v) + '%'));
    let last = null; U.drag(root.querySelector('#cnW'), { start(e) { last = [e.clientX, e.clientY]; }, move(e) { ry += (e.clientX - last[0]) * .5; rx -= (e.clientY - last[1]) * .5; last = [e.clientX, e.clientY]; build(); } });
    const anim = to => { cancelAnimationFrame(raf); Snd.play('whoosh'); const step = () => { f += to > f ? .02 : -.02; f = U.clamp(f, 0, 1); root.querySelector('#cnS input').value = f * 100; root.querySelector('#cnS b').textContent = U.bn(Math.round(f * 100)) + '%'; build(); if (Math.abs(f - to) > .001) raf = requestAnimationFrame(step); else if (to === 1) Snd.play('magic'); }; step(); };
    root.querySelector('#cnC').append(U.btn('ভাঁজ করো ▶', () => anim(1), 'pri'), U.btn('◀ খুলে দাও', () => anim(0)));
    build();
    return () => cancelAnimationFrame(raf);
  }
});
