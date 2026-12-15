/*
 * i18n-auto.js — ইংরেজি মোডে কোথাও যেন বাংলা লেখা থেকে না যায়।
 *  টুলগুলো নিজেরাই U.t(বাংলা, English) দিয়ে দুই ভাষা দেখায়; যেখানে কোনো লেখার ইংরেজি জোড়া নেই,
 *  সেখানে এই ফাইল js/i18n-tr.js-এর অভিধান (LAB_TR) থেকে ইংরেজি বসিয়ে দেয় —
 *   • পাতার লেখা (নতুন যোগ হওয়া বা বদলানো লেখাও, MutationObserver দিয়ে)
 *   • placeholder, title, aria-label
 *   • ক্যানভাসে আঁকা লেখা (fillText/strokeText/measureText)
 *  সংখ্যা আলাদা ধরা হয়: "দূরত্ব s = 12 মি" → অভিধানের "দূরত্ব s = {n} মি" → "distance s = 12 m"।
 *  বাংলা মোডে এই ফাইল কিছুই করে না। ইচ্ছে করে বাংলা রাখা লেখা (যেমন বাংলা ব্যাকরণের উদাহরণ শব্দ)
 *  অভিধানে নেই, বা lang="bn" বা .bnKeep দিয়ে চিহ্নিত — সেগুলো বদলায় না।
 */
(function () {
  let lang = 'bn'; try { lang = JSON.parse(localStorage.getItem('glab_lang') || '"bn"'); } catch (e) {}
  if (lang !== 'en') return;
  const D = window.LAB_TR || {}, BN = /[ঀ-৿]/, NUM = /[0-9০-৯]+(?:[.,][0-9০-৯]+)*/g;
  const asc = s => s.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  // একক ও ছোট শব্দ: পুরো লেখাটা শুধু সংখ্যা আর এককে গড়া হলে এগুলো দিয়েই বদলায়
  const UNITS = [['কিমি/ঘণ্টা', 'km/h'], ['কিমি/ঘ', 'km/h'], ['মি/সে²', 'm/s²'], ['মি/সে', 'm/s'], ['বর্গসেমি', 'cm²'], ['বর্গমি', 'm²'], ['ঘনসেমি', 'cm³'], ['ঘনমি', 'm³'], ['কিমি', 'km'], ['সেমি', 'cm'], ['মিমি', 'mm'], ['মিলি', 'mL'], ['কেজি', 'kg'], ['গ্রাম', 'g'], ['লিটার', 'L'], ['ঘণ্টা', 'h'], ['মিনিট', 'min'], ['সেকেন্ড', 's'], ['টাকা', 'Tk'], ['বছর', 'years'], ['দিন', 'days'], ['মি', 'm'], ['সে', 's'], ['টি', ''], ['টা', ''], ['জন', ''], ['ডিগ্রি', '°'], ['শতাংশ', '%']];
  const cache = new Map();
  function units(c) { let u = asc(c); for (const [b, en] of UNITS) u = u.split(b).join(en); return BN.test(u) ? null : u.replace(/(\d)(?=[a-zA-Z°%])/g, '$1 ').replace(/\s+/g, ' ').trim(); }
  // "বাবল সর্ট লাগত 17 বদল।" → "বাবল সর্ট লাগত" + 17 + "বদল।" — প্রতিটা বাংলা টুকরো অভিধানে থাকলে জোড়া দাও
  function pieces(c) {
    const parts = c.split(/([0-9০-৯]+(?:[.,][0-9০-৯]+)*)/); if (parts.length < 2) return null;
    let out = '';
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (i % 2) { out += asc(p); continue; }
      if (!BN.test(p)) { out += p; continue; }
      const a = p.match(/^\s*/)[0], z = p.match(/\s*$/)[0], k = p.trim(); let e = D[k];
      if (e == null && i > 0) { e = D['{n}' + k] ?? D['{n} ' + k]; if (e != null) e = e.replace(/^\{n\}\s?/, ''); }
      if (e == null) e = units(k); if (e == null || /\{n\}/.test(e)) return null;
      out += a + e + z;
    }
    return out.replace(/\s+/g, ' ');
  }
  function tr(s) {
    if (!s || !BN.test(s)) return null;
    if (cache.has(s)) return cache.get(s);
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim().replace(/\s+/g, ' '), nums = [];
    const key = core.replace(NUM, m => { nums.push(asc(m)); return '{n}'; });
    let e = D[key];
    if (e == null) { // পুরো লেখাটা কি শুধু সংখ্যা + একক? নইলে সংখ্যার দুই পাশের টুকরো আলাদা করে খোঁজো
      const r0 = units(core) ?? pieces(core);
      const r = r0 == null ? null : lead + r0 + trail; cache.set(s, r); return r;
    }
    let k = 0; e = e.replace(/\{n\}/g, () => (nums[k++] != null ? nums[k - 1] : ''));
    const r = lead + e + trail; if (cache.size > 20000) cache.clear(); cache.set(s, r); return r;
  }
  window.LAB_TR_FN = tr;
  const keep = el => el && el.closest && el.closest('script,style,textarea,[lang=bn],[lang=ar],.bnKeep,[contenteditable=true],.stNote');
  function doText(n) { if (keep(n.parentElement)) return; const v = n.nodeValue, t = tr(v); if (t != null && t !== v) n.nodeValue = t; }
  const ATTR = ['placeholder', 'title', 'aria-label', 'alt'];
  const keepA = el => el.closest('script,style,[lang=bn],[lang=ar],.bnKeep');
  function doEl(el) { if (keepA(el)) return; for (const a of ATTR) { const v = el.getAttribute(a); if (v && BN.test(v)) { const t = tr(v); if (t != null && t !== v) el.setAttribute(a, t); } } }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doEl(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT); let n;
    while ((n = w.nextNode())) n.nodeType === 3 ? doText(n) : doEl(n);
  }
  const mo = new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') doText(m.target); else if (m.type === 'attributes') doEl(m.target); else m.addedNodes.forEach(walk); } });
  const start = () => { walk(document.documentElement); mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  // ক্যানভাসে আঁকা লেখা
  const P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (P) ['fillText', 'strokeText', 'measureText'].forEach(f => { const o = P[f]; P[f] = function (s, ...a) { if (typeof s === 'string' && BN.test(s)) { const t = tr(s); if (t != null) s = t; } return o.call(this, s, ...a); }; });
  // SVG-র ভেতরের লেখাও MutationObserver ধরে; document.title-ও
  const tt = tr(document.title); if (tt) document.title = tt;
})();
