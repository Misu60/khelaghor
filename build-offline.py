#!/usr/bin/env python3
"""এক-ফাইলের অফলাইন ভার্সন বানায়।

ফোনে zip খুলে index.html চাপলে ব্রাউজার শুধু ওই একটা ফাইল পড়তে পারে —
পাশের css/, js/ ফোল্ডার নয় — তাই শুধু সাদা-কালো লেখা দেখা যায়।
এই স্ক্রিপ্ট সব CSS আর JavaScript index.html-এর ভেতরেই ভরে একটা ফাইল বানায়,
যেটা যেকোনো জায়গা থেকে সরাসরি খুললে পুরোপুরি চলে।

চালানো:  python3 build-offline.py      →  <ফোল্ডারের-নাম>-offline.html
"""
import os, re, sys

root = os.path.dirname(os.path.abspath(__file__))
name = os.path.basename(root)
html = open(os.path.join(root, 'index.html'), encoding='utf-8').read()

def local(path):
    path = path.split('?')[0].split('#')[0]
    full = os.path.normpath(os.path.join(root, path))
    if not full.startswith(root) or not os.path.isfile(full):
        sys.exit('ফাইল পাওয়া যায়নি: ' + path)
    return open(full, encoding='utf-8').read()

def css(m):
    if re.match(r'(https?:)?//', m.group(1)):
        return m.group(0)
    return '<style>\n' + local(m.group(1)) + '\n</style>'

def js(m):
    if re.match(r'(https?:)?//', m.group(1)):
        return m.group(0)
    code = local(m.group(1)).replace('</script', '<\\/script')
    return '<script>/* ' + m.group(1).split('?')[0] + ' */\n' + code + '\n</script>'

# অনলাইন সংস্করণের CSP শুধু আলাদা ফাইলের স্ক্রিপ্ট চালাতে দেয়; এক-ফাইলে সব স্ক্রিপ্ট ভেতরে, তাই এখানে CSP-টা বাদ
html = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', html)
out = re.sub(r'<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>', css, html)
out = re.sub(r'<script[^>]*src="([^"]+)"[^>]*>\s*</script>', js, out)
left = re.findall(r'(?:src|href)="(?!https?:|data:|#|mailto:)([^"]+\.(?:js|css))', out)
if left:
    sys.exit('ভেতরে ভরা যায়নি: ' + ', '.join(left))
dst = os.path.join(root, name + '-offline.html')
open(dst, 'w', encoding='utf-8').write(out)
print('তৈরি হয়েছে:', os.path.basename(dst), f'({len(out.encode()) // 1024} KB)')
