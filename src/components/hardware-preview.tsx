import * as React from "react";
import { Printer, ReceiptText } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type PreviewMode = "receipt" | "printer";

export function HardwarePreview() {
  const { lang } = useLang();
  const [mode, setMode] = React.useState<PreviewMode>("receipt");

  return (
    <div className="mx-auto max-w-md">
      <div className="mb-4 flex items-center justify-center gap-1.5">
        <div className="inline-flex items-center gap-1 rounded-xl border border-border bg-muted/60 p-1">
          <button
            type="button"
            onClick={() => setMode("receipt")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
              mode === "receipt"
                ? "bg-[#A3E60D] text-[#284009] shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <ReceiptText className="size-3.5" />
            {lang === "en" ? "58mm Receipt Preview" : "Pratinjau Struk 58mm"}
          </button>
          <button
            type="button"
            onClick={() => setMode("printer")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
              mode === "printer"
                ? "bg-[#A3E60D] text-[#284009] shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Printer className="size-3.5" />
            {lang === "en" ? "Printer Settings" : "Pengaturan Printer"}
          </button>
        </div>
      </div>

      <div className="relative rounded-3xl border border-border bg-muted/40 p-4 sm:p-5 shadow-xl shadow-stone-900/8 dark:shadow-black/40">
        {mode === "receipt" ? (
          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <img
              src="/Demo/cropped/struk_preview_58mm.png"
              alt={
                lang === "en"
                  ? "Real 58mm thermal receipt preview in ZelloPOS with online receipt QR code"
                  : "Pratinjau asli struk thermal 58mm ZelloPOS dengan QR Code struk online"
              }
              loading="lazy"
              className="mx-auto max-h-[520px] w-full object-contain bg-white"
            />
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm">
            <img
              src="/Demo/cropped/printer_settings_crop.png"
              alt={
                lang === "en"
                  ? "Thermal printer settings for USB, LAN, and Bluetooth in ZelloPOS"
                  : "Pengaturan printer thermal USB, LAN, dan Bluetooth di ZelloPOS"
              }
              loading="lazy"
              className="w-full rounded-xl object-contain bg-white"
            />
          </div>
        )}

        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          {mode === "receipt"
            ? lang === "en"
              ? "Live 58mm receipt preview complete with a public digital receipt QR code."
              : "Tampilan asli pratinjau struk 58mm lengkap dengan QR Code struk publik."
            : lang === "en"
              ? "Supports USB, LAN, Bluetooth connections, 58mm/80mm paper & auto-cut."
              : "Dukung koneksi USB, LAN, Bluetooth, kertas 58mm/80mm & potong otomatis."}
        </p>
      </div>
    </div>
  );
}
