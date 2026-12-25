"""Generates src/assets/diagrams/<id>.<lang>.png (work-card diagrams). Run: npm run diagrams
Needs Graphviz (`dot`, `neato`), fontconfig (`fc-match`) and the venv in scripts/diagrams/.venv (see requirements.txt).
arquitectura is laid out by dot; the facturacion platform diagrams use fixed positions (see Canvas)."""
import subprocess
from pathlib import Path

import cairosvg
import diagrams
from graphviz import Digraph
from PIL import Image, ImageFont
from diagrams import Cluster, Diagram, Edge, Node
from diagrams.custom import Custom
from diagrams.onprem.ci import GithubActions
from diagrams.onprem.network import Nginx
from diagrams.onprem.database import PostgreSQL
from diagrams.programming.framework import Angular, Spring
from diagrams.programming.language import Kotlin, Python

ROOT = Path(__file__).resolve().parents[2]
ICONS = ROOT / "src/assets/icons"
OUT = ROOT / "src/assets/diagrams"
TMP = Path(__file__).parent / ".cache"

# Site palette = CSS tokens in src/styles/global.css: --text, --muted, --line, --surface
TEXT, MUTED, LINE, SURF = "#e6eaf2", "#94a0b8", "#24304a", "#131b2e"
FONT = "Liberation Sans"
FS = 15          # label font size (pt). At 200 dpi and the displayed size this renders >= 12px (see Amendment 7)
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


def icon_png(cls, label):
    """The icon pasted at a fixed size on a transparent canvas with room for the label lines below, so the icon never
    changes size and the label never touches it. Returns (path, width, height) in inches."""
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
    return str(out), w_in, h_in


def ico(cls, label):
    path, w_in, h_in = icon_png(cls, label)
    return Custom(label, path, width=str(w_in), height=str(h_in), imagescale="true", fixedsize="true", **NODE)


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


def svg_cls(name):
    """Lets ico() take a monochrome icon from src/assets/icons, tinted for the dark surface."""
    TMP.mkdir(exist_ok=True)
    out = TMP / f"{name}-tint.png"
    svg = (ICONS / f"{name}.svg").read_text().replace("<svg ", f'<svg fill="{TEXT}" ', 1)
    cairosvg.svg2png(bytestring=svg.encode(), write_to=str(out), output_height=128)
    return type(name, (), {"_icon_dir": str(out.parent), "_icon": out.name})


TEXTS = {
    "es": {
        "sys": "Sistema", "gw": "Entrada única\n(gateway)", "spring": "Servicios\nSpring Boot", "svc": "Servicio",
        "sec": "Seguridad\ncentralizada", "dep": "Despliegue", "cicd": "CI/CD", "build": "jar + imagen\nDocker", "rb": "rollback",
        "web": "Aplicación\nweb", "web_t": "Aplicación web\n(Angular)", "billapp": "Aplicación de\nfacturación",
        "signapp": "Aplicación\nde firmas", "libs": "biblioteca de firma,\ncliente del SRI", "lib": "biblioteca de firma",
        "mono": "Monolito", "agent": "Agente contable", "agent2": "Agente\ncontable", "val1": "Validación de\ncertificados",
        "val": "Validación de certificados\nOCSP / CRL", "agent_t": "Agente contable (Python, FastAPI)",
        "agent_t2": "Agente contable\n(Python, FastAPI)", "server": "Con servidor", "mono_t": "Monolito (Spring Boot)",
        "mono_t2": "Monolito\n(Spring Boot)", "ext": "Servicios externos", "dev": "En el dispositivo, sin servidor propio",
        "dev2": "En el dispositivo, sin\nservidor propio", "rag": "RAG con pgvector", "mcp": "Servidor MCP",
        "asst": "Asistente", "bill": "Facturación", "sig": "Firma", "login": "inicio de sesión", "token": "valida el token",
        "token2": "valida el\ntoken", "schema": "un esquema por módulo", "schema2": "un esquema\npor módulo",
        "soap": "SOAP, pruebas", "soap2": "SOAP,\npruebas",
        "vault": "cifra certificados\ny secretos", "vault2": "cifra\ncertificados\ny secretos",
    },
    "en": {
        "sys": "System", "gw": "Single entry point\n(gateway)", "spring": "Spring Boot\nservices", "svc": "Service",
        "sec": "Centralized\nsecurity", "dep": "Deployment", "cicd": "CI/CD", "build": "jar + Docker\nimage", "rb": "rollback",
        "web": "Web\napplication", "web_t": "Web application\n(Angular)", "billapp": "Invoicing\napp",
        "signapp": "Signing\napp", "libs": "signing library,\nSRI client", "lib": "signing library",
        "mono": "Monolith", "agent": "Accounting agent", "agent2": "Accounting\nagent", "val1": "Certificate\nvalidation",
        "val": "Certificate validation\nOCSP / CRL", "agent_t": "Accounting agent (Python, FastAPI)",
        "agent_t2": "Accounting agent\n(Python, FastAPI)", "server": "With a server", "mono_t": "Monolith (Spring Boot)",
        "mono_t2": "Monolith\n(Spring Boot)", "ext": "External services", "dev": "On the device, with no server of its own",
        "dev2": "On the device, with no\nserver of its own", "rag": "RAG with pgvector", "mcp": "MCP server",
        "asst": "Assistant", "bill": "Invoicing", "sig": "Signing", "login": "sign-in", "token": "validates the token",
        "token2": "validates\nthe token", "schema": "one schema per module", "schema2": "one schema\nper module",
        "soap": "SOAP, testing", "soap2": "SOAP,\ntesting",
        "vault": "encrypts certificates\nand secrets", "vault2": "encrypts\ncertificates\nand secrets",
    },
}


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


# Platform diagrams (case `facturacion`): dot cannot keep these clusters apart without crossings, so positions and
# routes are fixed here (y grows downwards, units are points) and Graphviz only draws them (neato -n2).
class Canvas:
    def __init__(self):
        self.g = Digraph(engine="neato", graph_attr={"bgcolor": "transparent", "dpi": "200", "pad": "0.03",
                         "splines": "true", "outputorder": "nodesfirst"}, node_attr=NODE, edge_attr=EDGE)
        self.n = 0
        self.font = ImageFont.truetype(subprocess.check_output(["fc-match", "-f", "%{file}", FONT], text=True), FS)

    def node(self, x, y, **kw):
        self.n += 1
        self.g.node(f"n{self.n}", pos=f"{x},{-y}!", **kw)

    def rect(self, x0, y0, x1, y1, label=""):
        self.node((x0 + x1) / 2, (y0 + y1) / 2, label=label, shape="box", style="rounded,filled", fillcolor=SURF,
                  color=LINE, width=str((x1 - x0) / 72), height=str((y1 - y0) / 72), fixedsize="true")

    def width(self, label):
        return max(self.font.getlength(t) for t in label.split("\n"))

    def text(self, x, y, label, color=TEXT):
        """Left-aligned text whose left edge is x (cluster titles and edge labels)."""
        multi = "\n" in label
        self.node(x + self.width(label) / 2, y, label="".join(t + "\\l" for t in label.split("\n")) if multi else label,
                  shape="plain", fontcolor=color)

    def icon(self, x, y, cls, label):
        path, w, h = icon_png(cls, label)
        self.node(x, y, label=label, image=path, shape="none", labelloc="b", width=str(w), height=str(h),
                  imagescale="true", fixedsize="true")

    def sri(self, x, y):
        """Official SRI logo (white + red, for dark backgrounds), untouched."""
        self.node(x, y, label="", image=svg_icon("sri"), shape="none", width="1.5", height="0.4",
                  imagescale="true", fixedsize="true")

    def edge(self, *pts):
        """Polyline with the arrowhead at the last point."""
        (px, py), (ex, ey) = pts[-2], pts[-1]
        d = ((ex - px) ** 2 + (ey - py) ** 2) ** 0.5
        line = [*pts[:-1], (ex - 10 * (ex - px) / d, ey - 10 * (ey - py) / d)]
        spline = [line[0]]
        for a, b in zip(line, line[1:]):
            spline += [a, b, b]
        self.n += 2
        a, b = f"p{self.n - 1}", f"p{self.n}"
        for name, (x, y) in ((a, pts[0]), (b, pts[-1])):
            self.g.node(name, pos=f"{x},{-y}!", label="", shape="point", style="invis", width="0.01")
        self.g.edge(a, b, pos=f"e,{ex},{-ey} " + " ".join(f"{x:.1f},{-y:.1f}" for x, y in spline))

    def render(self, name):
        self.g.render(outfile=str(OUT / f"{name}.png"), neato_no_op=2, cleanup=True)


def apps(c, t, billing, signing):
    for pos, name, libs in ((billing, "billapp", "libs"), (signing, "signapp", "lib")):
        c.icon(*pos, Kotlin, f"{t[name]}\nKotlin Multiplatform\n{t[libs]}")


def resumen(lang, t):
    """Overview. Monolith and the invoicing app sit at both sides of SRI and certificate validation, so no edge crosses."""
    c = Canvas()
    c.icon(185, 30, Python, t["agent"])
    c.icon(45, 150, Angular, t["web"])
    c.icon(185, 150, Spring, t["mono"])
    c.sri(350, 85)
    c.rect(290, 195, 410, 245, t["val1"])
    c.icon(515, 150, Kotlin, t["billapp"])
    c.icon(515, 265, Kotlin, t["signapp"])
    c.edge((76, 138), (154, 138))
    c.edge((185, 118), (185, 64))
    c.text(194, 92, "MCP", MUTED)
    c.edge((216, 132), (294, 92))
    c.edge((216, 148), (292, 200))
    c.edge((482, 132), (408, 92))
    c.edge((482, 148), (408, 200))
    c.edge((482, 258), (412, 235))
    c.render(f"facturacion-resumen.{lang}")


def resumen_movil(lang, t):
    c = Canvas()
    c.icon(170, 30, Angular, t["web"])
    c.icon(170, 135, Spring, t["mono"])
    c.icon(298, 142, Python, t["agent2"])
    c.sri(62, 245)
    c.rect(204, 222, 324, 272, t["val1"])
    c.icon(170, 365, Kotlin, t["billapp"])
    c.icon(300, 365, Kotlin, t["signapp"])
    c.edge((170, 73), (170, 101))
    c.edge((198, 122), (270, 122))
    c.text(220, 110, "MCP", MUTED)
    c.edge((136, 140), (70, 228))
    c.edge((204, 154), (254, 222))
    c.edge((136, 350), (70, 262))
    c.edge((192, 322), (240, 272))
    c.edge((298, 322), (284, 272))
    c.render(f"facturacion-resumen-movil.{lang}")


def detalle(lang, t):
    c = Canvas()
    c.rect(245, 0, 610, 125)     # accounting agent
    c.rect(0, 160, 640, 600)     # with a server
    c.rect(270, 188, 590, 480)   # monolith
    c.rect(780, 262, 1060, 478)  # external services
    c.rect(280, 618, 720, 868)   # device
    c.text(259, 18, t["agent_t"])
    c.text(14, 178, t["server"])
    c.text(284, 206, t["mono_t"])
    c.text(794, 280, t["ext"])
    c.text(294, 848, t["dev"])

    c.icon(515, 72, svg_cls("modelcontextprotocol"), t["mcp"])
    c.rect(266, 54, 426, 90, t["rag"])
    c.icon(70, 340, Angular, t["web_t"])
    c.icon(70, 455, svg_cls("keycloak"), "Keycloak")
    c.rect(466, 232, 564, 268, t["asst"])
    c.rect(345, 312, 455, 348, t["bill"])
    c.rect(365, 412, 435, 448, t["sig"])
    c.icon(330, 553, PostgreSQL, "PostgreSQL")
    c.icon(485, 553, svg_cls("vault"), "Vault")
    c.sri(900, 330)
    c.rect(798, 405, 1002, 455, t["val"])
    apps(c, t, (620, 748), (400, 748))

    c.edge((70, 305), (70, 250), (466, 250))
    c.text(160, 238, "chat", MUTED)
    c.edge((112, 330), (270, 330))
    c.text(150, 318, "REST + JWT", MUTED)
    c.edge((70, 386), (70, 422))
    c.text(79, 404, t["login"], MUTED)
    c.edge((270, 455), (102, 455))
    c.text(130, 443, t["token"], MUTED)
    c.edge((400, 348), (400, 412))
    c.text(409, 380, "XAdES", MUTED)
    c.edge((330, 480), (330, 522))
    c.text(339, 501, t["schema2"], MUTED)
    c.edge((485, 480), (485, 522))
    c.text(494, 501, t["vault"], MUTED)
    c.edge((515, 232), (515, 108))
    c.text(524, 143, "MCP", MUTED)
    c.edge((455, 330), (844, 330))
    c.text(645, 318, t["soap"], MUTED)
    c.edge((435, 430), (798, 430))
    # apps: the signing app goes over the invoicing one; the invoicing SOAP runs outside, right of the validation box
    c.edge((400, 682), (400, 640), (860, 640), (860, 455))
    c.edge((700, 710), (940, 710), (940, 455))
    c.edge((700, 755), (1032, 755), (1032, 330), (956, 330))
    c.text(790, 743, "SOAP", MUTED)
    c.render(f"facturacion-detalle.{lang}")


def detalle_servidor(lang, t):
    c = Canvas()
    c.rect(0, 0, 364, 150)     # accounting agent
    c.rect(0, 185, 364, 706)   # with a server
    c.rect(180, 215, 356, 691)  # monolith
    c.rect(80, 756, 364, 926)  # external services
    c.text(12, 27, t["agent_t2"])
    c.text(12, 202, t["server"])
    c.text(192, 244, t["mono_t2"])
    c.text(92, 776, t["ext"])

    c.rect(12, 74, 172, 110, t["rag"])
    c.icon(289, 92, svg_cls("modelcontextprotocol"), t["mcp"])
    c.icon(45, 385, Angular, t["web_t"])
    c.icon(46, 500, svg_cls("keycloak"), "Keycloak")
    c.icon(46, 580, PostgreSQL, "PostgreSQL")
    c.rect(240, 278, 338, 314, t["asst"])
    c.rect(190, 364, 300, 400, t["bill"])
    c.rect(210, 474, 280, 510, t["sig"])
    c.icon(46, 666, svg_cls("vault"), "Vault")
    c.rect(100, 810, 304, 860, t["val"])
    c.sri(202, 898)

    c.edge((45, 350), (45, 296), (240, 296))
    c.text(100, 284, "chat", MUTED)
    c.edge((87, 382), (180, 382))
    c.text(98, 361, "REST +\nJWT", MUTED)
    c.edge((45, 431), (45, 470))
    c.text(54, 451, t["login"], MUTED)
    c.edge((180, 500), (80, 500))
    c.text(92, 479, t["token2"], MUTED)
    c.edge((180, 574), (86, 574))
    # labels that end next to a line or border are placed by their right edge
    c.text(176 - c.width(t["schema2"]), 553, t["schema2"], MUTED)
    c.edge((180, 660), (86, 660))
    c.text(176 - c.width(t["vault2"]), 628, t["vault2"], MUTED)
    c.edge((245, 400), (245, 474))
    c.text(254, 437, "XAdES", MUTED)
    c.edge((289, 278), (289, 130))
    c.text(298, 168, "MCP", MUTED)
    c.edge((245, 510), (245, 810))
    c.edge((300, 382), (342, 382), (342, 898), (258, 898))
    c.text(336 - c.width(t["soap2"]), 731, t["soap2"], MUTED)  # next to the Invoicing -> SRI line
    c.render(f"facturacion-detalle-servidor.{lang}")


def detalle_dispositivo(lang, t):
    c = Canvas()
    c.rect(0, 0, 364, 210)     # device
    c.rect(60, 255, 364, 448)  # external services
    c.text(12, 27, t["dev2"])
    c.text(72, 432, t["ext"])
    apps(c, t, (118, 137), (282, 137))
    c.rect(100, 290, 328, 340, t["val"])
    c.sri(214, 385)
    c.edge((150, 210), (150, 290))
    c.edge((282, 210), (282, 290))
    c.edge((46, 137), (24, 137), (24, 385), (158, 385))
    c.text(31, 235, "SOAP", MUTED)
    c.render(f"facturacion-detalle-dispositivo.{lang}")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for lang, t in TEXTS.items():
        for fn in (resumen, resumen_movil, detalle, detalle_servidor, detalle_dispositivo, arquitectura):
            fn(lang, t)
