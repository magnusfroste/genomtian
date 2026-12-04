#!/usr/bin/env python3
"""Bygger ljud/lines.js + mp3 för alla repliker appen faktiskt säger.

  python3 gen_ljud.py

Läser data.js via node (så att det är appens egen tabell som röstas), skriver
rader.json, kör fixa_ljud.py (Shipholms speak, röst omni) och skriver lines.js.
"""
import json
import os
import subprocess
import sys

HAR = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HAR, "public")
FIXA = "/opt/data/projects/skolappar-tools/rost/fixa_ljud.py"

kod = """
const fs=require('fs');
const w={};
new Function('window', fs.readFileSync('public/data.js','utf8'))(w);
const G=w.GT;
const ut=[];
Object.keys(G.fraser).forEach(k=>ut.push(G.fraser[k]));
G.uppgifter.forEach(u=>ut.push(u.forklaring));
console.log(JSON.stringify(ut));
"""
rader = json.loads(subprocess.check_output(["node", "-e", kod], cwd=HAR).decode())
print("repliker:", len(rader))

json_path = os.path.join(HAR, "rader.json")
with open(json_path, "w", encoding="utf-8") as f:
    json.dump({r: "r%02d" % (i + 1) for i, r in enumerate(rader)}, f, ensure_ascii=False, indent=1)

subprocess.run([sys.executable, FIXA, json_path, os.path.join(PUB, "ljud")], check=True)

with open(json_path, encoding="utf-8") as f:
    karta = json.load(f)

with open(os.path.join(PUB, "ljud", "lines.js"), "w", encoding="utf-8") as f:
    f.write("window.__ROST = ")
    json.dump(karta, f, ensure_ascii=False, indent=1)
    f.write(";\n")
print("lines.js:", len(karta), "nycklar")
