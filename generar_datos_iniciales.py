#!/usr/bin/env python3
"""Generar un archivo JS local a partir de la copia JSON de RVA2015."""
from pathlib import Path
import json
root = Path(__file__).resolve().parent / "data"
source = root / "RVA2015_vid_1782.json"
raw = source.read_text(encoding="utf-8-sig")
doc = json.loads(raw)
assert doc["version_id"] == 1782
assert doc["local_abbreviation"] == "RVA2015"
# La cadena reproduce los caracteres JSON y también es segura dentro de un script HTML.
literal = json.dumps(raw, ensure_ascii=False).replace("<", "\\u003c").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
(root / "RVA2015_vid_1782.js").write_text(
    "// Generado a partir de RVA2015_vid_1782.json. No editar manualmente.\n"
    + "globalThis.SANTA_BIBLIA_DEFAULT_JSON = " + literal + ";\n",
    encoding="utf-8")
print("Datos de arranque generados.")
