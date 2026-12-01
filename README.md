<a id="top"></a>

<div align="center">

# Deteksi Sampah Organik dan Anorganik

**Waste Detection · Organic & Inorganic — AI di browser dengan YOLO26 dan ONNX Runtime Web**

<p>
  <img alt="YOLO26" src="https://img.shields.io/badge/YOLO26-Computer%20Vision-111827?style=flat-square">
  <img alt="ONNX" src="https://img.shields.io/badge/Model-ONNX-00599C?style=flat-square">
  <img alt="ONNX Runtime Web" src="https://img.shields.io/badge/Runtime-ONNX%20Runtime%20Web-005CED?style=flat-square">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=111827">
  <img alt="WebGPU" src="https://img.shields.io/badge/Acceleration-WebGPU-7C3AED?style=flat-square">
  <img alt="WebAssembly" src="https://img.shields.io/badge/Fallback-WebAssembly-654FF0?style=flat-square&logo=webassembly&logoColor=white">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/Hosting-GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white">
</p>

<p><em>Situs statis · Inferensi di sisi klien · UI responsif · ID/ENG · Tema gelap/terang · Tanpa backend</em></p>

</div>

<p align="center">
  <a href="#bahasa-indonesia"><img alt="Baca dalam Bahasa Indonesia" src="https://img.shields.io/badge/BACA-BAHASA%20INDONESIA-DC2626?style=for-the-badge&logo=readthedocs&logoColor=white"></a>
  <a href="#english"><img alt="Read in English" src="https://img.shields.io/badge/READ-ENGLISH-2563EB?style=for-the-badge&logo=readthedocs&logoColor=white"></a>
</p>

---

<a id="bahasa-indonesia"></a>

## 🇮🇩 Bahasa Indonesia

[🇬🇧 Read in English](#english) · [Kembali ke atas](#top)

---

## Apa itu Deteksi Sampah Organik dan Anorganik?

Website ini mendeteksi **sampah organik** dan **sampah anorganik** secara langsung dari kamera atau foto galeri. Model **Ultralytics YOLO26** (`best.onnx`) dijalankan di browser memakai **ONNX Runtime Web**, sehingga gambar tidak pernah dikirim ke server. Hasilnya ditampilkan sebagai kotak deteksi, statistik, komposisi sampah, dan tabel hasil.

Proyek ini tidak memerlukan server Python, endpoint API, atau backend inferensi. Browser mengunduh model dan aset runtime, lalu memproses frame kamera atau gambar secara lokal.

> **Dibuat oleh Kelompok Gengster · XI RPL 2** sebagai proyek sekolah bertema *Eco Technology / Green AI*.

## Teknologi yang digunakan

| Teknologi | Peran dalam proyek |
|---|---|
| [Ultralytics YOLO26](https://docs.ultralytics.com/models/yolo26/) | Model deteksi objek untuk mengenali sampah |
| [ONNX](https://onnx.ai/) | Format model (`best.onnx`) yang dimuat di browser |
| [ONNX Runtime Web](https://onnxruntime.ai/) | Menjalankan model langsung di browser (dimuat dari CDN jsDelivr, cadangan unpkg) |
| WebGPU | Akselerasi perangkat keras jika didukung browser dan perangkat |
| WebAssembly (WASM) / CPU | Jalur cadangan jika WebGPU tidak tersedia |
| HTML, CSS, JavaScript (vanilla) | Struktur, tampilan, dan logika aplikasi tanpa framework |
| GitHub Pages | Hosting statis |

## Fitur

| Fitur | Deskripsi |
|---|---|
| Deteksi kamera langsung | Menjalankan deteksi pada aliran kamera depan, dengan indikator **LIVE** |
| Deteksi dari galeri | Memilih gambar dari perangkat atau menyeret dan melepas gambar ke area pratinjau |
| Ambang confidence | Slider untuk mengatur confidence minimum; pada gambar, hasil diperbarui tanpa menjalankan model ulang |
| Kotak deteksi | Bounding box, nama kelas, dan nilai confidence (hijau = organik, oranye = anorganik) |
| Statistik | Total deteksi, jumlah organik/anorganik, rata-rata confidence, dan diagram komposisi |
| Metrik performa | Waktu inferensi (ms), kecepatan kamera (FPS), dan ukuran sumber |
| Tabel hasil | Diurutkan dari confidence tertinggi, dengan kelas model dan ukuran kotak |
| **Dua bahasa (ID / ENG)** | Tombol di kiri atas navbar; seluruh teks berubah dan pilihan tersimpan di `localStorage` (default: Indonesia) |
| **Tema gelap / terang** | Tombol di kanan navbar; pilihan tersimpan, awalnya mengikuti pengaturan perangkat |
| Antarmuka responsif | Menyesuaikan laptop, tablet, dan HP; navbar sticky |

## Kontrak model

Aplikasi ini memuat `best.onnx` dengan ketentuan berikut. Model lain harus mengikuti format yang sama.

| Item | Nilai |
|---|---|
| Input | `images` · `float32` · `[1, 3, 640, 640]` · RGB, 0–1, NCHW, letterbox (padding 114) |
| Output | `output0` · `float32` · `[1, 6, 8400]` (4 nilai kotak `cx, cy, w, h` + 2 skor kelas) |
| NMS | Tidak ada di dalam model; dilakukan di `app.js` (IoU 0,45) |
| Kelas | `0 = anorganic`, `1 = organic` (urutan **tidak boleh** diubah) |

---

## Memulai proyek

### 1. Siapkan file

Letakkan file berikut dalam **satu folder**:

```text
.
├── index.html      # Markup aplikasi
├── style.css       # Tampilan, responsif, tema gelap/terang
├── app.js          # Bahasa, tema, deteksi YOLO26 + ONNX Runtime Web
├── best.onnx       # Model deteksi sampah
└── README.md       # Dokumentasi (Indonesia + English)
```

> **Catatan ukuran model:** `best.onnx` berukuran besar. Unggah lewat Git atau GitHub Desktop (batas 100 MB per file). Jika Anda mengunggah lewat browser GitHub (batas 25 MB per file), potong model menjadi `best-part1.bin`, `best-part2.bin`, dan seterusnya. `app.js` otomatis menggabungkannya kembali jika `best.onnx` tidak ditemukan.

### 2. Jalankan di komputer lokal

Akses kamera dan pemuatan model membutuhkan **`localhost` atau HTTPS**. Jangan membuka `index.html` langsung lewat `file://`.

Dengan Python:

```bash
python -m http.server 8000
```

Lalu buka <http://localhost:8000>.

Atau gunakan ekstensi **Live Server** di VS Code: klik kanan `index.html` → **Open with Live Server**.

### 3. Publikasikan dengan GitHub Pages

1. Buat repository di GitHub, lalu unggah `index.html`, `style.css`, `app.js`, dan model (`best.onnx` atau potongan `best-partN.bin`).
2. Buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**, lalu branch **main** dan folder **/ (root)**.
4. Tunggu proses selesai, lalu buka:

```text
https://<username-anda>.github.io/<nama-repository>/
```

Nama file bersifat **case-sensitive** di GitHub Pages: gunakan huruf kecil semua (`best.onnx`).

---

## Cara menggunakan

1. Tunggu status model berubah menjadi **Siap**.
2. Tekan **Nyalakan Kamera** dan izinkan akses kamera, atau tekan **Pilih dari Galeri** (juga bisa seret gambar ke area pratinjau).
3. Atur **Ambang confidence** bila perlu.
4. Lihat kotak deteksi pada gambar, angka di bagian **Statistik**, dan daftar di bagian **Hasil Deteksi**.
5. Tekan **Matikan Kamera** atau **Bersihkan** untuk mengakhiri atau mengosongkan tampilan.
6. Ganti bahasa dengan tombol **ID / ENG** dan tema dengan tombol bulan/matahari di navbar.

## Kustomisasi

Pengaturan utama berada di bagian atas `app.js`:

```js
const CONFIG = Object.freeze({
  modelUrl: "./best.onnx",
  inputSize: 640,
  defaultConfidence: 0.25,
  iouThreshold: 0.45,
  classes: [
    { id: 0, modelName: "anorganic", label: "Anorganik", group: "inorganic", color: "#ea580c" },
    { id: 1, modelName: "organic",   label: "Organik",   group: "organic",   color: "#16a34a" },
  ],
});
```

| Yang ingin diubah | Mulai dari sini |
|---|---|
| Lokasi atau nama model | `CONFIG.modelUrl` di `app.js` |
| Confidence awal dan batas tumpang tindih (IoU) | `CONFIG.defaultConfidence` dan `CONFIG.iouThreshold` |
| Nama dan warna kelas | `CONFIG.classes` (jangan ubah urutan `id`) |
| Terjemahan English | kamus `EN` di bagian awal `app.js` |
| Warna, jarak, dan tata letak | `style.css` (variabel warna tema gelap ada di akhir file) |
| Teks halaman dan nama anggota | `index.html` |

## Melatih atau mengganti model

Akurasi bergantung pada kualitas dan jumlah data latih. Gunakan dataset berlabel **2 kelas** dengan urutan `0 = anorganic`, `1 = organic`, lalu ekspor dengan `end2end=False` agar output berbentuk `[1, 6, 8400]`:

```python
from ultralytics import YOLO

model = YOLO("runs/sampah/weights/best.pt")
model.export(format="onnx", imgsz=640, end2end=False, nms=False, dynamic=False, simplify=True)
```

Ganti `best.onnx` lama dengan hasil ekspor. Tidak ada kode yang perlu diubah selama format di bagian [Kontrak model](#kontrak-model) terpenuhi. Contoh skrip pelatihan lengkap ada di `latih_best_onnx.py` (opsional).

## Catatan kompatibilitas, privasi, dan performa

- Gunakan browser modern (Chrome, Edge, atau sejenisnya).
- Akses kamera memerlukan izin pengguna dan konteks aman (`https://` atau `http://localhost`).
- WebGPU bergantung pada browser, perangkat keras, dan driver. Jika tidak tersedia, aplikasi otomatis memakai WASM (CPU) dengan kecepatan yang lebih rendah.
- Gambar dan frame kamera **tidak dikirim ke server**; inferensi berjalan di browser.
- Browser tetap mengunduh model, ONNX Runtime Web (CDN), dan font Google Fonts, jadi koneksi internet diperlukan pada pemakaian pertama.
- Performa bergantung pada perangkat, ukuran model, dan resolusi kamera.

## Pemecahan masalah

| Masalah | Hal yang perlu diperiksa |
|---|---|
| Muncul pesan "Halaman dibuka lewat file://" | Buka lewat Live Server, `python -m http.server`, atau GitHub Pages. Browser memblokir pembacaan `best.onnx` dari `file://`. |
| `best.onnx tidak ditemukan (HTTP 404)` | Pastikan file bernama `best.onnx` (huruf kecil), satu folder dengan `index.html`, dan sudah ter-push ke GitHub. |
| `Bentuk output model tidak sesuai` | Ekspor ulang model dengan `end2end=False` dan 2 kelas agar output `[1, 6, N]`. |
| Kamera tidak bisa dinyalakan | Gunakan HTTPS atau `localhost`, izinkan akses kamera, dan tutup aplikasi lain yang memakai kamera. |
| WebGPU tidak tersedia | Normal pada sebagian perangkat; aplikasi memakai WASM/CPU. |
| `ONNX Runtime Web tidak dapat dimuat` | Periksa koneksi internet; runtime dimuat dari jsDelivr dengan cadangan unpkg. |
| Deteksi lambat | Gunakan model yang lebih kecil, tutup tab berat, atau pakai perangkat dengan WebGPU. |
| Deteksi sering salah | Tambahkan data latih yang lebih beragam, periksa konsistensi label, lalu latih ulang. |

## Anggota kelompok

**Kelompok Gengster · XI RPL 2**

| Nama | Peran |
|---|---|
| Rizki Jaelani | Anggota |
| Rafa Hilmar | Anggota |
| Alfiansyah | Anggota |
| Abdul Rizki | Anggota |
| Reyhan Dwi Adrian | Anggota |

## Lisensi dan komponen pihak ketiga

Proyek ini memakai ekosistem Ultralytics YOLO. Ultralytics menyatakan bahwa kode dan model terlatihnya ditawarkan dengan lisensi **AGPL-3.0** secara default, dengan lisensi Enterprise untuk kebutuhan yang berbeda. Tinjau ketentuan lisensi upstream dan pastikan proyek Anda dilisensikan serta didistribusikan sesuai ketentuan tersebut. Jika Anda menambahkan file `LICENSE` ke repository, sesuaikan dengan lisensi yang Anda pilih.

Komponen dan layanan pihak ketiga mengikuti lisensi masing-masing:

- [Lisensi Ultralytics](https://www.ultralytics.com/license)
- [ONNX Runtime](https://onnxruntime.ai/)
- [ONNX](https://onnx.ai/)
- [Google Fonts](https://fonts.google.com/) — Plus Jakarta Sans

Dokumentasi ini disediakan untuk tujuan pendidikan dan bukan nasihat hukum.

---

<div align="center">

**Dibuat untuk belajar, bereksperimen, dan menjaga lingkungan dengan teknologi AI.**

[🇬🇧 Baca dalam Bahasa Inggris](#english) · [Kembali ke atas](#top)

</div>

---

<a id="english"></a>

## 🇬🇧 English

[🇮🇩 Baca dalam Bahasa Indonesia](#bahasa-indonesia) · [Back to top](#top)

---

## What is Organic and Inorganic Waste Detection?

This website detects **organic waste** and **inorganic waste** in real time from a camera or a gallery photo. An **Ultralytics YOLO26** model (`best.onnx`) runs in the browser using **ONNX Runtime Web**, so images are never sent to a server. Results are shown as detection boxes, statistics, a waste-composition chart, and a results table.

The project does not need a Python server, an API endpoint, or an inference backend. The browser downloads the model and runtime assets, then processes camera frames or images locally.

> **Made by Kelompok Gengster · XI RPL 2** as a school project themed *Eco Technology / Green AI*.

## Technology stack

| Technology | What it does in this project |
|---|---|
| [Ultralytics YOLO26](https://docs.ultralytics.com/models/yolo26/) | Object-detection model used to recognize waste |
| [ONNX](https://onnx.ai/) | Model format (`best.onnx`) loaded in the browser |
| [ONNX Runtime Web](https://onnxruntime.ai/) | Runs the model in the browser (loaded from the jsDelivr CDN, with unpkg as a fallback) |
| WebGPU | Hardware acceleration when supported by the browser and device |
| WebAssembly (WASM) / CPU | Fallback when WebGPU is unavailable |
| HTML, CSS, JavaScript (vanilla) | App structure, styling, and logic without a framework |
| GitHub Pages | Static hosting |

## Features

| Feature | Description |
|---|---|
| Live camera detection | Runs detection on the front-camera stream, with a **LIVE** indicator |
| Gallery detection | Pick an image from your device or drag and drop it onto the preview area |
| Confidence threshold | Slider for the minimum confidence; for images, results update without re-running the model |
| Detection boxes | Bounding boxes, class names, and confidence scores (green = organic, orange = inorganic) |
| Statistics | Total detections, organic/inorganic counts, average confidence, and a composition chart |
| Performance metrics | Inference time (ms), camera speed (FPS), and source size |
| Results table | Sorted by highest confidence, with model class and box size |
| **Two languages (ID / ENG)** | Button at the top left of the navbar; all text changes and the choice is saved in `localStorage` (default: Indonesian) |
| **Dark / light theme** | Button at the right of the navbar; the choice is saved and initially follows the device setting |
| Responsive interface | Adapts to laptops, tablets, and phones; sticky navbar |

## Model contract

The app loads `best.onnx` with the following requirements. Any other model must follow the same format.

| Item | Value |
|---|---|
| Input | `images` · `float32` · `[1, 3, 640, 640]` · RGB, 0–1, NCHW, letterbox (padding 114) |
| Output | `output0` · `float32` · `[1, 6, 8400]` (4 box values `cx, cy, w, h` + 2 class scores) |
| NMS | Not included in the model; done in `app.js` (IoU 0.45) |
| Classes | `0 = anorganic`, `1 = organic` (the order **must not** change) |

---

## Getting started

### 1. Prepare the files

Place these files in **one folder**:

```text
.
├── index.html      # Application markup
├── style.css       # Styling, responsive layout, dark/light theme
├── app.js          # Language, theme, YOLO26 + ONNX Runtime Web detection
├── best.onnx       # Waste-detection model
└── README.md       # Documentation (Indonesian + English)
```

> **Model size note:** `best.onnx` is large. Upload it with Git or GitHub Desktop (100 MB limit per file). If you upload through the GitHub web interface (25 MB limit per file), split the model into `best-part1.bin`, `best-part2.bin`, and so on. `app.js` automatically joins them again if `best.onnx` is not found.

### 2. Run locally

Camera access and model loading need **`localhost` or HTTPS**. Do not open `index.html` directly through `file://`.

With Python:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

Or use the **Live Server** extension in VS Code: right-click `index.html` → **Open with Live Server**.

### 3. Publish with GitHub Pages

1. Create a GitHub repository and upload `index.html`, `style.css`, `app.js`, and the model (`best.onnx` or the `best-partN.bin` pieces).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**.
4. Wait for the deployment to finish, then open:

```text
https://<your-username>.github.io/<your-repository>/
```

File names are **case-sensitive** on GitHub Pages: use all lowercase (`best.onnx`).

---

## How to use

1. Wait until the model status changes to **Ready**.
2. Press **Turn On Camera** and allow camera access, or press **Choose from Gallery** (you can also drag an image onto the preview area).
3. Adjust the **Confidence threshold** if needed.
4. Review the detection boxes on the image, the numbers in **Statistics**, and the list in **Detection Results**.
5. Press **Turn Off Camera** or **Clear** to stop or reset the view.
6. Switch the language with the **ID / ENG** button and the theme with the moon/sun button in the navbar.

## Customization

The main settings are near the top of `app.js`:

```js
const CONFIG = Object.freeze({
  modelUrl: "./best.onnx",
  inputSize: 640,
  defaultConfidence: 0.25,
  iouThreshold: 0.45,
  classes: [
    { id: 0, modelName: "anorganic", label: "Anorganik", group: "inorganic", color: "#ea580c" },
    { id: 1, modelName: "organic",   label: "Organik",   group: "organic",   color: "#16a34a" },
  ],
});
```

| You want to change… | Start here |
|---|---|
| Model location or filename | `CONFIG.modelUrl` in `app.js` |
| Initial confidence and overlap (IoU) limit | `CONFIG.defaultConfidence` and `CONFIG.iouThreshold` |
| Class names and colors | `CONFIG.classes` (do not change the `id` order) |
| English translations | the `EN` dictionary near the start of `app.js` |
| Colors, spacing, and layout | `style.css` (dark-theme color variables are at the end of the file) |
| Page text and member names | `index.html` |

## Training or replacing the model

Accuracy depends on the quality and amount of training data. Use a labeled **2-class** dataset with the order `0 = anorganic`, `1 = organic`, then export with `end2end=False` so the output has the shape `[1, 6, 8400]`:

```python
from ultralytics import YOLO

model = YOLO("runs/sampah/weights/best.pt")
model.export(format="onnx", imgsz=640, end2end=False, nms=False, dynamic=False, simplify=True)
```

Replace the old `best.onnx` with the exported file. No code changes are needed as long as the format in [Model contract](#model-contract) is met. A complete example training script is available as `latih_best_onnx.py` (optional).

## Notes on browser support, privacy, and performance

- Use a modern browser (Chrome, Edge, or similar).
- Camera access requires user permission and a secure context (`https://` or `http://localhost`).
- WebGPU depends on the browser, hardware, and drivers. If it is unavailable, the app automatically uses WASM (CPU) at a lower speed.
- Images and camera frames are **not sent to a server**; inference runs in the browser.
- The browser still downloads the model, ONNX Runtime Web (CDN), and Google Fonts, so an internet connection is needed on first use.
- Performance depends on the device, model size, and camera resolution.

## Troubleshooting

| Problem | Things to check |
|---|---|
| "The page was opened via file://" message | Open it through Live Server, `python -m http.server`, or GitHub Pages. The browser blocks reading `best.onnx` from `file://`. |
| `best.onnx not found (HTTP 404)` | Make sure the file is named `best.onnx` (lowercase), sits in the same folder as `index.html`, and has been pushed to GitHub. |
| `Model output shape does not match` | Re-export the model with `end2end=False` and 2 classes so the output is `[1, 6, N]`. |
| The camera cannot be turned on | Use HTTPS or `localhost`, allow camera permission, and close other apps using the camera. |
| WebGPU is unavailable | Normal on some devices; the app uses WASM/CPU. |
| `ONNX Runtime Web could not be loaded` | Check your internet connection; the runtime loads from jsDelivr with unpkg as a fallback. |
| Detection is slow | Use a smaller model, close heavy tabs, or use a device with WebGPU. |
| Detections are often wrong | Add more varied training data, check label consistency, then retrain. |

## Team members

**Kelompok Gengster · XI RPL 2**

| Name | Role |
|---|---|
| Rizki Jaelani | Member |
| Rafa Hilmar | Member |
| Alfiansyah | Member |
| Abdul Rizki | Member |
| Reyhan Dwi Adrian | Member |

## License and third-party components

This project uses the Ultralytics YOLO ecosystem. Ultralytics states that its code and trained models are offered under **AGPL-3.0** by default, with an Enterprise license for use cases that need different terms. Review the upstream licensing requirements and make sure your project is licensed and distributed accordingly. If you add a `LICENSE` file to the repository, make it match the license you choose.

Third-party components and services keep their own licenses:

- [Ultralytics licensing](https://www.ultralytics.com/license)
- [ONNX Runtime](https://onnxruntime.ai/)
- [ONNX](https://onnx.ai/)
- [Google Fonts](https://fonts.google.com/) — Plus Jakarta Sans

This documentation is provided for educational purposes and is not legal advice.

---

<div align="center">

**Made for learning, experimenting, and protecting the environment with AI.**

[🇮🇩 Baca dalam Bahasa Indonesia](#bahasa-indonesia) · [Back to top](#top)

</div>
