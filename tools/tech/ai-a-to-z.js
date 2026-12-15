/*
 * ai-a-to-z.js — এআই: শুরু থেকে শেষ (অধ্যায়ভিত্তিক, সব চলমান ছবিতে)
 *  ১ ইতিহাস · ২ নিউরন · ৩ শেখা = ভুল কমানো (গ্র্যাডিয়েন্ট ডিসেন্ট) · ৪ নিউরাল নেটওয়ার্ক ও ব্যাকপ্রপাগেশন
 *  ৫ টোকেন ও এমবেডিং · ৬ অ্যাটেনশন (ট্রান্সফর্মার) · ৭ পরের শব্দ অনুমান · ৮ প্রশিক্ষণ
 *  ৯ প্রশ্ন থেকে উত্তর: মোবাইল → ইন্টারনেট → ডেটা সেন্টার → GPU → ফিরতি পথ · ১০ এআই-এর গণিত · ১১ সীমা ও নিরাপদ ব্যবহার
 *  লেখা এই প্রকল্পের নিজের; সাল-তারিখ সর্বজনীন ইতিহাস। সংখ্যাগুলো (সময়, প্যারামিটার) আনুমানিক — তা লেখায় বলা আছে।
 */
(function () {
  const PI = Math.PI, sig = z => 1 / (1 + Math.exp(-z)), rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const softmax = (a, T) => { const m = Math.max(...a), e = a.map(x => Math.exp((x - m) / (T || 1))), s = e.reduce((p, c) => p + c, 0); return e.map(x => x / s); };

  function canvas(parent, W, H) { const box = document.createElement('div'); box.className = 'cvBox'; const cv = document.createElement('canvas'); cv.className = 'aiCv'; const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; cv.style.aspectRatio = W + '/' + H; box.appendChild(cv); parent.appendChild(box); const bar = document.createElement('div'); parent.appendChild(bar);
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); cv._v = CvKit.view(cv, W, H, bar, (a, b) => Lab.lang === 'en' ? b : a); cv._d = dpr; cv._W = W; cv._H = H; return { cv, g, W, H }; }
  let FS = 1; // ছোট পর্দায় লেখা বড়
  const LB = CvKit.labels(); // লেখা ছবি শেষে সবার ওপরে, কিনারার ভেতরে (cvkit.js)
  const T = (g, s, x, y, o) => { o = Object.assign({ s: 14 }, o); LB.add(s, x, y, o, FS); };
  const dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill(); };
  const ln = (g, x1, y1, x2, y2, c, w, dash) => { g.strokeStyle = c; g.lineWidth = w || 2; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); };
  const bg = (g, W, H) => { g.fillStyle = '#f8f9fa'; g.fillRect(0, 0, W, H); };

  const CH = [
    ['hist', '📜', 'ইতিহাস', 'History'], ['neuron', '🔵', 'নিউরন', 'Neuron'], ['learn', '📉', 'শেখা', 'Learning'], ['net', '🕸️', 'নেটওয়ার্ক', 'Network'],
    ['token', '🔤', 'টোকেন', 'Tokens'], ['attn', '👀', 'অ্যাটেনশন', 'Attention'], ['next', '🎲', 'পরের শব্দ', 'Next word'], ['train', '🏭', 'প্রশিক্ষণ', 'Training'],
    ['journey', '📡', 'প্রশ্ন→উত্তর', 'Question→answer'], ['math', '🧮', 'গণিত', 'Maths'], ['safe', '🛡️', 'নিরাপদ ব্যবহার', 'Safe use']
  ];
  window.AI_CHAPTERS = CH; // খোঁজার জন্য (js/search.js)

  Lab.register({
    id: 'ai-a-to-z', order: 3, name: 'এআই: শুরু থেকে শেষ', en: 'AI from A to Z', zh: '人工智能从头到尾', cat: 'coding', grades: [6, 7, 8, 9, 10, 11, 12],
    icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#f3f0ff" stroke="#7048e8" stroke-width="3"/><g stroke="#7048e8" stroke-width="2"><path d="M16 22L32 32L16 42M48 22L32 32L48 42M32 14V50"/></g><g fill="#e8590c"><circle cx="16" cy="22" r="4"/><circle cx="16" cy="42" r="4"/><circle cx="48" cy="22" r="4"/><circle cx="48" cy="42" r="4"/><circle cx="32" cy="32" r="6"/></g></svg>',
    desc: 'এআই কীভাবে এল, কীভাবে শেখে, ট্রান্সফর্মার কী, তোমার প্রশ্ন সার্ভারে গিয়ে উত্তর হয়ে কীভাবে ফেরে, আর পেছনের গণিত — ১১টা অধ্যায়, অ্যানিমেশনসহ', descEn: 'How AI began, how it learns, what a transformer is, how your question travels to a server and back, and the maths behind it — 11 animated chapters',
    help: '<p>ওপরের অধ্যায়গুলো ক্রমে পড়ো। প্রতিটায় নাড়াচাড়া করার মতো কিছু আছে — স্লাইডার, বোতাম, চলমান ছবি। শেষে “নিরাপদ ব্যবহার” অবশ্যই পড়বে।</p>',
    helpEn: '<p>Go through the chapters in order. Each has something to play with — sliders, buttons, moving pictures. Don’t skip “Safe use” at the end.</p>',
    mount(root, U) {
      const t = U.t, bn = n => U.bn(n), num = (x, d) => U.num(x, d);
      let cur = U.store.get('aiCh', 'hist'); if (!CH.some(c => c[0] === cur)) cur = 'hist';
      let frame = null, raf = 0, t0 = performance.now();
      root.innerHTML = `<div class="ai"><div class="aiNav" id="aiNav"></div><div id="aiB" class="aiB"></div><div class="row" id="aiPN" style="justify-content:space-between;margin-top:14px"></div></div>`;
      const nav = root.querySelector('#aiNav'), body = root.querySelector('#aiB'), pn = root.querySelector('#aiPN');
      CH.forEach(([id, ic, b, e], i) => { const x = U.el('button', { class: 'aiTab', 'data-c': id }, `<span>${ic}</span><small>${bn(i + 1)}. ${U.esc(t(b, e))}</small>`); x.onclick = () => { Snd.play('click'); go(id); }; nav.append(x); });
      const H = (s, cls) => { const d = U.el('div', { class: cls || '' }); d.innerHTML = s; body.append(d); return d; };
      const P = (bnT, enT) => H(`<p>${t(bnT, enT)}</p>`, 'aiP');
      const say = s => { const w = Lab.voiceOn; Lab.voiceOn = true; U.say(s); Lab.voiceOn = w; };

      const C = {
        // ১) ইতিহাস
        hist() {
          H(`<h3>📜 ${t('এআই-এর ৮০ বছরের গল্প', '80 years of AI')}</h3>`);
          P('কৃত্রিম বুদ্ধিমত্তা (এআই) মানে এমন যন্ত্র যা দেখে, শুনে, পড়ে শেখে আর সিদ্ধান্ত নেয়। এটা হঠাৎ আসেনি — অনেক বিজ্ঞানীর ৮০ বছরের কাজ, মাঝে দুবার “এআই শীত” (টাকা আর আগ্রহ কমে যাওয়া) পার হয়ে। কার্ডে চাপলে শুনতে পাবে।', 'Artificial intelligence means machines that learn from what they see, hear and read, and make decisions. It took 80 years of work, including two “AI winters” when money and interest dried up. Tap a card to hear it.');
          const E = [[1943, 'প্রথম কৃত্রিম নিউরনের গাণিতিক মডেল (ম্যাককালক ও পিটস) — মস্তিষ্কের কোষকে অন/অফ সুইচ হিসেবে ভাবা', 'First mathematical model of a neuron (McCulloch & Pitts)'], [1950, 'অ্যালান টুরিং প্রশ্ন করেন “যন্ত্র কি চিন্তা করতে পারে?” — টুরিং টেস্ট', 'Alan Turing asks “Can machines think?” — the Turing test'],
            [1956, 'ডার্টমাউথ সম্মেলনে জন ম্যাকার্থি “আর্টিফিশিয়াল ইন্টেলিজেন্স” নাম দেন — এআই-এর জন্ম', 'Dartmouth workshop: John McCarthy coins “Artificial Intelligence”'], [1958, 'ফ্র্যাংক রোজেনব্ল্যাটের পারসেপট্রন — উদাহরণ দেখে শেখা প্রথম যন্ত্র', 'Rosenblatt’s perceptron — a machine that learns from examples'],
            [1966, 'ELIZA — প্রথম চ্যাটবট, শুধু শব্দ ঘুরিয়ে উত্তর দিত', 'ELIZA — the first chatbot, just rephrasing words'], [1969, 'মিনস্কি-পেপার্টের বই পারসেপট্রনের সীমা দেখায় → ১৯৭০-এর দশকে প্রথম “এআই শীত”', 'Minsky & Papert show perceptron limits → first “AI winter” in the 1970s'],
            [1986, 'ব্যাকপ্রপাগেশন জনপ্রিয় হয় (রুমেলহার্ট, হিন্টন, উইলিয়ামস) — বহু স্তরের নেটওয়ার্ক শেখানো সম্ভব হলো', 'Backpropagation popularised (Rumelhart, Hinton, Williams) — multi-layer networks can learn'],
            [1997, 'আইবিএম ডিপ ব্লু দাবায় বিশ্বচ্যাম্পিয়ন কাসপারভকে হারায়', 'IBM Deep Blue beats chess champion Kasparov'], [1998, 'ইয়ান লেকুনের LeNet হাতে লেখা সংখ্যা চেনে — ব্যাংকের চেক পড়তে ব্যবহার হয়', 'Yann LeCun’s LeNet reads handwritten digits on bank cheques'],
            [2012, 'AlexNet ছবি চেনার প্রতিযোগিতায় বিশাল ব্যবধানে জেতে — গেমের GPU দিয়ে প্রশিক্ষণ; ডিপ লার্নিং বিপ্লব শুরু', 'AlexNet wins ImageNet by a huge margin using gaming GPUs — the deep-learning revolution'],
            [2016, 'আলফাগো কঠিন খেলা “গো”-তে বিশ্বসেরা লি সেডলকে হারায়', 'AlphaGo beats Go champion Lee Sedol'], [2017, '“Attention Is All You Need” — গুগলের গবেষকদের ট্রান্সফর্মার; আজকের সব বড় ভাষা-মডেলের ভিত্তি', '“Attention Is All You Need” — the Transformer, basis of today’s language models'],
            [2020, 'GPT-3 (১৭,৫০০ কোটি প্যারামিটার) আর আলফাফোল্ড ২ প্রোটিনের গঠন অনুমান করে — জীববিজ্ঞানে বিপ্লব', 'GPT-3 (175 billion parameters); AlphaFold 2 predicts protein structures'],
            [2022, 'চ্যাটজিপিটি প্রকাশ — প্রায় দুই মাসে ১০ কোটি মানুষ এআই-এর সাথে কথা বলা শুরু করে', 'ChatGPT launches — about 100 million people try it within two months'],
            [2023, 'ছবি, কথা, কোড একসাথে বোঝে এমন বহু মডেল — GPT-4, Claude, Gemini, Llama (খোলা মডেল) ইত্যাদি', 'Multimodal assistants — GPT-4, Claude, Gemini, open models like Llama'],
            [2024, 'নোবেল পুরস্কার: পদার্থে হপফিল্ড ও হিন্টন (নিউরাল নেটওয়ার্ক), রসায়নে হাসাবিস, জাম্পার ও বেকার (প্রোটিন)', 'Nobel prizes: Physics to Hopfield & Hinton; Chemistry to Hassabis, Jumper & Baker']];
          const box = H('', 'aiTL'); E.forEach(([y, b, e], i) => { const c = U.el('button', { class: 'aiEv', style: `animation-delay:${i * 60}ms` }, `<b>${bn(y)}</b><span>${U.esc(t(b, e))}</span>`); c.onclick = () => say(`${bn(y)}। ${t(b, e)}`); box.append(c); });
          P('মূল শিক্ষা: তিনটে জিনিস একসাথে বেড়েছে — (১) বিপুল তথ্য (ইন্টারনেট), (২) দ্রুত গণনা (GPU চিপ), (৩) ভালো অ্যালগরিদম (ব্যাকপ্রপাগেশন, ট্রান্সফর্মার)। এই তিনটে মিলেই আজকের এআই।', 'Three things grew together: (1) huge data (the internet), (2) fast computing (GPUs), (3) better algorithms (backprop, transformers).');
        },
        // ২) নিউরন
        neuron() {
          H(`<h3>🔵 ${t('একটা কৃত্রিম নিউরন', 'One artificial neuron')}</h3>`);
          P('মস্তিষ্কের কোষের মতোই: কয়েকটা সংকেত আসে, প্রতিটার একটা গুরুত্ব (ওজন w) আছে; সব যোগ করে একটা সিদ্ধান্ত বের হয়। উদাহরণ: “আজ মাঠে খেলতে যাব কি?”', 'Like a brain cell: signals come in, each with an importance (weight w); they are added up and a decision comes out. Example: “Shall I go out to play?”');
          H(`<div class="formula">z = w₁x₁ + w₂x₂ + w₃x₃ + b,  ${t('ফল', 'output')} = σ(z) = 1 / (1 + e⁻ᶻ)</div>`);
          const I = [[t('রোদ আছে', 'Sunny'), 1, 1.5], [t('হোমওয়ার্ক শেষ', 'Homework done'), 0, 2], [t('বৃষ্টির সম্ভাবনা', 'Chance of rain'), .3, -2.5]]; let b = -1;
          const { g, W, H: HH } = canvas(body, 600, 300), sl = H('', 'aiSl');
          I.forEach((r, i) => { sl.append(U.slider(r[0] + ' (x' + (i + 1) + ')', 0, 1, r[1], .1, v => r[1] = v, v => num(v, 1)), U.slider(t('গুরুত্ব w', 'weight w') + (i + 1), -3, 3, r[2], .5, v => r[2] = v, v => num(v, 1))); });
          sl.append(U.slider(t('ঝোঁক b (bias)', 'bias b'), -3, 3, b, .5, v => b = v, v => num(v, 1)));
          frame = tt => { bg(g, W, HH); let z = b; I.forEach(r => z += r[1] * r[2]); const y = sig(z);
            I.forEach((r, i) => { const yy = 60 + i * 90, w = r[2]; ln(g, 140, yy, 330, 150, w >= 0 ? '#1c7ed6' : '#e03131', 1 + Math.abs(w) * 2); const p = (tt * .8 + i * .3) % 1; dot(g, 140 + 190 * p, yy + (150 - yy) * p, 4 + 3 * r[1], '#f59f00');
              dot(g, 110, yy, 26, `rgba(28,126,214,${.15 + .85 * r[1]})`); T(g, num(r[1], 1), 110, yy, { a: 'center', b: 1, c: r[1] > .5 ? '#fff' : '#212529' }); T(g, r[0], 10, yy - 34, { s: 12 }); T(g, 'w=' + num(w, 1), 230, (yy + 150) / 2 - 12, { s: 12, c: w >= 0 ? '#1c7ed6' : '#e03131', b: 1 }); });
            dot(g, 360, 150, 40, '#7048e8'); T(g, 'Σ → σ', 360, 150, { a: 'center', c: '#fff', b: 1 }); ln(g, 400, 150, 470, 150, '#2b8a3e', 2 + 6 * y);
            dot(g, 520, 150, 40, `rgba(43,138,62,${.2 + .8 * y})`); T(g, num(y * 100, 0) + '%', 520, 150, { a: 'center', b: 1, c: y > .5 ? '#fff' : '#212529' });
            T(g, 'z = ' + num(z, 2), 330, 210, { b: 1 }); T(g, y > .5 ? t('সিদ্ধান্ত: যাব! ⚽', 'Decision: go! ⚽') : t('সিদ্ধান্ত: ঘরে থাকব 🏠', 'Decision: stay home 🏠'), 420, 270, { b: 1, s: 16, c: y > .5 ? '#2b8a3e' : '#c92a2a' });
            g.strokeStyle = '#adb5bd'; g.lineWidth = 1.5; g.beginPath(); for (let k = 0; k <= 60; k++) { const zz = -6 + k / 5, px = 20 + k * 3.5, py = 290 - 60 * sig(zz); k ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); dot(g, 20 + (Math.max(-6, Math.min(6, z)) + 6) * 17.5, 290 - 60 * y, 5, '#e8590c'); T(g, 'σ(z)', 20, 222, { s: 12 }); };
          P('নীল দাগ = পক্ষে ভোট (ধনাত্মক ওজন), লাল = বিপক্ষে (ঋণাত্মক)। মোটা দাগ মানে বেশি গুরুত্ব। আসল এআই-তে এমন কোটি কোটি নিউরন, আর ওজনগুলো মানুষ বসায় না — যন্ত্র নিজেই উদাহরণ দেখে ঠিক করে নেয় (পরের অধ্যায়)।', 'Blue = votes for (positive weight), red = against. Thicker = more important. Real AI has billions of these, and nobody sets the weights by hand — the machine learns them from examples (next chapter).');
        },
        // ৩) শেখা = ভুল কমানো
        learn() {
          H(`<h3>📉 ${t('শেখা মানে ভুল কমানো (গ্র্যাডিয়েন্ট ডিসেন্ট)', 'Learning = shrinking the error (gradient descent)')}</h3>`);
          P('কিছু শিক্ষার্থীর “পড়ার ঘণ্টা” আর “নম্বর” দেওয়া আছে (বিন্দু)। যন্ত্র একটা রেখা y = wx + b দিয়ে শুরু করে — প্রথমে ভুল। প্রতি ধাপে দেখে ভুল (লস) কোন দিকে কমবে, আর w, b একটু করে সেদিকে সরায়। চোখের সামনে শিখতে দেখো!', 'Dots are students’ study hours vs marks. The machine starts with a wrong line y = wx + b; each step it checks which way the error (loss) shrinks and nudges w and b that way. Watch it learn!');
          H(`<div class="formula">${t('লস', 'Loss')} L = (1/n) Σ (y − ŷ)²,  w ← w − η · ∂L/∂w,  b ← b − η · ∂L/∂b</div>`);
          const pts = []; for (let i = 0; i < 14; i++) { const x = .5 + i * .5 + rnd(i) * .3; pts.push([x, 22 + 9.5 * x + (rnd(i + 40) - .5) * 14]); }
          let w = 0, b0 = 10, eta = .02, run = true, hist = [], steps = 0; const { g, W, H: HH } = canvas(body, 600, 320);
          const loss = () => pts.reduce((s, [x, y]) => s + (y - (w * x + b0)) ** 2, 0) / pts.length;
          const ctl = H('', 'row'); ctl.append(U.slider(t('শেখার হার η', 'learning rate η'), .005, .05, eta, .005, v => eta = v, v => num(v, 3)), U.btn('⏯ ' + t('থামাও/চালাও', 'Pause/Play'), () => run = !run), U.btn('↺ ' + t('নতুন করে', 'Restart'), () => { w = rnd(steps) * 2 - 1; b0 = 5 + rnd(steps + 1) * 20; hist = []; steps = 0; run = true; }));
          let acc = 0;
          frame = tt => { if (run && (acc += 1) % 2 === 0 && steps < 1500) { let dw = 0, db = 0; pts.forEach(([x, y]) => { const e = (w * x + b0) - y; dw += 2 * e * x; db += 2 * e; }); w -= eta * dw / pts.length; b0 -= eta * db / pts.length * 4; steps++; hist.push(loss()); if (hist.length > 300) hist.shift(); }
            bg(g, W, HH); const X = x => 30 + x * 50, Y = y => 290 - y * 2.2; ln(g, 30, 290, 370, 290, '#868e96', 1.5); ln(g, 30, 20, 30, 290, '#868e96', 1.5); T(g, t('পড়ার ঘণ্টা →', 'hours →'), 280, 305, { s: 12 }); T(g, t('নম্বর', 'marks'), 36, 22, { s: 12 });
            pts.forEach(([x, y]) => { const yh = w * x + b0; ln(g, X(x), Y(y), X(x), Y(yh), 'rgba(224,49,49,.5)', 1.5, [3, 3]); dot(g, X(x), Y(y), 6, '#1c7ed6'); });
            ln(g, X(0), Y(b0), X(7), Y(w * 7 + b0), '#e8590c', 3);
            T(g, `w = ${num(w, 2)},  b = ${num(b0, 1)}`, 400, 40, { b: 1 }); T(g, `${t('ধাপ', 'step')} ${bn(steps)}`, 400, 64); T(g, `${t('লস', 'loss')} = ${num(loss(), 1)}`, 400, 88, { c: '#c92a2a', b: 1 });
            const L0 = Math.max(...hist, 1); g.strokeStyle = '#c92a2a'; g.lineWidth = 2; g.beginPath(); hist.forEach((l, i) => { const px = 400 + i * .62, py = 290 - 170 * Math.sqrt(l / L0); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke(); T(g, t('লস কমছে ↘', 'loss falling ↘'), 400, 300, { s: 12, c: '#c92a2a' }); };
          P('লাল দাগগুলো ভুল। শেখার হার বেশি দিলে দ্রুত শেখে, কিন্তু বেশি হলে লাফিয়ে উল্টোপাল্টা হয় — চেষ্টা করে দেখো। ChatGPT, Claude বা Gemini-এর মতো বড় মডেলও ঠিক এভাবে শেখে, শুধু ২টা নয়, শত শত কোটি ওজন একসাথে বদলায়।', 'Red dashes are errors. A bigger learning rate learns faster, but too big overshoots — try it. Large models like ChatGPT, Claude or Gemini learn exactly like this, adjusting hundreds of billions of weights instead of two.');
        },
        // ৪) নেটওয়ার্ক
        net() {
          H(`<h3>🕸️ ${t('নিউরাল নেটওয়ার্ক ও ব্যাকপ্রপাগেশন', 'Neural networks & backpropagation')}</h3>`);
          P('অনেক নিউরনকে স্তরে স্তরে সাজালে নেটওয়ার্ক। আগের স্তর সহজ জিনিস চেনে (দাগ, কোণ), পরের স্তর জটিল জিনিস (চোখ, মুখ, অক্ষর)। নীল ঢেউ = সামনে হিসাব (ফরওয়ার্ড); তারপর লাল ঢেউ = ভুলের খবর পেছনে যায় (ব্যাকপ্রপাগেশন), প্রতিটা ওজন জানে তাকে কতটা বদলাতে হবে।', 'Stack neurons in layers to get a network. Early layers spot simple things (edges), later ones complex things (eyes, letters). Blue wave = forward pass; red wave = the error flowing back (backpropagation), telling every weight how much to change.');
          const L = [3, 5, 5, 2], { g, W, H: HH } = canvas(body, 600, 300), pos = L.map((n, i) => Array.from({ length: n }, (_, j) => [70 + i * 155, 150 + (j - (n - 1) / 2) * 52]));
          frame = tt => { bg(g, W, HH); const ph = tt % 6, fw = ph < 3, p = fw ? ph / 3 : (ph - 3) / 3;
            for (let i = 0; i < L.length - 1; i++) pos[i].forEach(([x1, y1], a) => pos[i + 1].forEach(([x2, y2], b) => { const wt = rnd(i * 50 + a * 7 + b) - .5; ln(g, x1, y1, x2, y2, wt > 0 ? 'rgba(28,126,214,.35)' : 'rgba(224,49,49,.3)', 1 + Math.abs(wt) * 3); }));
            const layerP = fw ? p * (L.length - 1) : (1 - p) * (L.length - 1);
            pos.forEach((ly, i) => ly.forEach(([x, y], j) => { const act = Math.max(0, 1 - Math.abs(layerP - i) * 1.5); dot(g, x, y, 16, fw ? `rgba(28,126,214,${.25 + .75 * act})` : `rgba(224,49,49,${.25 + .75 * act})`); }));
            T(g, t('ইনপুট (ছবির পিক্সেল)', 'input (pixels)'), 70, 285, { a: 'center', s: 12 }); T(g, t('লুকানো স্তর', 'hidden layers'), 302, 285, { a: 'center', s: 12 }); T(g, t('ফল: বিড়াল / কুকুর', 'output: cat / dog'), 535, 285, { a: 'center', s: 12 });
            T(g, fw ? t('→ সামনে হিসাব', '→ forward pass') : t('← ভুল পেছনে পাঠানো', '← error sent back'), 20, 20, { b: 1, c: fw ? '#1c7ed6' : '#c92a2a' }); };
          H(`<div class="formula">${t('চেইন রুল', 'Chain rule')}: ∂L/∂w = ∂L/∂ŷ · ∂ŷ/∂z · ∂z/∂w</div>`);
          P('ছোট উদাহরণ: z = w·x, ŷ = z, L = (ŷ − y)²। ধরো x = 2, w = 1, আসল y = 6 → ŷ = 2, ভুল L = 16। ∂L/∂w = 2(ŷ−y)·1·x = 2(−4)(2) = −16। η = 0.05 নিলে নতুন w = 1 − 0.05×(−16) = 1.8 → ŷ = 3.6, ভুল কমে ৫.৭৬। চেইন রুল দিয়ে এই হিসাব প্রতিটা স্তর পেছনে পেছনে চলে।', 'Tiny example: z = w·x, ŷ = z, L = (ŷ − y)². With x = 2, w = 1, true y = 6 → ŷ = 2, L = 16. ∂L/∂w = 2(ŷ−y)·x = −16. With η = 0.05, w becomes 1.8 → ŷ = 3.6, loss drops to 5.76. The chain rule repeats this backwards through every layer.');
        },
        // ৫) টোকেন ও এমবেডিং
        token() {
          H(`<h3>🔤 ${t('টোকেন আর এমবেডিং: লেখা থেকে সংখ্যা', 'Tokens & embeddings: text into numbers')}</h3>`);
          P('কম্পিউটার শুধু সংখ্যা বোঝে। তাই প্রথমে লেখাকে ছোট ছোট টুকরো (টোকেন) করা হয় — পুরো শব্দ বা শব্দের অংশ। প্রতিটা টোকেনের একটা নম্বর, তারপর সেই নম্বরকে শত শত সংখ্যার একটা তালিকা (ভেক্টর/এমবেডিং) দেওয়া হয়, যাতে অর্থের কাছাকাছি শব্দ কাছাকাছি থাকে।', 'Computers only understand numbers. Text is cut into tokens (words or word-pieces), each gets an ID, and each ID gets a list of hundreds of numbers (an embedding) so that similar meanings sit close together.');
          const inp = U.el('input', { class: 'aiIn', maxlength: '80', value: t('আমি বাংলায় এআই শিখছি', 'I am learning artificial intelligence') }); body.append(inp); const tk = H('', 'aiToks');
          const tokenize = s => { const out = []; s.split(/(\s+)/).forEach(w => { if (!w.trim()) return; const ch = [...w]; if (ch.length <= 4) out.push(w); else for (let i = 0; i < ch.length; i += 3) out.push((i ? '##' : '') + ch.slice(i, i + 3).join('')); }); return out; };
          const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) % 100000; return h; };
          const draw = () => { tk.innerHTML = tokenize(inp.value).map((w, i) => `<span class="aiTok" style="--h:${hash(w) % 360}"><b>${U.esc(w)}</b><small>#${hash(w)}</small></span>`).join(''); }; inp.oninput = draw; draw();
          H(`<h4>${t('এমবেডিং মানচিত্র (২ মাত্রায় ছোট করে দেখানো)', 'Embedding map (squeezed into 2D)')}</h4>`);
          const Wd = { [t('রাজা', 'king')]: [380, 80], [t('রানী', 'queen')]: [500, 80], [t('পুরুষ', 'man')]: [380, 200], [t('নারী', 'woman')]: [500, 200], [t('বিড়াল', 'cat')]: [90, 230], [t('কুকুর', 'dog')]: [150, 260], [t('আম', 'mango')]: [80, 70], [t('কলা', 'banana')]: [150, 50], [t('ঢাকা', 'Dhaka')]: [260, 150], [t('চট্টগ্রাম', 'Chattogram')]: [270, 200] };
          const { g, W, H: HH } = canvas(body, 600, 300), keys = Object.keys(Wd);
          frame = tt => { bg(g, W, HH); keys.forEach(k => { const [x, y] = Wd[k]; dot(g, x, y, 7, '#7048e8'); T(g, k, x + 10, y - 10, { s: 13, b: 1 }); });
            const [k1, q1, m1, w1] = keys, p = (Math.sin(tt) + 1) / 2, kx = Wd[k1], mx = Wd[m1], wx = Wd[w1];
            ln(g, mx[0], mx[1], wx[0], wx[1], '#e8590c', 2, [5, 4]); const ex = kx[0] + (wx[0] - mx[0]) * p, ey = kx[1] + (wx[1] - mx[1]) * p; ln(g, kx[0], kx[1], ex, ey, '#e8590c', 3); dot(g, ex, ey, 6, '#e8590c');
            T(g, `${k1} − ${m1} + ${w1} ≈ ${q1}`, 300, 285, { b: 1, c: '#e8590c', s: 15, a: 'center' }); T(g, t('ফল একসাথে, প্রাণী একসাথে, শহর একসাথে', 'fruits, animals and cities cluster'), 20, 18, { s: 12 }); };
          H(`<div class="formula">${t('মিল', 'Similarity')} cos θ = (a · b) / (|a| |b|)</div>`);
          P('দুটো শব্দের ভেক্টরের মধ্যে কোণ যত ছোট (cos θ যত ১-এর কাছে), অর্থ তত কাছাকাছি। এভাবেই এআই বোঝে “ডাক্তার” আর “হাসপাতাল” সম্পর্কিত। আসল মডেলে প্রতিটা টোকেনের হাজার হাজার মাত্রা, আর শব্দভান্ডারে প্রায় ৫০ হাজার থেকে ২ লাখ টোকেন।', 'The smaller the angle between two word vectors (cos θ near 1), the closer the meaning — that’s how AI knows “doctor” and “hospital” are related. Real models use thousands of dimensions and vocabularies of roughly 50,000–200,000 tokens.');
        },
        // ৬) অ্যাটেনশন
        attn() {
          H(`<h3>👀 ${t('অ্যাটেনশন: কোন শব্দ কোন শব্দের দিকে তাকাবে', 'Attention: which word looks at which')}</h3>`);
          P('“সেটা” মানে কী? বিড়াল না দুধ? মানুষ প্রসঙ্গ দেখে বোঝে। ট্রান্সফর্মারে প্রতিটা শব্দ বাকি সব শব্দকে একটা করে “গুরুত্ব নম্বর” দেয়, তারপর সবচেয়ে প্রাসঙ্গিকগুলো থেকে অর্থ টেনে নেয়। একটা শব্দে চাপ দাও।', 'What does “it” refer to — the cat or the milk? In a transformer every word gives every other word an importance score, then pulls meaning from the most relevant ones. Tap a word.');
          const S = t('বিড়ালটা দুধ খেলো কারণ সেটা খুব ক্ষুধার্ত ছিল', 'The cat drank the milk because it was very hungry').split(' ');
          const focus = Lab.lang === 'en' ? { 6: [[1, .62], [4, .14], [9, .12]], 9: [[1, .4], [6, .3], [7, .1]], 2: [[1, .5], [4, .35]] } : { 4: [[0, .64], [1, .14], [6, .12]], 6: [[0, .42], [4, .3], [5, .12]], 2: [[0, .5], [1, .36]] };
          let sel = +Object.keys(focus)[0]; const wr = H('', 'aiSent');
          const draw = () => { wr.innerHTML = ''; S.forEach((w, i) => { const f = (focus[sel] || []).find(x => x[0] === i), b = U.el('button', { class: 'aiW' + (i === sel ? ' on' : ''), style: f ? `--a:${f[1]}` : '' }, U.esc(w) + (f ? `<small>${num(f[1] * 100, 0)}%</small>` : '')); b.onclick = () => { sel = i; Snd.play('click'); draw(); }; wr.append(b); }); };
          draw();
          H(`<div class="formula">Attention(Q, K, V) = softmax(Q·Kᵀ / √d) · V</div>`);
          P('Q (কুয়েরি) = “আমি কী খুঁজছি”, K (কী) = “আমার কাছে কী আছে”, V (ভ্যালু) = “আমার আসল তথ্য”। Q আর K-এর ডট প্রোডাক্ট মিলের নম্বর দেয়; softmax সেগুলোকে শতাংশে (মোট ১০০%) বদলায়। নিচে নিজে চেষ্টা করো:', 'Q (query) = “what I’m looking for”, K (key) = “what I contain”, V (value) = “my actual information”. Q·K scores the match; softmax turns scores into percentages that sum to 100%. Try it:');
          const sc = [2.5, 1, .2], tp = { v: 1 }, { g, W, H: HH } = canvas(body, 600, 220), sl = H('', 'aiSl');
          sc.forEach((v, i) => sl.append(U.slider(t('মিলের নম্বর', 'score') + ' ' + bn(i + 1), -2, 5, v, .5, x => sc[i] = x, x => num(x, 1)))); sl.append(U.slider(t('তাপমাত্রা (নরম/কড়া)', 'temperature'), .3, 3, 1, .1, x => tp.v = x, x => num(x, 1)));
          frame = tt => { bg(g, W, HH); const p = softmax(sc, tp.v), names = [t('শব্দ ক', 'word A'), t('শব্দ খ', 'word B'), t('শব্দ গ', 'word C')]; p.forEach((x, i) => { const w = 420 * x * (.92 + .08 * Math.sin(tt * 3)); g.fillStyle = ['#7048e8', '#1c7ed6', '#20c997'][i]; g.fillRect(150, 30 + i * 60, w, 36); T(g, names[i], 140, 48 + i * 60, { a: 'right', b: 1 }); T(g, num(x * 100, 1) + '%', 160 + w, 48 + i * 60, { b: 1 }); }); T(g, 'softmax(xᵢ) = eˣⁱ / Σ eˣʲ', 150, 205, { s: 13, c: '#495057' }); };
          P('একটা বড় মডেলে এমন অ্যাটেনশন একসাথে অনেকগুলো (মাল্টি-হেড) আর অনেক স্তরে (কয়েক ডজন) চলে — প্রতিটা স্তর আগের স্তরের বোঝাকে আরও গভীর করে।', 'Big models run many attention heads at once, stacked in dozens of layers — each layer deepens the understanding of the last.');
        },
        // ৭) পরের শব্দ অনুমান
        next() {
          H(`<h3>🎲 ${t('পরের শব্দ অনুমান: ভাষা-মডেল আসলে যা করে', 'Next-word prediction: what language models really do')}</h3>`);
          P('চ্যাট-এআই উত্তর লেখে একটা একটা টোকেন করে। প্রতিবার সে হিসাব করে পরের টোকেনটা কী কী হতে পারে আর কত সম্ভাবনায়, তারপর একটা বাছে — আবার পুরো লেখা দেখে পরেরটা। নিচে ছোট একটা খেলনা মডেল, যে মাত্র কয়েকটা বাক্য পড়ে শিখেছে:', 'A chat AI writes one token at a time: it computes how likely each possible next token is, picks one, then repeats. Below is a toy model that learned from just a few sentences:');
          const corpus = Lab.lang === 'en' ? ['i like to read books', 'i like to play football', 'i like mangoes', 'we like to learn maths', 'we read books every day', 'i play with my friends every day', 'my friends like football'] : ['আমি বই পড়তে ভালোবাসি', 'আমি মাঠে ফুটবল খেলি', 'আমি আম খেতে ভালোবাসি', 'আমরা স্কুলে গণিত শিখি', 'আমরা প্রতিদিন বই পড়ি', 'আমি বন্ধুদের সাথে খেলি', 'আমার বন্ধুরা ফুটবল খেলতে ভালোবাসে', 'আমি প্রতিদিন স্কুলে যাই'];
          const M = {}; corpus.forEach(s => { const w = ['<শুরু>'].concat(s.split(' ')).concat(['।']); for (let i = 0; i < w.length - 1; i++) { (M[w[i]] = M[w[i]] || {})[w[i + 1]] = (M[w[i]][w[i + 1]] || 0) + 1; } });
          let out = ['<শুরু>'], temp = 1, seed = 1, timer = 0; const view = H('', 'aiGen'), bars = H('', 'aiBars'), ctl = H('', 'row');
          const probs = (w, T) => { const m = M[w] || { '।': 1 }, ks = Object.keys(m), lg = ks.map(k => Math.log(m[k])); const p = softmax(lg, T); return ks.map((k, i) => [k, p[i]]).sort((a, b) => b[1] - a[1]); };
          const draw = () => { view.innerHTML = out.slice(1).map((w, i) => `<span class="aiGw" style="animation-delay:${i * 40}ms">${U.esc(w)}</span>`).join(' ') + '<span class="aiCur">▌</span>'; const last = out[out.length - 1];
            bars.innerHTML = last === '।' ? `<p class="hint">${t('বাক্য শেষ!', 'Sentence done!')}</p>` : probs(last, temp).slice(0, 6).map(([k, p]) => `<div class="aiBar"><span>${U.esc(k)}</span><i style="width:${p * 100}%"></i><b>${num(p * 100, 0)}%</b></div>`).join(''); };
          const step = () => { const last = out[out.length - 1]; if (last === '।' || out.length > 14) return false; const ps = probs(last, temp); let r = rnd(seed++ * 7.3), c = 0, pick = ps[0][0]; for (const [k, p] of ps) { c += p; if (r <= c) { pick = k; break; } } out.push(pick); draw(); Snd.play('tick', 1.2); return true; };
          ctl.append(U.btn('➡️ ' + t('পরের শব্দ', 'Next word'), () => step(), 'pri'), U.btn('▶ ' + t('পুরো বাক্য', 'Whole sentence'), () => { clearTimeout(timer); const go = () => { if (step()) timer = setTimeout(go, 600); }; go(); }), U.btn('↺ ' + t('নতুন', 'New'), () => { clearTimeout(timer); out = ['<শুরু>']; seed += 13; draw(); }), U.slider(t('তাপমাত্রা', 'temperature'), .2, 2.5, 1, .1, v => { temp = v; draw(); }, v => num(v, 1)));
          draw();
          P('তাপমাত্রা কম = সবসময় সবচেয়ে সম্ভাব্যটা (নিরাপদ কিন্তু একঘেয়ে); বেশি = মাঝে মাঝে কম সম্ভাব্য শব্দ (সৃজনশীল, কিন্তু ভুলের ঝুঁকি)। আসল মডেল শুধু আগের একটা শব্দ না, পুরো আলাপ (হাজার হাজার টোকেন) দেখে অনুমান করে — অ্যাটেনশনের কারণে।', 'Low temperature = always the likeliest word (safe but dull); high = sometimes surprising words (creative but riskier). Real models look at the whole conversation (thousands of tokens), not just the previous word — thanks to attention.');
          return () => clearTimeout(timer);
        },
        // ৮) প্রশিক্ষণ
        train() {
          H(`<h3>🏭 ${t('একটা বড় এআই কীভাবে বানানো হয়', 'How a big AI is built')}</h3>`);
          const ST = [['📚', 'তথ্য সংগ্রহ', 'Collect data', 'বই, ওয়েবসাইট, কোড, প্রবন্ধ — শত শত কোটি পাতা (লাইসেন্স ও গোপনীয়তার নিয়ম মেনে বাছাই)', 'books, websites, code — billions of pages, filtered for licences and privacy'], ['🧹', 'পরিষ্কার', 'Clean', 'নকল, ক্ষতিকর, অপ্রাসঙ্গিক লেখা বাদ', 'remove duplicates and harmful or junk text'], ['🔤', 'টোকেন', 'Tokenise', 'লক্ষ কোটি টোকেন', 'trillions of tokens'],
            ['⚡', 'প্রি-ট্রেনিং', 'Pre-training', 'হাজার হাজার GPU কয়েক সপ্তাহ-মাস ধরে “পরের টোকেন অনুমান” শেখে', 'thousands of GPUs learn next-token prediction for weeks to months'], ['🧑‍🏫', 'ফাইন-টিউনিং', 'Fine-tuning', 'ভালো প্রশ্ন-উত্তরের উদাহরণ দিয়ে সহায়ক হতে শেখানো', 'taught to be helpful from good Q&A examples'],
            ['👍', 'মানুষের মতামত (RLHF)', 'Human feedback (RLHF)', 'মানুষ দুটো উত্তরের মধ্যে ভালোটা বাছে; মডেল সেই পছন্দ থেকে শেখে', 'people pick the better of two answers; the model learns from it'], ['🛡️', 'নিরাপত্তা পরীক্ষা', 'Safety testing', 'ক্ষতিকর কাজে সাহায্য না করা, ভুল কমানো — অনেক পরীক্ষা', 'testing it won’t help with harm, reducing mistakes'], ['🚀', 'প্রকাশ', 'Release', 'ডেটা সেন্টারের সার্ভারে বসানো, অ্যাপে চালু', 'deployed on data-centre servers and apps']];
          const pipe = H('', 'aiPipe'); ST.forEach(([ic, b, e, db, de], i) => { const c = U.el('div', { class: 'aiSt', style: `--i:${i}` }, `<span>${ic}</span><b>${U.esc(t(b, e))}</b><small>${U.esc(t(db, de))}</small>`); pipe.append(c); });
          H(`<h4>${t('GPU-র কাজ: বিশাল ম্যাট্রিক্স গুণ', 'What GPUs do: huge matrix multiplications')}</h4>`);
          const { g, W, H: HH } = canvas(body, 600, 260);
          frame = tt => { bg(g, W, HH); const n = 8, s = 22, k = Math.floor(tt * 3) % (n * n), r = Math.floor(k / n), c = k % n;
            for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = i === r ? '#ffd43b' : '#d0ebff'; g.fillRect(20 + j * s, 40 + i * s, s - 2, s - 2); g.fillStyle = j === c ? '#ffd43b' : '#ffe3e3'; g.fillRect(220 + j * s, 40 + i * s, s - 2, s - 2); g.fillStyle = (i < r || (i === r && j <= c)) ? (i === r && j === c ? '#e8590c' : '#b2f2bb') : '#f1f3f5'; g.fillRect(420 + j * s, 40 + i * s, s - 2, s - 2); }
            T(g, '×', 200, 128, { s: 24, b: 1, a: 'center' }); T(g, '=', 400, 128, { s: 24, b: 1, a: 'center' }); T(g, t('সারি × কলাম = একটা ঘর (৮টা গুণ + যোগ)', 'row × column = one cell (8 multiply-adds)'), 20, 240, { s: 13 }); T(g, t('GPU একসাথে হাজার হাজার ঘর হিসাব করে', 'a GPU computes thousands of cells at once'), 20, 20, { b: 1 }); };
          P('একটা বড় ভাষা-মডেলের প্রতিটা টোকেন তৈরি করতে শত শত কোটি গুণ-যোগ লাগে। তাই বিশেষ চিপ (GPU/TPU) আর প্রচুর বিদ্যুৎ লাগে — এজন্যই এআই প্রশিক্ষণ খুব দামি, আর দক্ষ ও পরিবেশবান্ধব করার গবেষণা চলছে।', 'Each token from a large model needs hundreds of billions of multiply-adds — hence special chips (GPUs/TPUs) and lots of electricity. That’s why training is costly and why efficiency research matters.');
        },
        // ৯) প্রশ্ন থেকে উত্তর
        journey() {
          H(`<h3>📡 ${t('তোমার প্রশ্ন থেকে উত্তর: ধাপে ধাপে', 'From your question to the answer, step by step')}</h3>`);
          P('তুমি মোবাইলে লিখলে “পানির সূত্র কী?”। মাত্র এক-দুই সেকেন্ডে যা যা ঘটে (সময়গুলো আনুমানিক, ইন্টারনেট আর সার্ভারভেদে বদলায়):', 'You type “What is the formula of water?”. In a second or two this happens (times are approximate and vary):');
          const SP = [['📱', 'লেখা ও পাঠানো', 'Type & send', 'অ্যাপ লেখাটাকে বাইটে (০-১) বদলায়', 'the app turns text into bytes', '~0 ms'], ['🔒', 'এনক্রিপশন (HTTPS/TLS)', 'Encryption (HTTPS/TLS)', 'তালাবদ্ধ করা হয় — পথে কেউ পড়তে পারে না', 'locked so nobody on the way can read it', '~20–100 ms'],
            ['📖', 'DNS: ঠিকানা খোঁজা', 'DNS lookup', 'সার্ভারের নাম থেকে IP ঠিকানা (যেমন 203.0.113.7-এর মতো একটা নম্বর) বের করা', 'turns the server name into an IP address', '~10–50 ms'], ['📶', 'Wi-Fi / মোবাইল টাওয়ার', 'Wi-Fi / cell tower', 'বেতার তরঙ্গে কাছের টাওয়ার → ইন্টারনেট সেবাদাতা (ISP)', 'radio waves to the tower → your ISP', '~5–30 ms'],
            ['🌊', 'সাবমেরিন কেবল', 'Undersea cable', 'বাংলাদেশ থেকে কক্সবাজার ও কুয়াকাটার সমুদ্রতলের অপটিক্যাল কেবল দিয়ে আলোর ঝলক হয়ে বিদেশে', 'as light pulses through undersea fibre (landing at Cox’s Bazar and Kuakata)', '~60–120 ms'], ['🏢', 'ডেটা সেন্টার: লোড ব্যালান্সার', 'Data centre: load balancer', 'হাজার সার্ভারের মধ্যে যেটা ফাঁকা, সেখানে পাঠায়', 'picks a free server among thousands', '~1–5 ms'],
            ['🛡️', 'যাচাই', 'Checks', 'অ্যাকাউন্ট, সীমা আর নিরাপত্তা নিয়ম পরীক্ষা', 'account, limits and safety rules', '~5–50 ms'], ['🔤', 'টোকেনে ভাগ', 'Tokenise', 'প্রশ্নটা টোকেন নম্বরে', 'question → token IDs', '<1 ms'],
            ['🧠', 'GPU-তে মডেল', 'Model on GPUs', 'টোকেনগুলো কয়েক ডজন স্তরের অ্যাটেনশন আর গুণের মধ্য দিয়ে যায়', 'tokens flow through dozens of attention layers', '~0.2–2 s'], ['🎲', 'পরের টোকেন, বারবার', 'Next token, again and again', '“পানির” → “সংকেত” → “H₂O” … প্রতিটা টোকেনে পুরো মডেল একবার চলে', 'each new token runs the whole model again', '~10–100 টোকেন/সে'],
            ['📤', 'স্ট্রিমিং: ফিরতি পথ', 'Streaming back', 'প্রতিটা টোকেন তৈরি হতেই একই পথে (তালাবদ্ধ অবস্থায়) ফেরত আসে', 'each token comes back the same way, encrypted', '~100–250 ms'], ['✨', 'পর্দায় উত্তর', 'Answer on screen', 'অ্যাপ তালা খুলে অক্ষর দেখায় — তাই লেখা একটু একটু করে ভেসে ওঠে', 'decrypted and shown — text appears bit by bit', '']];
          let k = 0, auto = true, last = 0; const { g, W, H: HH } = canvas(body, 600, 260), info = H('', 'aiJInfo'), ctl = H('', 'row');
          const show = () => { const s = SP[k]; info.innerHTML = `<b>${bn(k + 1)}. ${s[0]} ${U.esc(t(s[1], s[2]))}</b><p>${U.esc(t(s[3], s[4]))}</p>${s[5] ? `<small>⏱ ${U.esc(s[5])}</small>` : ''}`; };
          ctl.append(U.btn('⬅️', () => { auto = false; k = (k + SP.length - 1) % SP.length; show(); }), U.btn('⏯ ' + t('নিজে চলুক / থামো', 'Auto / stop'), () => auto = !auto), U.btn('➡️', () => { auto = false; k = (k + 1) % SP.length; show(); })); show();
          const nodes = [[40, 130, '📱'], [130, 70, '📶'], [220, 130, '🏙️'], [330, 200, '🌊'], [440, 130, '🏢'], [550, 70, '🧠']], stageNode = [0, 0, 0, 1, 3, 4, 4, 5, 5, 5, 3, 0];
          frame = tt => { if (auto && tt - last > 2.6) { last = tt; k = (k + 1) % SP.length; show(); } bg(g, W, HH);
            for (let i = 0; i < nodes.length - 1; i++) ln(g, nodes[i][0], nodes[i][1], nodes[i + 1][0], nodes[i + 1][1], '#ced4da', 4, i === 2 || i === 3 ? [8, 6] : []);
            nodes.forEach(([x, y, e], i) => { dot(g, x, y, 26, i === stageNode[k] ? '#ffe066' : '#fff'); g.strokeStyle = '#495057'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 26, 0, 2 * PI); g.stroke(); T(g, e, x, y + 1, { a: 'center', s: 22 }); });
            const back = k >= 10, from = stageNode[Math.max(0, k - 1)], to = stageNode[k], f = (tt * 2) % 1, a = nodes[Math.min(from, to)], b = nodes[Math.max(from, to)];
            for (let j = 0; j < 4; j++) { const ff = (f + j * .25) % 1, p = back ? 1 - ff : ff; dot(g, a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, 6, back ? '#2b8a3e' : '#e8590c'); }
            T(g, back ? t('উত্তর ফিরছে (সবুজ)', 'answer returning (green)') : t('প্রশ্ন যাচ্ছে (কমলা)', 'question going (orange)'), 20, 20, { b: 1, c: back ? '#2b8a3e' : '#e8590c' }); T(g, '🔒 HTTPS', 250, 245, { s: 13, c: '#495057' }); };
          P('মজার তথ্য: অপটিক্যাল ফাইবারে আলো প্রতি সেকেন্ডে প্রায় ২ লাখ কিমি চলে। ঢাকা থেকে আমেরিকার একটা ডেটা সেন্টার প্রায় ১৩,০০০ কিমি — শুধু যেতেই ~৬৫ মিলিসেকেন্ড, তাই কাছের ডেটা সেন্টার থাকলে উত্তর আরও দ্রুত আসে।', 'Light in optical fibre travels about 200,000 km per second. A US data centre ~13,000 km from Dhaka takes ~65 ms one way — nearer data centres answer faster.');
        },
        // ১০) গণিত
        math() {
          H(`<h3>🧮 ${t('এআই-এর পেছনের গণিত — এক জায়গায়', 'The maths behind AI — in one place')}</h3>`);
          const cards = [
            ['📐 ' + t('রৈখিক বীজগণিত (ভেক্টর ও ম্যাট্রিক্স)', 'Linear algebra'), 'a · b = a₁b₁ + a₂b₂ + …,  y = W·x + b', t('শব্দ, ছবি সব ভেক্টর; প্রতিটা স্তর একটা ম্যাট্রিক্স গুণ। উদাহরণ: [1,2]·[3,4] = 1×3 + 2×4 = 11।', 'Words and images are vectors; each layer is a matrix multiply. e.g. [1,2]·[3,4] = 11.')],
            ['📈 ' + t('ক্যালকুলাস (অন্তরজ, চেইন রুল)', 'Calculus'), '∂L/∂w,  ∂L/∂w = ∂L/∂y · ∂y/∂w', t('কোন দিকে ওজন বদলালে ভুল কমবে — অন্তরজ বলে দেয়; চেইন রুল সেটাকে সব স্তরে পৌঁছে দেয়।', 'Derivatives say which way to change each weight; the chain rule carries it through all layers.')],
            ['🎯 ' + t('অপ্টিমাইজেশন (গ্র্যাডিয়েন্ট ডিসেন্ট)', 'Optimisation'), 'w ← w − η ∇L', t('পাহাড় থেকে চোখ বেঁধে নামার মতো: পায়ের নিচে যেদিকে ঢাল নিচু, সেদিকে ছোট পা।', 'Like walking downhill blindfolded: small steps where the ground slopes down.')],
            ['🎲 ' + t('সম্ভাবনা (সফটম্যাক্স)', 'Probability (softmax)'), 'P(i) = eᶻⁱ / Σ eᶻʲ', t('যেকোনো নম্বরকে শতাংশে বদলায় যার যোগফল ১০০%। উদাহরণ: [2, 1, 0.1] → [66%, 24%, 10%]।', 'Turns scores into percentages summing to 100%: [2, 1, 0.1] → [66%, 24%, 10%].')],
            ['📉 ' + t('ক্রস-এনট্রপি লস', 'Cross-entropy loss'), 'L = −log P(' + t('সঠিক উত্তর', 'correct') + ')', t('সঠিক উত্তরে মডেল ৯০% দিলে লস ০.১০৫; মাত্র ১০% দিলে লস ২.৩ — ভুলে কড়া শাস্তি।', 'If the model gives the right answer 90%, loss is 0.105; at 10%, loss is 2.3 — confident mistakes cost a lot.')],
            ['📊 ' + t('পরিসংখ্যান (গড়, বিচ্যুতি)', 'Statistics'), 'μ = Σx/n,  σ² = Σ(x−μ)²/n', t('তথ্যকে একই মাপে আনা (নরমালাইজেশন), আর মডেল কতটা নিশ্চিত তা মাপা।', 'Normalising data and measuring how sure the model is.')],
            ['⚡ ' + t('সক্রিয়করণ ফাংশন', 'Activation functions'), 'ReLU(x) = max(0, x),  σ(x) = 1/(1+e⁻ˣ)', t('এগুলো না থাকলে যত স্তরই হোক, পুরোটা একটা সরলরেখার মতো হতো — জটিল জিনিস শিখতে পারত না।', 'Without them, any number of layers would collapse into one straight line — no complex patterns.')]];
          const grid = H('', 'aiCards'); cards.forEach(([h, f, d]) => grid.append(U.el('div', { class: 'aiCard' }, `<b>${h}</b><div class="formula">${U.esc(f)}</div><p>${U.esc(d)}</p>`)));
          H(`<h4>${t('নিজে দেখো: ক্রস-এনট্রপি লস', 'Try it: cross-entropy loss')}</h4>`);
          let p = .7; const { g, W, H: HH } = canvas(body, 600, 220); H('', 'aiSl').append(U.slider(t('সঠিক উত্তরে মডেলের সম্ভাবনা p', 'model’s probability for the right answer p'), .01, 1, p, .01, v => p = v, v => num(v, 2)));
          frame = tt => { bg(g, W, HH); const X = x => 40 + x * 520, Y = y => 200 - y * 38; ln(g, 40, 200, 570, 200, '#868e96', 1.5); ln(g, 40, 10, 40, 200, '#868e96', 1.5);
            g.strokeStyle = '#c92a2a'; g.lineWidth = 3; g.beginPath(); for (let i = 1; i <= 100; i++) { const x = i / 100, y = -Math.log(x); i > 1 ? g.lineTo(X(x), Y(Math.min(y, 5))) : g.moveTo(X(x), Y(Math.min(y, 5))); } g.stroke();
            dot(g, X(p), Y(Math.min(-Math.log(p), 5)), 7 + Math.sin(tt * 4), '#e8590c'); T(g, `p = ${num(p, 2)} → ${t('লস', 'loss')} = −log p = ${num(-Math.log(p), 3)}`, 300, 24, { b: 1, a: 'center' }); T(g, 'p →', 560, 212, { s: 12 }); };
        },
        // ১১) নিরাপদ ব্যবহার
        safe() {
          H(`<h3>🛡️ ${t('এআই-এর সীমা ও নিরাপদ ব্যবহার', 'AI’s limits and safe use')}</h3>`);
          const L = [['🤥', 'আত্মবিশ্বাসী ভুল (হ্যালুসিনেশন)', 'Confident mistakes (hallucination)', 'এআই সম্ভাব্য শব্দ সাজায়, সবসময় সত্য যাচাই করে না — তাই কখনো ভুল তথ্য খুব নিশ্চিতভাবে বলে। জরুরি জিনিস বই, শিক্ষক বা নির্ভরযোগ্য সূত্রে মিলিয়ে নাও।', 'It strings likely words together and doesn’t always check facts — sometimes it states wrong things confidently. Check important things with books, teachers or trusted sources.'],
            ['⚖️', 'পক্ষপাত (বায়াস)', 'Bias', 'যে তথ্যে শেখে তাতে পক্ষপাত থাকলে এআই-ও সেটা শিখে ফেলে। সবাইকে সমান সম্মান দেখানো উত্তর চাও, সন্দেহ হলে প্রশ্ন করো।', 'If its training data is biased, so is the AI. Expect answers that respect everyone, and question what seems unfair.'],
            ['🔐', 'ব্যক্তিগত তথ্য দিও না', 'Don’t share private info', 'পাসওয়ার্ড, ঠিকানা, ফোন নম্বর, পরিবারের গোপন কথা — কোনো চ্যাটবটে লিখবে না।', 'Never type passwords, addresses, phone numbers or family secrets into any chatbot.'],
            ['📚', 'নকল নয়, বোঝার জন্য', 'For understanding, not copying', 'বাড়ির কাজ এআই দিয়ে লিখিয়ে জমা দিলে শেখা হয় না। বরং “এটা সহজ করে বোঝাও”, “আমার উত্তর ঠিক কিনা দেখো” — এভাবে ব্যবহার করো।', 'Getting AI to write your homework means you learn nothing. Ask it to explain simply or check your own answer instead.'],
            ['🧍', 'এআই মানুষ নয়', 'AI is not a person', 'এটা খুব ভালো লিখতে পারে, কিন্তু তোমার বন্ধু, বাবা-মা বা শিক্ষকের জায়গা নিতে পারে না। মন খারাপ হলে কাছের মানুষের সাথে কথা বলো।', 'It writes well, but it can’t replace friends, parents or teachers. When you feel down, talk to people you trust.'],
            ['🌱', 'ভালো কাজে এআই', 'AI for good', 'রোগ নির্ণয়, বন্যার পূর্বাভাস, ফসলের রোগ চেনা, দৃষ্টিহীনদের জন্য পড়ে শোনানো — এআই মানুষের সাহায্যে কাজে লাগে। তুমিও একদিন এমন কিছু বানাতে পারো!', 'Diagnosing disease, forecasting floods, spotting crop disease, reading aloud for blind people — AI can help people. You could build something like that one day!']];
          const grid = H('', 'aiCards'); L.forEach(([ic, b, e, db, de]) => { const c = U.el('button', { class: 'aiCard' }, `<b>${ic} ${U.esc(t(b, e))}</b><p>${U.esc(t(db, de))}</p>`); c.onclick = () => say(t(b, e) + '। ' + t(db, de)); grid.append(c); });
        }
      };
      let cleanup = null;
      function go(id) {
        if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
        cur = id; U.store.set('aiCh', id); frame = null; t0 = performance.now(); body.innerHTML = '';
        nav.querySelectorAll('.aiTab').forEach(b => b.classList.toggle('on', b.dataset.c === id));
        const on = nav.querySelector('.aiTab.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
        const r = C[id](); if (typeof r === 'function') cleanup = r;
        const i = CH.findIndex(c => c[0] === id); pn.innerHTML = '';
        if (i > 0) pn.append(U.btn('← ' + t(CH[i - 1][2], CH[i - 1][3]), () => { go(CH[i - 1][0]); root.scrollIntoView({ behavior: 'smooth' }); }));
        pn.append(U.el('span'));
        if (i < CH.length - 1) pn.append(U.btn(t(CH[i + 1][2], CH[i + 1][3]) + ' →', () => { go(CH[i + 1][0]); root.scrollIntoView({ behavior: 'smooth' }); }, 'pri'));
        else if (!U.store.get('aiDone', false)) { U.store.set('aiDone', true); U.win(t('এআই-এর পুরো যাত্রা শেষ! 🎓', 'You finished the whole AI journey! 🎓')); }
      }
      const loop = now => { if (!body.isConnected) return; const c0 = body.querySelector('canvas'); FS = c0 ? Math.min(1.5, Math.max(1, 600 / (c0.clientWidth || 600))) : 1; const g0 = c0 && c0.getContext('2d'); if (g0 && c0._v) c0._v.apply(g0, c0._d); if (frame) { try { frame((now - t0) / 1000); } catch (e) {} } if (g0) LB.flush(g0, c0._W, c0._H); raf = requestAnimationFrame(loop); };
      go(cur); raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); if (cleanup) try { cleanup(); } catch (e) {} };
    }
  });
})();
