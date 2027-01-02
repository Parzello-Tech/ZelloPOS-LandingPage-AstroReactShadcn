import * as React from "react";
import { Download, ExternalLink, Monitor, Smartphone } from "lucide-react";
import { APP_INFO, CHANGELOG_V010, DOWNLOADS, type DownloadItem } from "@/data/zellopos";
import { Badge } from "@/components/ui/badge";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type TabFilter = "all" | "windows" | "android";

type GitHubAsset = {
  name: string;
  size: number;
  browser_download_url: string;
};

type GitHubRelease = {
  tag_name?: string;
  assets?: GitHubAsset[];
};

function formatBytesToMB(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function matchReleaseAsset(itemId: string, assets: GitHubAsset[]): GitHubAsset | undefined {
  switch (itemId) {
    case "win-nsis":
      return assets.find((a) => a.name.endsWith("-setup.exe") && !a.name.endsWith(".sig"));
    case "win-msi":
      return assets.find((a) => a.name.endsWith(".msi") && !a.name.endsWith(".sig"));
    case "win-portable":
      return assets.find((a) => a.name.toLowerCase().includes("portable") && a.name.endsWith(".exe"));
    case "android-apk":
      return assets.find((a) => a.name.endsWith(".apk"));
    default:
      return undefined;
  }
}

export function DownloadPortal() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const [filter, setFilter] = React.useState<TabFilter>("all");
  const [downloads, setDownloads] = React.useState<DownloadItem[]>(DOWNLOADS);
  const [latestVersion, setLatestVersion] = React.useState<string>(APP_INFO.version);

  React.useEffect(() => {
    let active = true;
    fetch(APP_INFO.latestReleaseApi)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubRelease | null) => {
        if (!active || !data?.assets?.length) return;
        const assets = data.assets;
        if (data.tag_name) {
          setLatestVersion(data.tag_name.replace(/^v/i, ""));
        }
        setDownloads(
          DOWNLOADS.map((item) => {
            const asset = matchReleaseAsset(item.id, assets);
            if (!asset) return item;
            return {
              ...item,
              filename: asset.name,
              size: formatBytesToMB(asset.size),
              downloadUrl: asset.browser_download_url,
            };
          })
        );
      })
      .catch(() => {
        // Fallback ke daftar statis DOWNLOADS jika API GitHub tidak dapat diakses.
      });
    return () => {
      active = false;
    };
  }, []);

  const showAndroid = filter === "all" || filter === "android";
  const showWindows = filter === "all" || filter === "windows";

  const androidItems = downloads.filter((item) => item.platform === "android");
  const windowsItems = downloads.filter((item) => item.platform === "windows");

  return (
    <div className="space-y-10">
      {/* Platform Filter Tabs */}
      <div className="inline-flex items-center gap-1 rounded-xl border border-border bg-muted/40 p-1">
        {(
          [
            { id: "all", label: isEn ? "All" : "Semua" },
            { id: "android", label: "Android" },
            { id: "windows", label: "Windows" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={cn(
              "rounded-lg px-4 py-1.5 text-xs font-semibold transition-all",
              filter === tab.id
                ? "bg-[#A3E60D] text-[#284009] shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Download Lists */}
      <div className="space-y-8">
        {showAndroid && (
          <section id="android" className="space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Smartphone className="size-4 text-[#5e8a00] dark:text-[#A3E60D]" />
              Android
            </h2>
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {androidItems.map((item) => (
                <DownloadRow key={item.id} item={item} isEn={isEn} />
              ))}
            </div>
          </section>
        )}

        {showWindows && (
          <section id="windows" className="space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Monitor className="size-4 text-[#5e8a00] dark:text-[#A3E60D]" />
              Windows
            </h2>
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {windowsItems.map((item) => (
                <DownloadRow key={item.id} item={item} isEn={isEn} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Minimal Install Note */}
      <section
        id="panduan"
        className="grid gap-4 rounded-2xl border border-border bg-muted/30 p-5 sm:grid-cols-2 sm:gap-6"
      >
        <div className="space-y-1.5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
            Windows
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {isEn
              ? "Run the .EXE setup. If SmartScreen appears, choose More info → Run anyway. Requires Windows 10/11 (64-bit)."
              : "Jalankan .EXE setup. Jika muncul SmartScreen, pilih More info → Run anyway. Minimal Windows 10/11 (64-bit)."}
          </p>
        </div>
        <div className="space-y-1.5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
            Android
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {isEn
              ? "Install from Google Play for auto-updates, or sideload the universal APK. Requires Android 8.0+."
              : "Instal lewat Google Play untuk update otomatis, atau pakai APK langsung. Minimal Android 8.0+."}
          </p>
        </div>
      </section>

      {/* Compact Changelog */}
      <section id="changelog" className="space-y-3 pt-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-foreground">
            {isEn ? "Release Notes" : "Catatan Rilis"}
          </h3>
          <Badge variant="lime">v{latestVersion}</Badge>
        </div>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {CHANGELOG_V010.map((entry) => (
            <li
              key={entry.title}
              className="flex flex-wrap items-center gap-2.5 px-4 py-3 text-xs sm:text-sm"
            >
              <Badge
                variant={entry.tag === "Baru" ? "lime" : "secondary"}
                className="shrink-0"
              >
                {entry.tag}
              </Badge>
              <span className="font-medium text-foreground">{entry.title}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function DownloadRow({ item, isEn }: { item: DownloadItem; isEn: boolean }) {
  const isPlayStore = item.downloadUrl.includes("play.google.com");
  const meta = isPlayStore
    ? "Google Play · Universal"
    : `${item.format} · ${item.size} · ${item.arch.split(" ")[0]}`;

  return (
    <div
      id={item.id}
      className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-foreground">{item.title}</span>
          {item.recommended && (
            <Badge variant="lime" className="text-[10px]">
              {isEn ? "Recommended" : "Rekomendasi"}
            </Badge>
          )}
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{meta}</p>
      </div>

      <a
        href={item.downloadUrl}
        {...(isPlayStore
          ? { target: "_blank", rel: "noopener noreferrer" }
          : { download: item.filename, rel: "noopener noreferrer" })}
        className={cn(
          "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-all active:scale-[0.98]",
          item.recommended
            ? "bg-[#A3E60D] text-[#284009] shadow-2xs hover:bg-[#95d608]"
            : "border border-border bg-background text-foreground hover:border-[#A3E60D]/80 hover:bg-muted/60"
        )}
      >
        {isPlayStore ? (
          <>
            <ExternalLink className="size-3.5" />
            Google Play
          </>
        ) : (
          <>
            <Download className="size-3.5" />
            {isEn ? "Download" : "Unduh"}
          </>
        )}
      </a>
    </div>
  );
}
