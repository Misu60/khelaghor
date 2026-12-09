// ===== নতুন টুলের টেমপ্লেট =====
// ১) এই ফাইলটা কপি করে বিষয়ের ফোল্ডারে নতুন নামে রাখো, যেমন tools/physics/my-tool.js
// ২) index.html-এ <script src="tools/physics/my-tool.js"></script> লাইনটা যোগ করো
// ৩) ব্রাউজারে index.html খুলে দেখো — হোমে তোমার টুল দেখা যাবে
//
// U (সাহায্যকারী) যা যা দেয়:
//   U.svg(tag, attrs, parent)      SVG উপাদান বানানো
//   U.el(tag, attrs, html)          HTML উপাদান বানানো
//   U.pt(svg, event)                মাউস/টাচের অবস্থান SVG-এর স্থানাঙ্কে
//   U.drag(el, {start, move, end})  টেনে আনা (মাউস + টাচ)
//   U.slider(লেবেল, min, max, মান, ধাপ, onChange)
//   U.btn(লেখা, onClick, 'pri')     বোতাম (ক্লিক সাউন্ডসহ)
//   U.seg([[মান, লেখা], ...], বর্তমান, onChange)   বাছাই-বোতামের সারি
//   U.ask(parent, 'প্রশ্ন', সঠিক উত্তর, onRight)   উত্তর লেখার ঘর
//   U.good() / U.bad() / U.win()    সাউন্ড + বার্তা + কনফেটি
//   U.bn(123) → "১২৩"   U.words(45) → "পঁয়তাল্লিশ"   U.say('বাংলা লেখা')
//   U.rand(a, b), U.shuffle(arr), U.clamp(v, a, b), U.store.get/set, U.num(1.234, 2) → "১.২৩"
//   U.graph(svg, {W, H, x0, x1, y0, y1}) → G.axes(), G.fn(x => x*x), G.dot(x, y), G.text(x, y, 'লেখা'), G.X(x)/G.Y(y)
//   Snd.play('pop' | 'click' | 'tick' | 'drop' | 'good' | 'bad' | 'win' | 'whoosh' | 'magic' | 'water' | 'slide' | 'step')
Lab.register({
  id: 'my-tool',                 // শুধু ছোট হাতের ইংরেজি অক্ষর, সংখ্যা ও - ; এটাই URL হবে (#my-tool)
  order: 99,                     // হোমে কোথায় দেখাবে (ছোট = আগে)
  name: 'আমার টুল',              // বাংলা নাম
  en: 'My tool',                 // ইংরেজি নাম (খোঁজার জন্য)
  zh: '',                        // চাইলে চীনা নাম
  cat: 'number',                 // বিভাগ — js/core.js-এর CATS দেখো: number, geometry, theorem, algebra, trig, calculus, motion, light, electric, atom, reaction …
  grades: [1, 2],                // কোন শ্রেণির জন্য
  desc: 'এক লাইনে কী করে',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#1c7ed6"/></svg>',
  help: '<p><b>কী শিখবে:</b> …</p><ul><li>কীভাবে খেলবে …</li></ul>',
  mount(root, U) {
    let n = 5;
    root.innerHTML = '<div id="s"></div><svg class="fig" viewBox="0 0 600 300" id="fig"></svg>';
    const svg = root.querySelector('#fig');
    root.querySelector('#s').append(U.slider('সংখ্যা', 1, 10, n, 1, v => { n = v; draw(); }));
    function draw() {
      svg.innerHTML = '';
      for (let i = 0; i < n; i++) {
        const c = U.svg('circle', { cx: 50 + i * 55, cy: 150, r: 22, fill: '#1c7ed6', style: 'cursor:pointer' }, svg);
        c.onclick = () => { Snd.play('pop'); c.setAttribute('fill', '#e8590c'); };
      }
    }
    draw();
    // টাইমার/অ্যানিমেশন থাকলে বন্ধ করার ফাংশন ফেরত দাও
    return () => {};
  }
});
