// Capacitor অ্যাপের জন্য www/ ফোল্ডার বানায় (ওয়েবসাইটের ফাইলগুলো কপি করে)।
// চালানো: node scripts/build-www.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'www');
const KEEP = ['index.html', 'privacy.html', 'ocr.html', 'runner.html', 'audio', 'SECURITY.md', 'manifest.webmanifest', 'favicon.png', 'version.json', 'sw.js', 'icons', 'css', 'js', 'tools', 'data'];
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
for (const k of KEEP) { const src = path.join(root, k); if (fs.existsSync(src)) fs.cpSync(src, path.join(out, k), { recursive: true }); }
console.log('www/ তৈরি হয়েছে:', fs.readdirSync(out).join(', '));
