# Paleta "signal"

Fondo tinta oscura con dos señales: cian (enlaces, acción primaria) y ámbar (marcadores, foco), inspiradas en terminal y logs. Tokens en `src/styles/global.css`.

| Token | Hex | Uso | Contraste sobre `--bg` | Sobre `--surface` |
|---|---|---|---|---|
| `--bg` | `#0B1020` | fondo | n/a | n/a |
| `--surface` | `#131B2E` | tarjetas | n/a | n/a |
| `--line` | `#24304A` | bordes (decorativo) | 1.44 | 1.30 |
| `--text` | `#E6EAF2` | texto | 15.70 | 14.23 |
| `--muted` | `#94A0B8` | texto secundario | 7.19 | 6.52 |
| `--primary` | `#22D3EE` | enlaces, CTA | 10.48 | 9.49 |
| `--accent` | `#F5A524` | marcadores, foco | 9.28 | 8.41 |
| `--ok` | `#34D399` | estado disponible | 9.85 | 8.93 |

Todo texto supera WCAG AA (4.5:1) y AAA (7:1) salvo `--muted` sobre `--surface` (6.52, AA). Texto `--bg` sobre botón `--primary`: 10.48.

Tipografía: IBM Plex Sans (texto) + IBM Plex Mono (acentos), vía Fonts API de Astro.

## Excepciones (no son colores de marca)

| Valor | Dónde | Por qué |
|---|---|---|
| Blanco translúcido y negro translúcido | `--glass`, `--glass-rim`, `--glass-shadow`, `--glass-line` y fondos hover/actual de `#site-menu a` | Solo el efecto de vidrio de la cabecera |
| Negro opaco (`#000`) | Degradados de máscara CSS (cabecera, `.marquee`) | Nunca se pinta: solo define la transparencia de la máscara |
