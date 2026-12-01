((() => {
  "use strict";
  const EN = {
    "Deteksi Sampah": "Waste Detection",
    Deteksi: "Detection",
    Statistik: "Statistics",
    Hasil: "Results",
    "Tentang Kami": "About Us",
    "DETEKSI SAMPAH": "WASTE DETECTION OF",
    ORGANIK: "ORGANIC",
    DAN: "AND",
    ANORGANIK: "INORGANIC",
    "Arahkan kamera ke sampah atau pilih foto dari galeri. Sistem mengenali jenis sampah langsung di browser Anda, tanpa mengunggah gambar ke server.":
      "Point the camera at waste or choose a photo from the gallery. The system recognizes the type of waste right in your browser, without uploading images to a server.",
    "Mulai Deteksi": "Start Detection",
    "2 kelas": "2 classes",
    "Organik dan anorganik": "Organic and inorganic",
    "Kamera & galeri": "Camera & gallery",
    "Langsung dari browser": "Straight from the browser",
    Privat: "Private",
    "Diproses di browser Anda": "Processed in your browser",
    "Area Deteksi": "Detection Area",
    "Nyalakan kamera atau pilih gambar dari galeri.":
      "Turn on the camera or choose an image from the gallery.",
    "Menyiapkan aplikasi…": "Preparing the app…",
    "Coba lagi": "Try again",
    Siaga: "Standby",
    "Belum ada gambar": "No image yet",
    "Nyalakan kamera, pilih gambar dari galeri, atau seret gambar ke sini.":
      "Turn on the camera, choose an image from the gallery, or drag an image here.",
    "Lepaskan gambar untuk dianalisis": "Drop the image to analyze it",
    "Gambar Anda hanya diproses di browser ini.": "Your images are only processed in this browser.",
    "Nyalakan Kamera": "Turn On Camera",
    "Matikan Kamera": "Turn Off Camera",
    "Pilih dari Galeri": "Choose from Gallery",
    Bersihkan: "Clear",
    Pengaturan: "Settings",
    "Ambang confidence": "Confidence threshold",
    "Lebih banyak objek": "More objects",
    "Lebih yakin": "More certain",
    "Kamera depan": "Front camera",
    Perangkat: "Device",
    "Ukuran input": "Input size",
    "Kelas model": "Model class",
    "Memuat…": "Loading…",
    Siap: "Ready",
    Gagal: "Failed",
    "Memuat ONNX Runtime Web…": "Loading ONNX Runtime Web…",
    "Mengunduh best.onnx…": "Downloading best.onnx…",
    "Menyiapkan mesin inferensi…": "Preparing the inference engine…",
    "Model siap (WebGPU). Nyalakan kamera atau pilih gambar.":
      "Model ready (WebGPU). Turn on the camera or choose an image.",
    "Model siap (WASM / CPU). Nyalakan kamera atau pilih gambar.":
      "Model ready (WASM / CPU). Turn on the camera or choose an image.",
    "Model siap. Nyalakan kamera atau pilih gambar untuk memulai.":
      "Model ready. Turn on the camera or choose an image to start.",
    "Kamera hanya bisa dipakai lewat HTTPS. Anda tetap bisa memakai gambar dari galeri.":
      "The camera only works over HTTPS. You can still use images from the gallery.",
    "Halaman dibuka lewat file://, sehingga model dan kamera tidak bisa dipakai.":
      "The page was opened via file://, so the model and camera cannot be used.",
    "Halaman ini dibuka langsung dari folder (file://). Browser memblokir pembacaan best.onnx dan kamera pada mode ini, jadi aplikasi harus dibuka lewat server HTTPS. Pilih salah satu:":
      "This page was opened directly from a folder (file://). The browser blocks reading best.onnx and the camera in this mode, so the app must be opened through an HTTPS server. Choose one:",
    "GitHub Pages: upload index.html, style.css, app.js, dan best.onnx ke repository, lalu Settings > Pages > Deploy from a branch > main / (root). Buka https://<username>.github.io/<nama-repo>/.":
      "GitHub Pages: upload index.html, style.css, app.js, and best.onnx to a repository, then Settings > Pages > Deploy from a branch > main / (root). Open https://<username>.github.io/<repo-name>/.",
    "Uji di laptop: pasang ekstensi Live Server di VS Code, klik kanan index.html lalu pilih Open with Live Server.":
      "Test on a laptop: install the Live Server extension in VS Code, right-click index.html, then choose Open with Live Server.",
    "Statistik Sampah": "Waste Statistics",
    "Jumlah dan komposisi sampah pada gambar atau frame saat ini.":
      "Count and composition of waste in the current image or frame.",
    "Total deteksi": "Total detections",
    "Belum ada input": "No input yet",
    "Sampah organik": "Organic waste",
    "Sampah anorganik": "Inorganic waste",
    "Rata-rata confidence": "Average confidence",
    "Semua deteksi": "All detections",
    "Komposisi sampah": "Waste composition",
    Organik: "Organic",
    Anorganik: "Inorganic",
    "Waktu inferensi": "Inference time",
    "Kecepatan (kamera)": "Speed (camera)",
    "Ukuran sumber": "Source size",
    "Hasil Deteksi": "Detection Results",
    "Daftar objek terdeteksi, diurutkan dari confidence tertinggi.":
      "List of detected objects, sorted by highest confidence.",
    "Jenis sampah": "Waste type",
    "Ukuran kotak": "Box size",
    "Nyalakan kamera atau pilih gambar untuk melihat hasil.":
      "Turn on the camera or choose an image to see the results.",
    "Aplikasi ini dibuat oleh": "This app was made by",
    "Proyek ini mendeteksi sampah organik dan anorganik secara langsung dari kamera atau foto galeri. Model YOLO26 dijalankan di browser memakai ONNX Runtime Web, sehingga gambar tidak pernah dikirim ke server.":
      "This project detects organic and inorganic waste directly from the camera or gallery photos. The YOLO26 model runs in the browser using ONNX Runtime Web, so images are never sent to a server.",
    "Anggota · XI RPL 2": "Member · XI RPL 2",
    "Dibuat oleh Kelompok Gengster · XI RPL 2 · Deteksi Sampah Organik dan Anorganik":
      "Made by Kelompok Gengster · XI RPL 2 · Organic and Inorganic Waste Detection",
    "Seluruh proses berjalan di browser Anda.": "All processing runs in your browser.",
    "Deteksi Sampah Organik dan Anorganik": "Organic and Inorganic Waste Detection",
    Gambar: "Image",
    Kamera: "Camera",
    "Membaca model dari model tertanam…": "Reading the embedded model…",
    "Kamera aktif. Mendeteksi sampah secara langsung.": "Camera is on. Detecting waste live.",
    "Kamera aktif. Arahkan ke sampah.": "Camera is on. Point it at waste.",
    "Kamera dimatikan. Nyalakan kembali atau pilih gambar.":
      "Camera turned off. Turn it on again or choose an image.",
    "Izin kamera ditolak. Izinkan akses kamera di pengaturan browser, lalu coba lagi.":
      "Camera permission denied. Allow camera access in the browser settings, then try again.",
    "Kamera tidak ditemukan di perangkat ini.": "No camera was found on this device.",
    "Kamera sedang dipakai aplikasi lain.": "The camera is being used by another app.",
    "Kamera tidak tersedia. Gunakan HTTPS atau pilih gambar dari galeri.":
      "Camera unavailable. Use HTTPS or choose an image from the gallery.",
    "Menganalisis gambar…": "Analyzing image…",
    "File yang dipilih bukan gambar.": "The selected file is not an image.",
    "Tidak ada objek terdeteksi": "No objects detected",
    "Tidak ada objek terdeteksi pada input ini.": "No objects detected in this input.",
    Seimbang: "Balanced",
    Navigasi: "Navigation",
    "Progres memuat model": "Model loading progress",
    "Pratinjau deteksi": "Detection preview",
    "Pratinjau kamera": "Camera preview",
    "Gambar yang dipilih": "Selected image",
    "Pengaturan deteksi": "Detection settings",
    "Jumlah deteksi": "Number of detections",
    "Perbandingan sampah organik dan anorganik": "Comparison of organic and inorganic waste",
  };
  Object.assign(EN, window.I18N_EXTRA || {});
  const PATTERNS = [
      [/^Model gagal dimuat: ([\s\S]*)$/, "Model failed to load: $1"],
      [/^Rata-rata confidence (.+)$/, "Average confidence $1"],
      [/^Anggota Kelompok (.+)$/, "Members of $1"],
      [/^Dominan: (.+)$/, (m, a) => "Dominant: " + tr(a)],
      [/^Selesai: (\d+) objek terdeteksi\.$/, "Done: $1 objects detected."],
      [/^Menampilkan (\d+) dari (\d+) deteksi\.$/, "Showing $1 of $2 detections."],
      [/^Deteksi gagal: ([\s\S]*)$/, "Detection failed: $1"],
      [/^Gagal menganalisis gambar: ([\s\S]*)$/, "Failed to analyze the image: $1"],
      [/^Kamera tidak dapat dinyalakan: ([\s\S]*)$/, "The camera could not be turned on: $1"],
    ],
    store = {
      get(k) {
        try {
          return localStorage.getItem(k);
        } catch {
          return null;
        }
      },
      set(k, v) {
        try {
          localStorage.setItem(k, v);
        } catch {}
      },
    };
  let lang = store.get("lang") === "en" ? "en" : "id",
    theme = store.get("theme");
  theme !== "dark" &&
    theme !== "light" &&
    (theme =
      window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  function tr(s) {
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/),
      core = m[2];
    if (!core) return s;
    let out = Object.prototype.hasOwnProperty.call(EN, core) ? EN[core] : void 0;
    if (out === void 0) {
      for (const [re, rep] of PATTERNS)
        if (re.test(core)) {
          out = core.replace(re, rep);
          break;
        }
    }
    return out === void 0 ? s : m[1] + out + m[3];
  }
  const textRecs = new WeakMap(),
    attrRecs = new WeakMap(),
    ATTRS = ["aria-label", "alt", "title"];
  let titleRec = null;
  function translateTextNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        const t = p.nodeName;
        return t === "SCRIPT" ||
          t === "STYLE" ||
          t === "NOSCRIPT" ||
          (p.closest && p.closest("[data-i18n-skip]"))
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT;
      },
    });
    for (let n; (n = walker.nextNode()); ) {
      const rec = textRecs.get(n),
        src = rec && n.data === rec.out ? rec.src : n.data,
        out = lang === "en" ? tr(src) : src;
      (out !== n.data && (n.data = out),
        out !== src ? textRecs.set(n, { src, out }) : textRecs.delete(n));
    }
  }
  function translateAttributes() {
    document.querySelectorAll("[aria-label],[alt],[title]").forEach((el) => {
      if (el.closest("[data-i18n-skip]")) return;
      let r = attrRecs.get(el);
      r || ((r = {}), attrRecs.set(el, r));
      for (const a of ATTRS) {
        if (!el.hasAttribute(a)) continue;
        const cur = el.getAttribute(a),
          rec = r[a],
          src = rec && cur === rec.out ? rec.src : cur,
          out = lang === "en" ? tr(src) : src;
        (out !== cur && el.setAttribute(a, out), (r[a] = { src, out }));
      }
    });
  }
  function translateTitle() {
    const src = titleRec && document.title === titleRec.out ? titleRec.src : document.title,
      out = lang === "en" ? tr(src) : src;
    ((document.title = out), (titleRec = { src, out }));
  }
  const SUN =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    MOON =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  let langBox = null,
    themeBtn = null;
  function buildControls() {
    const row = document.querySelector(".header-row");
    row &&
      ((langBox = document.createElement("div")),
      (langBox.className = "lang-switch"),
      langBox.setAttribute("role", "group"),
      langBox.setAttribute("data-i18n-skip", ""),
      (langBox.innerHTML =
        '<button type="button" data-lang="id">ID</button><button type="button" data-lang="en">ENG</button>'),
      langBox.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-lang]");
        btn && setLang(btn.dataset.lang);
      }),
      row.prepend(langBox),
      (themeBtn = document.createElement("button")),
      (themeBtn.type = "button"),
      (themeBtn.id = "theme-toggle"),
      (themeBtn.className = "theme-toggle"),
      themeBtn.setAttribute("data-i18n-skip", ""),
      themeBtn.addEventListener("click", () => setTheme(theme === "dark" ? "light" : "dark")),
      row.append(themeBtn));
  }
  function syncControls() {
    if (
      (langBox &&
        (langBox.setAttribute("aria-label", lang === "en" ? "Language" : "Bahasa"),
        langBox.querySelectorAll("button").forEach((b) => {
          const on = b.dataset.lang === lang;
          (b.classList.toggle("is-active", on), b.setAttribute("aria-pressed", String(on)));
        })),
      themeBtn)
    ) {
      const toDark = theme !== "dark",
        label =
          lang === "en"
            ? toDark
              ? "Switch to dark theme"
              : "Switch to light theme"
            : toDark
              ? "Ganti ke tema gelap"
              : "Ganti ke tema terang";
      ((themeBtn.innerHTML = toDark ? MOON : SUN),
        themeBtn.setAttribute("aria-label", label),
        (themeBtn.title = label));
    }
  }
  let observer = null,
    queued = !1;
  function applyLang() {
    ((document.documentElement.lang = lang),
      translateTextNodes(),
      translateAttributes(),
      translateTitle(),
      syncControls(),
      observer && observer.takeRecords());
  }
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    (meta && meta.setAttribute("content", theme === "dark" ? "#0a1a11" : "#f3faf4"),
      syncControls());
  }
  function setLang(next) {
    ((lang = next === "en" ? "en" : "id"),
      store.set("lang", lang),
      applyLang(),
      window.dispatchEvent(new Event("langchange")));
  }
  function setTheme(next) {
    ((theme = next === "dark" ? "dark" : "light"), store.set("theme", theme), applyTheme());
  }
  function init() {
    (buildControls(),
      applyTheme(),
      applyLang(),
      (observer = new MutationObserver(() => {
        queued ||
          lang !== "en" ||
          ((queued = !0),
          requestAnimationFrame(() => {
            ((queued = !1), applyLang());
          }));
      })),
      observer.observe(document.body, { childList: !0, characterData: !0, subtree: !0 }));
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})(),
  (() => {
    "use strict";
    const CONFIG = Object.freeze({
        modelUrl: "./best.onnx",
        inputSize: 640,
        defaultConfidence: 0.25,
        iouThreshold: 0.45,
        maxCandidates: 1e3,
        maxDetections: 100,
        uiIntervalMs: 150,
        maxListed: 60,
        ort: {
          version: "1.22.0",
          bundle: "ort.webgpu.min.js",
          cdns: [
            "https://cdn.jsdelivr.net/npm/onnxruntime-web@{v}/dist/",
            "https://unpkg.com/onnxruntime-web@{v}/dist/",
          ],
        },
        classes: [
          {
            id: 0,
            modelName: "anorganic",
            label: "Anorganik",
            group: "inorganic",
            color: "#ea580c",
          },
          { id: 1, modelName: "organic", label: "Organik", group: "organic", color: "#16a34a" },
        ],
      }),
      $ = (selector) => document.querySelector(selector),
      els = {
        stage: $("#stage"),
        video: $("#webcam"),
        image: $("#image-preview"),
        canvas: $("#overlay"),
        emptyState: $("#empty-state"),
        dropHint: $("#drop-hint"),
        notice: $("#notice"),
        statusText: $("#status-text"),
        localHelp: $("#local-help"),
        retry: $("#btn-retry"),
        loadBar: $("#load-bar"),
        loadBarFill: $("#load-bar-fill"),
        modelState: $("#model-state"),
        deviceState: $("#device-state"),
        previewMode: $("#preview-mode"),
        previewHint: $("#preview-hint"),
        start: $("#btn-start"),
        stop: $("#btn-stop"),
        chooseImage: $("#btn-image"),
        clear: $("#btn-clear"),
        imageFile: $("#image-file"),
        confidence: $("#confidence"),
        confidenceValue: $("#confidence-value"),
        statTotal: $("#stat-total"),
        statOrganic: $("#stat-organic"),
        statInorganic: $("#stat-inorganic"),
        statAvg: $("#stat-avg"),
        statDominant: $("#stat-dominant"),
        statOrganicConf: $("#stat-organic-conf"),
        statInorganicConf: $("#stat-inorganic-conf"),
        ratioOrganic: $("#ratio-organic"),
        ratioInorganic: $("#ratio-inorganic"),
        ratioOrganicText: $("#ratio-organic-text"),
        ratioInorganicText: $("#ratio-inorganic-text"),
        metricInference: $("#metric-inference"),
        metricFps: $("#metric-fps"),
        metricSize: $("#metric-size"),
        resultBody: $("#result-body"),
        resultCount: $("#result-count"),
        resultNote: $("#result-note"),
      },
      state = {
        ort: null,
        session: null,
        inputName: "images",
        outputName: "output0",
        device: null,
        ready: !1,
        loading: !1,
        busy: !1,
        mode: "idle",
        stream: null,
        cameraOn: !1,
        raf: 0,
        job: 0,
        imageUrl: null,
        source: { w: 0, h: 0 },
        detections: [],
        cachedRaw: null,
        lastUiUpdate: 0,
        lastFrameAt: 0,
        fps: 0,
      },
      S = CONFIG.inputSize,
      inputData = new Float32Array(3 * S * S),
      prepCanvas = document.createElement("canvas");
    ((prepCanvas.width = S), (prepCanvas.height = S));
    const prepCtx = prepCanvas.getContext("2d", { willReadFrequently: !0 });
    let inferChain = Promise.resolve();
    const enqueue = (task) => {
      const p = inferChain.then(task);
      return ((inferChain = p.catch(() => {})), p);
    };
    function setStatus(message, type = "idle") {
      ((els.statusText.textContent = message),
        (els.notice.className = "notice"),
        (type === "ready" || type === "running") && els.notice.classList.add("is-ok"),
        type === "loading" && els.notice.classList.add("is-loading"),
        type === "error" && els.notice.classList.add("is-error"));
    }
    function setModelState(text, isError = !1) {
      ((els.modelState.textContent = text), els.modelState.classList.toggle("is-error", isError));
    }
    function setDevice(device) {
      els.deviceState.textContent =
        device === "webgpu" ? "WebGPU" : device === "wasm" ? "WASM (CPU)" : "—";
    }
    function setLoadProgress(fraction) {
      const value = Math.max(0, Math.min(100, Math.round(fraction * 100)));
      (els.loadBar.classList.toggle("is-active", fraction > 0 && fraction < 1),
        (els.loadBarFill.style.width = `${value}%`),
        els.loadBar.setAttribute("aria-valuenow", String(value)));
    }
    function setPreviewMode(label, live = !1) {
      ((els.previewMode.querySelector("em").textContent = label),
        els.previewMode.classList.toggle("is-live", live));
    }
    function setStageRatio(w, h) {
      w > 0 &&
        h > 0 &&
        (els.stage.style.aspectRatio = String(Math.min(1.9, Math.max(0.75, w / h))));
    }
    function showMedia(kind) {
      ((state.mode = kind || "idle"),
        els.video.classList.toggle("is-visible", kind === "camera"),
        els.image.classList.toggle("is-visible", kind === "image"),
        els.stage.classList.toggle("has-media", kind !== null),
        (els.emptyState.hidden = kind !== null),
        kind === null && (els.stage.style.aspectRatio = "4 / 3"));
    }
    function classById(id) {
      return (
        CONFIG.classes[id] || {
          id,
          modelName: `class ${id}`,
          label: `Kelas ${id}`,
          group: "other",
          color: "#5d7566",
        }
      );
    }
    const pct = (v) => `${(v * 100).toFixed(1)}%`;
    function showFileModeHelp() {
      const intro = document.createElement("div");
      intro.textContent =
        "Halaman ini dibuka langsung dari folder (file://). Browser memblokir pembacaan best.onnx dan kamera pada mode ini, jadi aplikasi harus dibuka lewat server HTTPS. Pilih salah satu:";
      const list = document.createElement("ol"),
        pages = document.createElement("li");
      pages.textContent =
        "GitHub Pages: upload index.html, style.css, app.js, dan best.onnx ke repository, lalu Settings > Pages > Deploy from a branch > main / (root). Buka https://<username>.github.io/<nama-repo>/.";
      const live = document.createElement("li");
      ((live.textContent =
        "Uji di laptop: pasang ekstensi Live Server di VS Code, klik kanan index.html lalu pilih Open with Live Server."),
        list.append(pages, live),
        els.localHelp.replaceChildren(intro, list),
        (els.localHelp.hidden = !1));
    }
    function loadScript(src) {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        ((script.src = src),
          (script.async = !0),
          (script.onload = resolve),
          (script.onerror = () => {
            (script.remove(), reject(new Error(`Gagal memuat ${src}`)));
          }),
          document.head.append(script));
      });
    }
    async function loadOrt() {
      if (window.ort) return window.ort;
      let lastError;
      for (const template of CONFIG.ort.cdns) {
        const base = template.replace("{v}", CONFIG.ort.version);
        try {
          if ((await loadScript(base + CONFIG.ort.bundle), !window.ort))
            throw new Error("Skrip termuat tetapi `ort` tidak ditemukan");
          return (
            (window.ort.env.wasm.wasmPaths = base),
            (window.ort.env.wasm.numThreads = window.crossOriginIsolated
              ? Math.min(4, navigator.hardwareConcurrency || 2)
              : 1),
            window.ort
          );
        } catch (error) {
          ((lastError = error), console.warn("CDN ORT gagal:", error));
        }
      }
      throw new Error(
        `ONNX Runtime Web tidak dapat dimuat dari CDN. Periksa koneksi internet Anda. (${lastError?.message || "kesalahan tidak diketahui"})`,
      );
    }
    async function fetchModel(url, onProgress) {
      const resolved = new URL(url, document.baseURI).href;
      let response;
      try {
        response = await fetch(resolved);
      } catch (error) {
        throw new Error(
          `Tidak dapat mengambil best.onnx (${error.message}). Pastikan halaman dibuka lewat server atau hosting.`,
        );
      }
      if (!response.ok)
        throw new Error(
          `best.onnx tidak ditemukan (HTTP ${response.status}). Pastikan best.onnx berada satu folder dengan index.html (huruf kecil semua, karena GitHub membedakan huruf besar/kecil).`,
        );
      const total = Number(response.headers.get("content-length")) || 0;
      if (!response.body || !total) {
        const buffer = await response.arrayBuffer();
        return (onProgress(1), buffer);
      }
      const reader = response.body.getReader(),
        chunks = [];
      let received = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        (chunks.push(value),
          (received += value.length),
          onProgress(Math.min(0.99, received / total)));
      }
      const merged = new Uint8Array(received);
      let offset = 0;
      for (const chunk of chunks) (merged.set(chunk, offset), (offset += chunk.length));
      return (onProgress(1), merged.buffer);
    }
    async function fetchModelSmart(onProgress) {
      const bases = ["./", "./models/"];
      let firstError;
      for (const base of bases)
        try {
          return await fetchModel(base + "best.onnx", onProgress);
        } catch (error) {
          firstError = firstError || error;
        }
      for (const base of bases) {
        const parts = [];
        for (let i = 1; i <= 40; i++) {
          let response = null;
          try {
            response = await fetch(new URL(`${base}best-part${i}.bin`, document.baseURI).href);
          } catch {}
          if (!response || !response.ok) break;
          (parts.push(new Uint8Array(await response.arrayBuffer())),
            onProgress(Math.min(0.99, i / 5)));
        }
        if (!parts.length) continue;
        const total = parts.reduce((n, p) => n + p.length, 0),
          merged = new Uint8Array(total);
        let offset = 0;
        for (const p of parts) (merged.set(p, offset), (offset += p.length));
        return (onProgress(1), merged.buffer);
      }
      throw firstError;
    }
    async function readEmbeddedModel(onProgress) {
      if (!window.__BEST_ONNX_B64)
        try {
          await loadScript("./model-data.js");
        } catch {}
      const b64 = window.__BEST_ONNX_B64;
      if (!b64)
        throw (
          showFileModeHelp(),
          new Error(
            "Model tertanam tidak ditemukan. Gunakan versi app.js yang memuat model, atau buka lewat Live Server dengan best.onnx.",
          )
        );
      const binary = atob(b64),
        bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return (onProgress(1), (window.__BEST_ONNX_B64 = null), bytes.buffer);
    }
    function validateOutput(output) {
      const dims = output?.dims || [],
        expected = 4 + CONFIG.classes.length;
      if (dims.length !== 3 || dims[0] !== 1 || dims[1] !== expected || dims[2] <= expected)
        throw new Error(
          `Bentuk output model tidak sesuai [${dims.join(", ")}]. Diharapkan [1, ${expected}, N] (4 nilai kotak + ${CONFIG.classes.length} skor kelas, tanpa NMS di dalam model).`,
        );
    }
    async function createSession(modelBytes) {
      const ort = state.ort,
        attempts = [];
      if (navigator.gpu)
        try {
          (await navigator.gpu.requestAdapter()) && attempts.push("webgpu");
        } catch (error) {
          console.warn("WebGPU adapter gagal:", error);
        }
      attempts.push("wasm");
      let lastError;
      for (const provider of attempts)
        try {
          const session = await ort.InferenceSession.create(new Uint8Array(modelBytes), {
              executionProviders: [provider],
              graphOptimizationLevel: "all",
            }),
            dummy = new ort.Tensor("float32", new Float32Array(3 * S * S), [1, 3, S, S]),
            inputName = session.inputNames[0],
            outputName = session.outputNames[0],
            outputs = await session.run({ [inputName]: dummy });
          return (
            validateOutput(outputs[outputName]),
            { session, provider, inputName, outputName }
          );
        } catch (error) {
          ((lastError = error), console.warn(`Backend "${provider}" gagal:`, error));
        }
      throw lastError || new Error("Tidak ada backend ONNX Runtime yang dapat dijalankan.");
    }
    function readyStatus() {
      setStatus(
        state.device === "webgpu"
          ? "Model siap (WebGPU). Nyalakan kamera atau pilih gambar."
          : "Model siap (WASM / CPU). Nyalakan kamera atau pilih gambar.",
        "ready",
      );
    }
    async function loadModel() {
      if (state.loading) return;
      const fileMode = location.protocol === "file:";
      ((state.loading = !0),
        (state.ready = !1),
        (els.retry.hidden = !0),
        (els.localHelp.hidden = !0));
      for (const btn of [els.start, els.stop, els.chooseImage]) btn.disabled = !0;
      (setModelState("Memuat…"),
        setStatus("Memuat ONNX Runtime Web…", "loading"),
        setLoadProgress(0.02));
      try {
        state.ort = await loadOrt();
        let bytes;
        (fileMode || window.__BEST_ONNX_B64
          ? (setStatus("Membaca model dari model tertanam…", "loading"),
            (bytes = await readEmbeddedModel((f) => setLoadProgress(0.05 + f * 0.8))))
          : (setStatus("Mengunduh best.onnx…", "loading"),
            (bytes = await fetchModelSmart((f) => setLoadProgress(0.05 + f * 0.8)))),
          setStatus("Menyiapkan mesin inferensi…", "loading"),
          setLoadProgress(0.9));
        const { session, provider, inputName, outputName } = await createSession(bytes);
        ((state.session = session),
          (state.device = provider),
          (state.inputName = inputName),
          (state.outputName = outputName),
          (state.ready = !0),
          setDevice(provider),
          setModelState("Siap"),
          readyStatus(),
          (els.start.disabled = !1),
          (els.chooseImage.disabled = !1),
          (els.previewHint.textContent =
            window.isSecureContext === !1
              ? "Kamera hanya bisa dipakai lewat HTTPS. Anda tetap bisa memakai gambar dari galeri."
              : "Model siap. Nyalakan kamera atau pilih gambar untuk memulai."));
      } catch (error) {
        (console.error("Inisialisasi model gagal:", error),
          (state.ready = !1),
          setDevice(null),
          setModelState("Gagal", !0),
          setStatus(`Model gagal dimuat: ${error?.message || error}`, "error"),
          (els.retry.hidden = !1));
      } finally {
        ((state.loading = !1), setLoadProgress(1));
      }
    }
    function preprocess(source, sw, sh) {
      const r = Math.min(S / sw, S / sh),
        nw = Math.round(sw * r),
        nh = Math.round(sh * r),
        dx = Math.floor((S - nw) / 2),
        dy = Math.floor((S - nh) / 2);
      ((prepCtx.fillStyle = "rgb(114,114,114)"),
        prepCtx.fillRect(0, 0, S, S),
        (prepCtx.imageSmoothingEnabled = !0),
        (prepCtx.imageSmoothingQuality = "high"),
        prepCtx.drawImage(source, 0, 0, sw, sh, dx, dy, nw, nh));
      const { data } = prepCtx.getImageData(0, 0, S, S),
        area = S * S;
      for (let i = 0, p = 0; i < area; i++, p += 4)
        ((inputData[i] = data[p] / 255),
          (inputData[area + i] = data[p + 1] / 255),
          (inputData[2 * area + i] = data[p + 2] / 255));
      return { r, dx, dy };
    }
    function iou(a, b) {
      const x1 = Math.max(a.x1, b.x1),
        y1 = Math.max(a.y1, b.y1),
        x2 = Math.min(a.x2, b.x2),
        y2 = Math.min(a.y2, b.y2),
        inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
      if (inter <= 0) return 0;
      const areaA = (a.x2 - a.x1) * (a.y2 - a.y1),
        areaB = (b.x2 - b.x1) * (b.y2 - b.y1);
      return inter / (areaA + areaB - inter);
    }
    function nms(boxes, iouThreshold, limit) {
      const kept = [];
      for (const box of boxes) {
        let suppressed = !1;
        for (const k of kept)
          if (k.classId === box.classId && iou(k, box) > iouThreshold) {
            suppressed = !0;
            break;
          }
        if (!suppressed && (kept.push(box), kept.length >= limit)) break;
      }
      return kept;
    }
    function decodeOutput(data, numAnchors, meta, srcW, srcH, confThreshold) {
      const nc = CONFIG.classes.length,
        N = numAnchors,
        candidates = [];
      for (let i = 0; i < N; i++) {
        let bestClass = 0,
          bestScore = data[4 * N + i];
        for (let c = 1; c < nc; c++) {
          const s = data[(4 + c) * N + i];
          s > bestScore && ((bestScore = s), (bestClass = c));
        }
        if (bestScore < confThreshold) continue;
        const cx = data[i],
          cy = data[N + i],
          w = data[2 * N + i],
          h = data[3 * N + i],
          x1 = Math.min(srcW, Math.max(0, (cx - w / 2 - meta.dx) / meta.r)),
          y1 = Math.min(srcH, Math.max(0, (cy - h / 2 - meta.dy) / meta.r)),
          x2 = Math.min(srcW, Math.max(0, (cx + w / 2 - meta.dx) / meta.r)),
          y2 = Math.min(srcH, Math.max(0, (cy + h / 2 - meta.dy) / meta.r));
        x2 - x1 < 1 ||
          y2 - y1 < 1 ||
          candidates.push({ classId: bestClass, conf: bestScore, x1, y1, x2, y2 });
      }
      return (
        candidates.sort((a, b) => b.conf - a.conf),
        candidates.length > CONFIG.maxCandidates && (candidates.length = CONFIG.maxCandidates),
        nms(candidates, CONFIG.iouThreshold, CONFIG.maxDetections)
      );
    }
    function currentConfidence() {
      return Number(els.confidence.value) || CONFIG.defaultConfidence;
    }
    function detect(source, sw, sh, { keepRaw = !1 } = {}) {
      return enqueue(async () => {
        const meta = preprocess(source, sw, sh),
          tensor = new state.ort.Tensor("float32", inputData, [1, 3, S, S]),
          t0 = performance.now(),
          outputs = await state.session.run({ [state.inputName]: tensor }),
          inferenceMs = performance.now() - t0,
          out = outputs[state.outputName];
        validateOutput(out);
        const numAnchors = out.dims[2],
          data = out.data,
          raw = keepRaw ? Float32Array.from(data) : null,
          detections = decodeOutput(data, numAnchors, meta, sw, sh, currentConfidence());
        if (typeof out.dispose == "function")
          try {
            out.dispose();
          } catch {}
        return { detections, inferenceMs, raw, numAnchors, meta };
      });
    }
    const isEnglish = () => document.documentElement.lang === "en";
    function classLabel(cls) {
      return isEnglish()
        ? cls.group === "organic"
          ? "Organic"
          : cls.group === "inorganic"
            ? "Inorganic"
            : cls.label
        : cls.label;
    }
    function drawOverlay() {
      const canvas = els.canvas,
        cw = els.stage.clientWidth,
        ch = els.stage.clientHeight;
      if (!cw || !ch) return;
      const dpr = window.devicePixelRatio || 1,
        pw = Math.round(cw * dpr),
        ph = Math.round(ch * dpr);
      (canvas.width !== pw || canvas.height !== ph) && ((canvas.width = pw), (canvas.height = ph));
      const ctx = canvas.getContext("2d");
      (ctx.setTransform(dpr, 0, 0, dpr, 0, 0), ctx.clearRect(0, 0, cw, ch));
      const { w, h } = state.source;
      if (!w || !h || !state.detections.length) return;
      const scale = Math.min(cw / w, ch / h),
        ox = (cw - w * scale) / 2,
        oy = (ch - h * scale) / 2,
        fontSize = Math.max(12, Math.min(16, cw / 42));
      ((ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif`),
        (ctx.textBaseline = "middle"),
        (ctx.lineJoin = "round"));
      for (const d of state.detections) {
        const cls = classById(d.classId),
          x = ox + d.x1 * scale,
          y = oy + d.y1 * scale,
          bw = (d.x2 - d.x1) * scale,
          bh = (d.y2 - d.y1) * scale;
        ((ctx.lineWidth = 3), (ctx.strokeStyle = cls.color), ctx.strokeRect(x, y, bw, bh));
        const label = `${classLabel(cls)} ${(d.conf * 100).toFixed(0)}%`,
          tw = ctx.measureText(label).width + 14,
          th = fontSize + 10,
          lx = Math.max(0, Math.min(x - 1.5, cw - tw)),
          ly = y - th >= 0 ? y - th : Math.min(y, ch - th);
        ((ctx.fillStyle = cls.color),
          ctx.fillRect(lx, ly, tw, th),
          (ctx.fillStyle = "#ffffff"),
          ctx.fillText(label, lx + 7, ly + th / 2));
      }
    }
    function setText(el, text) {
      el.textContent !== text && (el.textContent = text);
    }
    function setStat(el, text) {
      el.textContent !== text &&
        ((el.textContent = text),
        el.classList.remove("bump"),
        el.offsetWidth,
        el.classList.add("bump"));
    }
    const average = (list) =>
      list.length ? list.reduce((s, d) => s + d.conf, 0) / list.length : 0;
    function updateStats(list) {
      const organic = list.filter((d) => classById(d.classId).group === "organic"),
        inorganic = list.filter((d) => classById(d.classId).group === "inorganic"),
        total = list.length;
      (setStat(els.statTotal, String(total)),
        setStat(els.statOrganic, String(organic.length)),
        setStat(els.statInorganic, String(inorganic.length)),
        setText(els.statAvg, total ? pct(average(list)) : "—"),
        setText(
          els.statDominant,
          total
            ? organic.length === inorganic.length
              ? "Seimbang"
              : `Dominan: ${organic.length > inorganic.length ? "Organik" : "Anorganik"}`
            : "Tidak ada objek terdeteksi",
        ),
        setText(
          els.statOrganicConf,
          `Rata-rata confidence ${organic.length ? pct(average(organic)) : "—"}`,
        ),
        setText(
          els.statInorganicConf,
          `Rata-rata confidence ${inorganic.length ? pct(average(inorganic)) : "—"}`,
        ));
      const classified = organic.length + inorganic.length,
        po = classified ? (organic.length / classified) * 100 : 0,
        pi = classified ? 100 - po : 0;
      ((els.ratioOrganic.style.width = `${po}%`),
        (els.ratioInorganic.style.width = `${pi}%`),
        setText(els.ratioOrganicText, `${po.toFixed(0)}%`),
        setText(els.ratioInorganicText, `${pi.toFixed(0)}%`));
    }
    function emptyRow(text) {
      const tr = document.createElement("tr"),
        td = document.createElement("td");
      return (
        (td.colSpan = 5),
        (td.className = "empty-row"),
        (td.textContent = text),
        tr.append(td),
        tr
      );
    }
    function updateTable(list) {
      if ((setText(els.resultCount, String(list.length)), !list.length)) {
        (els.resultBody.replaceChildren(emptyRow("Tidak ada objek terdeteksi pada input ini.")),
          (els.resultNote.hidden = !0));
        return;
      }
      const shown = list.slice(0, CONFIG.maxListed),
        fragment = document.createDocumentFragment();
      (shown.forEach((d, index) => {
        const cls = classById(d.classId),
          tr = document.createElement("tr");
        tr.style.setProperty("--c", cls.color);
        const tdNo = document.createElement("td");
        tdNo.textContent = String(index + 1);
        const tdKind = document.createElement("td"),
          kind = document.createElement("span");
        kind.className = "kind";
        const dot = document.createElement("i");
        (kind.append(dot, document.createTextNode(cls.label)), tdKind.append(kind));
        const tdModel = document.createElement("td"),
          code = document.createElement("code");
        ((code.textContent = cls.modelName), tdModel.append(code));
        const tdConf = document.createElement("td"),
          conf = document.createElement("div");
        conf.className = "conf";
        const b = document.createElement("b");
        b.textContent = pct(d.conf);
        const track = document.createElement("span"),
          fill = document.createElement("i");
        ((fill.style.width = `${Math.round(d.conf * 100)}%`),
          track.append(fill),
          conf.append(b, track),
          tdConf.append(conf));
        const tdSize = document.createElement("td");
        ((tdSize.textContent = `${Math.round(d.x2 - d.x1)} × ${Math.round(d.y2 - d.y1)} px`),
          tr.append(tdNo, tdKind, tdModel, tdConf, tdSize),
          fragment.append(tr));
      }),
        els.resultBody.replaceChildren(fragment),
        list.length > shown.length
          ? ((els.resultNote.textContent = `Menampilkan ${shown.length} dari ${list.length} deteksi.`),
            (els.resultNote.hidden = !1))
          : (els.resultNote.hidden = !0));
    }
    function updateMetrics(inferenceMs) {
      (typeof inferenceMs == "number" && setText(els.metricInference, inferenceMs.toFixed(0)),
        setText(els.metricFps, state.mode === "camera" && state.fps ? state.fps.toFixed(0) : "—"),
        setText(els.metricSize, state.source.w ? `${state.source.w} × ${state.source.h}` : "—"));
    }
    function updateUI(list, inferenceMs) {
      (updateStats(list), updateTable(list), updateMetrics(inferenceMs));
    }
    function resetUI() {
      ((state.detections = []),
        (state.cachedRaw = null),
        (state.fps = 0),
        (state.lastFrameAt = 0),
        (state.source = { w: 0, h: 0 }));
      for (const el of [els.statTotal, els.statOrganic, els.statInorganic, els.statAvg])
        setText(el, "—");
      (setText(els.statDominant, "Belum ada input"),
        setText(els.statOrganicConf, "Rata-rata confidence —"),
        setText(els.statInorganicConf, "Rata-rata confidence —"),
        (els.ratioOrganic.style.width = "0%"),
        (els.ratioInorganic.style.width = "0%"),
        setText(els.ratioOrganicText, "0%"),
        setText(els.ratioInorganicText, "0%"),
        setText(els.metricInference, "—"),
        setText(els.metricFps, "—"),
        setText(els.metricSize, "—"),
        setText(els.resultCount, "0"),
        els.resultBody.replaceChildren(
          emptyRow("Nyalakan kamera atau pilih gambar untuk melihat hasil."),
        ),
        (els.resultNote.hidden = !0),
        drawOverlay());
    }
    function setButtons() {
      ((els.start.disabled = !state.ready || state.cameraOn),
        (els.stop.disabled = !state.cameraOn),
        (els.chooseImage.disabled = !state.ready));
    }
    function releaseImage() {
      (state.imageUrl && (URL.revokeObjectURL(state.imageUrl), (state.imageUrl = null)),
        els.image.removeAttribute("src"));
    }
    function stopStream() {
      if ((state.job++, cancelAnimationFrame(state.raf), (state.cameraOn = !1), state.stream)) {
        for (const track of state.stream.getTracks()) track.stop();
        state.stream = null;
      }
      els.video.srcObject = null;
    }
    function cameraErrorMessage(error) {
      const name = error?.name || "";
      return name === "NotAllowedError" || name === "SecurityError"
        ? "Izin kamera ditolak. Izinkan akses kamera di pengaturan browser, lalu coba lagi."
        : name === "NotFoundError" || name === "OverconstrainedError"
          ? "Kamera tidak ditemukan di perangkat ini."
          : name === "NotReadableError"
            ? "Kamera sedang dipakai aplikasi lain."
            : `Kamera tidak dapat dinyalakan: ${error?.message || error}`;
    }
    async function startCamera() {
      if (!(!state.ready || state.cameraOn)) {
        if (!navigator.mediaDevices?.getUserMedia) {
          setStatus("Kamera tidak tersedia. Gunakan HTTPS atau pilih gambar dari galeri.", "error");
          return;
        }
        els.start.disabled = !0;
        try {
          releaseImage();
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
            audio: !1,
          });
          ((state.stream = stream),
            (els.video.srcObject = stream),
            await els.video.play(),
            (state.cachedRaw = null),
            (state.detections = []),
            (state.cameraOn = !0),
            (state.fps = 0),
            (state.lastFrameAt = 0),
            (state.source = { w: els.video.videoWidth || 0, h: els.video.videoHeight || 0 }),
            setStageRatio(state.source.w, state.source.h),
            showMedia("camera"),
            setPreviewMode("Live", !0),
            setStatus("Kamera aktif. Mendeteksi sampah secara langsung.", "running"),
            (els.previewHint.textContent = "Kamera aktif. Arahkan ke sampah."),
            setButtons());
          const job = ++state.job;
          state.raf = requestAnimationFrame(() => cameraLoop(job));
        } catch (error) {
          (console.error("Kamera gagal:", error),
            stopStream(),
            setStatus(cameraErrorMessage(error), "error"),
            setButtons());
        }
      }
    }
    async function cameraLoop(job) {
      if (job !== state.job || !state.cameraOn) return;
      const v = els.video;
      if (v.readyState >= 2 && v.videoWidth && !state.busy) {
        state.busy = !0;
        try {
          const vw = v.videoWidth,
            vh = v.videoHeight;
          (state.source.w !== vw || state.source.h !== vh) &&
            ((state.source = { w: vw, h: vh }), setStageRatio(vw, vh));
          const result = await detect(v, vw, vh);
          if (job !== state.job) return;
          state.detections = result.detections;
          const now = performance.now();
          if (state.lastFrameAt) {
            const instant = 1e3 / (now - state.lastFrameAt);
            state.fps = state.fps ? state.fps * 0.8 + instant * 0.2 : instant;
          }
          ((state.lastFrameAt = now),
            drawOverlay(),
            now - state.lastUiUpdate >= CONFIG.uiIntervalMs &&
              ((state.lastUiUpdate = now), updateUI(result.detections, result.inferenceMs)));
        } catch (error) {
          (console.error("Deteksi kamera gagal:", error),
            stopCamera(),
            setStatus(`Deteksi gagal: ${error?.message || error}`, "error"));
          return;
        } finally {
          state.busy = !1;
        }
      }
      job === state.job &&
        state.cameraOn &&
        (state.raf = requestAnimationFrame(() => cameraLoop(job)));
    }
    function stopCamera() {
      const wasOn = state.cameraOn;
      (stopStream(),
        showMedia(null),
        setPreviewMode("Siaga", !1),
        resetUI(),
        (els.previewHint.textContent = "Gambar Anda hanya diproses di browser ini."),
        wasOn &&
          state.ready &&
          setStatus("Kamera dimatikan. Nyalakan kembali atau pilih gambar.", "ready"),
        setButtons());
    }
    async function handleFile(file) {
      if (!file || !state.ready) return;
      if (!file.type.startsWith("image/")) {
        setStatus("File yang dipilih bukan gambar.", "error");
        return;
      }
      (state.cameraOn && stopStream(), (state.cameraOn = !1), releaseImage());
      const url = URL.createObjectURL(file);
      ((state.imageUrl = url), setButtons());
      try {
        (setStatus("Menganalisis gambar…", "loading"),
          await new Promise((resolve, reject) => {
            ((els.image.onload = resolve),
              (els.image.onerror = () => reject(new Error("gambar tidak dapat dibaca"))),
              (els.image.src = url));
          }));
        const sw = els.image.naturalWidth,
          sh = els.image.naturalHeight;
        ((state.source = { w: sw, h: sh }),
          (state.detections = []),
          setStageRatio(sw, sh),
          showMedia("image"),
          setPreviewMode("Gambar", !1));
        const result = await detect(els.image, sw, sh, { keepRaw: !0 });
        if (state.imageUrl !== url) return;
        ((state.cachedRaw = {
          raw: result.raw,
          numAnchors: result.numAnchors,
          meta: result.meta,
          sw,
          sh,
          inferenceMs: result.inferenceMs,
        }),
          (state.detections = result.detections),
          drawOverlay(),
          updateUI(result.detections, result.inferenceMs),
          setStatus(`Selesai: ${result.detections.length} objek terdeteksi.`, "ready"),
          (els.previewHint.textContent = "Gambar Anda hanya diproses di browser ini."));
      } catch (error) {
        (console.error("Analisis gambar gagal:", error),
          setStatus(`Gagal menganalisis gambar: ${error?.message || error}`, "error"));
      }
    }
    function redecode() {
      const c = state.cachedRaw;
      !c ||
        state.mode !== "image" ||
        ((state.detections = decodeOutput(
          c.raw,
          c.numAnchors,
          c.meta,
          c.sw,
          c.sh,
          currentConfidence(),
        )),
        drawOverlay(),
        updateUI(state.detections, c.inferenceMs),
        setStatus(`Selesai: ${state.detections.length} objek terdeteksi.`, "ready"));
    }
    function clearAll() {
      (stopStream(),
        releaseImage(),
        showMedia(null),
        setPreviewMode("Siaga", !1),
        resetUI(),
        (els.imageFile.value = ""),
        (els.previewHint.textContent = "Gambar Anda hanya diproses di browser ini."),
        state.ready && readyStatus(),
        setButtons());
    }
    (els.start.addEventListener("click", startCamera),
      els.stop.addEventListener("click", stopCamera),
      els.chooseImage.addEventListener("click", () => els.imageFile.click()),
      els.clear.addEventListener("click", clearAll),
      els.retry.addEventListener("click", loadModel),
      els.imageFile.addEventListener("change", () => {
        const file = els.imageFile.files && els.imageFile.files[0];
        (file && handleFile(file), (els.imageFile.value = ""));
      }),
      els.confidence.addEventListener("input", () => {
        ((els.confidenceValue.textContent = Number(els.confidence.value).toFixed(2)), redecode());
      }));
    let dragDepth = 0;
    const hasFiles = (e) => Array.from(e.dataTransfer?.types || []).includes("Files");
    (els.stage.addEventListener("dragenter", (e) => {
      !hasFiles(e) ||
        !state.ready ||
        (e.preventDefault(),
        dragDepth++,
        els.stage.classList.add("is-dragover"),
        (els.dropHint.hidden = !1));
    }),
      els.stage.addEventListener("dragover", (e) => {
        hasFiles(e) && e.preventDefault();
      }));
    const endDrag = () => {
      ((dragDepth = 0), els.stage.classList.remove("is-dragover"), (els.dropHint.hidden = !0));
    };
    (els.stage.addEventListener("dragleave", () => {
      ((dragDepth = Math.max(0, dragDepth - 1)), dragDepth || endDrag());
    }),
      els.stage.addEventListener("drop", (e) => {
        if (!hasFiles(e)) return;
        (e.preventDefault(), endDrag());
        const file = e.dataTransfer.files && e.dataTransfer.files[0];
        file && handleFile(file);
      }),
      "ResizeObserver" in window
        ? new ResizeObserver(() => drawOverlay()).observe(els.stage)
        : window.addEventListener("resize", drawOverlay),
      window.addEventListener("langchange", drawOverlay),
      window.addEventListener("pagehide", stopStream),
      document.addEventListener("visibilitychange", () => {
        !document.hidden && state.cameraOn && drawOverlay();
      }),
      (els.confidence.value = String(CONFIG.defaultConfidence)),
      (els.confidenceValue.textContent = CONFIG.defaultConfidence.toFixed(2)),
      setButtons(),
      loadModel());
  })());
