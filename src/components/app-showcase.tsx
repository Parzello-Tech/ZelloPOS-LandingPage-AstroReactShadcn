import * as React from "react";
import {
  BarChart3,
  LayoutDashboard,
  Maximize2,
  Moon,
  Play,
  ShoppingCart,
  Sparkles,
  X,
} from "lucide-react";
import { PosPreviewInteractive } from "@/components/pos-preview-interactive";
import { cn } from "@/lib/utils";

type TabId = "pos" | "dashboard" | "dark" | "profit" | "interactive";

interface ShowcaseTab {
  id: TabId;
  label: string;
  caption: string;
  windowTitle: string;
  image?: string;
  alt?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: ShowcaseTab[] = [
  {
    id: "pos",
    label: "Kasir (POS)",
    caption:
      "Tampilan kasir nyata dengan katalog produk, filter kategori lime aktif, diskon, PPN 11%, serta tombol Hold & Bayar.",
    windowTitle: "ZelloPOS — Kasir (POS)",
    image: "/Demo/screenshots/19_kasir_pos_keranjang.png",
    alt: "Screenshot aplikasi ZelloPOS halaman Kasir POS dengan keranjang transaksi aktif",
    icon: ShoppingCart,
  },
  {
    id: "dashboard",
    label: "Dashboard",
    caption:
      "Ringkasan performa toko dalam Mode Terang: akses cepat, KPI omzet & transaksi real-time, serta grafik tren penjualan.",
    windowTitle: "ZelloPOS — Dashboard (Mode Terang)",
    image: "/Demo/screenshots/03_dashboard_terang.png",
    alt: "Screenshot dashboard utama ZelloPOS dalam mode terang",
    icon: LayoutDashboard,
  },
  {
    id: "dark",
    label: "Mode Gelap",
    caption:
      "Mode gelap kontras nyaman dengan aksen lime yang tetap tajam — ideal untuk shift malam atau kafe bernuansa redup.",
    windowTitle: "ZelloPOS — Dashboard (Mode Gelap)",
    image: "/Demo/screenshots/17_dashboard_gelap.png",
    alt: "Screenshot dashboard utama ZelloPOS dalam mode gelap",
    icon: Moon,
  },
  {
    id: "profit",
    label: "Laba & HPP",
    caption:
      "Analitik omzet bersih, laba kotor, margin, perbandingan Tunai vs Non-Tunai, rincian QRIS/Transfer, dan ekspor CSV/PDF.",
    windowTitle: "ZelloPOS — Analitik Laba & HPP",
    image: "/Demo/screenshots/09_laba_hpp.png",
    alt: "Screenshot halaman analitik Laba dan HPP Toko di ZelloPOS",
    icon: BarChart3,
  },
  {
    id: "interactive",
    label: "Coba Interaktif",
    caption:
      "Simulasi interaktif — coba tambah produk, ubah diskon, toggle PPN, atau klik status Online/Offline di pojok kanan atas.",
    windowTitle: "ZelloPOS — Simulasi Interaktif",
    icon: Sparkles,
  },
];

export function AppShowcase() {
  const [activeTab, setActiveTab] = React.useState<TabId>("pos");
  const [lightboxImage, setLightboxImage] = React.useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);
  const [videoOpen, setVideoOpen] = React.useState(false);

  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxImage(null);
        setVideoOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* Subtle lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_top,rgba(163,230,13,0.22),transparent_65%)] blur-2xl"
      />

      {/* Tabs + Video Demo Trigger */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <div
          role="tablist"
          aria-label="Pilih tampilan ZelloPOS"
          className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-border bg-card/85 p-1.5 backdrop-blur-sm shadow-xs"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                  isActive
                    ? "bg-[#A3E60D] text-[#284009] shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon className="size-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setVideoOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3E60D]/70 bg-[#F2FBE0] px-3.5 py-2 text-xs font-semibold text-[#35530e] shadow-xs hover:bg-[#e8f8c4] transition-colors dark:bg-[#A3E60D]/15 dark:text-[#d7f77f] dark:hover:bg-[#A3E60D]/25"
        >
          <Play className="size-3.5 fill-current" />
          Video Demo
        </button>
      </div>

      {/* Main Content */}
      {activeTab === "interactive" ? (
        <PosPreviewInteractive />
      ) : (
        <div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-stone-900/12 dark:shadow-black/55">
            {/* Window Chrome Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/60 px-4 py-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-rose-400/90" />
                  <span className="size-2.5 rounded-full bg-amber-400/90" />
                  <span className="size-2.5 rounded-full bg-[#A3E60D]" />
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground truncate">
                  <img
                    src="/zellopos-icon.svg"
                    alt=""
                    className="size-4 rounded shrink-0"
                  />
                  <span className="truncate font-semibold text-foreground">
                    {current.windowTitle}
                  </span>
                </div>
              </div>

              {current.image && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: current.image!,
                      alt: current.alt ?? current.windowTitle,
                      title: current.windowTitle,
                    })
                  }
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground hover:border-[#A3E60D] transition-colors"
                >
                  <Maximize2 className="size-3" />
                  Perbesar
                </button>
              )}
            </div>

            {/* Screenshot Image */}
            {current.image && (
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: current.image!,
                    alt: current.alt ?? current.windowTitle,
                    title: current.windowTitle,
                  })
                }
                aria-label={`Perbesar ${current.windowTitle}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden bg-muted/20"
              >
                <img
                  src={current.image}
                  alt={current.alt ?? current.windowTitle}
                  loading="eager"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </button>
            )}
          </div>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Screenshot asli aplikasi:</span>{" "}
            {current.caption}
          </p>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-stone-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
              <p className="text-sm font-semibold">{lightboxImage.title}</p>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Tutup pratinjau"
                className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-stone-950 p-2">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="mx-auto w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

      {/* Video Demo Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video walkthrough ZelloPOS"
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-stone-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
              <div>
                <p className="text-sm font-semibold">Video Demo Walkthrough — ZelloPOS</p>
                <p className="text-[11px] text-stone-400">Outlet Parzello Tech (1280×720)</p>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Tutup video demo"
                className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="bg-black p-2">
              <video
                src="/Demo/videos/demo_walkthrough_zellopos.webm"
                controls
                autoPlay
                playsInline
                className="mx-auto aspect-video w-full rounded-lg bg-black"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
