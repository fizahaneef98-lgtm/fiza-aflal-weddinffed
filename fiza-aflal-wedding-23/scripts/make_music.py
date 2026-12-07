"""Original, copyright-free background waltz for the invitation (music box + harp + soft pad).
Composed and synthesised from scratch. Run: python3 scripts/make_music.py -> public/audio/wedding-waltz.wav
then encode to mp3 with ffmpeg (see README)."""
import numpy as np
import wave, os

SR = 44100
BPM = 72
BEAT = 60 / BPM
rng = np.random.default_rng(7)


def mtof(m):
    return 440 * 2 ** ((m - 69) / 12)


def env(n, attack, decay_rate):
    t = np.arange(n) / SR
    a = np.clip(t / attack, 0, 1)
    return a * np.exp(-t * decay_rate)


def pluck(m, dur, vel=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = mtof(m)
    s = np.zeros(n)
    for k in range(1, 7):
        s += np.sin(2 * np.pi * f * k * t) / k ** 1.6 * np.exp(-t * (1.6 + k * 1.3))
    return s * np.clip(t / 0.004, 0, 1) * vel


def musicbox(m, dur, vel=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = mtof(m) * (1 + 0.0015 * np.sin(2 * np.pi * 5.2 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = (np.sin(ph) + 0.32 * np.sin(2 * ph) * np.exp(-t * 3) + 0.12 * np.sin(3 * ph) * np.exp(-t * 5)
         + 0.07 * np.sin(4.2 * ph) * np.exp(-t * 9))
    return s * env(n, 0.003, 1.7) * vel


def pad(notes, dur, vel=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for m in notes:
        f = mtof(m)
        for d in (-0.0018, 0.0018):
            s += np.sin(2 * np.pi * f * (1 + d) * t) + 0.25 * np.sin(4 * np.pi * f * (1 + d) * t)
    e = np.clip(t / 0.9, 0, 1) * np.clip((dur - t) / 0.9, 0, 1)
    return s * e * vel / len(notes)


# chord: (bass, [upper tones])
C = {
    "D": (50, [62, 66, 69]), "A/C#": (49, [61, 64, 69]), "Bm": (47, [62, 66, 71]),
    "F#m/A": (45, [61, 66, 69]), "G": (43, [62, 67, 71]), "D/F#": (42, [62, 66, 69]),
    "Em": (40, [64, 67, 71]), "A": (45, [61, 64, 69]), "F#m": (42, [61, 66, 69]),
}
chords = ["D", "A/C#", "Bm", "F#m/A", "G", "D/F#", "Em", "A",
          "D", "A/C#", "Bm", "F#m", "G", "A", "D", "D",
          "G", "A", "F#m", "Bm", "Em", "A", "G", "A"]
melody = [
    [(78, 2), (76, 1)], [(76, 2), (74, 1)], [(74, 1.5), (73, .5), (74, 1)], [(73, 3)],
    [(71, 2), (74, 1)], [(78, 2), (81, 1)], [(79, 1), (78, 1), (76, 1)], [(76, 3)],
    [(78, 2), (79, 1)], [(81, 2), (76, 1)], [(78, 1), (79, 1), (81, 1)], [(81, 2), (78, 1)],
    [(83, 1.5), (81, .5), (79, 1)], [(78, 1), (76, 1), (73, 1)], [(74, 3)], [(74, 2), (None, 1)],
    [(71, 1), (74, 1), (79, 1)], [(81, 2), (79, 1)], [(78, 1), (76, 1), (73, 1)], [(74, 3)],
    [(79, 1), (78, 1), (76, 1)], [(76, 1.5), (78, .5), (76, 1)], [(74, 1), (76, 1), (78, 1)], [(76, 3)],
]

bars = len(chords)
total = bars * 3 * BEAT
tail = 4.0
N = int(SR * (total + tail))
L = np.zeros(N)
R = np.zeros(N)


def add(buf, sig, start, pan=0.0):
    i = int(start * SR)
    if i < 0:
        sig, i = sig[-i:], 0
    j = min(N, i + len(sig))
    gl, gr = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    L[i:j] += sig[: j - i] * gl
    R[i:j] += sig[: j - i] * gr


for b in range(bars):
    t0 = b * 3 * BEAT
    bass, up = C[chords[b]]
    # soft string pad
    add(None, pad(up + [bass + 12], 3 * BEAT + 1.2, 0.11), t0 - 0.3, 0.0)
    # flowing harp arpeggio: 6 eighths
    arp = [bass, up[0], up[1], up[2] + 12 if up[2] + 12 < 84 else up[2], up[1], up[0]]
    for k, m in enumerate(arp):
        vel = 0.36 if k == 0 else 0.26
        add(None, pluck(m, 2.6, vel), t0 + k * BEAT / 2, -0.35 + k * 0.06)
    # melody
    tt = t0
    for m, d in melody[b]:
        if m is not None:
            v = 0.42 if b < 8 else 0.46
            add(None, musicbox(m, 3.2, v), tt + rng.uniform(0, 0.008), 0.25)
            add(None, musicbox(m + 12, 1.6, v * 0.12), tt, 0.4)  # sparkle octave
        tt += d * BEAT

# simple stereo reverb by FFT convolution with decaying noise
irn = int(SR * 2.4)
tir = np.arange(irn) / SR
ir_l = rng.normal(0, 1, irn) * np.exp(-tir * 2.6)
ir_r = rng.normal(0, 1, irn) * np.exp(-tir * 2.6)
ir_l[:int(0.012 * SR)] = 0
ir_r[:int(0.017 * SR)] = 0


def conv(x, h):
    n = len(x) + len(h)
    nfft = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(h, nfft), nfft)[: len(x)]


wl = conv(L, ir_l)
wr = conv(R, ir_r)
wl /= np.max(np.abs(wl)) + 1e-9
wr /= np.max(np.abs(wr)) + 1e-9
dl = L / (np.max(np.abs(L)) + 1e-9)
dr = R / (np.max(np.abs(R)) + 1e-9)
outL = dl * 0.78 + wl * 0.35
outR = dr * 0.78 + wr * 0.35

# seamless loop: fold the tail back onto the start
loopN = int(SR * total)
outL[: N - loopN] += outL[loopN:]
outR[: N - loopN] += outR[loopN:]
outL, outR = outL[:loopN], outR[:loopN]

# gentle soft-clip + normalise
st = np.stack([outL, outR], 1)
st = np.tanh(st * 1.1)
st /= np.max(np.abs(st))
st *= 0.89
pcm = (st * 32767).astype(np.int16)

out = os.path.join(os.path.dirname(__file__), "..", "scripts", "wedding-waltz.wav")
with wave.open(out, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("wrote", out, f"{total:.1f}s")
