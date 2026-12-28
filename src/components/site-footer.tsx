import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/github-icon";
import { APP_INFO } from "@/data/zellopos";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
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
              Aplikasi Point of Sale (POS) lintas platform berbasis offline-first
              untuk Windows dan Android. Cepat di kasir, aman di SQLite lokal,
              otomatis sinkron ke Supabase saat online.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-block size-2 rounded-full bg-[#A3E60D]" />
              <span>
                {APP_INFO.identifier} · v{APP_INFO.version}
              </span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Produk
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/#fitur" className="text-foreground/80 hover:text-foreground transition-colors">
                  Fitur Utama
                </a>
              </li>
              <li>
                <a href="/#offline-sync" className="text-foreground/80 hover:text-foreground transition-colors">
                  Offline-First
                </a>
              </li>
              <li>
                <a href="/#hardware" className="text-foreground/80 hover:text-foreground transition-colors">
                  Hardware & Struk
                </a>
              </li>
              <li>
                <a href="/#teknologi" className="text-foreground/80 hover:text-foreground transition-colors">
                  Tech Stack
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Unduhan
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/download#windows" className="text-foreground/80 hover:text-foreground transition-colors">
                  Windows (.exe / .msi)
                </a>
              </li>
              <li>
                <a href="/download#android" className="text-foreground/80 hover:text-foreground transition-colors">
                  Android (.apk)
                </a>
              </li>
              <li>
                <a href="/download#changelog" className="text-foreground/80 hover:text-foreground transition-colors">
                  Catatan Rilis
                </a>
              </li>
              <li>
                <a href="/download#panduan" className="text-foreground/80 hover:text-foreground transition-colors">
                  Panduan Instalasi
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Developer
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={APP_INFO.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-colors"
                >
                  <GitHubIcon className="size-3.5" />
                  ZelloPOS-Tauri
                  <ArrowUpRight className="size-3 text-muted-foreground" />
                </a>
              </li>
              <li>
                <a
                  href={APP_INFO.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-colors"
                >
                  GitHub Releases
                  <ArrowUpRight className="size-3 text-muted-foreground" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {APP_INFO.publisher}. Dibangun untuk UMKM, ritel, dan F&amp;B Indonesia.</p>
          <p>Ditenagai Tauri v2 · React 19 · Tailwind CSS v4 · shadcn/ui</p>
        </div>
      </div>
    </footer>
  );
}
