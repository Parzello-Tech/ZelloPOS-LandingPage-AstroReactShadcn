import * as React from "react";
import { Download, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { APP_INFO } from "@/data/zellopos";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface SiteNavbarProps {
  activePath?: string;
}

export function SiteNavbar({ activePath = "/" }: SiteNavbarProps) {
  const { lang, setLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  const navLinks = [
    { href: "/#fitur", label: t("nav.features") },
    { href: "/#tampilan", label: t("nav.screenshots") },
    { href: "/#offline-sync", label: t("nav.offline") },
    { href: "/#hardware", label: t("nav.hardware") },
    { href: "/download", label: t("nav.download") },
  ];

  React.useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("zellopos-theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200",
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md shadow-2xs"
          : "border-b border-transparent bg-background/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="/"
          className="flex items-center gap-2.5 font-bold tracking-tight text-foreground group"
        >
          <img
            src="/zellopos-icon.svg"
            alt="Logo ZelloPOS"
            className="size-8 rounded-lg shadow-xs transition-transform group-hover:scale-105"
          />
          <span className="text-lg leading-none">
            Zello<span className="text-[#5e8a00] dark:text-[#A3E60D]">POS</span>
          </span>
          <span className="hidden sm:inline-flex items-center rounded-full border border-[#A3E60D]/60 bg-[#F2FBE0] px-2 py-0.5 text-[10px] font-semibold text-[#35530e] dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]">
            v{APP_INFO.version}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/download" && activePath.startsWith("/download");
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#F2FBE0] text-[#35530e] border border-[#A3E60D]/60 dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex h-9 items-center rounded-lg border border-border bg-background p-0.5 text-xs font-semibold"
          >
            <Globe className="mx-1.5 hidden sm:block size-3.5 text-muted-foreground" />
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={cn(
                "h-full rounded-md px-2 transition-colors",
                lang === "id"
                  ? "bg-[#A3E60D] text-[#284009]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "h-full rounded-md px-2 transition-colors",
                lang === "en"
                  ? "bg-[#A3E60D] text-[#284009]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t("nav.themeToLight") : t("nav.themeToDark")}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <a
            href="/download"
            className="hidden sm:inline-flex h-9 items-center gap-2 rounded-lg bg-[#A3E60D] px-4 text-sm font-semibold text-[#284009] shadow-xs hover:bg-[#95d608] transition-all active:scale-[0.98]"
          >
            <Download className="size-4" />
            {t("nav.downloadCta")}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t("nav.toggleMenu")}
            className="inline-flex md:hidden size-9 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  link.href === "/download" && activePath.startsWith("/download")
                    ? "bg-[#F2FBE0] text-[#35530e] border border-[#A3E60D]/60 dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <a
              href="/download"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#A3E60D] px-4 text-sm font-semibold text-[#284009] hover:bg-[#95d608]"
            >
              <Download className="size-4" />
              {t("nav.downloadCtaMobile")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
