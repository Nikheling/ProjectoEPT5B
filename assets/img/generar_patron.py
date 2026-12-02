"""
Genera doodle-pattern.svg: un patrón seamless y denso (estilo fondo de WhatsApp)
con doodles de emprendimiento y Design Thinking.

Uso:  python generar_patron.py            -> escribe doodle-pattern.svg al lado
      python generar_patron.py --seed 7   -> otra distribución

Cómo funciona:
- Divide el mosaico en celdas; en cada celda pone un doodle grande con giro y
  tamaño al azar, y en las esquinas de las celdas, relleno pequeño (puntos, +, chispas).
- Si un doodle toca un borde, se copia también en el borde opuesto, así el
  mosaico se repite sin cortes.
"""
import argparse
import math
import random
from pathlib import Path

# Doodles en una caja de 48x48 (centro 24,24). Trazo de marcador, sin relleno.
C = lambda cx, cy, r: f"M{cx} {cy}m-{r} 0a{r} {r} 0 1 0 {2*r} 0a{r} {r} 0 1 0 -{2*r} 0"

DOODLES = {
    "foco": "M24 4C14 4 10 11 10 18c0 6 4 9 6 13h16c2-4 6-7 6-13C38 11 34 4 24 4z M17 36h14 M18 41h12 M20 22l2-3 2 3 2-3 2 3",
    "cubo": "M8 14l16-9 16 9v20l-16 9-16-9z M8 14l16 9 16-9 M24 23v20",
    "lupa": C(20, 20, 12) + " M29 29l12 12",
    "globo": "M4 8h40v24H18l-9 8v-8H4z M11 17h26 M11 24h16",
    "engranaje": C(24, 24, 9) + " " + C(24, 24, 3) + " M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4",
    "diamante": "M6 18l9-10h18l9 10-18 22z M6 18h36 M20 18l4 22 4-22",
    "estrella": "M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z",
    "compartir": C(12, 24, 5) + " " + C(36, 12, 5) + " " + C(36, 36, 5) + " M16 22l15-8M16 26l15 8",
    "libro": "M4 12c7-4 14-4 20 2 6-6 13-6 20-2v26c-7-4-14-4-20 2-6-6-13-6-20-2z M24 14v26",
    "nube": "M12 36c-8 0-9-10-2-12 0-8 10-11 15-6 3-7 15-7 16 1 8 0 9 12 1 17z",
    "lapiz": "M6 42l3-10 24-24 7 7-24 24z M9 32l7 7 M29 12l7 7",
    "corazon": "M24 40C8 29 5 20 8 13s14-8 16 1c2-9 13-8 16-1s0 16-16 27z",
    "cupcake": "M12 26l4 16h16l4-16z M8 26c0-9 7-15 16-15s16 6 16 15z M24 7v4",
    "maceta": "M10 24h28v5H10z M13 29h22l-3 14H16z M24 24c0-7-5-12-11-12 0 6 4 11 11 12z M24 24c0-9 5-14 12-15 0 8-5 13-12 15z",
    "ovillo": C(24, 24, 15) + " M12 16c8 2 16 10 20 21 M18 11c6 5 13 15 15 26 M9 28c8-3 19-1 26 5",
    "carrito": "M4 8h7l6 22h22l4-15H14 " + C(20, 38, 3) + " " + C(36, 38, 3),
    "ojo": "M4 24C13 11 35 11 44 24 35 37 13 37 4 24z " + C(24, 24, 6),
    "trofeo": "M14 6h20v11c0 7-4 12-10 12s-10-5-10-12z M14 10H7c0 7 3 10 7 10 M34 10h7c0 7-3 10-7 10 M24 29v7 M16 42h16l-2-6H18z",
    "tijera": C(14, 36, 6) + " " + C(34, 36, 6) + " M18 31L36 6 M30 31L12 6",
    "megafono": "M6 20v8h6l18 10V10L12 20z M12 28l3 10h5l-2-9 M36 18c3 2 3 10 0 12",
    "moneda": C(24, 24, 16) + " M28 18c-2-2-9-2-9 2s9 3 9 7-7 5-9 2 M24 14v20",
    "cohete": "M24 4c8 6 10 16 6 28h-12C14 20 16 10 24 4z " + C(24, 18, 3) + " M18 26l-6 8 7-2 M30 26l6 8-7-2 M21 36l3 7 3-7",
    "grafico": "M6 42h36 M10 42V28h6v14 M21 42V18h6v24 M32 42V10h6v32",
    "avion": "M4 22L44 6 34 42 24 28z M24 28l20-22 M24 28v12l5-6",
    "etiqueta": "M6 8h16l20 20-14 14L8 22z " + C(14, 15, 3),
    "bolsa": "M10 16h28l3 26H7z M17 16v-4a7 7 0 0 1 14 0v4",
    "puzzle": "M8 14h10c0-6 10-6 10 0h10v10c6 0 6 10 0 10v10H28c0-6-10-6-10 0H8V34c6 0 6-10 0-10z",
    "reloj": C(24, 24, 17) + " M24 13v11l7 5",
    "carita": C(24, 24, 17) + " M17 28c4 5 10 5 14 0 M18 19v2 M30 19v2",
    "paleta": "M24 6C12 6 5 14 5 23c0 9 8 13 13 11 3-1 4 3 7 5 9 3 18-5 18-15C43 13 35 6 24 6z " + C(15, 18, 2) + " " + C(24, 13, 2) + " " + C(33, 18, 2),
    "calculadora": "M10 4h28v40H10z M15 9h18v9H15z M16 25h2M23 25h2M30 25h2M16 32h2M23 32h2M30 32h2M16 39h2M23 39h2M30 39h2",
    "flecha": "M6 34c8-16 22-20 34-12 M32 16l8 6-8 6",
}

RELLENOS = {
    "punto": C(24, 24, 3),
    "mas": "M24 14v20M14 24h20",
    "anillo": C(24, 24, 7),
    "chispa": "M24 8v10M24 30v10M8 24h10M30 24h10",
    "garabato": "M6 24c5-8 8 8 12 0s8 8 12 0 8 8 12 0",
    "triangulo": "M24 12l12 20H12z",
}


def generar(seed: int, size: int = 480, celda: int = 40) -> str:
    rnd = random.Random(seed)
    nombres = list(DOODLES)
    bolsa: list[str] = []
    piezas = []  # (path, cx, cy, escala, giro)

    def siguiente_doodle() -> str:
        # "bolsa" barajada: no se repite un doodle hasta usar todos
        if not bolsa:
            bolsa.extend(rnd.sample(nombres, len(nombres)))
        return bolsa.pop()

    n = size // celda
    for fila in range(n):
        for col in range(n):
            x0, y0 = col * celda, fila * celda
            # Doodle principal de la celda
            if rnd.random() < 0.92:
                d = DOODLES[siguiente_doodle()]
                esc = rnd.uniform(0.68, 0.86)
            else:
                d = RELLENOS[rnd.choice(list(RELLENOS))]
                esc = rnd.uniform(0.5, 0.7)
            # filas alternas desplazadas media celda: rompe la sensación de cuadrícula
            desfase = celda / 2 if fila % 2 else 0
            cx = (x0 + celda / 2 + desfase + rnd.uniform(-5, 5)) % size
            cy = y0 + celda / 2 + rnd.uniform(-5, 5)
            piezas.append((d, cx, cy, esc, rnd.uniform(-28, 28)))
            # Relleno chiquito en la esquina de la celda
            if rnd.random() < 0.55:
                r = RELLENOS[rnd.choice(["punto", "mas", "anillo", "chispa"])]
                piezas.append((r, (x0 + desfase + rnd.uniform(-2, 2)) % size, y0 + rnd.uniform(-2, 2), 0.24, rnd.uniform(0, 90)))

    out = []
    for d, cx, cy, esc, giro in piezas:
        radio = 24 * esc * math.sqrt(2)
        # Copias para que el mosaico no tenga cortes en los bordes
        for dx in (-size, 0, size):
            for dy in (-size, 0, size):
                x, y = cx + dx, cy + dy
                if -radio <= x <= size + radio and -radio <= y <= size + radio:
                    out.append(
                        f'<path transform="translate({x:.1f} {y:.1f}) rotate({giro:.0f}) '
                        f'scale({esc:.2f}) translate(-24 -24)" stroke-width="{1.7 / esc:.2f}" d="{d}"/>'
                    )

    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">\n'
        f"<!-- Generado por generar_patron.py (seed {seed}). Patrón seamless de doodles. -->\n"
        '<g fill="none" stroke="#1f2416" stroke-linecap="round" '
        'stroke-linejoin="round">\n'
        + "\n".join(out)
        + "\n</g>\n</svg>\n"
    )


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--seed", type=int, default=5)
    args = ap.parse_args()
    destino = Path(__file__).with_name("doodle-pattern.svg")
    destino.write_text(generar(args.seed), encoding="utf-8")
    print(f"OK -> {destino}")
