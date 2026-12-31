import * as React from "react";

export type Lang = "id" | "en";

const STORAGE_KEY = "zellopos-lang";
const EVENT_NAME = "zellopos-lang-change";

export const TRANSLATIONS = {
  id: {
    // Navbar
    "nav.features": "Fitur",
    "nav.screenshots": "Tampilan",
    "nav.offline": "Offline-First",
    "nav.hardware": "Hardware",
    "nav.download": "Download",
    "nav.downloadCta": "Unduh Gratis",
    "nav.downloadCtaMobile": "Unduh ZelloPOS v0.1.0",
    "nav.themeToLight": "Ubah ke mode terang",
    "nav.themeToDark": "Ubah ke mode gelap",
    "nav.toggleMenu": "Toggle menu navigasi",

    // Footer
    "footer.tagline":
      "Aplikasi Point of Sale (POS) lintas platform yang ringan dan offline-first untuk Windows dan Android. Transaksi tetap jalan saat offline, otomatis sinkron ke cloud saat kembali terhubung.",
    "footer.colProduct": "Produk",
    "footer.linkFeatures": "Fitur Utama",
    "footer.linkOffline": "Offline-First",
    "footer.linkHardware": "Hardware & Struk",
    "footer.linkScreens": "Tampilan Aplikasi",
    "footer.colDownloads": "Unduhan",
    "footer.linkWinInstaller": "Windows Installer",
    "footer.linkWinPortable": "Windows Portable",
    "footer.linkAndroid": "Android (Google Play)",
    "footer.linkGuide": "Panduan Instalasi",
    "footer.colRelease": "Rilis",
    "footer.linkChangelog": "Catatan Rilis",
    "footer.linkWinMsi": "Windows MSI",
    "footer.copyright": "Dibangun untuk UMKM, ritel, dan F&B Indonesia.",
    "footer.motto": "Cepat · Ringan · Offline-First",

    // Hero
    "hero.badge": "Rilis v0.1.0 — Windows & Android Offline-First",
    "hero.titleStart": "Kasir Modern yang",
    "hero.titleHighlight": "Tetap Jalan",
    "hero.titleEnd": "Walau Tanpa Internet",
    "hero.desc":
      "<strong class=\"text-foreground\">ZelloPOS</strong> adalah aplikasi Point of Sale lintas platform yang <strong class=\"text-foreground\">ringan, cepat, dan offline-first</strong>. Transaksi tetap jalan meski sinyal hilang, dukung printer thermal &amp; barcode kamera, serta sinkronisasi otomatis ke cloud saat kembali online.",
    "hero.winInstallerTitle": "Windows Installer",
    "hero.winInstallerSub": ".EXE Setup · 3.86 MB",
    "hero.winPortableTitle": "Windows Portable",
    "hero.winPortableSub": "Tanpa instal · 10.36 MB",
    "hero.androidTitle": "Android",
    "hero.androidSub": "Google Play Store",
    "hero.androidApkTitle": "Android APK",
    "hero.androidApkSub": ".APK · 42.27 MB",
    "hero.otherOption": "Opsi lain: Windows MSI (5.18 MB)",
    "hero.offlineNote": "100% Tetap Jalan Offline",

    // Highlights bar
    "hl.1.value": "3.86 MB",
    "hl.1.desc": "Installer Windows super ringan &amp; cepat dipasang",
    "hl.2.value": "Offline-First",
    "hl.2.desc": "Data tersimpan aman di perangkat saat sinyal hilang",
    "hl.3.value": "38 Prov.",
    "hl.3.desc": "Data wilayah Indonesia lengkap untuk setup outlet",
    "hl.4.value": "Realtime",
    "hl.4.desc": "Sinkronisasi otomatis ke cloud saat kembali online",

    // Features section
    "feat.badge": "Fitur Lengkap POS",
    "feat.title": "Semua yang dibutuhkan kasir, stok, dan pemilik toko dalam satu aplikasi",
    "feat.subtitle":
      "Dirancang dari kebutuhan nyata UMKM, kafe, dan toko ritel — antarmuka sentuh yang ringkas di tablet/HP maupun cepat di komputer kasir desktop.",
    "feat.1.title": "Keranjang &amp; Kasir Cepat",
    "feat.1.desc":
      "Cari produk instan, tambah produk kustom, atur diskon per item maupun global (Rp / %), dan simpan preferensi pajak PPN otomatis per toko.",
    "feat.2.title": "Tunai, QRIS &amp; Bukti Transfer",
    "feat.2.desc":
      "Tampilkan kode QRIS toko langsung saat checkout. Untuk QRIS &amp; Transfer, unggah foto bukti bayar dengan kompresi otomatis langsung dari kamera atau galeri.",
    "feat.3.title": "Hold Bill, Void &amp; Refund",
    "feat.3.desc":
      "Tahan tagihan sementara saat pelanggan masih menambah barang, kelola pembatalan (void) dengan alasan &amp; PIN, serta retur barang dengan penyesuaian stok otomatis.",
    "feat.4.title": "Katalog &amp; Mutasi Stok",
    "feat.4.desc":
      "Pemotongan stok otomatis saat transaksi, pencatatan restock, stock opname, kartu mutasi stok lengkap, dan peringatan stok menipis.",
    "feat.5.title": "Multi-Toko, RBAC &amp; PIN Staf",
    "feat.5.desc":
      "Kelola beberapa cabang dalam satu akun. Atur hak akses Kasir, Supervisor, dan Owner, lengkap dengan otorisasi PIN &amp; pantauan kinerja staf.",
    "feat.6.title": "Dashboard &amp; Laporan Ekspor",
    "feat.6.desc":
      "Pantau omzet harian, produk terlaris, dan rekap metode pembayaran dengan grafik interaktif serta dukungan ekspor data untuk pembukuan.",

    // Gallery section
    "gal.badge": "Tampilan Asli Aplikasi",
    "gal.title": "Intip setiap modul ZelloPOS dari katalog hingga laporan laba",
    "gal.subtitle":
      "Diambil langsung dari aplikasi ZelloPOS pada outlet demo <strong>Parzello Tech</strong>. Klik gambar mana pun untuk melihat versi penuh.",

    // Offline-sync section
    "sync.badge": "Arsitektur Andal",
    "sync.title": "Internet mati di jam sibuk? Antrean kasir tidak berhenti.",
    "sync.desc":
      "Setiap transaksi, mutasi stok, dan bukti transfer langsung tersimpan aman di <strong class=\"text-white\">perangkat Anda</strong>. Begitu koneksi kembali, semua data otomatis terkirim ke <strong class=\"text-white\">cloud</strong> secara realtime tanpa duplikasi.",
    "sync.b1": "Anti-duplikasi transaksi secara otomatis",
    "sync.b2": "Kirim ulang otomatis saat koneksi kembali stabil",
    "sync.b3": "Pantau antrean sinkronisasi langsung dari dalam aplikasi",
    "sync.c1.eyebrow": "01 · LOKAL",
    "sync.c1.title": "Simpan Instan",
    "sync.c1.desc":
      "Catat struk, potongan stok, pajak, dan lampiran seketika tanpa menunggu internet.",
    "sync.c2.eyebrow": "02 · ANTREAN",
    "sync.c2.title": "Antrean Otomatis",
    "sync.c2.desc":
      "Transaksi offline masuk antrean rapi dan langsung diproses begitu sinyal kembali.",
    "sync.c3.eyebrow": "03 · CLOUD",
    "sync.c3.title": "Cloud Multi-Cabang",
    "sync.c3.desc":
      "Data terpusat untuk pantau banyak cabang, backup bukti bayar, &amp; struk online.",
    "sync.fig1":
      "<strong class=\"text-white\">Antrean Sync Transparan</strong> — pantau status Menunggu, Gagal, dan Selesai.",
    "sync.fig2":
      "<strong class=\"text-white\">Mode Gelap Bawaan</strong> — tetap nyaman dipakai di jam operasional malam.",

    // Hardware section
    "hw.badge": "Hardware &amp; Struk Digital",
    "hw.title": "Terhubung mulus ke perangkat kasir &amp; pelanggan modern",
    "hw.subtitle":
      "Cetak struk ke printer thermal ESC/POS maupun kirim tautan struk digital melalui QR Code yang ramah layar ponsel.",
    "hw.c1.title": "Printer Thermal ESC/POS",
    "hw.c1.desc":
      "Koneksi USB, LAN, dan Bluetooth dengan pratinjau &amp; kustomisasi template struk.",
    "hw.c2.title": "Scanner Barcode Ganda",
    "hw.c2.desc":
      "Dukung scanner fisik USB/Bluetooth dan pemindai kamera langsung di Android.",
    "hw.c3.title": "Cash Drawer Otomatis",
    "hw.c3.desc":
      "Picu buka laci uang otomatis setelah pembayaran tunai atau manual dengan izin role.",
    "hw.c4.title": "Struk Online Tanpa Login",
    "hw.c4.desc":
      "Akses publik aman langsung dari QR Code pada struk — mudah disimpan atau dicetak.",

    // Tech highlights
    "tech.title": "Ringan, Cepat &amp; Siap Dipakai Setiap Hari",
    "tech.subtitle":
      "Dibangun dengan teknologi modern pilihan agar tetap responsif di perangkat kasir standar.",
    "tech.1.title": "Tauri v2",
    "tech.1.desc": "Aplikasi native super ringan (3.86 MB)",
    "tech.2.title": "SQLite Lokal",
    "tech.2.desc": "Tetap jalan cepat meski tanpa internet",
    "tech.3.title": "Supabase Cloud",
    "tech.3.desc": "Sinkronisasi aman antar cabang",

    // Bottom CTA
    "cta.title": "Siap pakai ZelloPOS di toko Anda?",
    "cta.desc":
      "Unduh untuk Windows (Installer, Portable, atau MSI) maupun Android melalui Google Play Store. Ringan, cepat, dan langsung jalan secara offline.",
    "cta.winBtn": "Unduh untuk Windows",
    "cta.playBtn": "Google Play Store",

    // Download page header
    "dl.back": "Kembali ke Beranda",
    "dl.badge": "Pusat Unduhan · Rilis v0.1.0",
    "dl.title": "Unduh ZelloPOS",
    "dl.subtitle":
      "Pilih paket sesuai perangkat kasir Anda. Semua build mendukung mode offline.",
    "dl.tag1": "Tauri v2 Native",
  },
  en: {
    // Navbar
    "nav.features": "Features",
    "nav.screenshots": "Screenshots",
    "nav.offline": "Offline-First",
    "nav.hardware": "Hardware",
    "nav.download": "Download",
    "nav.downloadCta": "Download Free",
    "nav.downloadCtaMobile": "Download ZelloPOS v0.1.0",
    "nav.themeToLight": "Switch to light mode",
    "nav.themeToDark": "Switch to dark mode",
    "nav.toggleMenu": "Toggle navigation menu",

    // Footer
    "footer.tagline":
      "A lightweight, offline-first cross-platform Point of Sale (POS) app for Windows and Android. Keep ringing up sales offline, and automatically sync to the cloud when you reconnect.",
    "footer.colProduct": "Product",
    "footer.linkFeatures": "Key Features",
    "footer.linkOffline": "Offline-First",
    "footer.linkHardware": "Hardware & Receipts",
    "footer.linkScreens": "App Screenshots",
    "footer.colDownloads": "Downloads",
    "footer.linkWinInstaller": "Windows Installer",
    "footer.linkWinPortable": "Windows Portable",
    "footer.linkAndroid": "Android (Google Play)",
    "footer.linkGuide": "Install Guide",
    "footer.colRelease": "Release",
    "footer.linkChangelog": "Release Notes",
    "footer.linkWinMsi": "Windows MSI",
    "footer.copyright": "Built for SMEs, retail stores, and F&B businesses.",
    "footer.motto": "Fast · Lightweight · Offline-First",

    // Hero
    "hero.badge": "Release v0.1.0 — Offline-First for Windows & Android",
    "hero.titleStart": "Modern POS that",
    "hero.titleHighlight": "Keeps Running",
    "hero.titleEnd": "Even Without Internet",
    "hero.desc":
      "<strong class=\"text-foreground\">ZelloPOS</strong> is a cross-platform Point of Sale app that is <strong class=\"text-foreground\">lightweight, fast, and offline-first</strong>. Keep selling even when the connection drops, print thermal receipts &amp; scan barcodes, and automatically sync to the cloud once back online.",
    "hero.winInstallerTitle": "Windows Installer",
    "hero.winInstallerSub": ".EXE Setup · 3.86 MB",
    "hero.winPortableTitle": "Windows Portable",
    "hero.winPortableSub": "No install · 10.36 MB",
    "hero.androidTitle": "Android",
    "hero.androidSub": "Google Play Store",
    "hero.androidApkTitle": "Android APK",
    "hero.androidApkSub": ".APK · 42.27 MB",
    "hero.otherOption": "Other option: Windows MSI (5.18 MB)",
    "hero.offlineNote": "100% Works Offline",

    // Highlights bar
    "hl.1.value": "3.86 MB",
    "hl.1.desc": "Ultra-light Windows installer that sets up in seconds",
    "hl.2.value": "Offline-First",
    "hl.2.desc": "Data stays safely stored on your device when offline",
    "hl.3.value": "38 Prov.",
    "hl.3.desc": "Complete Indonesia regional data for outlet setup",
    "hl.4.value": "Realtime",
    "hl.4.desc": "Automatic cloud sync the moment you're back online",

    // Features section
    "feat.badge": "Complete POS Features",
    "feat.title": "Everything cashiers, inventory, and store owners need in one app",
    "feat.subtitle":
      "Designed around real needs of cafés, retail shops, and growing SMEs — touch-friendly on phones &amp; tablets, fast on desktop registers.",
    "feat.1.title": "Fast Cart &amp; Checkout",
    "feat.1.desc":
      "Instant product search, custom items, per-item or cart-wide discounts (Rp / %), and automatic tax preferences per outlet.",
    "feat.2.title": "Cash, QRIS &amp; Transfer Proofs",
    "feat.2.desc":
      "Display your store QRIS code right at checkout. Attach compressed payment proof photos straight from your camera or gallery.",
    "feat.3.title": "Hold Bill, Void &amp; Refund",
    "feat.3.desc":
      "Park orders while customers keep browsing, manage PIN-protected voids with reasons, and process refunds with automatic stock adjustment.",
    "feat.4.title": "Catalog &amp; Stock Tracking",
    "feat.4.desc":
      "Automatic stock deduction on every sale, restocking, stock opname, full stock mutation logs, and low-stock alerts.",
    "feat.5.title": "Multi-Store, Roles &amp; Staff PIN",
    "feat.5.desc":
      "Manage multiple branches under one account. Assign Cashier, Supervisor, and Owner roles with PIN authorization and staff activity tracking.",
    "feat.6.title": "Dashboard &amp; Exportable Reports",
    "feat.6.desc":
      "Track daily revenue, best-selling items, and payment breakdowns with interactive charts and easy data exports.",

    // Gallery section
    "gal.badge": "Real App Screenshots",
    "gal.title": "Explore every ZelloPOS module from catalog to profit reports",
    "gal.subtitle":
      "Captured directly from ZelloPOS on the <strong>Parzello Tech</strong> demo outlet. Click any screenshot to inspect it full size.",

    // Offline-sync section
    "sync.badge": "Reliable Architecture",
    "sync.title": "Internet down during rush hour? Your checkout never stops.",
    "sync.desc":
      "Every transaction, stock change, and payment proof is saved safely right on <strong class=\"text-white\">your device</strong>. As soon as you're back online, everything syncs automatically to the <strong class=\"text-white\">cloud</strong> with zero duplicates.",
    "sync.b1": "Automatic transaction deduplication",
    "sync.b2": "Smart retry once the connection stabilizes",
    "sync.b3": "Monitor the sync queue directly inside the app",
    "sync.c1.eyebrow": "01 · LOCAL",
    "sync.c1.title": "Instant Save",
    "sync.c1.desc":
      "Record receipts, stock updates, taxes, and attachments immediately without waiting for the internet.",
    "sync.c2.eyebrow": "02 · QUEUE",
    "sync.c2.title": "Automatic Queue",
    "sync.c2.desc":
      "Offline sales line up neatly and process automatically the moment signal returns.",
    "sync.c3.eyebrow": "03 · CLOUD",
    "sync.c3.title": "Multi-Branch Cloud",
    "sync.c3.desc":
      "Centralized data for multiple outlets, payment proof backups, &amp; public digital receipts.",
    "sync.fig1":
      "<strong class=\"text-white\">Transparent Sync Queue</strong> — monitor Pending, Failed, and Completed items.",
    "sync.fig2":
      "<strong class=\"text-white\">Built-in Dark Mode</strong> — easy on the eyes during night shifts.",

    // Hardware section
    "hw.badge": "Hardware &amp; Digital Receipts",
    "hw.title": "Connects smoothly to modern POS gear &amp; customer phones",
    "hw.subtitle":
      "Print to ESC/POS thermal printers or share mobile-friendly digital receipt links via QR Code.",
    "hw.c1.title": "ESC/POS Thermal Printers",
    "hw.c1.desc":
      "USB, LAN, and Bluetooth support with live receipt preview &amp; customizable templates.",
    "hw.c2.title": "Dual Barcode Scanning",
    "hw.c2.desc":
      "Works with physical USB/Bluetooth scanners as well as the built-in Android camera.",
    "hw.c3.title": "Auto Cash Drawer",
    "hw.c3.desc":
      "Trigger the cash drawer automatically on cash payments or manually with role permissions.",
    "hw.c4.title": "Public Digital Receipts",
    "hw.c4.desc":
      "Secure public access directly from the receipt QR code — easy to save or print.",

    // Tech highlights
    "tech.title": "Lightweight, Fast &amp; Built for Daily Use",
    "tech.subtitle":
      "Crafted with carefully chosen modern tools to stay responsive on everyday cashier hardware.",
    "tech.1.title": "Tauri v2",
    "tech.1.desc": "Ultra-light native app (3.86 MB)",
    "tech.2.title": "Local SQLite",
    "tech.2.desc": "Stays blazing fast even offline",
    "tech.3.title": "Supabase Cloud",
    "tech.3.desc": "Secure sync across all branches",

    // Bottom CTA
    "cta.title": "Ready to run ZelloPOS in your store?",
    "cta.desc":
      "Download for Windows (Installer, Portable, or MSI) or Android via Google Play Store. Lightweight, fast, and ready offline.",
    "cta.winBtn": "Download for Windows",
    "cta.playBtn": "Google Play Store",

    // Download page header
    "dl.back": "Back to Home",
    "dl.badge": "Download Center · Release v0.1.0",
    "dl.title": "Download ZelloPOS",
    "dl.subtitle":
      "Choose a package for your device. Every build works offline.",
    "dl.tag1": "Tauri v2 Native",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.id;

export function getSavedLang(): Lang {
  if (typeof window === "undefined") return "id";
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "en" || raw === "id") return raw;
  } catch {}
  return "id";
}

export function applyDomTranslations(lang: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  const dict = TRANSLATIONS[lang];

  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n as TranslationKey;
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml as TranslationKey;
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });
}

export function setGlobalLang(lang: Lang) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
  applyDomTranslations(lang);
  window.dispatchEvent(new CustomEvent<Lang>(EVENT_NAME, { detail: lang }));
}

export function useLang() {
  const [lang, setLangState] = React.useState<Lang>("id");

  React.useEffect(() => {
    const initial = getSavedLang();
    setLangState(initial);
    applyDomTranslations(initial);

    const onLangChange = (e: Event) => {
      const next = (e as CustomEvent<Lang>).detail;
      if (next === "id" || next === "en") {
        setLangState(next);
      }
    };
    window.addEventListener(EVENT_NAME, onLangChange);
    return () => window.removeEventListener(EVENT_NAME, onLangChange);
  }, []);

  const setLang = React.useCallback((next: Lang) => {
    setLangState(next);
    setGlobalLang(next);
  }, []);

  const t = React.useCallback(
    (key: TranslationKey) => TRANSLATIONS[lang][key] ?? TRANSLATIONS.id[key],
    [lang]
  );

  return { lang, setLang, t };
}
