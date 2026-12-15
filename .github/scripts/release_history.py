#!/usr/bin/env python3
"""সব ভার্সনের রিলিজ-ইতিহাস ঠিক রাখা (GitHub Actions থেকে চলে)।

- CHANGELOG.md-এর প্রতিটা ভার্সন (## vX.Y.Z — তারিখ) GitHub Release হিসেবে থাকবে, কী বদলেছে সেই নোটসহ।
- যে ভার্সনের ট্যাগ নেই, version.json-এ সেই ভার্সন প্রথম যে কমিটে এসেছিল সেখানে ট্যাগ বসানো হয়।
- রিলিজগুলো পুরোনো → নতুন ক্রমে বানানো হয়, তাই GitHub-এ সবসময় সবচেয়ে নতুনটা ওপরে থাকে, আর সেটাই "Latest"।
- আগের রিলিজের ফাইল (zip, offline.html) নামিয়ে রেখে আবার জুড়ে দেওয়া হয় — কিছু হারায় না।
- সব ঠিক থাকলে কিছুই বদলায় না।
"""
import json, os, re, subprocess, sys, time, pathlib

REPO = os.environ['GITHUB_REPOSITORY']
NAME = REPO.split('/')[1]

def sh(*a, check=True, capture=True):
    r = subprocess.run(a, capture_output=capture, text=True)
    if check and r.returncode:
        print('ব্যর্থ:', ' '.join(a), '\n', (r.stderr or '')[-1500:], file=sys.stderr)
        raise subprocess.CalledProcessError(r.returncode, a)
    return r.stdout.strip() if capture else ''

def push_tag(tag, sha):
    """ট্যাগ পুশ। GitHub-এর টোকেন workflow-ফাইল বানানো কমিটে ট্যাগ বসাতে দেয় না —
    তাই না হলে পরের এমন কমিট বাছা হয় যেটা .github/workflows ছোঁয় না (শুধু-নোট ভার্সনের জন্য এতে সমস্যা নেই)।"""
    cands = [sha] + [c for c in sh('git', 'log', '--reverse', '--format=%H', 'origin/main').split()
                     if '.github/workflows' not in sh('git', 'diff-tree', '--no-commit-id', '--name-only', '-r', '--root', c)][:5]
    for c in cands:
        sh('git', 'tag', '-f', tag, c)
        if subprocess.run(['git', 'push', '-f', 'origin', f'refs/tags/{tag}'], capture_output=True, text=True).returncode == 0:
            return c
    raise SystemExit(f'ট্যাগ {tag} পুশ করা গেল না')

def vkey(v):
    return tuple(int(x) for x in v.split('.'))

# সবসময় main-এর সর্বশেষ CHANGELOG আর ট্যাগ দেখো (রিলিজ-ওয়ার্কফ্লো আগে চলে থাকলে তার নতুন ভার্সনও যেন থাকে)
sh('git', 'fetch', '--force', 'origin', '+refs/heads/main:refs/remotes/origin/main')
sh('git', 'fetch', '--tags', '--force', 'origin')
log = sh('git', 'show', 'origin/main:CHANGELOG.md')
secs = re.split(r'^## v', log, flags=re.M)[1:]
vers = {}
for s in secs:
    head, _, body = s.partition('\n')
    m = re.match(r'([0-9]+\.[0-9]+\.[0-9]+)\s*[—-]\s*(\S+)?', head)
    if not m:
        continue
    v, date = m.group(1), (m.group(2) or '')
    items = [l[2:].strip() for l in body.splitlines() if l.startswith('- ')]
    vers[v] = (date, items)
order = sorted(vers, key=vkey)
if not order:
    sys.exit('CHANGELOG-এ কোনো ভার্সন পাওয়া যায়নি')

rels = json.loads(sh('gh', 'api', '--paginate', f'repos/{REPO}/releases?per_page=100') or '[]')
_tags = set(sh('git', 'tag').split())
def findable(v):
    if f'v{v}' in _tags:
        return True
    for pat in (f'"version": "{v}"', f'"version":"{v}"'):
        if sh('git', 'log', '--format=%H', '-S', pat, 'origin/main', '--', 'version.json', check=False):
            return True
    return bool(sh('git', 'log', '--format=%H', '--grep', f'রিলিজ v{v}', 'origin/main', check=False))
# রিপোজিটরি তৈরির আগের ভার্সন: আলাদা কোড বা ট্যাগ নেই (GitHub-এর টোকেন পুরোনো কমিটে ট্যাগ বসাতে দেয় না) —
# তাই এদের নোট প্রথম আসল রিলিজের নোটে “এর আগের ভার্সন” অংশে রাখা হয়, আলাদা রিলিজ নয়।
early = [v for v in order if not findable(v)]
order = [v for v in order if v not in early]
EARLY_MARK = '### এর আগের ভার্সন (রিপোজিটরি তৈরির আগে)'
def early_block():
    out = ['', EARLY_MARK, 'ℹ️ এগুলোর কোড আলাদা করে সংরক্ষিত নেই (GitHub-এ তোলার আগের কাজ), তাই শুধু কী বদলেছিল সেই নোট। · These versions predate the repository; only their change notes are kept.']
    for v in sorted(early, key=vkey, reverse=True):
        d, it = vers[v]
        out += ['', f'**v{v}** — {d}'] + [f'- {i}' for i in it]
    return out
have = {r['tag_name'][1:]: r for r in rels if r['tag_name'].startswith('v')}
tags = set(sh('git', 'tag').split())
by_created = [r['tag_name'][1:] for r in sorted(rels, key=lambda r: r['created_at'])]
wanted = [v for v in order]
in_order = [v for v in by_created if v in vers] == [v for v in wanted if v in have]
missing = [v for v in wanted if v not in have]
def nice(v):
    """রিলিজের শিরোনাম ও নোট (তারিখ + কী বদলেছে)"""
    date, items = vers[v]
    main = ([i for i in items if re.match(r'^(feat|নতুন)', i)] or items)[-1:]  # একাধিক নোট থাকলে মূল (প্রথম) নতুন ফিচারটা শিরোনামে
    tn = re.sub(r'^(feat|fix|docs|chore|নতুন|ঠিক)(\([^)]*\))?:\s*', '', main[0]) if main else ''
    title = f'v{v}' + (f' — {tn[:70]}' + ('…' if len(tn) > 70 else '') if tn else '')
    notes = [f'**তারিখ · Date:** {date}', '', '### কী বদলেছে · What changed'] + ([f'- {i}' for i in items] or ['- (নোট নেই)'])
    notes += ['', f'📜 সব ভার্সনের পুরো তালিকা: [CHANGELOG.md](https://github.com/{REPO}/blob/main/CHANGELOG.md)']
    return title, notes

first = order[0]
if not missing and in_order:
    # শুধু "vX" নামের পুরোনো রিলিজের শিরোনাম-নোট সুন্দর করো (মোছা/নতুন বানানো ছাড়াই, ফাইল থাকে)
    for v in order:
        r = have.get(v)
        if r and (r.get('name') or '').strip() in ('', f'v{v}'):
            title, notes = nice(v)
            if v == first and early:
                notes += early_block()
            pathlib.Path('n.md').write_text('\n'.join(notes) + '\n', encoding='utf-8')
            sh('gh', 'release', 'edit', f'v{v}', '-R', REPO, '--title', title, '--notes-file', 'n.md')
            have[v]['body'] = '\n'.join(notes)
            print('সুন্দর করা হলো:', title)
    if early and EARLY_MARK not in (have[first].get('body') or ''):
        body = (have[first].get('body') or '').rstrip('\n').split('\n') + early_block()
        pathlib.Path('n.md').write_text('\n'.join(body) + '\n', encoding='utf-8')
        sh('gh', 'release', 'edit', f'v{first}', '-R', REPO, '--notes-file', 'n.md')
        print(f'v{first}-এর নোটে আগের ভার্সন যোগ:', early)
    else:
        print('সব ভার্সনের রিলিজ আছে, ক্রমও ঠিক — কিছু করার নেই।')
    sys.exit(0)
print('রিলিজ নেই:', missing, '| ক্রম ঠিক:', in_order)

# ১) যেসব ভার্সনের ট্যাগ নেই, সেগুলোর কমিট খুঁজে ট্যাগ বসাও
root = sh('git', 'rev-list', '--max-parents=0', 'origin/main').split()[-1]
prerepo = set()
# আগে থেকে root কমিটে থাকা ট্যাগ, যার version.json-এ ঐ ভার্সন নেই — সেগুলোও শুধু-নোট
for v in wanted:
    if f'v{v}' in tags:
        if not sh('git', 'log', '--format=%H', '-S', f'"version": "{v}"', 'origin/main', '--', 'version.json', check=False):
            prerepo.add(v)
        continue
    sha = ''
    for pat in (f'"version": "{v}"', f'"version":"{v}"'):
        out = sh('git', 'log', '--format=%H', '--reverse', '-S', pat, 'origin/main', '--', 'version.json', check=False)
        if out:
            sha = out.split()[0]; break
    if not sha:
        out = sh('git', 'log', '--format=%H', '--grep', f'রিলিজ v{v}', 'origin/main', check=False)
        sha = out.split()[0] if out else ''
    if not sha:
        sha = root; prerepo.add(v)   # রিপোজিটরি তৈরির আগের ভার্সন — কোড আলাদা সংরক্ষিত নেই, শুধু নোট
    sha = push_tag(f'v{v}', sha)
    tags.add(f'v{v}')
    print(f'ট্যাগ v{v} → {sha[:7]}')

# ২) পুরোনো রিলিজের ফাইল নামিয়ে রাখো (কিছু ব্যর্থ হলে এখানেই থামো — কিছু মোছা হবে না)
keep = pathlib.Path('rel-assets'); keep.mkdir(exist_ok=True)
for v, r in have.items():
    if r.get('assets'):
        d = keep / v; d.mkdir(exist_ok=True)
        sh('gh', 'release', 'download', f'v{v}', '-R', REPO, '-D', str(d), '--clobber')

# ৩) পুরোনো রিলিজ মুছে (ট্যাগ থাকে) পুরোনো → নতুন ক্রমে আবার বানাও
for v in have:
    sh('gh', 'release', 'delete', f'v{v}', '-R', REPO, '-y')
latest = wanted[-1]
for v in wanted:
    date, items = vers[v]
    title_note = re.sub(r'^(feat|fix|docs|chore|নতুন|ঠিক)(\([^)]*\))?:\s*', '', items[0]) if items else ''
    title = f'v{v}' + (f' — {title_note[:70]}' + ('…' if len(title_note) > 70 else '') if title_note else '')
    notes = [f'**তারিখ · Date:** {date}', '', '### কী বদলেছে · What changed']
    notes += [f'- {i}' for i in items] or ['- (নোট নেই)']
    notes += ['', f'📜 সব ভার্সনের পুরো তালিকা: [CHANGELOG.md](https://github.com/{REPO}/blob/main/CHANGELOG.md)']
    pathlib.Path('n.md').write_text('\n'.join(notes) + '\n', encoding='utf-8')
    if v == first and early:
        notes += early_block()
        pathlib.Path('n.md').write_text('\n'.join(notes) + '\n', encoding='utf-8')
    if v in prerepo:
        notes += ['', f'ℹ️ এই ভার্সনটা GitHub রিপোজিটরি তৈরির আগের; এর কোড আলাদা করে সংরক্ষিত নেই, তাই শুধু পরিবর্তনের নোট রাখা হলো। সংরক্ষিত প্রথম কোড: পরের ভার্সনগুলোতে।',
                  'ℹ️ This version predates the GitHub repository; its code was not stored separately, so only the change notes are kept.']
        pathlib.Path('n.md').write_text('\n'.join(notes) + '\n', encoding='utf-8')
    files = sorted(str(p) for p in (keep / v).glob('*')) if (keep / v).exists() else []
    if not files and v not in prerepo:
        z = f'{NAME}-v{v}.zip'
        sh('git', 'archive', '--format=zip', f'--prefix={NAME}/', '-o', z, f'v{v}')
        files = [z]
    sh('gh', 'release', 'create', f'v{v}', *files, '-R', REPO, '--title', title, '--notes-file', 'n.md', '--verify-tag',
       '--latest=true' if v == latest else '--latest=false')
    print('রিলিজ:', title)
    time.sleep(2)  # তৈরির সময় আলাদা থাকুক, যাতে ক্রম ঠিক থাকে
print('শেষ — সবচেয়ে নতুন (Latest):', latest)
