# Si Gembul

## Profil

| | |
|---|---|
| Nama | Si Gembul |
| Jenis | Kucing kampung oranye belang, gendut |
| Peran | Maskot Gang Melati, sering jadi pemicu cerita atau penonton lucu di latar |
| Sifat | Rakus tapi setia, suka tidur di atas barang, penasaran, diam-diam peduli (mencuri ikan untuk tiga anak kucing, Eps 13) |
| Ciri khas | Badan bulat oranye dengan tiga belang gelap, moncong krem, kalung merah dengan lonceng kuning |
| Kebiasaan | Tidur meringkuk di atas meja atau kaleng, menjilat kaki, membawa barang di mulut (sendok, jam tangan Dimas di Eps 2), mengibaskan ekor |

### Hubungan

- **Raka**: paling dekat dengannya. Raka malu sekali waktu Gembul dituduh maling (Eps 13).
- **Pak Harjo**: pemilik warung ikan asin yang galak, pernah mengancam membuang Gembul (Eps 13).
- **Tiga anak kucing** (abu-abu, oranye belang, putih): yang ia beri makan diam-diam (Eps 13).
- Sempat jadi "juara" di Eps 16 (Piala untuk Gembul).

## Palet warna (dari kode video)

| Bagian | Hex |
|---|---|
| Bulu badan dan kepala | `#f19a3e` (oranye) |
| Belang punggung | `#d9772a` (oranye tua) |
| Kaki | `#e88a35` |
| Ekor | `#e07b24` |
| Moncong / dagu | `#fbe3c4` (krem) |
| Telinga dalam | `#f6b9a8` (pink) |
| Hidung | `#d9606a` (pink tua, segitiga kecil) |
| Mata | `#2b2b2b` (titik hitam) |
| Lidah | `#e86a7a` |
| Kalung | `#c8102e` (merah) |
| Lonceng | `#ffd23f` (kuning) |

## Siluet dan proporsi

- Badan oval gemuk seperti roti tawar, jauh lebih lebar daripada tinggi.
- Empat kaki pendek seperti tabung tebal dengan ujung bulat.
- Kepala bulat agak lonjong melebar di depan badan, dua telinga segitiga dengan bagian dalam pink.
- Moncong krem oval di bagian bawah wajah, hidung segitiga pink kecil. **Gembul satu-satunya tokoh yang punya hidung.** Tidak ada kumis.
- Tiga belang oranye tua melengkung di punggung.
- Ekor panjang tebal melengkung ke atas di belakang.
- Kalung merah tipis dengan lonceng kuning bulat di leher.
- Ukurannya kira-kira setinggi lutut Raka.

## Ekspresi kunci

| Ekspresi | Ciri |
|---|---|
| Netral | Mata titik, mulut tak terlihat |
| Tidur | Mata jadi garis lengkung ke bawah (seperti "u" terbalik) |
| Menjilat | Lidah pink kecil keluar |
| Kaget | Mata titik besar, telinga tegak, ekor mengembang |
| Merasa bersalah | Telinga turun ke samping, kepala menunduk |
| Puas | Mata terpejam lengkung, kepala terangkat |

---

## 1. Gambar dasar (prompt Gemini)

```
Flat 2D vector cartoon animal in a simple modern explainer-animation style.
Clean flat colors with NO outlines and NO black strokes. Only one flat, slightly
darker shade for the far legs. Minimal detail, very readable silhouette.

Character: Si Gembul, a chubby orange Indonesian alley cat, the mascot of the
neighborhood. Side view facing right, standing on four legs. Body is a fat
rounded loaf shape, much wider than tall, orange (#f19a3e) with three curved
darker orange (#d9772a) stripes across the back. Four short thick tube legs with
rounded ends (#e88a35). A round, slightly wide head at the front right of the
body with two triangle ears (pink inside, #f6b9a8). A cream oval muzzle
(#fbe3c4) on the lower face, a tiny pink triangle nose (#d9606a), two solid
black dot eyes, no whiskers, no visible mouth. A long thick tail (#e07b24)
curving up behind the body. A thin red collar (#c8102e) with a round yellow
bell (#ffd23f) at the neck. Calm, cute, slightly smug look.

Full body, centered, paws near the bottom, generous empty space around it.
Flat solid chroma green (#00B140) background, perfectly even, no shadow, no text.

Avoid: 3D render, realistic, photorealistic fur, anime, kawaii sparkly eyes,
whiskers, detailed claws, black outlines, line art, gradients, textures, noise,
glossy highlights, background scenery, text, letters, watermark, logo, border,
frame, grid lines, multiple animals, extra legs, cropped tail or paws, drop shadow.
```

### Varian

- **Tidur meringkuk**: `curled up asleep in a round ball, tail wrapped around the body, eyes closed as small downward curved lines`.
- **Menghadap depan (duduk)**: `sitting upright facing the viewer, front paws together, tail curled around the paws`.
- **Membawa barang**: `holding a small silver spoon (#c9cfd6) horizontally in its mouth`.
- **Tiga anak kucing** (Eps 13), prompt terpisah: `three tiny kittens in the same flat style, side by side: one grey (#9aa1aa), one orange striped like Gembul, one white (#f4f1ea), with pink noses and dot eyes`.

## 2. Lembar ekspresi dan pose (lampirkan gambar dasar)

```
Using the attached image of Si Gembul as the exact reference, create a pose and
expression sheet of the SAME cat in the SAME flat vector style and colors: a
clean 3 x 3 grid on a flat light grey (#EDEDED) background, every cell the same
scale.
1) standing side view, neutral
2) sitting upright facing the viewer
3) curled up sleeping, eyes as downward curved lines
4) licking a front paw, small pink tongue (#e86a7a)
5) surprised: big dot eyes, ears straight up, tail fluffed
6) guilty: ears flat to the sides, head lowered
7) smug and satisfied: eyes closed as curved lines, chin raised
8) walking mid-step
9) lying on its back, belly up, playful
Keep the orange color, three back stripes, cream muzzle and red collar with
yellow bell identical in every cell. No text, no labels, no numbers.
Avoid: 3D, realistic fur, anime, whiskers, outlines, gradients, text, labels.
```

## 3. Turnaround (lampirkan gambar dasar)

```
Using the attached image of Si Gembul as the exact reference, draw a turnaround
of the SAME cat in the SAME flat vector style: four views side by side, equal
scale, paws on one baseline: side facing right, three-quarter front, front,
back (tail up). Flat light grey (#EDEDED) background. No text, no labels.
```

## 4. Pose untuk animasi (skill character-animation, Mode 2)

Base plate latar hijau `#00B140`, posisi samping menghadap kanan. Kucing berkaki empat tetap termasuk subjek kaku, jadi pakai Mode 2. Untuk base plate yang lebar, ubah ukuran kanvas: `magick -size 1024x1024 xc:"#00B140" \( gembul.png -resize 820x \) -gravity south -geometry +0+60 -composite base_plate_gembul.png`.

### `poses_gembul_ekor.json` (12 frame, berdiri, ekor mengibas + kedip)

```json
[
  {"pose": "Standing side view, tail curving up and slightly back.", "eyes": "Eyes open."},
  {"pose": "Tail swinging a little forward, tip curling.", "eyes": "Eyes open."},
  {"pose": "Tail curved forward over the back, tip curled.", "eyes": "Eyes open."},
  {"pose": "Tail curved forward over the back, tip curled, head tilted up 3 degrees.", "eyes": "Eyes open."},
  {"pose": "Tail swinging back to upright.", "eyes": "Eyes half closed."},
  {"pose": "Tail upright.", "eyes": "Eyes closed as curved lines."},
  {"pose": "Tail swinging slightly backward.", "eyes": "Eyes half open."},
  {"pose": "Tail curved far back, tip curled.", "eyes": "Eyes open."},
  {"pose": "Tail curved far back, tip curled, head tilted down 3 degrees.", "eyes": "Eyes open."},
  {"pose": "Tail swinging back toward upright.", "eyes": "Eyes open."},
  {"pose": "Tail curving up, chest rising slightly.", "eyes": "Eyes open."},
  {"pose": "Standing side view, tail curving up and slightly back.", "eyes": "Eyes open."}
]
```

### `poses_gembul_jilat.json` (10 frame, duduk menjilat kaki depan)

Pakai base plate varian duduk.

```json
[
  {"pose": "Sitting upright, front paws together, tail around the paws.", "eyes": "Eyes open."},
  {"pose": "Right front paw lifting toward the mouth.", "eyes": "Eyes open."},
  {"pose": "Right front paw at the mouth, head lowering toward it.", "eyes": "Eyes half closed."},
  {"pose": "Head down on the raised paw, small pink tongue out licking.", "eyes": "Eyes closed as curved lines."},
  {"pose": "Head slightly up, tongue out, paw raised.", "eyes": "Eyes closed as curved lines."},
  {"pose": "Head down on the paw again, tongue out licking.", "eyes": "Eyes closed as curved lines."},
  {"pose": "Head lifting, tongue back in, paw still raised.", "eyes": "Eyes half open."},
  {"pose": "Right paw lowering.", "eyes": "Eyes open."},
  {"pose": "Paws together, chin raised, satisfied.", "eyes": "Eyes closed as curved lines."},
  {"pose": "Sitting upright, front paws together, tail around the paws.", "eyes": "Eyes open."}
]
```

### Ide pose lain

- Siklus jalan (kaki depan kiri dan belakang kanan bergantian), 8 sampai 12 keyframe tanpa interpolasi berat.
- Tidur dengan perut naik turun (cocok sekali untuk interpolasi, gerakan kecil).
- Lonceng berkilau saat membawa jam tangan (Eps 2).
