// মুরগি-খরগোশ এক খাঁচায় (鸡兔同笼) — বিখ্যাত প্রাচীন চীনা অঙ্ক
Lab.register({
  id: 'chicken-rabbit', order: 70, name: 'মুরগি ও খরগোশ', en: 'Chickens & rabbits', zh: '鸡兔同笼', cat: 'problem', grades: [4, 5, 6],
  desc: 'মাথা আর পা গুনে বের করো',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="10" width="56" height="46" rx="6" fill="none" stroke="#8d5a2b" stroke-width="3"/><path d="M14 10v46M24 10v46M34 10v46M44 10v46M54 10v46" stroke="#8d5a2b" stroke-width="1.5"/><ellipse cx="22" cy="42" rx="9" ry="7" fill="#fff" stroke="#1d2340" stroke-width="1.5"/><path d="M20 35l2-4 2 4" fill="#e03131"/><ellipse cx="44" cy="42" rx="9" ry="7" fill="#dee2e6" stroke="#1d2340" stroke-width="1.5"/><path d="M41 36l-2-10M47 36l2-10" stroke="#1d2340" stroke-width="3" stroke-linecap="round"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রায় ১৫০০ বছর পুরনো চীনা গণিত বই “সুনজি সুয়ানজিং”-এর বিখ্যাত সমস্যা: খাঁচায় কিছু মুরগি (২ পা) আর খরগোশ (৪ পা)। মোট মাথা আর মোট পা জানা — কয়টা মুরগি, কয়টা খরগোশ?</p><ul><li>স্লাইডারে খরগোশের সংখ্যা বদলে দেখো পা কীভাবে বাড়ে।</li><li>“কল্পনা কৌশল” চাপো: ধরো সবাই মুরগি — তাহলে কত পা কম পড়ল? প্রতিটি খরগোশ ২টা পা বেশি দেয়!</li></ul>',
  mount(root, U) {
    let heads = 8, legs = 22, rab = 0, rt = 0;
    root.innerHTML = '<div class="box" id="crP" style="font-size:20px"></div><div id="crS"></div><svg class="fig" viewBox="0 0 640 260" id="cr"></svg><div class="row" id="crC"></div><div class="box" id="crE" style="font-size:18px" hidden></div>';
    const svg = root.querySelector('#cr');
    function chick(x, y) { return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="26" ry="20" fill="#fff" stroke="#1d2340" stroke-width="2"/><circle cx="16" cy="-18" r="12" fill="#fff" stroke="#1d2340" stroke-width="2"/><path d="M14 -30l3-7 3 7z" fill="#e03131"/><path d="M27 -18l9 3-9 3z" fill="#fab005"/><circle cx="19" cy="-20" r="2"/><path d="M-6 18v18M6 18v18" stroke="#e8590c" stroke-width="4" stroke-linecap="round"/></g>`; }
    function rabbit(x, y) { return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="30" ry="20" fill="#dee2e6" stroke="#1d2340" stroke-width="2"/><circle cx="22" cy="-16" r="13" fill="#dee2e6" stroke="#1d2340" stroke-width="2"/><ellipse cx="18" cy="-40" rx="4" ry="13" fill="#dee2e6" stroke="#1d2340" stroke-width="2"/><ellipse cx="28" cy="-40" rx="4" ry="13" fill="#dee2e6" stroke="#1d2340" stroke-width="2"/><circle cx="26" cy="-18" r="2"/><path d="M-20 16v20M-8 18v18M8 18v18M20 16v20" stroke="#1d2340" stroke-width="4" stroke-linecap="round"/></g>`; }
    function draw() {
      const ch = heads - rab, L = ch * 2 + rab * 4, per = Math.min(8, heads), sx = 600 / per;
      svg.innerHTML = Array.from({ length: heads }, (_, i) => (i < rab ? rabbit : chick)(40 + (i % per) * sx, 70 + Math.floor(i / per) * 110)).join('');
      svg.setAttribute('viewBox', `0 0 640 ${70 + Math.ceil(heads / per) * 110}`);
      root.querySelector('#crP').innerHTML = `খাঁচায় মোট <b>${U.bn(heads)}</b>টা মাথা আর <b>${U.bn(legs)}</b>টা পা। মুরগি কয়টা, খরগোশ কয়টা?<div class="hint">এখন: মুরগি ${U.bn(ch)} × ২ + খরগোশ ${U.bn(rab)} × ৪ = <b style="color:${L === legs ? 'var(--ok)' : '#e03131'}">${U.bn(L)}</b> পা ${L === legs ? '✓ মিলেছে!' : L < legs ? '(কম)' : '(বেশি)'}</div>`;
    }
    const sl = U.slider('খরগোশ', 0, heads, 0, 1, v => { rab = v; draw(); if (heads * 2 + v * 2 === legs) U.good('ঠিক! ' + U.bn(heads - v) + 'টা মুরগি, ' + U.bn(v) + 'টা খরগোশ'); });
    root.querySelector('#crS').append(sl);
    function newQ() { heads = U.rand(5, 14); rt = U.rand(1, heads - 1); legs = 2 * heads + 2 * rt; rab = 0; const i = sl.querySelector('input'); i.max = heads; sl.set(0); root.querySelector('#crE').hidden = true; draw(); }
    root.querySelector('#crC').append(U.btn('কল্পনা কৌশল', () => { const E = root.querySelector('#crE'); E.hidden = false; const d = legs - 2 * heads; E.innerHTML = `১) ধরো সবাই মুরগি → ${U.bn(heads)} × ২ = <b>${U.bn(2 * heads)}</b> পা।<br>২) কিন্তু আসলে ${U.bn(legs)} পা → কম পড়ল ${U.bn(legs)} − ${U.bn(2 * heads)} = <b>${U.bn(d)}</b>টা পা।<br>৩) প্রতিটি মুরগিকে খরগোশ বানালে ২টা পা বাড়ে → খরগোশ = ${U.bn(d)} ÷ ২ = <b>${U.bn(d / 2)}</b>টা।<br>৪) মুরগি = ${U.bn(heads)} − ${U.bn(d / 2)} = <b>${U.bn(heads - d / 2)}</b>টা।`; Snd.play('magic'); let k = 0; const step = () => { if (k > d / 2 || !svg.isConnected) return; rab = k; sl.set(k); draw(); Snd.play('pop'); k++; setTimeout(step, 450); }; step(); }), U.btn('নতুন প্রশ্ন', newQ, 'pri'));
    draw();
  }
});
