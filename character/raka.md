# Raka

## Profil

| | |
|---|---|
| Nama | Raka |
| Usia | 11 tahun (kanon) |
| Peran | Tokoh utama hampir semua episode, sudut pandang penonton |
| Sifat | Keras kepala, gengsian, cepat menghakimi dan suka mengejek, tapi hatinya baik. Hampir di tiap episode ia salah sangka lalu belajar sesuatu |
| Ciri khas | Rambut hitam jabrik, kaos merah bergambar petir kuning |
| Kebiasaan | Tertawa paling keras, tangan di pinggang saat sok tahu, membanting pintu saat kesal |

### Hubungan

- **Bu Sari**: ibunya. Ayah Raka sudah meninggal dua tahun lalu (Eps 20), jadi Raka tinggal berdua dengan ibunya.
- **Dimas**: teman sebaya sekaligus rival. Raka sering iri dengan barang-barang Dimas (Eps 2, 14) dan pernah menertawakan Dimas yang jatuh saat lomba (Eps 16).
- **Mbah Ijah**: tetangga yang ia sayangi. Mbah memanggilnya "Le". Raka pernah mengejek lalu mengajari Mbah membaca (Eps 11).
- **Pak Darto**: langganan es dawet. Raka pernah menggantikannya berjualan saat ia sakit (Eps 10), dan membantu menghubungkan Pak Darto dengan putrinya, Laras (Eps 21).
- **Si Gembul**: kucing yang paling dekat dengannya (Eps 13, 16).
- **Bima**: adik Dimas yang pernah merobek layangannya (Eps 15).

## Palet warna (dari kode video)

| Bagian | Hex |
|---|---|
| Kulit | `#d9a374` |
| Kulit bayangan | `#c8925f` |
| Rambut | `#2b2b2b` |
| Kaos | `#d8402f` (merah bata) |
| Petir di kaos | `#ffd23f` (kuning) |
| Celana | `#2f4b7c` (jeans biru tua) |
| Mata dan alis | `#2b2b2b` |
| Rona pipi | `#e07a5f` (35% transparan) |
| Mulut terbuka | `#7a2a22` |
| Air mata | `#7fc8f8` |

## Siluet dan proporsi

- Paling pendek di antara tokoh manusia (skala 5.0). Kepala besar sekitar 1/3 tinggi badan.
- Rambut: jambul jabrik tajam seperti mahkota, lima sampai enam ujung runcing ke atas dan ke samping, poni jabrik di dahi.
- Kaos lengan panjang merah polos dengan petir kuning bergerigi di dada kiri (zig-zag, seperti logo petir).
- Celana panjang biru tua, kaki kecil membulat berwarna sama dengan celana (tidak ada sepatu terpisah).

## Ekspresi kunci (sesuai video)

| Ekspresi | Ciri |
|---|---|
| Netral | Mata titik, mulut garis datar pendek |
| Senang | Senyum melengkung kecil, alis santai |
| Ketawa mengejek | Mata menyipit seperti garis lengkung, alis turun ke tengah, mulut terbuka lebar setengah bulan |
| Sedih | Mulut melengkung ke bawah, alis naik di tengah |
| Menangis | Sedih plus air mata biru menetes dari bawah mata |
| Kaget | Mata titik membesar sedikit, mulut bulat kecil "o", alis naik tinggi |
| Marah / teriak | Alis turun tajam ke tengah, mulut terbuka lebar berteriak |
| Malu / menyesal | Kepala menunduk, mulut datar, rona pipi lebih merah |

---

## 1. Gambar dasar (prompt Gemini)

```
Flat 2D vector cartoon character in a simple modern explainer-animation style.
Clean flat colors with NO outlines and NO black strokes. Only one flat, slightly
darker shade for the far side of the shirt and for the back arm and back leg.
Big perfectly round head, about one third of the total body height. Small
rounded bell-shaped torso. Thick tube-like rubber-hose arms and legs with
rounded ends. Simple round mitten hands with no fingers. Small rounded feet.
Face: two solid black dot eyes, thin curved eyebrows, soft semi-transparent
pink-orange blush ovals on the cheeks, a tiny simple line mouth, NO nose.
Warm Indonesian tan skin tone. Minimal detail, friendly, very readable silhouette.

Character: Raka, an 11-year-old Indonesian boy, stubborn but kind-hearted.
Skin tan (#d9a374). Very spiky black hair (#2b2b2b) shaped like a crown of
sharp points sticking up and out, with a spiky fringe on the forehead.
Long-sleeved brick red t-shirt (#d8402f) with a bold yellow (#ffd23f) zig-zag
lightning bolt on the chest. Dark navy blue jeans (#2f4b7c), feet the same navy
color, no separate shoes. Confident slight smirk, one eyebrow a little raised.

Full body, standing, front three-quarter view facing slightly left, arms relaxed
at the sides, centered, feet near the bottom, generous empty space above the head.
Flat solid chroma green (#00B140) background, perfectly even, no shadow, no text.

Avoid: 3D render, realistic, photorealistic, anime, manga, chibi sparkly eyes,
detailed fingers, nose, black outlines, line art, gradients, textures, noise,
glossy highlights, background scenery, props not mentioned, text, letters,
watermark, logo, border, frame, grid lines, multiple characters, extra limbs,
cropped head or feet, drop shadow.
```

## 2. Lembar ekspresi (lampirkan gambar dasar)

```
Using the attached image of Raka as the exact reference, create an expression
sheet of the SAME character in the SAME flat vector style and colors: a clean
3 x 3 grid of head-and-shoulders portraits on a flat light grey (#EDEDED)
background, all the same size and angle.
1) neutral, flat short mouth line
2) happy, small curved smile
3) mocking laugh: eyes squeezed into curved lines, brows angled down to the
   center, wide open half-moon mouth (#7a2a22 inside)
4) sad: mouth curved down, inner eyebrows raised
5) crying: sad face with light blue (#7fc8f8) tear streaks under both eyes
6) surprised: small round "o" mouth, eyebrows raised high
7) angry shouting: brows sharply down, mouth wide open
8) embarrassed and guilty: head slightly lowered, flat mouth, stronger red blush
9) determined: slight frown, firm closed mouth
Keep the spiky black hair, red shirt and yellow lightning bolt identical in every
cell. No text, no labels, no numbers.
Avoid: 3D, realistic, anime, outlines, nose, gradients, text, labels, different
hairstyles, different shirt.
```

## 3. Turnaround (lampirkan gambar dasar)

```
Using the attached image of Raka as the exact reference, draw a character
turnaround of the SAME character in the SAME flat vector style: four full-body
views side by side, equal size, feet on one baseline: front, three-quarter,
side profile facing right, back. In the back view only the black spiky hair and
the plain red shirt are visible. Flat light grey (#EDEDED) background. No text,
no labels, no guide lines.
```

## 4. Pose untuk animasi (skill character-animation, Mode 2)

Base plate latar hijau `#00B140`. Simpan blok di bawah sebagai file JSON.

### `poses_raka_idle.json` (12 frame, napas + kedip, loop)

```json
[
  {"pose": "Standing relaxed, arms at the sides, chest neutral.", "eyes": "Eyes open, normal dot eyes."},
  {"pose": "Standing relaxed, chest rising very slightly, shoulders up a tiny bit.", "eyes": "Eyes open."},
  {"pose": "Chest at the top of a breath, shoulders slightly raised, head tilted 2 degrees right.", "eyes": "Eyes open."},
  {"pose": "Chest at the top of a breath, head tilted 2 degrees right.", "eyes": "Eyes open."},
  {"pose": "Chest lowering slightly, head returning upright.", "eyes": "Eyes open."},
  {"pose": "Standing relaxed, arms at the sides, chest neutral.", "eyes": "Eyes half closed."},
  {"pose": "Standing relaxed, arms at the sides, chest neutral.", "eyes": "Eyes fully closed, shown as short curved lines."},
  {"pose": "Standing relaxed, arms at the sides, chest neutral.", "eyes": "Eyes half open."},
  {"pose": "Chest rising very slightly.", "eyes": "Eyes open."},
  {"pose": "Chest at the top of a breath, head tilted 2 degrees left.", "eyes": "Eyes open."},
  {"pose": "Chest lowering, head returning upright.", "eyes": "Eyes open."},
  {"pose": "Standing relaxed, arms at the sides, chest neutral.", "eyes": "Eyes open."}
]
```

### `poses_raka_ejek.json` (12 frame, tangan di pinggang lalu ketawa mengejek)

```json
[
  {"pose": "Standing relaxed, arms at the sides, flat mouth.", "eyes": "Eyes open."},
  {"pose": "Both hands moving up toward the hips, slight smirk.", "eyes": "Eyes open."},
  {"pose": "Both fists on the hips, elbows out, chest pushed forward, smirk.", "eyes": "Eyes open, one eyebrow raised."},
  {"pose": "Fists on hips, leaning back slightly, mouth starting to open in a laugh.", "eyes": "Eyes narrowing."},
  {"pose": "Fists on hips, leaning back, wide open laughing mouth.", "eyes": "Eyes squeezed shut as curved lines, brows angled down."},
  {"pose": "Fists on hips, leaning back further, head tilted up, wide open laughing mouth.", "eyes": "Eyes squeezed shut as curved lines."},
  {"pose": "Fists on hips, leaning back, wide laughing mouth, shoulders bouncing up.", "eyes": "Eyes squeezed shut."},
  {"pose": "Fists on hips, leaning back, wide laughing mouth, shoulders down.", "eyes": "Eyes squeezed shut."},
  {"pose": "Fists on hips, returning upright, mouth closing into a big grin.", "eyes": "Eyes narrowing open."},
  {"pose": "Fists on hips, upright, smug grin.", "eyes": "Eyes open, one eyebrow raised."},
  {"pose": "Hands sliding down from the hips, smirk.", "eyes": "Eyes open."},
  {"pose": "Standing relaxed, arms at the sides, flat mouth.", "eyes": "Eyes open."}
]
```

Durasi yang disarankan untuk ejek: `--durations "1.3,0.9,1.5,0.9,1,1.4,0.8,0.8,1,1.5,0.9,1.3"`.

### Ide pose lain

- Melambai ke teman (tangan kanan naik, telapak bergoyang kiri-tengah-kanan).
- Menunduk menyesal (kepala turun pelan, tangan bertaut di depan).
- Mengintip dari balik tembok (badan condong ke samping).
- Berlari kecil (langkah kaki bergantian, lengan mengayun).
