export const APP_INFO = {
  name: "ZelloPOS",
  tagline: "Kasir Cepat, Tetap Jalan Tanpa Internet",
  version: "0.1.0",
  identifier: "com.parzello.pos",
  publisher: "Parzello Tech",
  repoUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri",
  releasesUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri/releases",
  receiptDemoUrl: "https://parzello-pos.vercel.app/receipt/",
};

export type DownloadItem = {
  id: string;
  platform: "windows" | "android" | "other";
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
    filename: "ZelloPOS_0.1.0_x64-setup.exe",
    size: "2.94 MB",
    arch: "x64 (64-bit)",
    recommended: true,
    format: ".EXE Setup",
    description:
      "Installer ringan dengan wizard cepat, shortcut desktop & Start Menu otomatis, serta mudah diperbarui.",
    pathInRepo: "src-tauri/target/release/bundle/nsis/ZelloPOS_0.1.0_x64-setup.exe",
    downloadUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri/releases",
    status: "ready",
  },
  {
    id: "win-msi",
    platform: "windows",
    title: "Windows MSI Package",
    subtitle: "Cocok untuk deployment massal & IT admin toko",
    filename: "ZelloPOS_0.1.0_x64_en-US.msi",
    size: "3.86 MB",
    arch: "x64 (64-bit)",
    format: ".MSI",
    description:
      "Paket installer standar Microsoft Installer untuk instalasi terkontrol di banyak komputer cabang.",
    pathInRepo: "src-tauri/target/release/bundle/msi/ZelloPOS_0.1.0_x64_en-US.msi",
    downloadUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri/releases",
    status: "ready",
  },
  {
    id: "win-portable",
    platform: "windows",
    title: "Windows Portable",
    subtitle: "Jalankan langsung tanpa proses instalasi",
    filename: "tauri-pos.exe",
    size: "7.38 MB",
    arch: "x64 (64-bit)",
    format: "Portable .EXE",
    description:
      "File eksekusi tunggal yang dapat langsung dijalankan dari folder lokal maupun flashdisk untuk uji coba cepat.",
    pathInRepo: "src-tauri/target/release/tauri-pos.exe",
    downloadUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri/releases",
    status: "ready",
  },
  {
    id: "android-apk",
    platform: "android",
    title: "Android APK (Universal)",
    subtitle: "Untuk smartphone & tablet Android kasir",
    filename: "app-universal-release.apk",
    size: "31.25 MB",
    arch: "Universal (ARM64 / ARMv7)",
    recommended: true,
    format: ".APK Release",
    description:
      "Build rilis universal dengan navigasi bawah khusus mobile, scanner barcode kamera, dan upload bukti transfer.",
    pathInRepo: "src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release.apk",
    downloadUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri/releases",
    status: "ready",
  },
  {
    id: "macos-dmg",
    platform: "other",
    title: "macOS (Apple Silicon & Intel)",
    subtitle: "Build dari source code dengan Tauri v2",
    filename: "ZelloPOS_0.1.0_universal.dmg",
    size: "—",
    arch: "ARM64 / x64",
    format: ".DMG",
    description:
      "Belum tersedia binary rilis otomatis. Kode sumber mendukung target macOS via `npm run tauri build`.",
    pathInRepo: "src-tauri/tauri.conf.json",
    downloadUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri",
    status: "soon",
  },
  {
    id: "linux-appimage",
    platform: "other",
    title: "Linux (AppImage / .deb)",
    subtitle: "Build dari source code dengan Tauri v2",
    filename: "ZelloPOS_0.1.0_amd64.AppImage",
    size: "—",
    arch: "x86_64",
    format: ".AppImage",
    description:
      "Belum tersedia binary rilis otomatis. Dapat dikompilasi langsung di Linux dengan toolchain Rust & Tauri.",
    pathInRepo: "src-tauri/tauri.conf.json",
    downloadUrl: "https://github.com/Parzello-Tech/ZelloPOS-Tauri",
    status: "soon",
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
    title: "Rilis Lintas Platform v0.1.0",
    detail:
      "Tersedia installer Windows NSIS (2.94 MB), MSI (3.86 MB), Portable EXE (7.38 MB), dan Android Universal APK (31.25 MB).",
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
