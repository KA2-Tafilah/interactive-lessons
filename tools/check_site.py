#!/usr/bin/env python3
"""فحص تلقائي لموقع الدروس التفاعلية قبل النشر.

بيفحص كل صفحة HTML بالموقع:
  1. الروابط الداخلية (بين الدرس وتجاربه، وقائمة الصفحة الرئيسية) كلها لملفات موجودة.
  2. الأرقام المفصولة بفراغ (مثل «300 000») اللي بتنقلب بالعربي وبتظهر «000 300».
  3. كل صفحة فيها سطر عدّاد الزوار (track.js) وإعداد الموبايل (viewport) واسم المُعِد.
لو لقى مشكلة بيطبعها بالعربي وبيوقف بخطأ، فبيبيّن عالمستودع علامة ❌.
التشغيل محلياً:  python3 tools/check_site.py .
"""
import os, re, sys, urllib.parse

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
SITE = '/interactive-lessons/'
ARABIC = re.compile(r'[؀-ۿ]')
SPACED = re.compile(r'(?<![\d.,٫])\d{1,3}(?:[   ]\d{3})+(?![\d])')

def pages():
    for d, dirs, files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if not x.startswith('.') and x != 'tools']
        for f in files:
            if f.endswith('.html'):
                yield os.path.join(d, f)

def target(page, url):
    url = urllib.parse.unquote(url.split('#')[0].split('?')[0])
    if not url:
        return None
    if url.startswith(SITE):
        return os.path.join(ROOT, url[len(SITE):])
    if url.startswith('/'):
        return 'ABS:' + url
    return os.path.normpath(os.path.join(os.path.dirname(page), url))

problems = []
def bad(page, msg):
    problems.append((os.path.relpath(page, ROOT), msg))

count = 0
for p in sorted(pages()):
    count += 1
    s = open(p, encoding='utf-8').read()
    rel = os.path.relpath(p, ROOT)

    # 1) الروابط الداخلية
    for m in re.finditer(r'(?:href|src)\s*=\s*"([^"]*)"', s):
        u = m.group(1)
        if not u or u.startswith('#') or re.match(r'^[a-z]+:', u, re.I) or "'" in u or '+' in u:
            continue
        t = target(p, u)
        if t is None:
            continue
        if t.startswith('ABS:'):
            bad(p, 'رابط بيبدأ بـ / بس مش داخل /interactive-lessons/: ' + u)
        elif not os.path.exists(t):
            bad(p, 'رابط مكسور: ' + urllib.parse.unquote(u))

    # قائمة الدروس بالصفحة الرئيسية (DATA)
    if rel == 'index.html':
        for blk in re.finditer(r"path:'([^']+)',lessons:\[(.*?)\]\}\]", s, re.S):
            base = blk.group(1)
            for f in re.findall(r"\b[lf]:'([^']+)'", blk.group(2)):
                if not os.path.exists(os.path.join(ROOT, base, f)):
                    bad(p, 'ملف بقائمة الدروس مش موجود: ' + base + '/' + f)

    # 2) أرقام مفصولة بفراغ: بالنص الظاهر وبنصوص الجافاسكربت العربية
    body = re.sub(r'<style\b.*?</style>', ' ', s, flags=re.S)
    scripts = ' '.join(re.findall(r'<script\b[^>]*>(.*?)</script>', body, flags=re.S))
    text = re.sub(r'<script\b.*?</script>', ' ', body, flags=re.S)
    text = re.sub(r'<[^>]+>', '\n', text)
    found = set(SPACED.findall(text))
    for lit in re.findall(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"|`[^`]*`", scripts):
        if ARABIC.search(lit):
            lit = re.sub(r'<[^>]+>', '\n', lit)
            found |= set(SPACED.findall(lit))
    for n in sorted(found):
        bad(p, 'رقم مفصول بفراغ (بينقلب بالعربي): «%s» ← اكتبه بدون فراغ' % n)

    # 3) أساسيات كل صفحة
    if 'name="viewport"' not in s:
        bad(p, 'ناقص إعداد الموبايل (meta viewport)')
    if SITE + 'track.js' not in s:
        bad(p, 'ناقص سطر عدّاد الزوار track.js')
    if rel != 'index.html' and 'شادي الجرابعة' not in s:
        bad(p, 'ناقص اسم المُعِد بالفوتر')
    if not re.search(r'<html[^>]*dir="rtl"', s):
        bad(p, 'الصفحة مش من اليمين لليسار (dir="rtl")')

print('فحصت %d صفحة.' % count)
if problems:
    print('لقيت %d مشكلة:' % len(problems))
    for page, msg in problems:
        print('  ❌ %s\n     %s' % (page, msg))
        if os.environ.get('GITHUB_ACTIONS'):
            print('::error file=%s::%s' % (page, msg))
    sys.exit(1)
print('✅ كل إشي تمام: الروابط شغّالة، الأرقام سليمة، والعدّاد موجود بكل صفحة.')
