#!/usr/bin/env python3
"""Idempotent injector for LEGENDS campaign A1 scripts."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "src" / "campaign"
DATA = ROOT / "Legends" / "campaign" / "campaign_data.json"
A1 = ["campaign_data.embed", "campaign_engine", "campaign_objectives", "voice_manifest.embed", "unit_voices"]
BLOCK = re.compile(r'<script data-campaign="([^"]+)">.*?</script>\n?', re.S)


def embed_text():
    raw = DATA.read_text(encoding="utf-8")
    if raw.endswith("\n"):
        raw = raw[:-1]
    return "window.LEGENDS_CAMPAIGN_DATA = " + raw + ";\n"


def sources():
    embed = embed_text()
    (SRC / "campaign_data.embed.js").write_text(embed, encoding="utf-8")
    out = {"campaign_data.embed": embed}
    for name in ("campaign_engine", "campaign_objectives", "unit_voices"):
        text = (SRC / f"{name}.js").read_text(encoding="utf-8")
        if not text.endswith("\n"):
            text += "\n"
        out[name] = text
    voice = (SRC / "voice_manifest.embed.js").read_text(encoding="utf-8")
    if not voice.endswith("\n"):
        voice += "\n"
    out["voice_manifest.embed"] = voice
    return out


def render(name, text):
    if not text.endswith("\n"):
        text += "\n"
    return '<script data-campaign="%s">\n%s</script>\n' % (name, text)


def inject(html, srcs):
    kept = []
    matches = list(BLOCK.finditer(html))
    for match in matches:
        name = match.group(1)
        if name not in A1:
            chunk = match.group(0)
            if not chunk.endswith("\n"):
                chunk += "\n"
            kept.append(chunk)
    for match in reversed(matches):
        html = html[: match.start()] + html[match.end() :]
    chunk = "".join(render(name, srcs[name]) for name in A1) + "".join(kept)
    if "</body>" not in html:
        raise SystemExit("index.html has no </body>")
    return html.replace("</body>", chunk + "</body>", 1)


def to_mobile(index_html):
    if index_html.count("<html lang=\"en\"") != 1:
        raise SystemExit("expected one desktop <html> tag")
    html = index_html.replace("<html lang=\"en\"", "<html data-build=\"mobile\" lang=\"en\"", 1)
    needle = '<script src="boot.js" data-parts="game"></script>'
    if needle not in html:
        raise SystemExit("boot.js tag missing")
    html = html.replace(
        needle,
        '<script src="boot.js" data-parts="game" data-force-touch="1"></script>',
        1,
    )
    return html


def main():
    srcs = sources()
    index_path = ROOT / "index.html"
    mobile_path = ROOT / "mobile.html"
    index_html = inject(index_path.read_text(encoding="utf-8"), srcs)
    index_path.write_text(index_html, encoding="utf-8")
    mobile_path.write_text(to_mobile(index_html), encoding="utf-8")
    print("injected", ", ".join(A1))


if __name__ == "__main__":
    main()
