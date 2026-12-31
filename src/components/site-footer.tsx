import { ArrowUpRight } from "lucide-react";
import { APP_INFO } from "@/data/zellopos";
import { useLang } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12 md:gap-10">
          <div className="col-span-2 md:col-span-5 space-y-4">
            <a href="/" className="inline-flex items-center gap-2.5 font-bold tracking-tight">
              <img
                src="/zellopos-icon.svg"
                alt="Logo ZelloPOS"
                className="size-8 rounded-lg shadow-xs"
              />
              <span className="text-lg">
                Zello<span className="text-[#5e8a00] dark:text-[#A3E60D]">POS</span>
              </span>
            </a>
            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-block size-2 rounded-full bg-[#A3E60D]" />
              <span>
                {APP_INFO.identifier} · v{APP_INFO.version}
              </span>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t("footer.colProduct")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/#fitur" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkFeatures")}
                </a>
              </li>
              <li>
                <a href="/#offline-sync" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkOffline")}
                </a>
              </li>
              <li>
                <a href="/#hardware" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkHardware")}
                </a>
              </li>
              <li>
                <a href="/#tampilan" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkScreens")}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t("footer.colDownloads")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={APP_INFO.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-colors"
                >
                  {t("footer.linkAndroid")}
                  <ArrowUpRight className="size-3 text-muted-foreground" />
                </a>
              </li>
              <li>
                <a href="/download#windows" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkWinInstaller")}
                </a>
              </li>
              <li>
                <a href="/download#win-portable" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkWinPortable")}
                </a>
              </li>
              <li>
                <a href="/download#panduan" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkGuide")}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t("footer.colRelease")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/download#changelog" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkChangelog")}
                </a>
              </li>
              <li>
                <a href="/download#windows" className="text-foreground/80 hover:text-foreground transition-colors">
                  {t("footer.linkWinMsi")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {APP_INFO.publisher}. {t("footer.copyright")}</p>
          <p>{t("footer.motto")}</p>
        </div>
      </div>
    </footer>
  );
}
