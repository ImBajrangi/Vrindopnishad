#!/usr/bin/env python3
"""
Builds public/data/talhati-kirtans.json by uniting the 277 @talhati Shri Indresh Ji
recordings with canonical Devanagari Padavali lyrics, Ragas, and purports from
/Users/sakhi/code/vrindopnisad/public/data/granthas/*.json.
"""

import concurrent.futures
import glob
import json
import os
import re
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
import zipfile

XLSX_PATH = "/Users/sakhi/Documents/Codex/2026-12-03/can-you-please-get-me-all/outputs/Talhati_Long_Form_Video_Links.xlsx"
GRANTHAS_GLOB = "/Users/sakhi/code/vrindopnisad/public/data/granthas/*.json"
OUT_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public", "data", "talhati-kirtans.json")

# Verified canonical pada pairs (only checked against real canonical verse mukhda; zero biographies)
EXACT_ID_OVERRIDES = {
    "vdGEWUxf0OA": "mohi-to-bharoso-hai-tiharo-ri-kishori-radhe-prem-ras-madira-jagadguru-shri-kripaluji.",
    "ONbb_EtXX8c": "preeti-ki-reeti-rangeelo-hi-jaane-shri-hita-harivansh-mahaprabhu-hit-chaturasi-41",
    "W18-UCeiusA": "nav-nikunj-mandir-mein-pyari-shri-vitthal-vipul-dev-ju-ki-vani-30",
    "MAAyfphR1xw": "jyonhijyonhi-tum-raakhat-ho",
    "ZS_K0jBMAdA": "bujhat-shyam-kon-tu-gori",
    "BlQ-9uX0d3E": "jsoda-tere-bhagy-ki-khi-n-jaee",
    "tatzNMhHvdU": "mohan-jaag-ho-bali-jaai",
    "5gMAXfkdRCA": "jaun-kahan-taji-charan-tihare",
    "nvqSmYJSbzE": "bihari-tere-naina-roop-bhare-shri-lalitmohini-dev-shri-lalitmohini-dev-ju-ki-vani-43",
    "CBFGlp-gXmM": "shri-yugalashtakam-mahaprabhu-shri-vallabhacharya",
    "Y3h1tbpu3bo": "jahi-lagan-lagi-ghanasyam-ki-shri-narayan-swami-braj-vihar-yugal-chhadam-leela-6",
    "gHvOkq04jzE": "dekh-jiu-mai-nayan-rangilo",
    "9hsvWw97nSQ": "dhani-dhani-shrivrindavan-dham-shri-narayan-swami-braj-vihar-2",
    "LG_RY8-_Zy8": "giridhar-jab-apnaun-kar-janein-shri-krishandas-ji",
    "ALFQw3ZIcNI": "sajni-ri-gao-mangal-char-sajni-gao-mangal-char",
    "dAZkFmZ-PGM": "jugal-bihari-dijiye-srivrindavan-vaas-shri-lalit-kishori-abhilash-madhuri-vinay-shringar-shatak-9",
    "abR90nsBBIY": "dhare-tedi-paag-tedi-chandrika",
    "APkKAj-uc-o": "humare-mai-shyama-ju-ko-raj",
    "J7gcSQCWtks": "lg-rhi-aas-kru-brjvas-trhti-govrdhn-ki-men",
    "_0tmzPGR-fA": "shri-giriraj-bas-men-paoon-brj-tj-baikunth-n-jaoo",
    "KA7GDTyISIQ": "pragatyo-sab-vraj-ko-singaar-shri-paramanand-das-ji",
    "I0_eVFlZseg": "bhn-subhdra-rakhi-bandht-bl-aru-shri-gopal-ke",
    "7KNzWYGVE5Y": "jay-radhe-jay-krishn-jay-vrindavan-shri-kripalu-ji-maharaj-braj-ras-madhuri-191",
    "cNoge0zBIgg": "sharanagati-ke-6-lakshana",
    "e1UEMMTvPvI": "tuv-mukh-chnd-chkor-ye-naina",
}


def skel(s: str) -> str:
    s = re.sub(r"[।॥,\.\-\?\!\|0-9०-९\(\)\[\]\*•\"'“”‘’]+", " ", s or "")
    s = re.sub(r"[\u0901\u0902\u0903\u093c\u094d]", "", s)
    s = (
        s.replace("ौ", "ो")
        .replace("ै", "े")
        .replace("ऊ", "उ")
        .replace("ू", "ु")
        .replace("ई", "इ")
        .replace("ी", "ि")
        .replace("श", "स")
        .replace("ष", "स")
        .replace("व", "ब")
    )
    return re.sub(r"\s+", "", s)


def clean_display_title(raw: str) -> str:
    # Extract primary Hindi title without boilerplates like || Shri Indresh Ji ||
    cleaned = re.sub(r"[।|]+", " | ", raw).strip(" |")
    parts = [p.strip() for p in cleaned.split(" | ") if p.strip()]
    hindi_parts = [
        p
        for p in parts
        if re.search(r"[\u0900-\u097F]", p)
        and not any(skip in p for skip in ("तलहटी", "इंद्रेश", "इन्द्रेश", "Shri Indresh"))
    ]
    if hindi_parts:
        return hindi_parts[0]
    return parts[0] if parts else raw.strip()


def infer_raga(raw_title: str, canonical_rag: str) -> str:
    if canonical_rag:
        rag_map = {
            "विभास": "Raga Vibhas",
            "भैरव": "Raga Bhairav",
            "कल्यान": "Raga Yaman Kalyan",
            "कल्याण": "Raga Yaman Kalyan",
            "सारंग": "Raga Sarang",
            "कान्हरौ": "Raga Darbari / Kanhara",
            "सोरठ": "Raga Sorath",
            "विहाग": "Raga Bihag",
            "बिहाग": "Raga Bihag",
            "केदार": "Raga Kedar",
            "बिलावल": "Raga Bilaval",
            "तोड़ी": "Raga Todi",
            "मालकौंस": "Raga Malkauns",
            "बागेश्री": "Raga Bageshri",
        }
        for k, v in rag_map.items():
            if k in canonical_rag:
                return v
    low = (raw_title or "").lower()
    checks = [
        ("भैरव", "Raga Bhairav"),
        ("bhairav", "Raga Bhairav"),
        ("केदार", "Raga Kedar"),
        ("kedar", "Raga Kedar"),
        ("तोड़ी", "Raga Todi"),
        ("तोड़ी", "Raga Todi"),
        ("todi", "Raga Todi"),
        ("सारंग", "Raga Sarang"),
        ("sarang", "Raga Sarang"),
        ("यमन", "Raga Yaman Kalyan"),
        ("कल्याण", "Raga Yaman Kalyan"),
        ("बिहाग", "Raga Bihag"),
        ("बिलावल", "Raga Bilaval"),
        ("भोपाली", "Raga Bhopali"),
        ("बागेश्री", "Raga Bageshri"),
    ]
    for needle, label in checks:
        if needle in low:
            return label
    return "Raga Yaman Kalyan"


def infer_prahar(raw_title: str, raga: str) -> str:
    t = raw_title
    if any(k in t for k in ("मंगला", "भोर", "प्रभात", "आजु भोर", "भैरव")):
        return "utthapan" if "उत्थापन" in t or "जाग रे" in t else "mangala"
    if any(k in t for k in ("शृंगार", "श्रृंगार", "पाग")):
        return "shringar"
    if any(k in t for k in ("ग्वाल", "गाय", "माखन", "गिरिराज", "बृज", "मोर")):
        return "gwala"
    if any(k in t for k in ("राजभोग", "पलना", "जसोदा", "दूलह")):
        return "rajbhog"
    if any(k in t for k in ("उत्थापन", "जाग")):
        return "utthapan"
    if any(k in t for k in ("भोग", "प्रसादी", "यमुना", "यमना", "तिहारो री किशोरी")):
        return "bhog"
    if any(k in t for k in ("हिंडोला", "शयन", "पौढ़", "विहार", "नवल किशोर")):
        return "shayana"
    if any(k in t for k in ("संध्या", "आरती", "साँझ")):
        return "sandhya"
    if "Sarang" in raga or "Todi" in raga:
        return "rajbhog"
    if "Kedar" in raga or "Bihag" in raga:
        return "shayana"
    if "Gauri" in raga:
        return "bhog"
    return "sandhya"


def load_xlsx_tracks():
    with zipfile.ZipFile(XLSX_PATH) as z:
        strings = [
            "".join(t.text or "" for t in si.findall(".//{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t"))
            for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall(
                ".//{http://schemas.openxmlformats.org/spreadsheetml/2006/main}si"
            )
        ]
        sheet = ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
        ns = {"s": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
        rows = []
        for row in sheet.findall(".//s:row", ns):
            vals = []
            for c in row.findall("s:c", ns):
                t = c.attrib.get("t", "")
                v = c.find("s:v", ns)
                val = v.text if v is not None else ""
                if t == "s" and val.isdigit():
                    val = strings[int(val)]
                elif t == "inlineStr":
                    val = "".join(x.text or "" for x in c.findall(".//s:t", ns))
                vals.append(val)
            rows.append(vals)
    return rows[5:]


def split_poetic_lines(raw_blocks: list[str]) -> list[str]:
    out: list[str] = []
    for blk in raw_blocks:
        for line in blk.splitlines():
            clean = line.strip()
            if not clean:
                continue
            # Filter pure author attributions on their own short tail line
            if clean.startswith("-") and len(clean) < 32 and out:
                continue
            # Split dense single-string stanzas on Devanagari dandas
            if len(clean) > 78 and ("।" in clean or "॥" in clean):
                parts = re.split(r"(?<=[।॥])\s*(?![०-९0-9]+॥)", clean)
                for p in parts:
                    p = p.strip()
                    if p:
                        out.append(p)
            else:
                out.append(clean)
    # Strip trailing standalone verse markers or empty punctuation
    return [l for l in out if len(re.sub(r"[\s।॥0-9०-९\-\"']+", "", l)) >= 3]


def load_grantha_index():
    by_id = {}
    corpus = []
    for gf in sorted(glob.glob(GRANTHAS_GLOB)):
        with open(gf, encoding="utf-8") as f:
            d = json.load(f)
        arr = d if isinstance(d, list) else d.get("padas", [])
        for p in arr:
            pid = p.get("id", "")
            chapter = str(p.get("chapterName") or "")
            title_dev = str(p.get("titleDevanagari") or "")
            # Skip prose biographies/histories so poetic kirtans never match essays
            if any(bad in chapter or bad in title_dev for bad in ("जीवनी", "परिचय", "प्रसंग", "रसिक संत")):
                continue
            verses = p.get("verses") or []
            raw_blocks = []
            meanings_en = []
            meanings_hi = []
            for st in verses:
                dl = st.get("linesDevanagari") or []
                for entry in dl:
                    s = entry.strip()
                    if s:
                        raw_blocks.append(s)
                if st.get("meaningEnglish"):
                    meanings_en.append(st["meaningEnglish"].strip())
                if st.get("meaningHindi"):
                    meanings_hi.append(st["meaningHindi"].strip())
            if not raw_blocks:
                continue
            # Skip massive single-paragraph prose blocks (>420 chars without newline)
            if len(raw_blocks) == 1 and len(raw_blocks[0]) > 420 and "\n" not in raw_blocks[0]:
                continue
            lines = split_poetic_lines(raw_blocks)
            if not lines:
                continue
            # Strip trailing author/grantha suffix from canonical title so substring matches never collide on author names
            mukhda_only = re.split(r"\s+[-–—]\s+", title_dev, maxsplit=1)[0]
            rec = {
                "id": pid,
                "titleDevanagari": title_dev,
                "author": p.get("author", ""),
                "grantha": chapter or p.get("collectionId", ""),
                "collectionId": p.get("collectionId", ""),
                "rag": p.get("rag", ""),
                "lines": lines,
                "purport": " ".join(meanings_en[:2]) if meanings_en else (" ".join(meanings_hi[:1]) if meanings_hi else ""),
                "skMukhda": skel(mukhda_only),
                "skFirst": skel(lines[0]),
            }
            if pid and pid not in by_id:
                by_id[pid] = rec
            corpus.append(rec)
    return by_id, corpus


def main():
    tracks = load_xlsx_tracks()
    by_id, corpus = load_grantha_index()

    output = []
    matched_count = 0

    for row in tracks:
        if len(row) < 6 or not row[2]:
            continue
        raw_title = row[0].strip()
        yt_id = row[2].strip()
        pub_date = row[3][:10] if len(row) > 3 and row[3] else ""
        dur_sec = int(round(float(row[4]) * 86400)) if row[4] else 0
        views = int(float(row[5])) if row[5] else 0

        rec = None
        if yt_id in EXACT_ID_OVERRIDES:
            rec = by_id.get(EXACT_ID_OVERRIDES[yt_id])

        if not rec:
            parts = [p.strip() for p in re.split(r"[|।]+", raw_title) if re.search(r"[\u0900-\u097F]", p)]
            author_stops = (
                "तलहटी", "इंद्रेश", "इन्द्रेश", "राग", "अष्टकम", "चरित्र", "सूरदास",
                "मीरा", "कबीर", "तुलसी", "हरिवंश", "व्यास", "नागरीदास", "परमानंद", "कृपालु",
                "ध्रुवदास", "रसखान", "नंददास", "स्वामी", "महाप्रभु", "रसिक", "संत",
            )
            q_cands = [
                p
                for p in parts
                if not any(b in p for b in author_stops)
            ]
            title_skel = skel(raw_title)
            if q_cands:
                sq = skel(q_cands[0])
                if len(sq) >= 12:
                    key = sq[:15]
                    candidates = [
                        c for c in corpus
                        if key in c["skFirst"] or key in c["skMukhda"]
                    ]
                    if candidates:
                        author_hit = next(
                            (c for c in candidates if c["author"] and skel(c["author"].split()[-1])[:4] in title_skel),
                            None,
                        )
                        rec = author_hit or candidates[0]

        hindi_title = clean_display_title(raw_title)
        raga = infer_raga(raw_title, rec["rag"] if rec else "")
        prahar = infer_prahar(raw_title, raga)

        # Extract Sant cue if rec not matched; never expose third-party channel handles
        author = rec["author"] if rec and rec["author"] else "Vrindopnishad Rasik Vani"
        grantha = rec["grantha"] if rec and rec["grantha"] else "Sacred Kirtan Sanctuary"
        lines = rec["lines"][:16] if rec else []
        purport = rec["purport"][:240] if rec else ""
        if rec:
            matched_count += 1

        # Clean channel boilerplates from fullTitle for display/search safety
        sanitized_full = re.sub(
            r"\s*[\|।]+\s*(Shri Indresh Ji|Indresh Ji|Talhati|तलहटी|इंद्रेश\s*जी|इन्द्रेश\s*जी)[^\|।]*",
            "",
            raw_title,
            flags=re.IGNORECASE,
        ).strip(" |।")

        output.append(
            {
                "id": yt_id,
                "title": hindi_title,
                "fullTitle": sanitized_full or hindi_title,
                "author": author,
                "grantha": grantha,
                "raga": raga,
                "prahar": prahar,
                "durationSec": dur_sec,
                "views": views,
                "publishedDate": pub_date,
                "padId": rec["id"] if rec else None,
                "lines": lines,
                "purport": purport,
                "embeddable": False,
                "linkValid": False,
            }
        )

    def verify_link(item):
        vid = item["id"]
        oe_url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={vid}&format=json"
        try:
            req = urllib.request.Request(oe_url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=8) as r:
                if r.status == 200:
                    item["embeddable"] = True
                    item["linkValid"] = True
                    return
        except urllib.error.HTTPError as e:
            if e.code == 401:
                # Private embed restriction (check watch page thumbnail still exists)
                try:
                    with urllib.request.urlopen(f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg", timeout=5) as tr:
                        item["linkValid"] = tr.status == 200
                except Exception:
                    item["linkValid"] = False
                return
        except Exception:
            pass
        item["embeddable"] = False
        item["linkValid"] = False

    with concurrent.futures.ThreadPoolExecutor(max_workers=20) as ex:
        list(ex.map(verify_link, output))

    # Drop completely dead links if any, and prioritize Verified Playable (embeddable) + Matched Lyrics first
    valid_output = [x for x in output if x["linkValid"]]
    valid_output.sort(key=lambda x: (1 if x["embeddable"] else 0, 1 if x["lines"] else 0, x["views"]), reverse=True)
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(valid_output, f, ensure_ascii=False, separators=(",", ":"))

    kb = os.path.getsize(OUT_PATH) / 1024
    emb_count = sum(1 for x in valid_output if x["embeddable"])
    emb_lyrics = sum(1 for x in valid_output if x["embeddable"] and x["lines"])
    lyr_count = sum(1 for x in valid_output if x["lines"])
    print(f"Wrote {len(valid_output)} valid links ({emb_count} embeddable, {emb_lyrics} embeddable+lyrics, {lyr_count} total with lyrics) -> {OUT_PATH} ({kb:.1f} KB)")


if __name__ == "__main__":
    main()
