export const APP_INFO = {
  name: "ZelloPOS",
  tagline: "Kasir Cepat, Tetap Jalan Tanpa Internet",
  version: "2.0.0",
  identifier: "com.parzello.pos",
  publisher: "Parzello Tech",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.parzello.pos_mobile",
  repoUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri",
  releasesUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri/releases",
  latestReleaseApi: "https://api.github.com/repos/Parzello-Tech/ZelloPOS-Tauri/releases/latest",
  latestReleaseDownloadBase:
    "https://github.com/Parzello-Tech/ZelloPOS-Tauri/releases/latest/download",
  receiptDemoUrl: "https://parzello-pos.vercel.app/receipt/",
};

export type DownloadItem = {
  id: string;
  platform: "windows" | "android";
  title: string;
  subtitle: string;
  filename: string;
  size: string;
  arch: string;
  recommended?: boolean;
  format: string;
  description: string;
  pathInRepo: string;
  downloadUrl: string;
  status: "ready" | "soon";
};

export const DOWNLOADS: DownloadItem[] = [
  {
    id: "win-nsis",
    platform: "windows",
    title: "Windows Installer (NSIS)",
    subtitle: "Paling direkomendasikan untuk PC kasir Windows",
    filename: "ZelloPOS_2.0.0_x64-setup.exe",
    size: "4.69 MB",
    arch: "x64 (64-bit)",
    recommended: true,
    format: ".EXE Setup",
    description:
      "Installer ringan dengan wizard cepat, shortcut desktop & Start Menu otomatis, serta mudah diperbarui.",
    pathInRepo: "releases/latest/download/ZelloPOS_2.0.0_x64-setup.exe",
    downloadUrl: `${APP_INFO.latestReleaseDownloadBase}/ZelloPOS_2.0.0_x64-setup.exe`,
    status: "ready",
  },
  {
    id: "win-msi",
    platform: "windows",
    title: "Windows MSI Package",
    subtitle: "Cocok untuk deployment massal & IT admin toko",
    filename: "ZelloPOS_2.0.0_x64_en-US.msi",
    size: "6.27 MB",
    arch: "x64 (64-bit)",
    format: ".MSI",
    description:
      "Paket installer standar Microsoft Installer untuk instalasi terkontrol di banyak komputer cabang.",
    pathInRepo: "releases/latest/download/ZelloPOS_2.0.0_x64_en-US.msi",
    downloadUrl: `${APP_INFO.latestReleaseDownloadBase}/ZelloPOS_2.0.0_x64_en-US.msi`,
    status: "ready",
  },
  {
    id: "win-portable",
    platform: "windows",
    title: "Windows Portable",
    subtitle: "Jalankan langsung tanpa proses instalasi",
    filename: "ZelloPOS_2.0.0_x64-portable.exe",
    size: "12.39 MB",
    arch: "x64 (64-bit)",
    format: "Portable .EXE",
    description:
      "File eksekusi tunggal yang dapat langsung dijalankan dari folder lokal maupun flashdisk untuk uji coba cepat.",
    pathInRepo: "releases/latest/download/ZelloPOS_2.0.0_x64-portable.exe",
    downloadUrl: `${APP_INFO.latestReleaseDownloadBase}/ZelloPOS_2.0.0_x64-portable.exe`,
    status: "ready",
  },
  {
    id: "android-play",
    platform: "android",
    title: "Android (Google Play)",
    subtitle: "Untuk smartphone & tablet Android kasir",
    filename: "com.parzello.pos_mobile",
    size: "Play Store",
    arch: "Universal (ARM64 / ARMv7)",
    recommended: true,
    format: "Google Play",
    description:
      "Pasang resmi melalui Google Play Store untuk pembaruan otomatis, scanner barcode kamera, dan upload bukti transfer.",
    pathInRepo: "https://play.google.com/store/apps/details?id=com.parzello.pos_mobile",
    downloadUrl: "https://play.google.com/store/apps/details?id=com.parzello.pos_mobile",
    status: "ready",
  },
  {
    id: "android-apk",
    platform: "android",
    title: "Android APK (Direct)",
    subtitle: "Instal manual tanpa Google Play Store",
    filename: "ZelloPOS_2.0.0_android-universal.apk",
    size: "42.51 MB",
    arch: "Universal (ARM64 / ARMv7)",
    format: ".APK",
    description:
      "File instalasi langsung (sideload) untuk perangkat Android kasir atau tablet yang tidak menggunakan Google Play Store.",
    pathInRepo: "releases/latest/download/ZelloPOS_2.0.0_android-universal.apk",
    downloadUrl: `${APP_INFO.latestReleaseDownloadBase}/ZelloPOS_2.0.0_android-universal.apk`,
    status: "ready",
  },
];

export const CHANGELOG_V010 = [
  {
    tag: "Baru",
    title: "Struk Digital Publik via QR Code",
    detail:
      "Pembeli bisa memindai QR Code pada struk untuk membuka salinan struk digital mobile-first di browser tanpa perlu login.",
  },
  {
    tag: "Baru",
    title: "QRIS, Transfer & Foto Bukti Bayar",
    detail:
      "Tampilkan gambar QRIS toko langsung saat checkout dan unggah foto bukti transfer (kompres otomatis JPEG 1024px @ 0.62).",
  },
  {
    tag: "Peningkatan",
    title: "Sinkronisasi Realtime SQLite → Supabase",
    detail:
      "Transaksi yang dibuat saat online langsung di-flush ke cloud tanpa menunggu interval 3 menit. Saat offline tetap aman di antrean outbox.",
  },
  {
    tag: "Peningkatan",
    title: "Redesign Kasir Desktop & Mobile",
    detail:
      "Chip kategori lime aktif, badge stok di pojok thumbnail, Hold Bill cepat ber-badge, serta diskon global maupun per item.",
  },
  {
    tag: "Build",
    title: "Rilis Lintas Platform v2.0.0",
    detail:
      "Tersedia installer Windows NSIS (4.69 MB), MSI (6.27 MB), Portable EXE (12.39 MB), dan Android Universal APK (42.51 MB) via GitHub Releases.",
  },
];

export const DEMO_PRODUCTS = [
  {
    id: "p1",
    name: "Kopi Susu Gula Aren",
    category: "Minuman",
    price: 22000,
    stock: 48,
    sku: "MNM-001",
    accent: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    emoji: "☕",
  },
  {
    id: "p2",
    name: "Croissant Butter",
    category: "Bakery",
    price: 28000,
    stock: 16,
    sku: "BKR-014",
    accent: "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
    emoji: "🥐",
  },
  {
    id: "p3",
    name: "Matcha Oat Latte",
    category: "Minuman",
    price: 29000,
    stock: 23,
    sku: "MNM-008",
    accent: "bg-lime-100 text-lime-800 dark:bg-lime-900/40 dark:text-lime-300",
    emoji: "🍵",
  },
  {
    id: "p4",
    name: "Rice Bowl Ayam Teriyaki",
    category: "Makanan",
    price: 36000,
    stock: 12,
    sku: "MKN-003",
    accent: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
    emoji: "🍱",
  },
  {
    id: "p5",
    name: "Cold Brew Citrus",
    category: "Minuman",
    price: 26000,
    stock: 31,
    sku: "MNM-012",
    accent: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    emoji: "🧊",
  },
  {
    id: "p6",
    name: "Kentang Goreng Truffle",
    category: "Snack",
    price: 24000,
    stock: 9,
    sku: "SNK-005",
    accent: "bg-stone-200 text-stone-800 dark:bg-stone-800 dark:text-stone-200",
    emoji: "🍟",
  },
];
