/*
 * ar-bn.js — হরকতসহ আরবি লেখা থেকে বাংলা হরফে উচ্চারণ (প্রতিবর্ণীকরণ)
 * নিয়ম: যবর = আ-কার, যের = ই-কার, পেশ = উ-কার, মদ্দ = দীর্ঘ স্বর, তাশদিদ = যুক্তবর্ণ,
 * সূর্য হরফের আগে “আল”-এর ল নীরব, বাক্যের মাঝে হামযাতুল ওয়াসল উচ্চারিত হয় না।
 * বাংলায় সব আরবি ধ্বনি হুবহু লেখা যায় না (ع, ح, ق, ض…), তাই আসল উচ্চারণ অডিও/শিক্ষকের কাছে শুনে নেওয়া জরুরি।
 * window.AR2BN(text) → বাংলা উচ্চারণ
 */
(function () {
  const F = 'َ', K = 'ِ', D = 'ُ', S = 'ْ', SH = 'ّ', TF = 'ً', TK = 'ٍ', TD = 'ٌ', DAG = 'ٰ';
  const C = { 'ب': 'ব', 'ت': 'ত', 'ث': 'ছ', 'ج': 'জ', 'ح': 'হ', 'خ': 'খ', 'د': 'দ', 'ذ': 'য', 'ر': 'র', 'ز': 'য', 'س': 'স', 'ش': 'শ', 'ص': 'স', 'ض': 'দ', 'ط': 'ত', 'ظ': 'য', 'غ': 'গ', 'ف': 'ফ', 'ق': 'ক', 'ك': 'ক', 'ل': 'ল', 'م': 'ম', 'ن': 'ন', 'ه': 'হ', 'ة': 'ত', 'و': 'ও', 'ي': 'য়' };
  const SUN = 'تثدذرزسشصضطظلن';
  const GUT = 'ءأإآؤئعا'; // স্বর বহনকারী (হামযা, আইন, আলিফ)
  const VS = { [F]: 'া', [K]: 'ি', [D]: 'ু' }, VI = { [F]: 'আ', [K]: 'ই', [D]: 'উ' }, VL = { [F]: 'া', [K]: 'ী', [D]: 'ূ' }, VIL = { [F]: 'আ', [K]: 'ঈ', [D]: 'ঊ' };
  const isL = c => /[ء-يٱ]/.test(c), isM = c => /[ً-ْٰ]/.test(c);
  const SPECIAL = [[/^اللَّه([ُِ َ]?)$/, m => 'আল্লাহ' + ({ 'ُ': 'ু', 'ِ': 'ি', 'َ': 'া' }[m[1]] || '')], [/^لِلَّهِ$/, () => 'লিল্লাহি'], [/^بِاللَّهِ$/, () => 'বিল্লাহি']];

  // একটা শব্দকে [অক্ষর, চিহ্ন] ইউনিটে ভাঙো
  function units(w) { const u = []; for (const ch of w) { if (isL(ch)) u.push({ c: ch, m: '' }); else if (isM(ch) && u.length) u[u.length - 1].m += ch; } u.forEach(x => { if (x.m.includes(SH)) x.m = SH + x.m.replace(SH, ''); }); return u; }

  function word(w, first, last) {
    for (const [re, f] of SPECIAL) { const m = w.match(re); if (m) { const r = f(m); return /^আল্লাহ/.test(r) && !first ? { s: r.slice(1), allah: true } : { s: r, art: null }; } }
    let u = units(w); if (!u.length) return { s: w, art: null };
    if (u.length > 3 && (u[0].c === 'ا') && u[1].c === 'ل' && u[1].m.includes(K) && u[2].c === 'ا' && !u[2].m) return { s: (first ? 'আলি' : 'লি') + core(u.slice(3)), art: first ? null : 'raw' };
    if (u.length > 2 && u[0].c === 'و' && u[0].m === F && 'عأإا'.includes(u[1].c) && !(u[1].c === 'ا' && !u[1].m)) return { s: 'ওয়া ' + core(u.slice(1)), art: null };
    let art = null; // "আল" নির্দেশক
    if ((u[0].c === 'ا' || u[0].c === 'ٱ') && u[1] && u[1].c === 'ل' && u.length > 2 && !/[َُِ]/.test(u[1].m.replace(SH, ''))) {
      const nx = u[2].c, sun = SUN.includes(nx) && u[2].m.includes(SH); art = sun ? 'sun' : 'moon'; u = u.slice(2); if (sun) u[0] = { c: u[0].c, m: u[0].m.replace(SH, '') };
      return { s: core(u), art, sunC: sun ? C[nx] : null };
    }
    let wasl = false; if ((u[0].c === 'ا' || u[0].c === 'ٱ') && !/[َُِ]/.test(u[0].m) && u[1]) { wasl = true; u = u.slice(1); }
    const s = core(u, wasl && first);
    return { s, art: null, wasl: wasl && !first };
  }

  function core(u, waslStart) {
    let out = '', pend = ''; // pend = আগের অক্ষরের ব্যঞ্জন (স্বর অপেক্ষায়)
    for (let i = 0; i < u.length; i++) {
      const { c, m } = u[i], nx = u[i + 1], sh = m.includes(SH), v = [F, K, D].find(x => m.includes(x)) || '', tan = [TF, TK, TD].find(x => m.includes(x)) || '', sk = m.includes(S), dag = m.includes(DAG);
      // মদ্দের অক্ষর: আগের স্বর লম্বা করো
      const prevV = i ? ([F, K, D].find(x => u[i - 1].m.includes(x)) || '') : '';
      if (c === 'ا' && !v && !tan && i) { if (prevV === F || u[i - 1].m.includes(DAG)) { out = out.replace(/া$/, '') + 'া'; continue; } if (u[i - 1].m.includes(TF) || prevV === D || !prevV) continue; }
      if (c === 'ى' && !v) { out = out.replace(/া$/, '') + 'া'; continue; }
      if (c === 'و' && !v && !sh && i && prevV === D && !sk) { out = out.replace(/ু$/, '') + 'ূ'; continue; }
      if (c === 'ي' && !v && !sh && i && prevV === K && !sk) { out = out.replace(/ি$/, '') + 'ী'; continue; }
      if (c === 'و' && !v && i && prevV === F && (sk || !nx || !m)) { out += 'ও'; continue; } // আও (ইয়াওম)
      if (c === 'ي' && !v && i && prevV === F && (sk || !nx || !m)) { out += 'ই'; continue; } // আই (বাইত)
      if (c === 'و' && !v && !tan && i === u.length - 1 && u[i - 1] && u[i - 1].c === 'و') continue;
      // স্বর বহনকারী অক্ষর (হামযা/আইন/আলিফ)
      if (GUT.includes(c) || (c === 'ا')) {
        if (sk) { if (i) out += '\''; continue; }
        const vv = v || (tan === TF ? F : tan === TK ? K : tan === TD ? D : '') || (c === 'إ' ? K : c === 'أ' || c === 'آ' ? F : '');
        if (!vv && !tan) { if (i) out += '\''; continue; }
        const long = nx && ((vv === F && (nx.c === 'ا' || nx.c === 'ى') && !nx.m) || (vv === K && nx.c === 'ي' && !/[َُِّ]/.test(nx.m)) || (vv === D && nx.c === 'و' && !/[َُِّ]/.test(nx.m)));
        if (c === 'آ') { out += (i ? '\'' : '') + 'আ'; continue; }
        out += (long ? VIL : VI)[vv || F] + (tan ? 'ন' : ''); if (long) i++; continue;
      }
      let b = C[c] || ''; if (c === 'ة' && !v && !tan) { out += 'হ'; continue; }
      if (c === 'و') b = v ? 'ও' : 'ও'; if (c === 'ي') b = (i === 0 || u[i - 1].m.includes(S) || !prevV) ? 'ই' : 'য়';
      let s = sh && (v || tan || i < u.length - 1) ? b + '্' + b : b;
      const tv = v || (tan === TF ? F : tan === TK ? K : tan === TD ? D : '');
      if (c === 'و' && tv) { s = (sh ? 'ও' : '') + (tv === F ? 'ওয়া' : tv === K ? 'ওয়ি' : 'উ') + (tan ? 'ন' : ''); out += s; continue; }
      if (c === 'ي' && sh && !v && !tan && i === u.length - 1) { out = out.replace(/ি$/, '') + 'ী'; continue; }
      if (c === 'ي' && sh && (v || tan)) s = 'ইয়্য' + (v ? VS[v] : '');
      else if (c === 'ي' && v) { const cl = i === 0 || !prevV || u[i - 1].m.includes(S); s = (sh ? 'ই' : '') + (cl ? (v === F ? 'ইয়া' : v === K ? 'ই' : 'ইউ') : (v === F ? 'য়া' : v === K ? 'য়ি' : 'য়ু')); }
      else if (c === 'و' && v) { }
      else if (dag) s += 'া';
      else if (v) s += VS[v];
      if (tan) s += (tan === TF ? 'া' : tan === TK ? 'ি' : 'ু') + 'ন';
      if (c === 'و' && !v && !tan) s = 'ও';
      out += s;
    }
    if (waslStart) out = 'ই' + out;
    return out;
  }

  function line(text) {
    return text.split(/(\s+|[.,،؛؟?!:«»()…\-—])/).reduce((acc, tok, idx, arr) => {
      if (!tok) return acc; if (!/[ء-ي]/.test(tok)) { acc.push(tok.replace('؟', '?').replace('،', ',').replace('؛', ';')); return acc; }
      const prevWord = [...acc].reverse().find(x => /\S/.test(x) && !/^\s+$/.test(x)), first = !prevWord || /[.?!:«,]$/.test(prevWord);
      const r = word(tok, first);
      if (r.allah || r.wasl) { let k = acc.length - 1; while (k >= 0 && /^\s+$/.test(acc[k])) k--; if (k >= 0 && /[\u0980-\u09ff]$/.test(acc[k])) { acc.length = k + 1; acc[k] = acc[k].replace(/ী$/, 'ি').replace(/ূ$/, 'ু') + r.s; return acc; } }
      if ((r.art || r.wasl) && !first) { // আগের শব্দের সাথে জুড়ে দাও
        let k = acc.length - 1; while (k >= 0 && /^\s+$/.test(acc[k])) k--;
        if (k >= 0 && /[ঀ-৿]$/.test(acc[k])) { if (r.art === 'raw') { acc.length = k + 1; acc[k] += r.s; return acc; } acc[k] = acc[k].replace(/ী$/, 'ি').replace(/ূ$/, 'ু') + (r.art === 'moon' ? 'ল' : r.art === 'sun' ? r.sunC : ''); acc.push(r.s); return acc; }
      }
      if (r.art) { acc.push((r.art === 'moon' ? 'আল-' : 'আ' + r.sunC) + r.s); return acc; }
      acc.push(r.s); return acc;
    }, []).join('').replace(/\s+/g, ' ').trim();
  }
  window.AR2BN = line;
})();
