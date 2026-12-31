import * as React from "react";
import {
  BarChart3,
  Film,
  LayoutDashboard,
  Maximize2,
  Moon,
  Pause,
  Play,
  ShoppingCart,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PosPreviewInteractive } from "@/components/pos-preview-interactive";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type TabId = "showcase" | "pos" | "dashboard" | "dark" | "profit" | "interactive";

interface ShowcaseTab {
  id: TabId;
  label: { id: string; en: string };
  caption: { id: string; en: string };
  windowTitle: { id: string; en: string };
  image?: string;
  alt?: { id: string; en: string };
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: ShowcaseTab[] = [
  {
    id: "showcase",
    label: { id: "Showcase", en: "Showcase" },
    caption: {
      id: "Video motion graphics resmi ZelloPOS — lihat alur cepat dari dashboard hingga bayar & cetak struk.",
      en: "Official ZelloPOS motion graphics showcase — see the fast flow from dashboard to checkout & receipt.",
    },
    windowTitle: {
      id: "ZelloPOS — Showcase Motion Graphics",
      en: "ZelloPOS — Motion Graphics Showcase",
    },
    icon: Film,
  },
  {
    id: "pos",
    label: { id: "Kasir (POS)", en: "Cashier (POS)" },
    caption: {
      id: "Tampilan kasir nyata dengan katalog produk, filter kategori lime aktif, diskon, PPN 11%, serta tombol Hold & Bayar.",
      en: "Real cashier screen with product catalog, lime category filters, discounts, 11% tax, plus Hold & Pay buttons.",
    },
    windowTitle: { id: "ZelloPOS — Kasir (POS)", en: "ZelloPOS — Cashier (POS)" },
    image: "/Demo/screenshots/19_kasir_pos_keranjang.png",
    alt: {
      id: "Screenshot aplikasi ZelloPOS halaman Kasir POS dengan keranjang transaksi aktif",
      en: "Screenshot of ZelloPOS Cashier POS screen with active cart",
    },
    icon: ShoppingCart,
  },
  {
    id: "dashboard",
    label: { id: "Dashboard", en: "Dashboard" },
    caption: {
      id: "Ringkasan performa toko dalam Mode Terang: akses cepat, KPI omzet & transaksi real-time, serta grafik tren penjualan.",
      en: "Store overview in Light Mode: quick actions, real-time revenue & transaction KPIs, and sales trend chart.",
    },
    windowTitle: {
      id: "ZelloPOS — Dashboard (Mode Terang)",
      en: "ZelloPOS — Dashboard (Light Mode)",
    },
    image: "/Demo/screenshots/03_dashboard_terang.png",
    alt: {
      id: "Screenshot dashboard utama ZelloPOS dalam mode terang",
      en: "Screenshot of ZelloPOS main dashboard in light mode",
    },
    icon: LayoutDashboard,
  },
  {
    id: "dark",
    label: { id: "Mode Gelap", en: "Dark Mode" },
    caption: {
      id: "Mode gelap kontras nyaman dengan aksen lime yang tetap tajam — ideal untuk shift malam atau kafe bernuansa redup.",
      en: "Comfortable high-contrast dark mode with crisp lime accents — ideal for night shifts or dimly lit cafés.",
    },
    windowTitle: {
      id: "ZelloPOS — Dashboard (Mode Gelap)",
      en: "ZelloPOS — Dashboard (Dark Mode)",
    },
    image: "/Demo/screenshots/17_dashboard_gelap.png",
    alt: {
      id: "Screenshot dashboard utama ZelloPOS dalam mode gelap",
      en: "Screenshot of ZelloPOS main dashboard in dark mode",
    },
    icon: Moon,
  },
  {
    id: "profit",
    label: { id: "Laba & HPP", en: "Profit & COGS" },
    caption: {
      id: "Analitik omzet bersih, laba kotor, margin, perbandingan Tunai vs Non-Tunai, rincian QRIS/Transfer, dan ekspor CSV/PDF.",
      en: "Net revenue, gross profit, margin analytics, Cash vs Cashless chart, QRIS/Transfer breakdown, and CSV/PDF export.",
    },
    windowTitle: {
      id: "ZelloPOS — Analitik Laba & HPP",
      en: "ZelloPOS — Profit & COGS Analytics",
    },
    image: "/Demo/screenshots/09_laba_hpp.png",
    alt: {
      id: "Screenshot halaman analitik Laba dan HPP Toko di ZelloPOS",
      en: "Screenshot of ZelloPOS Profit and COGS analytics page",
    },
    icon: BarChart3,
  },
  {
    id: "interactive",
    label: { id: "Coba Interaktif", en: "Try Interactive" },
    caption: {
      id: "Simulasi interaktif — coba tambah produk, ubah diskon, toggle PPN, atau klik status Online/Offline di pojok kanan atas.",
      en: "Interactive simulation — try adding items, changing discounts, toggling tax, or clicking Online/Offline at top right.",
    },
    windowTitle: {
      id: "ZelloPOS — Simulasi Interaktif",
      en: "ZelloPOS — Interactive Demo",
    },
    icon: Sparkles,
  },
];

export function AppShowcase() {
  const { lang } = useLang();
  const [activeTab, setActiveTab] = React.useState<TabId>("showcase");
  const [lightboxImage, setLightboxImage] = React.useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);
  const [videoOpen, setVideoOpen] = React.useState(false);
  const [videoSrc, setVideoSrc] = React.useState<string>(
    "/Demo/videos/demo_walkthrough_zellopos.webm"
  );
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isMuted, setIsMuted] = React.useState(true);
  const showcaseVideoRef = React.useRef<HTMLVideoElement | null>(null);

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

  const togglePlay = () => {
    const el = showcaseVideoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = showcaseVideoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const openVideoModal = (src: string) => {
    setVideoSrc(src);
    setVideoOpen(true);
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_top,rgba(163,230,13,0.22),transparent_65%)] blur-2xl"
      />

      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <div
          role="tablist"
          aria-label={lang === "en" ? "Select ZelloPOS view" : "Pilih tampilan ZelloPOS"}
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
                {tab.label[lang]}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => openVideoModal("/Demo/videos/demo_walkthrough_zellopos.webm")}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#A3E60D]/70 bg-[#F2FBE0] px-3.5 py-2 text-xs font-semibold text-[#35530e] shadow-xs hover:bg-[#e8f8c4] transition-colors dark:bg-[#A3E60D]/15 dark:text-[#d7f77f] dark:hover:bg-[#A3E60D]/25"
        >
          <Play className="size-3.5 fill-current" />
          {lang === "en" ? "Walkthrough" : "Video Demo"}
        </button>
      </div>

      {activeTab === "interactive" ? (
        <PosPreviewInteractive />
      ) : activeTab === "showcase" ? (
        <div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-stone-900/12 dark:shadow-black/55">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/60 px-4 py-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-rose-400/90" />
                  <span className="size-2.5 rounded-full bg-amber-400/90" />
                  <span className="size-2.5 rounded-full bg-[#A3E60D]" />
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground truncate">
                  <img src="/zellopos-icon.svg" alt="" className="size-4 rounded shrink-0" />
                  <span className="truncate font-semibold text-foreground">
                    {current.windowTitle[lang]}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="inline-flex size-7 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:border-[#A3E60D] transition-colors"
                >
                  {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="inline-flex size-7 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:border-[#A3E60D] transition-colors"
                >
                  {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => openVideoModal("/ZelloPOS-Showcase.mp4")}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground hover:border-[#A3E60D] transition-colors"
                >
                  <Maximize2 className="size-3" />
                  <span className="hidden sm:inline">{lang === "en" ? "Fullscreen" : "Layar Penuh"}</span>
                </button>
              </div>
            </div>

            <div className="relative aspect-video w-full bg-white dark:bg-stone-950 overflow-hidden">
              <video
                ref={showcaseVideoRef}
                src="/ZelloPOS-Showcase.mp4"
                poster="/Demo/screenshots/19_kasir_pos_keranjang.png"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="h-full w-full object-cover cursor-pointer"
              />
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            {current.caption[lang]}
          </p>
        </div>
      ) : (
        <div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-stone-900/12 dark:shadow-black/55">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/60 px-4 py-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-rose-400/90" />
                  <span className="size-2.5 rounded-full bg-amber-400/90" />
                  <span className="size-2.5 rounded-full bg-[#A3E60D]" />
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground truncate">
                  <img src="/zellopos-icon.svg" alt="" className="size-4 rounded shrink-0" />
                  <span className="truncate font-semibold text-foreground">
                    {current.windowTitle[lang]}
                  </span>
                </div>
              </div>

              {current.image && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: current.image!,
                      alt: current.alt?.[lang] ?? current.windowTitle[lang],
                      title: current.windowTitle[lang],
                    })
                  }
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground hover:border-[#A3E60D] transition-colors"
                >
                  <Maximize2 className="size-3" />
                  {lang === "en" ? "Zoom" : "Perbesar"}
                </button>
              )}
            </div>

            {current.image && (
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: current.image!,
                    alt: current.alt?.[lang] ?? current.windowTitle[lang],
                    title: current.windowTitle[lang],
                  })
                }
                aria-label={`${lang === "en" ? "Zoom" : "Perbesar"} ${current.windowTitle[lang]}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden bg-muted/20"
              >
                <img
                  src={current.image}
                  alt={current.alt?.[lang] ?? current.windowTitle[lang]}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </button>
            )}
          </div>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {lang === "en" ? "Real app screenshot:" : "Screenshot asli aplikasi:"}
            </span>{" "}
            {current.caption[lang]}
          </p>
        </div>
      )}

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
                aria-label={lang === "en" ? "Close preview" : "Tutup pratinjau"}
                className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-stone-950 p-2">
              <img src={lightboxImage.src} alt={lightboxImage.alt} className="mx-auto w-full rounded-xl" />
            </div>
          </div>
        </div>
      )}

      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "en" ? "ZelloPOS video preview" : "Pratinjau video ZelloPOS"}
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-stone-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
              <div>
                <p className="text-sm font-semibold">
                  {videoSrc.includes("Showcase")
                    ? lang === "en"
                      ? "Motion Graphics Showcase — ZelloPOS"
                      : "Showcase Motion Graphics — ZelloPOS"
                    : lang === "en"
                      ? "Walkthrough Demo Video — ZelloPOS"
                      : "Video Demo Walkthrough — ZelloPOS"}
                </p>
                <p className="text-[11px] text-stone-400">
                  {videoSrc.includes("Showcase")
                    ? "ZelloPOS-Showcase.mp4"
                    : lang === "en"
                      ? "Parzello Tech Outlet (1280×720)"
                      : "Outlet Parzello Tech (1280×720)"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label={lang === "en" ? "Close video" : "Tutup video"}
                className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="bg-black p-2">
              <video
                src={videoSrc}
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
