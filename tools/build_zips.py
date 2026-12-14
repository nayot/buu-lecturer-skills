#!/usr/bin/env python3
"""Build one zip per skill in dist/ for Gemini Enterprise's "Upload skill".

Each zip holds a single folder named after the skill with SKILL.md inside
(e.g. buu-tqf/SKILL.md), as Gemini requires. Tests are left out. The build
also checks the SKILL.md front matter against Gemini's rules and stops on an
error. Run from anywhere: python3 tools/build_zips.py
"""
import os
import re
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILLS = os.path.join(ROOT, 'skills')
DIST = os.path.join(ROOT, 'dist')
SKIP_DIRS = {'test', '__pycache__'}
STAMP = (2026, 1, 1, 0, 0, 0)  # fixed time so unchanged skills give identical zips
NAME_RE = re.compile(r'^[a-z0-9]+(-[a-z0-9]+)*$')


def check(name, text):
    errors = []
    m = re.match(r'---\n(.*?)\n---\n', text, re.S)
    if not m:
        return ['SKILL.md must start with a --- front matter block']
    fm = m.group(1)
    keys = re.findall(r'^([A-Za-z_-]+):', fm, re.M)
    for k in keys:
        if k not in ('name', 'description', 'license', 'metadata', 'allowed-tools', 'compatibility'):
            errors.append('unknown top-level front matter key: ' + k)
    n = re.search(r'^name: (.*)$', fm, re.M)
    d = re.search(r'^description: (.*)$', fm, re.M)
    if not n or n.group(1).strip() != name:
        errors.append('name must equal the folder name ' + name)
    if not NAME_RE.match(name) or len(name) > 64:
        errors.append('name: 1-64 of a-z, 0-9 and single hyphens')
    if not d or not d.group(1).strip():
        errors.append('description is missing')
    elif len(d.group(1).encode('utf-8')) > 1024:
        errors.append('description is %d bytes; keep it at most 1024' % len(d.group(1).encode('utf-8')))
    return errors


def files_of(skill_dir):
    out = []
    for path, dirs, files in os.walk(skill_dir):
        dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS and not x.startswith('.'))
        for f in sorted(files):
            if not f.startswith('.'):
                out.append(os.path.join(path, f))
    return out


def main():
    os.makedirs(DIST, exist_ok=True)
    for old in os.listdir(DIST):  # zips of removed skills
        if old.endswith('.zip') and not os.path.isdir(os.path.join(SKILLS, old[:-4])):
            os.remove(os.path.join(DIST, old))
    failed = False
    for name in sorted(os.listdir(SKILLS)):
        skill_dir = os.path.join(SKILLS, name)
        if not os.path.isdir(skill_dir):
            continue
        with open(os.path.join(skill_dir, 'SKILL.md'), encoding='utf-8') as fh:
            errors = check(name, fh.read())
        files = files_of(skill_dir)
        if len(files) > 100:
            errors.append('more than 100 files')
        if errors:
            failed = True
            print(name + ': ' + '; '.join(errors))
            continue
        target = os.path.join(DIST, name + '.zip')
        with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as z:
            for f in files:
                arc = name + '/' + os.path.relpath(f, skill_dir).replace(os.sep, '/')
                info = zipfile.ZipInfo(arc, STAMP)
                info.compress_type = zipfile.ZIP_DEFLATED
                info.external_attr = 0o644 << 16
                with open(f, 'rb') as fh:
                    z.writestr(info, fh.read())
        size = os.path.getsize(target)
        if size > 500 * 1024:
            failed = True
            print(name + ': zip is %d KB; Gemini Team accepts at most 500 KB' % (size // 1024))
        print('%s.zip  %d files  %d KB' % (name, len(files), size // 1024 + 1))
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
