import * as React from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

interface GalleryItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  thumb: string;
  full: string;
  alt: string;
  aspectClass?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "katalog",
    badge: "Katalog",
    title: "Daftar Produk & SKU",
    description:
      "Kelola foto produk, kategori, varian, SKU, harga jual, dan stok dari satu tampilan bersih.",
    thumb: "/Demo/cropped/katalog_produk_crop.png",
    full: "/Demo/screenshots/05_daftar_produk.png",
    alt: "Tampilan katalog produk ZelloPOS lengkap dengan SKU dan stok",
  },
  {
    id: "stok",
    badge: "Inventori",
    title: "Kelola Stok Cepat",
    description:
      "Sesuaikan jumlah stok secara instan dengan tombol − / +, filter kondisi stok aman atau menipis.",
    thumb: "/Demo/cropped/kelola_stok_crop.png",
    full: "/Demo/screenshots/07_kelola_stok.png",
    alt: "Halaman kelola stok cepat ZelloPOS",
  },
  {
    id: "riwayat",
    badge: "Transaksi",
    title: "Riwayat Transaksi Lengkap",
    description:
      "Lacak setiap struk berdasarkan tanggal, status, metode bayar, dan nomor invoice secara real-time.",
    thumb: "/Demo/cropped/riwayat_transaksi_crop.png",
    full: "/Demo/screenshots/04_riwayat_transaksi.png",
    alt: "Halaman riwayat transaksi ZelloPOS",
  },
  {
    id: "laba",
    badge: "Analitik",
    title: "Laba, HPP & Metode Bayar",
    description:
      "Pantau omzet bersih, margin, perbandingan Tunai vs Non-Tunai (QRIS/Transfer), serta ekspor CSV/PDF.",
    thumb: "/Demo/cropped/laba_hpp_crop.png",
    full: "/Demo/screenshots/09_laba_hpp.png",
    alt: "Halaman analitik laba kotor dan HPP di ZelloPOS",
  },
  {
    id: "karyawan",
    badge: "Tim & RBAC",
    title: "Manajemen Karyawan & Kode Undangan",
    description:
      "Undang staf dengan kode toko, atur hak akses Owner/Karyawan, dan pantau aktivitas kasir.",
    thumb: "/Demo/cropped/manajemen_karyawan_crop.png",
    full: "/Demo/screenshots/12_manajemen_karyawan.png",
    alt: "Halaman manajemen staf dan tim toko ZelloPOS",
  },
  {
    id: "multitoko",
    badge: "Multi-Outlet",
    title: "Pilih & Kelola Banyak Cabang",
    description:
      "Pindah antar outlet dalam satu akun atau daftarkan cabang baru lengkap dengan kode undangan.",
    thumb: "/Demo/cropped/pilih_toko_crop.png",
    full: "/Demo/screenshots/02_pilih_toko.png",
    alt: "Halaman pemilihan outlet multi-toko ZelloPOS",
  },
];

export function ScreenshotGallery() {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item, idx) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-[#A3E60D] hover:shadow-lg hover:shadow-[#A3E60D]/8"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted/40 text-left cursor-zoom-in"
              aria-label={`Perbesar screenshot ${item.title}`}
            >
              <img
                src={item.thumb}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-2.5 top-2.5 inline-flex size-7 items-center justify-center rounded-lg border border-black/10 bg-white/90 text-stone-700 opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                <Maximize2 className="size-3.5" />
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <span className="inline-flex w-fit items-center rounded-full border border-[#A3E60D]/60 bg-[#F2FBE0] px-2.5 py-0.5 text-[10px] font-semibold text-[#35530e] dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]">
                {item.badge}
              </span>
              <h3 className="mt-2.5 text-base font-bold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-stone-950 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {activeItem.title}{" "}
                  <span className="ml-1.5 text-xs font-normal text-stone-400">
                    ({selectedIndex + 1} / {GALLERY_ITEMS.length})
                  </span>
                </p>
                <p className="truncate text-xs text-stone-400">
                  {activeItem.description}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Screenshot sebelumnya"
                  className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Screenshot berikutnya"
                  className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Tutup galeri"
                  className="ml-1 inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-stone-950 p-2">
              <img
                src={activeItem.full}
                alt={activeItem.alt}
                className="mx-auto w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
