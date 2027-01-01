#!/usr/bin/env python3
"""Personnage sur fond magenta -> 4 images WebP transparentes, au même cadrage 2:3 (tailles relatives gardées).
Usage : python3 outils/detourer.py <lettre> <stade1> <stade2> <stade3> <stade4>   (demande Pillow et numpy)"""
import sys, numpy as np
from PIL import Image, ImageFilter

HAUT = 780   # hauteur finale : 260 px à l'écran, x3 pour les écrans fins

def detoure(chemin):
    c = np.asarray(Image.open(chemin).convert('RGB')).astype(float)
    m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]               # « à quel point c'est magenta »
    a = np.clip((200 - m) / 140, 0, 1)
    franc = Image.fromarray(((m > 190) * 255).astype(np.uint8))      # le vrai fond ; on ne touche qu'à lui et à son bord (12 px) : les violets du dessin restent
    a[np.asarray(franc.filter(ImageFilter.MaxFilter(25))) == 0] = 1
    fond = Image.fromarray(((a < 0.5) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))
    bord = np.asarray(fond) > 0                                     # à 3 px du fond : on retire le reflet magenta
    reflet = np.where(bord, np.clip(m, 0, None), 0)
    c[..., 0] -= reflet
    c[..., 2] -= reflet
    alpha = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3))
    im = Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)).convert('RGBA')
    im.putalpha(alpha)
    return im

lettre, fichiers = sys.argv[1], sys.argv[2:6]
images = [detoure(f) for f in fichiers]
boites = [i.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox() for i in images]
g, h, d, b = (min(x[0] for x in boites), min(x[1] for x in boites), max(x[2] for x in boites), max(x[3] for x in boites))
haut = b - h + 16
haut = max(haut, int((d - g + 16) * 1.5))
larg = round(haut / 1.5)
cx = (g + d) // 2
for n, im in enumerate(images, 1):
    cadre = im.crop((cx - larg // 2, b + 8 - haut, cx - larg // 2 + larg, b + 8))
    sortie = f'assets/personnages/perso-{lettre}-{n}.webp'
    cadre.resize((HAUT * 2 // 3, HAUT), Image.LANCZOS).save(sortie, quality=86, method=6)
    print(sortie)
