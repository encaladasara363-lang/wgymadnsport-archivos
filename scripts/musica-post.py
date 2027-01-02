"""Música propia para los reels de redes WGYMADNSPORT (sin canciones con derechos).
Regla de la dueña (02-01-2027): todos los post con música, y cada uno con una música DISTINTA.
Uso: python3 scripts/musica-post.py <salida.wav> <segundos> <semilla>
La semilla (un número o texto, ej. el nombre del post) elige estilo, tempo, tonalidad, progresión,
sonidos y melodía; semillas distintas dan músicas distintas. Anotar en contenido/redes/publicadas.md
la semilla y el estilo que imprime el script, para no repetir."""
import numpy as np, wave, sys, hashlib
out, dur = sys.argv[1], float(sys.argv[2]); sem = sys.argv[3] if len(sys.argv) > 3 else "wgym"
seed = int(hashlib.sha256(sem.encode()).hexdigest()[:8], 16); rng = np.random.default_rng(seed)
SR = 44100; N = int(dur * SR); mix = np.zeros(N + SR)
def poner(s, t, v=1.0):
    i = int(t * SR)
    if i >= len(mix): return
    j = min(len(mix), i + len(s)); mix[i:j] += s[:j - i] * v
def hz(n): return 440 * 2 ** ((n - 69) / 12)
ESTILOS = {  # nombre: (bpm min, bpm max, patrón bombo 16 pasos, caja, hat)
 "house":   (120, 128, "x...x...x...x...", "....x.......x...", "..x...x...x...x."),
 "trap":    (136, 150, "x.........x.....", "........x.......", "x.x.x.x.x.xxx.x."),
 "rock":    (110, 124, "x.....x.x.......", "....x.......x...", "x.x.x.x.x.x.x.x."),
 "hiphop":  ( 88,  96, "x......x..x.....", "....x.......x...", "x.x.x.x.x.x.x.x."),
 "techno":  (128, 134, "x...x...x...x...", "....x.......x...", "xxxxxxxxxxxxxxxx"),
 "reggaeton":( 92, 100, "x..x..x.x..x..x.", "...x..x....x..x.", "x.x.x.x.x.x.x.x."),
}
nombre = list(ESTILOS)[rng.integers(len(ESTILOS))]
bmin, bmax, PK, PS, PH = ESTILOS[nombre]; bpm = int(rng.integers(bmin, bmax + 1))
raiz = 45 + int(rng.integers(0, 12)); menor = rng.random() < .75
PROGS = [[0, 5, 3, 7], [0, 3, 5, 4], [0, 8, 3, 10], [0, 10, 8, 7], [0, 5, 10, 3], [0, 7, 8, 5]]
prog = PROGS[rng.integers(len(PROGS))]
esc = [0, 2, 3, 5, 7, 8, 10] if menor else [0, 2, 4, 5, 7, 9, 11]
onda = ["sierra", "cuadrada", "seno"][rng.integers(3)]
def osc(f, t):
    if onda == "sierra": return 2 * (t * f % 1) - 1
    if onda == "cuadrada": return np.sign(np.sin(2 * np.pi * f * t))
    return np.sin(2 * np.pi * f * t)
def bombo():
    t = np.arange(int(.4 * SR)) / SR; f = 45 + (90 + 40 * rng.random()) * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)
def caja():
    t = np.arange(int(.2 * SR)) / SR
    return (rng.standard_normal(len(t)) * .6 + np.sin(2 * np.pi * 190 * t) * .5) * np.exp(-t * 20) * .45
def hat():
    s = np.diff(rng.standard_normal(int(.04 * SR)), prepend=0); return s * np.exp(-np.arange(len(s)) / SR * 90) * .16
def bajo(n, l):
    t = np.arange(int(l * SR)) / SR; return np.tanh(osc(hz(n), t) * 2) * np.exp(-t * 2.5) * .33
def acorde(n, l):
    t = np.arange(int(l * SR)) / SR; tc = [0, 3 if menor else 4, 7]
    s = sum(osc(hz(n + 12 + k), t) * .5 for k in tc); env = np.minimum(1, t / .03) * np.exp(-t * .9)
    return s * env * .05
def nota(n, l):
    t = np.arange(int(l * SR)) / SR; return (np.sin(2 * np.pi * hz(n) * t) + .3 * osc(hz(n), t)) * np.exp(-t * 5) * .12
paso = 60 / bpm / 4; t = 0; k = 0
melo = [int(rng.integers(0, 7)) for _ in range(16)]; ritmo = [rng.random() < .45 for _ in range(16)]
while t < dur:
    p = k % 16; compas = (k // 16) % 4; r = raiz + prog[compas]
    if PK[p] == "x": poner(bombo(), t, .95)
    if PS[p] == "x": poner(caja(), t, .8)
    if PH[p] == "x": poner(hat(), t)
    if p == 0: poner(acorde(r, 16 * paso), t)
    if p % 4 == 0 or (nombre in ("house", "techno") and p % 4 == 2): poner(bajo(r - 12, paso * 1.8), t)
    if k >= 32 and ritmo[p]: poner(nota(raiz + 24 + esc[melo[p]], paso * 2), t)
    t += paso; k += 1
fin = np.linspace(1, 0, int(1.2 * SR)); mix[N - len(fin):N] *= fin
m = np.tanh(mix[:N] * 1.4); m = m / (abs(m).max() + 1e-9) * .88
with wave.open(out, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m * 32767).astype("<i2").tobytes())
print(f"música: semilla «{sem}» · {nombre} {bpm} BPM · {'menor' if menor else 'mayor'} · {onda}")
