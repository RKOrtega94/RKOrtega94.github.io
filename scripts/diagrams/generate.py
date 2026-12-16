"""Generates src/assets/diagrams/<id>.<lang>.png (work-card diagrams). Run: npm run diagrams
Needs Graphviz (`dot`) and the venv in scripts/diagrams/.venv (see requirements.txt)."""
from pathlib import Path

import cairosvg
import diagrams
from graphviz import Digraph
from PIL import Image
from diagrams import Cluster, Diagram, Edge, Node
from diagrams.custom import Custom
from diagrams.onprem.ci import GithubActions
from diagrams.onprem.network import Nginx
from diagrams.onprem.database import PostgreSQL
from diagrams.programming.framework import Angular, Spring
from diagrams.programming.language import Kotlin

ROOT = Path(__file__).resolve().parents[2]
ICONS = ROOT / "src/assets/icons"
OUT = ROOT / "src/assets/diagrams"
TMP = Path(__file__).parent / ".cache"

# Site palette = CSS tokens in src/styles/global.css: --text, --muted, --line, --surface
TEXT, MUTED, LINE, SURF = "#e6eaf2", "#94a0b8", "#24304a", "#131b2e"
# Official SRI logo (white + red, wide ~164x39, for dark bg), used untouched. Missing file -> plain box.
SRI_ICON = ICONS / "sri.svg"
FONT = "Liberation Sans"
FS = 15          # label font size (pt). At 200 dpi and the displayed size this renders >= 10px (see Amendment 7)
ICON_IN = 0.5    # icon height in inches, fixed for every node regardless of label lines
PPI = 300        # resolution of the padded icon canvases

GRAPH = {"bgcolor": "transparent", "dpi": "200", "fontname": FONT, "fontcolor": TEXT, "fontsize": str(FS),
         "pad": "0.1", "nodesep": "0.3", "ranksep": "0.25", "compound": "true", "label": ""}
NODE = {"fontname": FONT, "fontcolor": TEXT, "fontsize": str(FS)}
EDGE = {"color": MUTED, "fontname": FONT, "fontcolor": MUTED, "fontsize": str(FS), "penwidth": "1.2"}
CLUSTER = {"bgcolor": SURF, "pencolor": LINE, "fontcolor": TEXT, "fontname": FONT, "fontsize": str(FS),
           "style": "rounded,filled", "margin": "8", "labeljust": "l"}


def svg_icon(name):
    """Official SVG from src/assets/icons -> PNG, untouched colors."""
    TMP.mkdir(exist_ok=True)
    out = TMP / f"{name}.png"
    cairosvg.svg2png(bytestring=(ICONS / f"{name}.svg").read_bytes(), write_to=str(out), output_height=128)
    return str(out)


def ico(cls, label, *args):
    """Icon node: the icon is pasted at a fixed size on a transparent canvas with room for the label lines below,
    so the icon never changes size and the label never touches it."""
    lines = label.split("\n")
    w_in = max(0.75, max(len(x) for x in lines) * FS * 0.55 / 72 + 0.1)
    h_in = ICON_IN + 0.08 + len(lines) * FS * 1.25 / 72
    TMP.mkdir(exist_ok=True)
    src = Image.open(Path(diagrams.__file__).parent.parent / cls._icon_dir / cls._icon).convert("RGBA")
    k = ICON_IN * PPI / max(src.size)  # fit a square: wide and square marks get the same visual size
    src = src.resize((max(1, round(src.width * k)), max(1, round(src.height * k))), Image.LANCZOS)
    canvas = Image.new("RGBA", (round(w_in * PPI), round(h_in * PPI)))
    canvas.paste(src, ((canvas.width - src.width) // 2, (round(ICON_IN * PPI) - src.height) // 2), src)
    out = TMP / f"{cls.__name__}-{abs(hash((label, w_in)))}.png"
    canvas.save(out)
    return Custom(label, str(out), width=str(w_in), height=str(h_in), imagescale="true", fixedsize="true", **NODE)


def box(label, width="0.4"):
    return Node(label, shape="box", style="rounded,filled", fillcolor=SURF, color=LINE, margin="0.12,0.06", height="0.4", width=width, fixedsize="false", labelloc="c", **NODE)


def same_rank(cluster, *nodes):
    """Stacks the nodes in one column (LR layout) to keep the image short."""
    sub = Digraph(graph_attr={"rank": "same"})
    for n in nodes:
        sub.node(n.nodeid)
    cluster.subgraph(sub)


def link(a, b, label="", **kw):
    """Flat (same-rank) edges drop `label` in Graphviz, so they use xlabel."""
    kw = {**EDGE, **kw}
    back = kw.pop("back", False)
    e = Edge(**({"xlabel": label} if kw.pop("flat", False) else {"label": label}), **kw)
    # back=True: layout edge a->b (b ends up above a in a column) with the arrowhead at a
    return a << e << b if back else a >> e >> b


TEXTS = {
    "es": {
        "clients": "Panel Angular", "app": "App Factuware", "sri": "SRI", "sign": "firma XAdES-BES",
        "issue": "emisión de comprobantes",
        "pg": "PostgreSQL\nesquema\npor módulo",
        "sys": "Sistema", "gw": "Entrada única\n(gateway)", "spring": "Servicios\nSpring Boot", "svc": "Servicio",
        "sec": "Seguridad\ncentralizada", "dep": "Despliegue", "cicd": "CI/CD", "build": "jar + imagen\nDocker", "rb": "rollback",
    },
    "en": {
        "clients": "Angular panel", "app": "Factuware app", "sri": "SRI", "sign": "XAdES-BES signing",
        "issue": "issuing receipts",
        "pg": "PostgreSQL\nschema\nper module",
        "sys": "System", "gw": "Single entry point\n(gateway)", "spring": "Spring Boot\nservices", "svc": "Service",
        "sec": "Centralized\nsecurity", "dep": "Deployment", "cicd": "CI/CD", "build": "jar + Docker\nimage", "rb": "rollback",
    },
}


def diagram(name, lang):
    return Diagram(name, filename=str(OUT / f"{name}.{lang}"), outformat="png", show=False, direction="LR",
                   graph_attr=GRAPH, node_attr=NODE, edge_attr=EDGE)


def facturacion(lang, t):
    with diagram("facturacion", lang):
        panel = ico(Angular, t["clients"])
        boot = ico(Spring, "Spring Boot")
        pg = ico(PostgreSQL, t["pg"])
        app = ico(Kotlin, t["app"])
        sri = Custom("", svg_icon("sri"), width="1.5", height="0.4", imagescale="true", fixedsize="true") if SRI_ICON.exists() else box(t["sri"])
        link(panel, boot)
        link(boot, pg)
        link(boot, sri, t["issue"])
        link(app, sri, t["sign"], style="dashed")  # Factuware has no server: only the SRI edge


def compose(rows, out, gap=20):
    """Pastes images into rows (list of lists of PNG paths), left- and top-aligned, on a transparent canvas.
    Graphviz cannot place clusters under clusters in LR, so each block is rendered alone."""
    imgs = [[(lambda i: i.crop(tuple(v + d for v, d in zip(i.getbbox(), (-3, -3, 3, 3)))))(Image.open(x).convert("RGBA")) for x in r] for r in rows]
    w = max(sum(i.width for i in r) + gap * (len(r) - 1) for r in imgs)
    h = sum(max(i.height for i in r) for r in imgs) + gap * (len(imgs) - 1)
    canvas, y = Image.new("RGBA", (w, h)), 0
    for r in imgs:
        x = 0
        for i in r:
            canvas.paste(i, (x, y))
            x += i.width + gap
        y += max(i.height for i in r) + gap
    canvas.save(out)


def block(name, **graph):
    TMP.mkdir(exist_ok=True)
    return Diagram("", filename=str(TMP / name), outformat="png", show=False, direction="LR",
                   graph_attr={**GRAPH, **graph}, node_attr=NODE, edge_attr=EDGE), str(TMP / f"{name}.png")


def arquitectura(lang, t):
    d1, f1 = block(f"arq-sistema.{lang}", ranksep="0.45")
    d2, f2 = block(f"arq-deploy.{lang}", ranksep="1.3", nodesep="0.45")
    d3, f3 = block(f"arq-cicd.{lang}", ranksep="2.3")
    with d1:
        with Cluster(t["sys"], graph_attr=CLUSTER):
            gw = box(t["gw"])
            with Cluster(t["spring"].replace("\n", " "), graph_attr=CLUSTER) as spring:
                a, b, c = (ico(Spring, f"{t['svc']} {x}") for x in "ABC")
            sec = box(t["sec"])
        link(gw, a, lhead=spring.name)
        link(a, b, "gRPC\n ")
        link(b, c, "gRPC\n ")
        link(c, sec, ltail=spring.name)
    with d2:
        with Cluster(t["dep"], graph_attr=CLUSTER) as dep:
            proxy = ico(Nginx, "nginx")
            blue, green = box("blue", "1.8"), box("green", "1.8")
            same_rank(dep, blue, green)
        link(proxy, green)
        link(proxy, blue)
        link(green, blue, "  " + t["rb"] + "  ", style="dashed", flat=True)
    with d3:
        with Cluster(t["cicd"], graph_attr=CLUSTER):
            link(ico(GithubActions, "GitHub Actions"), box(t["build"]))
    compose([[f1], [f2, f3]], OUT / f"arquitectura.{lang}.png")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for lang, t in TEXTS.items():
        for fn in (facturacion, arquitectura):
            fn(lang, t)
