#!/usr/bin/env python3
"""CSS·JS를 고친 뒤 실행한다. 모든 HTML의 ?v= 값을 새로 바꿔 브라우저가 예전 파일을 쓰지 않게 한다."""
import glob, os, re, time

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
version = str(int(time.time()))
changed = 0
for path in glob.glob(os.path.join(root, "**", "*.html"), recursive=True):
    with open(path, encoding="utf-8") as f:
        html = f.read()
    new = re.sub(r'\?v=\d+"', '?v=' + version + '"', html)
    if new != html:
        with open(path, "w", encoding="utf-8") as f:
            f.write(new)
        changed += 1
print("v=" + version + " · " + str(changed) + " files")
