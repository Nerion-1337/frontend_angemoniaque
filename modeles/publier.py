#!/usr/bin/env python3
"""Met les .glb et .webp d'un dossier de sortie dans le jeu : public/hd/<clé>.<empreinte>.<ext> et src/lib/hdModels.json (à lancer sur l'hôte).

    python3 modeles/publier.py <dossier>…    l'empreinte change avec le contenu : le navigateur garde les fichiers un an sans risque
"""
import hashlib
import json
import sys
from pathlib import Path

FRONT = Path(__file__).resolve().parent.parent
HD, INDEX = FRONT / "public" / "hd", FRONT / "src" / "lib" / "hdModels.json"
models = json.loads(INDEX.read_text())
for src in sorted(p for d in sys.argv[1:] for p in Path(d).iterdir() if p.suffix in (".glb", ".webp")):
    data = src.read_bytes()
    name = f"{src.stem}.{hashlib.sha256(data).hexdigest()[:8]}{src.suffix}"
    old = models.get(src.stem, {}).get("f")
    if old == name:
        continue
    (HD / name).write_bytes(data)
    if old:
        (HD / old).unlink(missing_ok=True)
    models[src.stem] = {"f": name, "o": len(data)}
INDEX.write_text("{\n" + ",\n".join(f' {json.dumps(k)}: {json.dumps(models[k])}' for k in sorted(models)) + "\n}\n")
print(f"{len(models)} modèles, {sum(m['o'] for m in models.values()) / 1e6:.1f} Mo au total")
