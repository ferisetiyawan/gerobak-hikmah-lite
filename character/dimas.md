# Dimas

## Profil

| | |
|---|---|
| Nama | Dimas |
| Usia | sekitar 11 tahun, sebaya Raka *(perkiraan)* |
| Peran | Anak orang kaya di Gang Melati, teman sekaligus rival Raka |
| Sifat | Rapi, percaya diri, kadang pamer dan sok, tapi sebenarnya kesepian karena orang tuanya sibuk. Bisa ceroboh (merekam dan menyebar video Mbah Ijah, Eps 18) tapi mau minta maaf |
| Ciri khas | Kemeja putih bersih berkerah, rambut hitam disisir rapi ke samping, kulit lebih terang |
| Kebiasaan | Datang dengan barang baru (sepeda baru, jam tangan), memegang ponsel, berdiri tegak dengan dagu sedikit terangkat |

### Hubungan

- **Raka**: teman dan rival. Raka iri pada Dimas, padahal Dimas iri pada meja makan Raka yang hangat (Eps 14).
- **Bima**: adik laki-lakinya, 6 tahun (Eps 15).
- **Ayah Dimas**: berjas abu-abu dan berdasi merah, sibuk bekerja.
- **Mbah Ijah**: pernah ia salah sangka mencuri roti (Eps 18).
- **Pak Darto**: pernah ia tawar dawet spesialnya sepuluh kali lipat (Eps 21).

## Palet warna (dari kode video)

| Bagian | Hex |
|---|---|
| Kulit | `#efc59a` (kuning langsat, lebih terang dari Raka) |
| Rambut | `#1f1f1f` |
| Kemeja | `#f4f2ea` (putih gading) |
| Garis kerah V | `#c9c4b6` (abu muda) |
| Celana | `#7a8aa0` (biru keabuan) |
| Varian baju koko (Lebaran) | baju `#ffffff`, kancing emas `#c9a227`, saku bros merah `#e63946` |
| Varian sarung | sarung `#5a7a4a` (hijau tua) |

## Siluet dan proporsi

- Sedikit lebih tinggi dari Raka (skala 5.3).
- Rambut hitam rapi, disisir menyamping dengan belahan, menutup dahi miring dari kanan ke kiri. Sama sekali tidak jabrik (kontras dengan Raka).
- Kemeja putih gading lengan panjang, kerah kecil berbentuk V di leher.
- Celana panjang biru keabuan, rapi.

## Ekspresi kunci

| Ekspresi | Ciri |
|---|---|
| Netral percaya diri | Senyum tipis, dagu sedikit terangkat |
| Pamer / sombong | Mata setengah terpejam, senyum miring, alis satu naik |
| Senang | Senyum lebar |
| Kesepian | Mulut datar, mata menatap ke bawah, bahu turun |
| Kaget | Mulut bulat, alis naik |
| Menyesal | Kepala menunduk, alis naik di tengah, tangan di belakang punggung |
| Menangis | Air mata biru (Eps 16) |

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

Character: Dimas, an 11-year-old boy from a wealthy family, neat and
confident. Fair light-tan skin (#efc59a), lighter than the other kids. Neat
glossy black hair (#1f1f1f) combed smoothly to one side with a clean part,
covering the forehead diagonally; absolutely not spiky. Crisp long-sleeved
off-white shirt (#f4f2ea) with a small light grey (#c9c4b6) V collar line at
the neck. Tidy grey-blue trousers (#7a8aa0), feet the same color. Standing
straight with the chin slightly raised and a small confident smile.

Full body, standing, front three-quarter view facing slightly right, arms
relaxed at the sides, centered, feet near the bottom, generous empty space
above the head.
Flat solid chroma green (#00B140) background, perfectly even, no shadow, no text.

Avoid: 3D render, realistic, photorealistic, anime, manga, chibi sparkly eyes,
detailed fingers, nose, spiky hair, necktie, jacket, black outlines, line art,
gradients, textures, noise, glossy highlights, background scenery, props not
mentioned, text, letters, watermark, logo, border, frame, grid lines, multiple
characters, extra limbs, cropped head or feet, drop shadow.
```

### Varian

- **Baju koko Lebaran**: ganti kemeja dengan baju koko putih bersih `#ffffff`, satu garis kancing emas kecil `#c9a227` di tengah, hiasan kecil merah `#e63946` di saku kanan.
- **Sarung**: tambahkan sarung hijau tua `#5a7a4a` dari pinggang sampai lutut di atas kemeja putih.
- **Dengan ponsel**: memegang ponsel hitam di tangan kanan setinggi dada.

## 2. Lembar ekspresi (lampirkan gambar dasar)

```
Using the attached image of Dimas as the exact reference, create an expression
sheet of the SAME character in the SAME flat vector style and colors: a clean
3 x 3 grid of head-and-shoulders portraits on a flat light grey (#EDEDED)
background, all the same size and angle.
1) confident neutral, faint smile, chin slightly raised
2) showing off: half-closed eyes, lopsided smirk, one eyebrow raised
3) happy: wide smile
4) lonely: flat mouth, looking down, shoulders dropped
5) surprised: small round "o" mouth, brows raised
6) guilty and sorry: head lowered, inner brows raised
7) crying: light blue (#7fc8f8) tears, mouth wobbling
8) annoyed: brows down, mouth pressed to one side
9) shy grateful smile, light blush
Keep the neat side-combed black hair and off-white shirt identical in every cell.
No text, no labels, no numbers.
Avoid: 3D, realistic, anime, outlines, nose, spiky hair, gradients, text, labels.
```

## 3. Turnaround (lampirkan gambar dasar)

```
Using the attached image of Dimas as the exact reference, draw a character
turnaround of the SAME character in the SAME flat vector style: four full-body
views side by side, equal size, feet on one baseline: front, three-quarter,
side profile facing right, back. The hair stays neat and smooth in every view.
Flat light grey (#EDEDED) background. No text, no labels, no guide lines.
```

## 4. Pose untuk animasi (skill character-animation, Mode 2)

Base plate latar hijau `#00B140` (kemejanya putih, jadi jangan pakai latar putih).

### `poses_dimas_pamer.json` (12 frame, melihat jam tangan lalu pamer)

```json
[
  {"pose": "Standing straight, arms at the sides, faint smile, chin slightly raised.", "eyes": "Eyes open."},
  {"pose": "Left arm starting to lift in front of the chest, wrist turning up.", "eyes": "Eyes open."},
  {"pose": "Left forearm raised horizontally in front of the chest as if showing a wristwatch, right hand still at the side.", "eyes": "Eyes looking down at the wrist."},
  {"pose": "Left forearm raised in front of the chest, head tilted down toward the wrist.", "eyes": "Eyes looking down at the wrist."},
  {"pose": "Left forearm raised, head lifting, lopsided smirk.", "eyes": "Eyes half closed, one eyebrow raised."},
  {"pose": "Left forearm pushed forward toward the viewer, showing off, smug smirk.", "eyes": "Eyes half closed, one eyebrow raised."},
  {"pose": "Left forearm pushed forward, head tilted 4 degrees left, smirk.", "eyes": "Eyes half closed."},
  {"pose": "Left forearm pushed forward, head tilted 4 degrees right, smirk.", "eyes": "Eyes half closed."},
  {"pose": "Left forearm returning toward the chest.", "eyes": "Eyes open."},
  {"pose": "Left arm lowering, chin raised.", "eyes": "Eyes open."},
  {"pose": "Arms at the sides, faint smile.", "eyes": "Eyes fully closed in a blink."},
  {"pose": "Standing straight, arms at the sides, faint smile, chin slightly raised.", "eyes": "Eyes open."}
]
```

### `poses_dimas_sedih.json` (8 frame, bahu turun dan menunduk kesepian)

```json
[
  {"pose": "Standing straight, arms at the sides, flat mouth.", "eyes": "Eyes open."},
  {"pose": "Shoulders dropping slightly, head starting to lower.", "eyes": "Eyes looking down."},
  {"pose": "Shoulders dropped, head lowered 6 degrees, flat mouth.", "eyes": "Eyes looking down."},
  {"pose": "Shoulders dropped, head lowered 8 degrees, mouth slightly down.", "eyes": "Eyes half closed, looking down."},
  {"pose": "Shoulders dropped, head lowered 8 degrees, small sigh.", "eyes": "Eyes closed."},
  {"pose": "Shoulders rising slightly, head lowered.", "eyes": "Eyes half open."},
  {"pose": "Head lifting a little.", "eyes": "Eyes open, looking down."},
  {"pose": "Standing straight, arms at the sides, flat mouth.", "eyes": "Eyes open."}
]
```

### Ide pose lain

- Merekam dengan ponsel (dua tangan memegang ponsel di depan wajah).
- Naik sepeda (butuh gambar sepeda terpisah).
- Jatuh tersungkur lalu bangun (Eps 16), lebih cocok sebagai keyframe banyak tanpa interpolasi.
