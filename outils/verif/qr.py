"""Relit les QR codes de l'app avec OpenCV (lecteur indépendant). Usage : pip install opencv-python-headless ; python3 outils/verif/qr.py"""
import json, os, subprocess, sys
import cv2, numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
JS = r"""
const fs=require('fs'),vm=require('vm'),x=vm.createContext({});vm.runInContext(fs.readFileSync('js/5-engine-qr.js','utf8')+';this.Q=Qr',x);
const A='0123456789ABCDEFGHJKMNPQRSTVWXYZ',r=n=>Array.from({length:n},()=>A[Math.floor(Math.random()*32)]).join(''),out=[];
for(let i=0;i<150;i++)out.push('https://mr-dittko.github.io/TikiMaths/#t='+[r(4),r(4),r(4)].join('-'));
for(let n=5;n<=106;n+=3)out.push(r(n));
console.log(JSON.stringify(out.map(t=>[t,x.Q.make(t)])));
"""
data = json.loads(subprocess.run(['node', '-e', JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
det, bad, seen = cv2.QRCodeDetector(), [], {}
for text, q in data:
    img = np.pad(255 - 255 * np.array(q, np.uint8), 4, constant_values=255).repeat(8, 0).repeat(8, 1)
    got = det.detectAndDecode(img)[0]
    seen[len(q)] = seen.get(len(q), 0) + 1
    if got != text: bad.append((len(q), text, got))
print(len(data), 'QR codes, tailles', seen, ':', len(bad), 'non lus', bad[:3])
sys.exit(bool(bad))
