/*
 * guard.js — অ্যাপের নিরাপত্তা-প্রহরী (সবার আগে লোড হয়)
 *  ১) ক্লিকজ্যাকিং ঠেকানো: অন্য কোনো সাইট অ্যাপটাকে লুকানো ফ্রেমে ভরলে অ্যাপ নিজেকে বের করে আনে / লুকিয়ে ফেলে।
 *  ২) window.opener ছিন্ন করা — কোনো লিংক থেকে খোলা হলে আগের পাতা এই পাতাকে নিয়ন্ত্রণ করতে পারে না।
 *  ৩) ডিভাইসে জমা ডেটা (localStorage) যাচাই: নষ্ট JSON, অস্বাভাবিক বড় ডেটা বা "__proto__"-এর মতো বিপজ্জনক চাবি
 *     (prototype pollution) পেলে সেটা সরিয়ে দেয়, যাতে কেউ ডেটা বদলে অ্যাপ ভাঙতে বা কোড চালাতে না পারে।
 *  ৪) অন্য ট্যাব থেকে ডেটা বদলালেও একই যাচাই।
 * আসল সুরক্ষার বড় অংশ index.html-এর Content-Security-Policy: শুধু অ্যাপের নিজের স্ক্রিপ্ট চলে, eval নিষেধ,
 * প্লাগইন/অবজেক্ট নিষেধ, ফর্ম জমা নিষেধ, আর শুধু তালিকাভুক্ত সার্ভারে সংযোগ।
 */
(function () {
  'use strict';
  // ১) ফ্রেমে ভরা হলে
  if (window.top !== window.self) {
    try { window.top.location.replace(window.self.location.href); }
    catch (e) { document.documentElement.style.display = 'none'; }
  }
  // ২)
  try { if (window.opener) window.opener = null; } catch (e) {}

  // ৩) জমা ডেটা যাচাই
  const PLAIN = new Set(['hsk_ver', 'hsk_live', 'hsk_liveUrl', 'hsk_mt', 'glab_live', 'glab_liveUrl', 'glab_mt', 'hsk_stickyHide', 'glab_stickyHide']);
  const PFX = /^(hsk_|glab_)/;
  // যেগুলো তালিকা (array) হওয়ার কথা — অন্য আকারের হলে অ্যাপ ভাঙতে পারে, তাই সরানো হয়
  const ARR = new Set(['glab_fav', 'glab_recent', 'glab_notes', 'glab_hours', 'hsk_myWords', 'hsk_hours', 'hsk_sticky', 'glab_sticky']);
  const BAD = new Set(['__proto__', 'constructor', 'prototype']);
  const MAX = 4e6; // একটা চাবিতে সর্বোচ্চ ~৪ MB
  function cleanObj(o, depth) {
    if (!o || typeof o !== 'object' || depth > 6) return false;
    let dirty = false;
    for (const k of Object.keys(o)) {
      if (BAD.has(k)) { delete o[k]; dirty = true; continue; }
      if (o[k] && typeof o[k] === 'object' && cleanObj(o[k], depth + 1)) dirty = true;
    }
    return dirty;
  }
  function check(k) {
    if (!k || !PFX.test(k)) return;
    let v; try { v = localStorage.getItem(k); } catch (e) { return; }
    if (v == null) return;
    if (v.length > MAX) { try { localStorage.removeItem(k); } catch (e) {} return; }
    if (PLAIN.has(k)) {
      if (/_liveUrl$/.test(k) && !/^ws:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(v)) try { localStorage.removeItem(k); } catch (e) {}
      if (v.length > 200) try { localStorage.removeItem(k); } catch (e) {}
      return;
    }
    let o; try { o = JSON.parse(v); } catch (e) {
      // পুরোনো সাধারণ-লেখা মান হলে রেখে দাও, কিন্তু HTML/স্ক্রিপ্টের মতো দেখালে সরাও
      if (/[<>]/.test(v)) try { localStorage.removeItem(k); } catch (x) {}
      return;
    }
    if (ARR.has(k) && !Array.isArray(o)) { try { localStorage.removeItem(k); } catch (e) {} return; }
    if (o && typeof o === 'object' && cleanObj(o, 0)) try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {}
  }
  try { for (let i = localStorage.length - 1; i >= 0; i--) check(localStorage.key(i)); } catch (e) {}
  addEventListener('storage', e => check(e.key));
})();
