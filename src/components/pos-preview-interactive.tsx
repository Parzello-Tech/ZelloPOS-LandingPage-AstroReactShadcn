import * as React from "react";
import {
  CheckCircle2,
  CreditCard,
  Minus,
  PauseCircle,
  Plus,
  QrCode,
  ReceiptText,
  Search,
  ShoppingBag,
  Trash2,
  Wifi,
  WifiOff,
  Banknote,
  Building2,
  RotateCcw,
} from "lucide-react";
import { DEMO_PRODUCTS } from "@/data/zellopos";
import { cn } from "@/lib/utils";

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  emoji: string;
};

type PaymentMethod = "tunai" | "qris" | "transfer";

const CATEGORIES = ["Semua", "Minuman", "Bakery", "Makanan", "Snack"];

const formatRp = (n: number) =>
  "Rp " + Math.round(n).toLocaleString("id-ID");

export function PosPreviewInteractive() {
  const [category, setCategory] = React.useState("Semua");
  const [query, setQuery] = React.useState("");
  const [isOnline, setIsOnline] = React.useState(true);
  const [taxEnabled, setTaxEnabled] = React.useState(true);
  const [discountPct, setDiscountPct] = React.useState(0);
  const [paymentMethod, setPaymentMethod] = React.useState<PaymentMethod>("qris");
  const [paidSuccess, setPaidSuccess] = React.useState<string | null>(null);
  const [holdCount, setHoldCount] = React.useState(1);
  const [cart, setCart] = React.useState<CartItem[]>([
    { id: "p1", name: "Kopi Susu Gula Aren", price: 22000, qty: 2, emoji: "☕" },
    { id: "p2", name: "Croissant Butter", price: 28000, qty: 1, emoji: "🥐" },
  ]);

  const filtered = DEMO_PRODUCTS.filter((p) => {
    const matchCat = category === "Semua" || p.category === category;
    const matchQuery =
      !query.trim() ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  const addToCart = (product: (typeof DEMO_PRODUCTS)[number]) => {
    setPaidSuccess(null);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
          emoji: product.emoji,
        },
      ];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const discountAmount = Math.round((subtotal * discountPct) / 100);
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxEnabled ? Math.round(afterDiscount * 0.11) : 0;
  const grandTotal = afterDiscount + taxAmount;
  const totalItems = cart.reduce((acc, i) => acc + i.qty, 0);

  const handlePay = () => {
    if (cart.length === 0) return;
    const code = Math.random().toString(16).slice(2, 10).toUpperCase();
    setPaidSuccess(code);
  };

  const handleHold = () => {
    if (cart.length === 0) return;
    setHoldCount((c) => c + 1);
    setCart([]);
  };

  const handleNewTx = () => {
    setPaidSuccess(null);
    setCart([
      { id: "p3", name: "Matcha Oat Latte", price: 29000, qty: 1, emoji: "🍵" },
    ]);
    setDiscountPct(0);
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* Subtle lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_top,rgba(163,230,13,0.22),transparent_65%)] blur-2xl"
      />

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-stone-900/10 dark:shadow-black/50">
        {/* Window Chrome Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/50 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-rose-400/90" />
              <span className="size-2.5 rounded-full bg-amber-400/90" />
              <span className="size-2.5 rounded-full bg-[#A3E60D]" />
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <img
                src="/zellopos-icon.svg"
                alt=""
                className="size-4 rounded"
              />
              <span className="text-foreground font-semibold">ZelloPOS Kasir</span>
              <span>·</span>
              <span>Outlet Kemang Raya</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsOnline((v) => !v)}
              title="Klik untuk simulasi mode Offline / Online"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                isOnline
                  ? "border-[#A3E60D]/70 bg-[#F2FBE0] text-[#35530e] dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]"
                  : "border-amber-400/60 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
              )}
            >
              {isOnline ? (
                <>
                  <Wifi className="size-3" />
                  Online · Realtime Sync
                </>
              ) : (
                <>
                  <WifiOff className="size-3" />
                  Offline · SQLite Outbox
                </>
              )}
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
              <PauseCircle className="size-3" />
              Hold ({holdCount})
            </span>
          </div>
        </div>

        {/* Workspace Split */}
        <div className="grid lg:grid-cols-12">
          {/* Left: Product Catalog */}
          <div className="lg:col-span-7 xl:col-span-8 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-border">
            {/* Search & Categories */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari produk atau SKU..."
                  aria-label="Cari produk demo"
                  className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none focus:border-[#A3E60D] focus:ring-2 focus:ring-[#A3E60D]/25"
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={cn(
                        "shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all",
                        active
                          ? "lime-chip-active shadow-2xs"
                          : "border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted"
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Grid */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filtered.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => addToCart(product)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background text-left transition-all hover:border-[#A3E60D] hover:shadow-md hover:shadow-[#A3E60D]/10 active:scale-[0.98]"
                >
                  <div className="relative flex h-24 w-full items-center justify-center bg-muted/50">
                    {/* Stock badge top-left matching ZelloPOS v0.1.0 style */}
                    <span className="absolute left-2 top-2 rounded-md border border-border/80 bg-background/95 px-1.5 py-0.5 text-[10px] font-semibold text-foreground shadow-2xs">
                      {product.stock} pcs
                    </span>
                    <span
                      className={cn(
                        "flex size-12 items-center justify-center rounded-xl text-2xl transition-transform group-hover:scale-110",
                        product.accent
                      )}
                      aria-hidden="true"
                    >
                      {product.emoji}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-2.5">
                    <div>
                      <p className="text-[11px] font-medium text-muted-foreground">
                        {product.sku}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs font-bold text-foreground">
                        {product.name}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#4a7005] dark:text-[#A3E60D]">
                        {formatRp(product.price)}
                      </span>
                      <span className="inline-flex size-5 items-center justify-center rounded-md bg-muted text-foreground group-hover:bg-[#A3E60D] group-hover:text-[#284009] transition-colors">
                        <Plus className="size-3" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-10 text-center">
                  <p className="text-sm font-semibold">Produk tidak ditemukan</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setCategory("Semua");
                    }}
                    className="mt-2 rounded-lg border border-[#A3E60D] bg-[#F2FBE0] px-3 py-1 text-xs font-semibold text-[#35530e]"
                  >
                    Reset Pencarian
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Cart Panel */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col bg-muted/20 p-4 sm:p-5">
            {paidSuccess ? (
              <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[#F2FBE0] border border-[#A3E60D] text-[#35530e] dark:bg-[#A3E60D]/20 dark:text-[#A3E60D]">
                  <CheckCircle2 className="size-7" />
                </div>
                <h4 className="mt-3 text-base font-bold">Transaksi Berhasil!</h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  No. Struk: <span className="font-mono font-semibold text-foreground">#{paidSuccess}</span>
                </p>
                <div className="mt-4 w-full rounded-xl border border-border bg-background p-3 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Metode</span>
                    <span className="font-semibold uppercase">{paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Bayar</span>
                    <span className="font-bold text-foreground">{formatRp(grandTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status Sync</span>
                    <span className={cn("font-semibold", isOnline ? "text-[#4a7005] dark:text-[#A3E60D]" : "text-amber-600 dark:text-amber-400")}>
                      {isOnline ? "Terkirim ke Cloud" : "Antre di SQLite"}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleNewTx}
                  className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#A3E60D] text-sm font-bold text-[#284009] hover:bg-[#95d608] transition-colors"
                >
                  <RotateCcw className="size-4" />
                  Transaksi Baru
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="size-4 text-[#4a7005] dark:text-[#A3E60D]" />
                    <h4 className="text-sm font-bold">Keranjang</h4>
                    <span className="rounded-full bg-[#F2FBE0] border border-[#A3E60D]/60 px-1.5 py-0.5 text-[10px] font-bold text-[#35530e] dark:bg-[#A3E60D]/15 dark:text-[#d7f77f]">
                      {totalItems}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCart([])}
                    disabled={cart.length === 0}
                    className="text-xs font-medium text-muted-foreground hover:text-destructive disabled:opacity-40 transition-colors"
                  >
                    Kosongkan
                  </button>
                </div>

                <div className="mt-3 flex-1 space-y-2 max-h-52 overflow-y-auto pr-0.5">
                  {cart.length === 0 ? (
                    <div className="flex h-36 flex-col items-center justify-center text-center text-xs text-muted-foreground">
                      <ReceiptText className="size-7 mb-1.5 opacity-40" />
                      Klik produk di kiri untuk menambahkan
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background p-2.5"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg shrink-0" aria-hidden="true">
                            {item.emoji}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold">{item.name}</p>
                            <p className="text-[11px] text-muted-foreground">
                              {formatRp(item.price)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label={`Kurangi ${item.name}`}
                            className="inline-flex size-6 items-center justify-center rounded-md border border-border hover:bg-muted"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label={`Tambah ${item.name}`}
                            className="inline-flex size-6 items-center justify-center rounded-md border border-border hover:bg-muted"
                          >
                            <Plus className="size-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Hapus ${item.name}`}
                            className="ml-0.5 inline-flex size-6 items-center justify-center rounded-md text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="size-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Controls: Discount & Tax */}
                <div className="mt-3 pt-3 border-t border-border space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 text-muted-foreground cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={taxEnabled}
                        onChange={(e) => setTaxEnabled(e.target.checked)}
                        className="accent-[#65a30d] size-3.5 rounded"
                      />
                      PPN 11%
                    </label>
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">Diskon:</span>
                      {[0, 10, 15].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => setDiscountPct(pct)}
                          className={cn(
                            "rounded-md border px-1.5 py-0.5 text-[10px] font-semibold transition-colors",
                            discountPct === pct
                              ? "lime-chip-active"
                              : "border-border bg-background text-muted-foreground"
                          )}
                        >
                          {pct === 0 ? "0%" : `${pct}%`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Payment method tabs */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {(
                      [
                        { id: "tunai", label: "Tunai", icon: Banknote },
                        { id: "qris", label: "QRIS", icon: QrCode },
                        { id: "transfer", label: "Transfer", icon: Building2 },
                      ] as const
                    ).map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPaymentMethod(id)}
                        className={cn(
                          "flex items-center justify-center gap-1 rounded-lg border py-1.5 text-[11px] font-semibold transition-all",
                          paymentMethod === id
                            ? "lime-chip-active"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <Icon className="size-3" />
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="space-y-1 pt-2 border-t border-border/70">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span>{formatRp(subtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#4a7005] dark:text-[#A3E60D]">
                        <span>Diskon ({discountPct}%)</span>
                        <span>-{formatRp(discountAmount)}</span>
                      </div>
                    )}
                    {taxEnabled && (
                      <div className="flex justify-between text-muted-foreground">
                        <span>PPN (11%)</span>
                        <span>{formatRp(taxAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-1 text-sm font-bold text-foreground">
                      <span>Total</span>
                      <span>{formatRp(grandTotal)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <button
                      type="button"
                      onClick={handleHold}
                      disabled={cart.length === 0}
                      className="h-11 rounded-xl border border-border bg-background text-xs font-bold text-foreground hover:bg-muted disabled:opacity-40 transition-colors"
                    >
                      Hold
                    </button>
                    <button
                      type="button"
                      onClick={handlePay}
                      disabled={cart.length === 0}
                      className="col-span-2 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#A3E60D] text-xs font-bold text-[#284009] shadow-sm shadow-[#A3E60D]/25 hover:bg-[#95d608] disabled:opacity-40 transition-all active:scale-[0.98]"
                    >
                      <CreditCard className="size-3.5" />
                      Bayar Sekarang
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Pratinjau interaktif — coba tambah produk, ubah diskon, toggle PPN, atau klik status{" "}
        <span className="font-semibold text-foreground">Online/Offline</span> di pojok kanan atas.
      </p>
    </div>
  );
}
