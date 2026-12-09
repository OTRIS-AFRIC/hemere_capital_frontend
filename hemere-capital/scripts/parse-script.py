"""Génère content/site.json depuis le script Word. Usage : python3 scripts/parse-script.py script.md content/site.json
(script.md = texte extrait du .docx, une ligne par paragraphe, préfixée par [Style])."""
import html, json, re, sys, unicodedata

src, out = sys.argv[1], sys.argv[2]
raw = [html.unescape(l.rstrip("\n")) for l in open(src, encoding="utf-8")]

lines = []
for l in raw:
    m = re.match(r"^\[(\w+)\] (.*)$", l)
    style, text = (m.group(1), m.group(2)) if m else (None, l)
    text = re.sub(r"\s+", " ", text).strip()
    text = text.replace(" ,", ",").replace(" .", ".").replace(" ;", " ;")
    text = re.sub(r"\s*\[À VÉRIFIER[^\]]*\]", "", text)
    text = text.replace("compétent. selon", "compétent, selon").replace("Compte - titres", "Compte-titres")
    if text:
        lines.append((style, text))


def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"\([^)]*\)", "", s)
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


# ---- split into Titre3 sections -------------------------------------------
sections = []  # (heading, [(style,text)])
cur = None
for style, text in lines:
    if style in ("Titre2", "Titre3", "Titre1"):
        cur = {"level": style, "heading": text, "body": []}
        sections.append(cur)
    elif cur is not None:
        cur["body"].append((style, text))


def find(prefix):
    for s in sections:
        if s["heading"].startswith(prefix):
            return s
    raise KeyError(prefix)


LABEL_RE = re.compile(r"^([^:?]{2,70}?)\s*(\?|:)\s+(.+)$")


def strip_instr(t):
    t = re.sub(r"\s*\[À VÉRIFIER[^\]]*\]", "", t)
    t = t.replace("Compte - titres", "Compte-titres").replace("compétent. selon", "compétent, selon")
    t = re.sub(r"\s*\((?:Présenté|Présentée|Page ouverte|Bouton)[^)]*\)", "", t)
    t = re.sub(r"\s*Voir la page focus «[^»]*»", "", t)
    return t.strip()


def item(text):
    text = strip_instr(text).rstrip(" ;")
    m = re.match(r"^([^:]{2,60}?)\s*:\s+(.+)$", text)
    if m:
        return {"label": m.group(1).strip(), "text": m.group(2).strip()}
    return {"text": text}


def parse_page(body):
    """Generic detail page parser."""
    page = {"blocks": []}
    block = None
    mode = None  # 'accomp' when collecting accompaniment items
    for style, text in body:
        if text.startswith("(Page ouverte") or text.startswith("Bouton :") or text.startswith("Découvrir"):
            continue
        if text.startswith("En savoir plus"):
            continue
        if style == "Paragraphedeliste":
            if mode == "accomp":
                page["accompaniment"].append(strip_instr(text).rstrip(" ;."))
                continue
            if block is None:
                block = {"items": []}
                page["blocks"].append(block)
            block.setdefault("items", []).append(item(text))
            continue
        mode = None
        if text.startswith("Titre"):
            page["title"] = text.split(":", 1)[1].strip()
            continue
        if text.startswith("Accroche :"):
            page["tagline"] = text.split(":", 1)[1].strip()
            continue
        if text.startswith("Introduction :") or text.startswith("Texte :"):
            page["intro"] = text.split(":", 1)[1].strip()
            continue
        if text.startswith("Nous intervenons notamment sur"):
            page["interventions"] = [x.strip().rstrip(".") for x in text.split(":", 1)[1].split(" ; ")]
            continue
        if text.startswith("Notre accompagnement"):
            page["accompaniment"] = []
            mode = "accomp"
            block = None
            continue
        if text.startswith("Ce qu'il faut savoir"):
            page["warning"] = text.split(":", 1)[1].strip()
            block = None
            continue
        if text.startswith("Avertissement"):
            page["warning"] = text.split(":", 1)[1].strip()
            block = None
            continue
        if text.startswith("Pour qui ?"):
            page["forWhom"] = text.split("?", 1)[1].strip()
            block = None
            continue
        if re.match(r"^[^:]{2,80}\s*[:?]$", text):
            block = {"title": text.rstrip(":").strip() if text.endswith(":") else text, "items": []}
            page["blocks"].append(block)
            continue
        m = LABEL_RE.match(text)
        if m and not ("intro" not in page and not page["blocks"] and "title" in page and len(text) > 200):
            title = m.group(1).strip() + (" ?" if m.group(2) == "?" else "")
            block = {"title": title, "text": m.group(3).strip()}
            page["blocks"].append(block)
            continue
        # plain paragraph
        if "intro" not in page and not page["blocks"]:
            page["intro"] = text
        elif block is not None:
            block.setdefault("after", []).append(text)
        else:
            page["blocks"].append({"text": text})
            block = page["blocks"][-1]
    for b in page["blocks"]:
        if "items" in b and not b["items"]:
            del b["items"]
    return page


def parse_category(body):
    cat = {"cards": []}
    in_sel = False
    for style, text in body:
        if text.startswith("Titre"):
            cat["title"] = text.split(":", 1)[1].strip()
        elif text.startswith("Introduction"):
            cat["intro"] = text.split(":", 1)[1].strip()
        elif text.startswith("Notre sélection"):
            in_sel = True
        elif text.startswith("Découvrir"):
            continue
        elif text.startswith("Avertissement"):
            cat["warning"] = text.split(":", 1)[1].strip()
            in_sel = False
        elif style == "Paragraphedeliste" and in_sel:
            cat["cards"].append(item(text))
        elif text.startswith("Comment y accéder"):
            cat["access"] = text.split("?", 1)[1].strip()
            in_sel = False
        elif "intro" not in cat:
            cat["intro"] = text
    return cat


data = {}

# ---- Vos objectifs ----------------------------------------------------------
obj_slugs = ["votre-patrimoine", "votre-fiscalite", "vos-revenus-complementaires", "votre-famille",
             "vos-projets", "votre-retraite", "transmission-de-votre-patrimoine"]
obj_names = ["Votre patrimoine", "Votre fiscalité", "Vos revenus complémentaires", "Votre famille",
             "Vos projets", "Votre retraite", "La transmission de votre patrimoine"]
data["objectifs"] = []
for i, (slug, name) in enumerate(zip(obj_slugs, obj_names)):
    s = find(f"3.{i+1} ")
    p = parse_page(s["body"])
    p.update({"slug": slug, "name": name})
    data["objectifs"].append(p)

# ---- Focus pages -----------------------------------------------------------
data["focus"] = {
    "dirigeants": parse_page(find("- Page focus")["body"]),
    "luxembourg": parse_page(find("-Page focus")["body"]),
}

# ---- Solutions ---------------------------------------------------------------
cats = [
    ("5.1 ", "placements-financiers", "Placements financiers",
     ["assurance-vie", "assurance-vie-luxembourgeoise", "contrat-de-capitalisation", "plan-epargne-retraite",
      "compte-titres", "pea-et-pea-pme", "produits-structures", "gestion-sous-mandat"],
     ["Assurance-vie", "Assurance-vie luxembourgeoise", "Contrat de capitalisation", "Plan d'épargne retraite (PER)",
      "Compte-titres", "PEA et PEA-PME", "Produits structurés", "Gestion sous mandat"]),
    ("5.2 ", "placements-immobiliers", "Placements immobiliers",
     ["scpi-et-opci", "immobilier-locatif", "immobilier-et-fiscalite", "nue-propriete",
      "bois-forets-et-vignobles", "financement-immobilier"],
     ["SCPI et OPCI", "Immobilier locatif", "Immobilier et fiscalité", "Nue-propriété",
      "Bois, forêts et vignobles", "Financement immobilier"]),
    ("5.3 ", "non-cote-private-equity", "Non coté & Private Equity",
     ["capital-investissement", "dette-privee", "infrastructures", "club-deals", "girardin"],
     ["Capital-investissement", "Dette privée", "Infrastructures", "Club deals", "Investissement outre-mer (Girardin)"]),
    ("5.4 ", "protection-prevoyance", "Protection & prévoyance",
     ["prevoyance-individuelle", "sante-individuelle", "protection-collective-entreprise", "epargne-salariale"],
     ["Prévoyance individuelle", "Santé individuelle", "Protection collective de l'entreprise", "Épargne salariale"]),
]
data["solutions"] = []
for ci, (prefix, slug, name, pslugs, pnames) in enumerate(cats):
    cat = parse_category(find(prefix)["body"])
    assert len(cat["cards"]) == len(pslugs), (slug, len(cat["cards"]))
    cat.update({"slug": slug, "name": name, "products": []})
    for pi, (ps, pn) in enumerate(zip(pslugs, pnames)):
        p = parse_page(find(f"{prefix.strip()}.{pi+1} ")["body"])
        p.update({"slug": ps, "name": pn})
        cat["cards"][pi]["slug"] = ps
        cat["products"].append(p)
    data["solutions"].append(cat)

# ---- Legal ---------------------------------------------------------------
legal = find("11. ")["body"]
idx_conf = next(i for i, (_, t) in enumerate(legal) if t.startswith("Politique de confidentialité") and i > 2)
mentions_body = [l for l in legal[2:idx_conf] if not l[1].startswith("(Page") and not l[1].startswith("Mentions légales")]
data["mentions"] = parse_page(mentions_body)

conf = legal[idx_conf + 1:]
# table rows between "Pourquoi nous les utilisons" and "Si vous devenez client"
ti = next(i for i, (_, t) in enumerate(conf) if t.startswith("Pourquoi nous les utilisons"))
te = next(i for i, (_, t) in enumerate(conf) if t.startswith("Si vous devenez client"))
cells = [t for _, t in conf[ti + 1:te]]
table = [{"purpose": cells[i], "basis": cells[i + 1]} for i in range(2, len(cells), 2)]
ci = next(i for i, (_, t) in enumerate(conf) if t.startswith("Titre : Gestion des cookies"))
priv = parse_page(conf[:ti] + conf[te:ci])
priv["table"] = table
priv["tableAfter"] = None
cookies = parse_page([l for l in conf[ci:] if not l[1].startswith(("Boutons", "Bandeau cookies"))])
data["confidentialite"] = priv
data["cookies"] = cookies

json.dump(data, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("ok", {k: (len(v) if isinstance(v, list) else "obj") for k, v in data.items()})

# ---- post-fix: privacy table position ------------------------------------
priv = data["confidentialite"]
for i, b in enumerate(priv["blocks"]):
    aft = b.get("after", [])
    moved = [a for a in aft if a.startswith("Si vous devenez client")]
    if moved:
        b["after"] = [a for a in aft if a not in moved] or None
        if b["after"] is None:
            del b["after"]
        priv["blocks"].insert(i + 1, {"title": "Pourquoi nous les utilisons", "table": priv.pop("table"), "after": moved})
        break
priv.pop("tableAfter", None)
json.dump(data, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
