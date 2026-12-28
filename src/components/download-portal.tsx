import * as React from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Laptop,
  Monitor,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import { APP_INFO, CHANGELOG_V010, DOWNLOADS, type DownloadItem } from "@/data/zellopos";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/github-icon";

type TabFilter = "all" | "windows" | "android" | "other";

export function DownloadPortal() {
  const [filter, setFilter] = React.useState<TabFilter>("all");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const visibleItems = DOWNLOADS.filter((item) =>
    filter === "all" ? true : item.platform === filter
  );

  return (
    <div className="space-y-16">
      {/* Platform Filter Tabs */}
      <section aria-label="Pilih platform unduhan">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-muted/40 p-1">
            {(
              [
                { id: "all", label: "Semua Platform" },
                { id: "windows", label: "Windows" },
                { id: "android", label: "Android" },
                { id: "other", label: "macOS & Linux" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "rounded-lg px-4 py-2 text-xs font-semibold transition-all",
                  filter === tab.id
                    ? "bg-[#A3E60D] text-[#284009] shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <a
            href={APP_INFO.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <GitHubIcon className="size-3.5" />
            Lihat halaman GitHub Releases
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Highlighted Recommended Cards */}
        {(filter === "all" || filter === "windows" || filter === "android") && (
          <div className="grid gap-5 md:grid-cols-2 mb-8">
            {DOWNLOADS.filter(
              (d) =>
                d.recommended &&
                (filter === "all" || d.platform === filter)
            ).map((item) => {
              const isWindows = item.platform === "windows";
              return (
                <div
                  key={item.id}
                  id={item.platform}
                  className="relative overflow-hidden rounded-2xl border-2 border-[#A3E60D]/80 bg-card p-6 sm:p-7 shadow-lg shadow-[#A3E60D]/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-[#A3E60D] text-[#284009] shadow-xs">
                          {isWindows ? (
                            <Monitor className="size-6" />
                          ) : (
                            <Smartphone className="size-6" />
                          )}
                        </div>
                        <div>
                          <Badge variant="lime" className="mb-1">
                            Direkomendasikan · v{APP_INFO.version}
                          </Badge>
                          <h2 className="text-xl font-bold tracking-tight">
                            {item.title}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-border bg-muted/40 p-3 text-xs">
                      <div>
                        <span className="block text-muted-foreground">Format</span>
                        <span className="font-bold text-foreground">{item.format}</span>
                      </div>
                      <div>
                        <span className="block text-muted-foreground">Ukuran</span>
                        <span className="font-bold text-foreground">{item.size}</span>
                      </div>
                      <div>
                        <span className="block text-muted-foreground">Arsitektur</span>
                        <span className="font-bold text-foreground">{item.arch.split(" ")[0]}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={item.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#A3E60D] px-5 text-sm font-bold text-[#284009] shadow-sm shadow-[#A3E60D]/25 hover:bg-[#95d608] transition-all active:scale-[0.98]"
                    >
                      <Download className="size-4" />
                      Unduh {item.format} ({item.size})
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.filename)}
                      className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-4 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                      title="Salin nama file build"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="size-3.5 text-[#4a7005] dark:text-[#A3E60D]" />
                          Disalin
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" />
                          Nama File
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* All Matching Artifacts Grid */}
        <h3 className="text-lg font-bold tracking-tight mb-4">
          {filter === "all"
            ? "Semua Paket & Varian Build"
            : `Varian Build — ${filter === "windows" ? "Windows" : filter === "android" ? "Android" : "macOS & Linux"}`}
        </h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <ArtifactCard
              key={item.id}
              item={item}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          ))}
        </div>
      </section>

      {/* Source Build Box */}
      <section className="rounded-2xl border border-border bg-stone-950 text-stone-100 p-6 sm:p-8 overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#A3E60D]">
              <Terminal className="size-4" />
              Build Sendiri dari Source Code
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Ingin mengompilasi langsung atau target macOS/Linux?
            </h3>
            <p className="text-sm text-stone-400 leading-relaxed">
              Seluruh kode sumber ZelloPOS-Tauri tersedia di GitHub. Pastikan Node.js,
              Rust toolchain, dan prasyarat Tauri v2 sudah terpasang.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[380px] rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-xs text-stone-200 relative">
            <button
              type="button"
              onClick={() =>
                handleCopy(
                  "cli-build",
                  "git clone https://github.com/Parzello-Tech/ZelloPOS-Tauri.git && cd ZelloPOS-Tauri && npm install && npm run tauri build"
                )
              }
              className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2 py-1 text-[10px] font-sans font-semibold text-white hover:bg-white/20 transition-colors"
            >
              {copiedId === "cli-build" ? (
                <>
                  <Check className="size-3 text-[#A3E60D]" />
                  Disalin
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  Salin
                </>
              )}
            </button>
            <div className="space-y-1.5 pr-16 overflow-x-auto">
              <p>
                <span className="text-[#A3E60D]">$</span> git clone https://github.com/Parzello-Tech/ZelloPOS-Tauri.git
              </p>
              <p>
                <span className="text-[#A3E60D]">$</span> cd ZelloPOS-Tauri
              </p>
              <p>
                <span className="text-[#A3E60D]">$</span> npm install
              </p>
              <p>
                <span className="text-[#A3E60D]">$</span> npm run tauri build
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Install Guide & System Requirements */}
      <section id="panduan" className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-xl font-bold tracking-tight">Panduan Instalasi Singkat</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="pb-3">
                <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-[#F2FBE0] text-[#35530e] border border-[#A3E60D]/60 dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]">
                  <Monitor className="size-4" />
                </div>
                <CardTitle className="text-base">Instalasi Windows</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2.5 text-xs text-muted-foreground list-decimal list-inside leading-relaxed">
                  <li>
                    Unduh <strong className="text-foreground">ZelloPOS_0.1.0_x64-setup.exe</strong> (paling ringan &amp; mudah).
                  </li>
                  <li>
                    Jalankan file. Jika muncul peringatan SmartScreen, klik{" "}
                    <strong className="text-foreground">More info → Run anyway</strong>.
                  </li>
                  <li>
                    Ikuti wizard hingga selesai, lalu buka ZelloPOS dari shortcut Desktop.
                  </li>
                  <li>
                    Login atau daftarkan toko pertama Anda. Database SQLite dibuat otomatis di perangkat.
                  </li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-[#F2FBE0] text-[#35530e] border border-[#A3E60D]/60 dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]">
                  <Smartphone className="size-4" />
                </div>
                <CardTitle className="text-base">Instalasi Android</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2.5 text-xs text-muted-foreground list-decimal list-inside leading-relaxed">
                  <li>
                    Unduh <strong className="text-foreground">app-universal-release.apk</strong> (31.25 MB).
                  </li>
                  <li>
                    Ketuk file APK dan izinkan{" "}
                    <strong className="text-foreground">Instal dari sumber tidak dikenal</strong> jika diminta.
                  </li>
                  <li>
                    Buka aplikasi ZelloPOS, izinkan akses kamera untuk fitur scan barcode &amp; foto bukti bayar.
                  </li>
                  <li>
                    Sambungkan printer thermal Bluetooth dari menu <strong className="text-foreground">Hardware</strong>.
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card className="h-full">
            <CardHeader>
              <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-muted text-foreground">
                <ShieldCheck className="size-4" />
              </div>
              <CardTitle className="text-base">Kebutuhan Sistem Minimum</CardTitle>
              <CardDescription>
                Ringan karena ditenagai Rust &amp; Tauri v2, bukan Electron.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <p className="font-bold text-foreground mb-1">Windows Desktop</p>
                <p className="text-muted-foreground leading-relaxed">
                  Windows 10 / 11 (64-bit), WebView2 Runtime, RAM min. 4 GB, ruang kosong 100 MB.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <p className="font-bold text-foreground mb-1">Android Mobile / Tablet</p>
                <p className="text-muted-foreground leading-relaxed">
                  Android 8.0 (Oreo) atau lebih baru, RAM min. 2 GB, kamera belakang untuk scan barcode.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <p className="font-bold text-foreground mb-1">Koneksi &amp; Perangkat Kasir</p>
                <p className="text-muted-foreground leading-relaxed">
                  Tidak wajib online terus. Opsional: printer thermal ESC/POS (USB/LAN/BT) &amp; scanner HID.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Changelog */}
      <section id="changelog" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Catatan Rilis v{APP_INFO.version}</h3>
            <p className="text-sm text-muted-foreground">
              Ringkasan pembaruan terbaru dari repositori ZelloPOS-Tauri.
            </p>
          </div>
          <Badge variant="lime">v{APP_INFO.version} · Latest</Badge>
        </div>

        <div className="rounded-2xl border border-border bg-card divide-y divide-border overflow-hidden">
          {CHANGELOG_V010.map((entry) => (
            <div key={entry.title} className="p-5 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5">
              <Badge
                variant={entry.tag === "Baru" ? "lime" : "secondary"}
                className="w-fit shrink-0 mt-0.5"
              >
                {entry.tag}
              </Badge>
              <div>
                <h4 className="text-sm font-bold text-foreground">{entry.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {entry.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ArtifactCard({
  item,
  copiedId,
  onCopy,
}: {
  item: DownloadItem;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const Icon =
    item.platform === "windows"
      ? Monitor
      : item.platform === "android"
        ? Smartphone
        : Laptop;

  return (
    <Card className="flex flex-col justify-between transition-all hover:border-[#A3E60D]/70 hover:shadow-md hover:shadow-[#A3E60D]/5">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-muted text-foreground">
            <Icon className="size-5" />
          </div>
          <Badge variant={item.status === "ready" ? "lime" : "outline"}>
            {item.status === "ready" ? item.size : "Segera / Build Source"}
          </Badge>
        </div>
        <CardTitle className="mt-3 text-base">{item.title}</CardTitle>
        <CardDescription className="text-xs">{item.subtitle}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          {item.description}
        </p>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/40 px-2.5 py-2 text-[11px] font-mono text-muted-foreground">
          <span className="truncate">{item.filename}</span>
          <button
            type="button"
            onClick={() => onCopy(item.id + "-mini", item.filename)}
            className="shrink-0 text-foreground hover:text-[#4a7005] dark:hover:text-[#A3E60D]"
            title="Salin nama file"
          >
            {copiedId === item.id + "-mini" ? (
              <Check className="size-3.5" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </button>
        </div>

        <a
          href={item.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold transition-all",
            item.status === "ready"
              ? "bg-foreground text-background hover:opacity-90"
              : "border border-border bg-background text-foreground hover:bg-muted"
          )}
        >
          {item.status === "ready" ? (
            <>
              <Download className="size-3.5" />
              Unduh via GitHub Releases
            </>
          ) : (
            <>
              <GitHubIcon className="size-3.5" />
              Lihat Source Code
            </>
          )}
        </a>
      </CardContent>
    </Card>
  );
}
