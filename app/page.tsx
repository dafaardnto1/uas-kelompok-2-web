type ItemStatus = "Aman" | "Menipis" | "Habis";

interface StockItem {
  sku: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  price: number;
}

// shortcut: data dummy lokal untuk Tahap 1, ganti dengan query Neon Postgres di Tahap 2-3.
const STOCK_ITEMS: StockItem[] = [
  { sku: "BRG-001", name: "Kertas A4 80gsm (Rim)", category: "ATK", stock: 42, minStock: 15, price: 58000 },
  { sku: "BRG-002", name: "Tinta Printer Hitam", category: "Elektronik", stock: 6, minStock: 10, price: 95000 },
  { sku: "BRG-003", name: "Mouse Wireless", category: "Elektronik", stock: 18, minStock: 8, price: 125000 },
  { sku: "BRG-004", name: "Pulpen Gel Hitam (Box)", category: "ATK", stock: 25, minStock: 10, price: 32000 },
  { sku: "BRG-005", name: "Lakban Bening 48mm", category: "Pengemasan", stock: 0, minStock: 12, price: 18000 },
  { sku: "BRG-006", name: "Kardus Packing Sedang", category: "Pengemasan", stock: 9, minStock: 15, price: 12000 },
  { sku: "BRG-007", name: "Flashdisk 64GB", category: "Elektronik", stock: 14, minStock: 5, price: 85000 },
  { sku: "BRG-008", name: "Map Plastik L-Folder", category: "ATK", stock: 60, minStock: 20, price: 4500 },
];

const NAV_ITEMS = [
  { label: "Dashboard", active: true, badge: null },
  { label: "Data Barang", active: false, badge: "Tahap 3" },
  { label: "Riwayat Stok", active: false, badge: "Tahap 4" },
  { label: "Pengaturan", active: false, badge: "Tahap 5" },
];

const CATEGORY_COLORS: Record<string, string> = {
  ATK: "bg-lavender",
  Elektronik: "bg-navy",
  Pengemasan: "bg-mauve",
};

const STATUS_STYLES: Record<ItemStatus, string> = {
  Aman: "bg-lavender/20 text-navy border-lavender/40",
  Menipis: "bg-mauve/30 text-navy border-mauve",
  Habis: "bg-navy text-cream border-navy",
};

function getStatus(item: StockItem): ItemStatus {
  if (item.stock <= 0) return "Habis";
  if (item.stock <= item.minStock) return "Menipis";
  return "Aman";
}

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

export default function Home() {
  const totalJenis = STOCK_ITEMS.length;
  const totalUnit = STOCK_ITEMS.reduce((sum, item) => sum + item.stock, 0);
  const perluRestok = STOCK_ITEMS.filter((item) => getStatus(item) !== "Aman").length;
  const totalNilai = STOCK_ITEMS.reduce((sum, item) => sum + item.stock * item.price, 0);

  const categoryTotals = Object.entries(
    STOCK_ITEMS.reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + item.stock;
      return acc;
    }, {}),
  ).sort((a, b) => b[1] - a[1]);

  const stats = [
    { label: "Total Jenis Barang", value: String(totalJenis), hint: "SKU terdaftar", accent: "bg-navy" },
    { label: "Total Unit Stok", value: String(totalUnit), hint: "Unit tersedia", accent: "bg-lavender" },
    { label: "Perlu Restok", value: String(perluRestok), hint: "Menipis atau habis", accent: "bg-mauve" },
    { label: "Nilai Persediaan", value: formatRupiah(totalNilai), hint: "Estimasi stok aktif", accent: "bg-indigo" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-cream text-navy lg:flex-row">
      {/* Sidebar Desktop / Header Mobile */}
      <aside className="flex flex-col justify-between bg-navy text-cream lg:w-64 lg:shrink-0">
        <div>
          <div className="flex items-center justify-between border-b border-indigo/60 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lavender text-cream">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
              </div>
              <div>
                <p className="text-base font-semibold leading-tight tracking-tight">StokKu</p>
                <p className="text-xs text-sand">UAS Kelompok 2</p>
              </div>
            </div>
            <span className="rounded-full bg-indigo px-2.5 py-0.5 text-[11px] font-medium text-cream lg:hidden">
              Tahap 1
            </span>
          </div>

          <nav aria-label="Navigasi utama" className="flex gap-1.5 overflow-x-auto px-4 py-3 lg:flex-col lg:py-5">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                aria-current={item.active ? "page" : undefined}
                className={`flex shrink-0 items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                  item.active
                    ? "bg-indigo font-medium text-cream"
                    : "cursor-not-allowed text-sand/80"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-2 rounded bg-navy/60 px-1.5 py-0.5 text-[10px] font-medium text-sand">
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="hidden border-t border-indigo/60 px-6 py-4 lg:block">
          <p className="text-xs font-medium text-sand">Status Database</p>
          <div className="mt-1.5 flex items-center gap-2 text-xs text-cream">
            <span className="h-2 w-2 rounded-full bg-mauve" aria-hidden="true" />
            <span>Belum terhubung (Neon)</span>
          </div>
        </div>
      </aside>

      {/* Konten Utama */}
      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Header Halaman */}
          <header className="flex flex-col gap-4 border-b border-sand pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-white/60 px-3 py-1 text-xs font-medium text-indigo">
                <span className="h-1.5 w-1.5 rounded-full bg-mauve" aria-hidden="true" />
                Tahap 1 • Pratinjau UI (Data Dummy)
              </span>
              <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                Dashboard Stok Barang
              </h1>
              <p className="mt-1 text-sm text-indigo">
                Ringkasan persediaan saat ini sebelum integrasi CRUD dengan Vercel &amp; Neon PostgreSQL.
              </p>
            </div>
            <button
              type="button"
              disabled
              title="Fitur tambah barang akan diaktifkan setelah koneksi Neon PostgreSQL"
              className="inline-flex h-10 cursor-not-allowed items-center justify-center rounded-lg bg-navy/70 px-4 text-sm font-medium text-cream opacity-80"
            >
              + Tambah Barang
            </button>
          </header>

          {/* Kartu Ringkasan */}
          <section aria-label="Ringkasan statistik stok" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <article
                key={stat.label}
                className="overflow-hidden rounded-xl border border-sand bg-white/65"
              >
                <div className={`h-1.5 w-full ${stat.accent}`} aria-hidden="true" />
                <div className="p-5">
                  <p className="text-xs font-medium uppercase tracking-wide text-indigo">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-navy">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-lavender">{stat.hint}</p>
                </div>
              </article>
            ))}
          </section>

          {/* Tabel & Distribusi Kategori */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Tabel Daftar Barang */}
            <section
              aria-label="Daftar stok barang"
              className="overflow-hidden rounded-xl border border-sand bg-white/65 xl:col-span-2"
            >
              <div className="flex items-center justify-between border-b border-sand px-5 py-4">
                <div>
                  <h2 className="text-base font-semibold text-navy">Daftar Stok Barang</h2>
                  <p className="text-xs text-indigo">Menampilkan {totalJenis} barang contoh</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="border-b border-sand bg-cream/70 text-xs uppercase tracking-wide text-indigo">
                    <tr>
                      <th className="px-5 py-3 font-medium">SKU</th>
                      <th className="px-5 py-3 font-medium">Nama Barang</th>
                      <th className="px-5 py-3 font-medium">Kategori</th>
                      <th className="px-5 py-3 text-right font-medium">Stok</th>
                      <th className="px-5 py-3 text-right font-medium">Harga</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand/60">
                    {STOCK_ITEMS.map((item) => {
                      const status = getStatus(item);
                      return (
                        <tr key={item.sku} className="transition-colors hover:bg-cream/50">
                          <td className="px-5 py-3.5 font-mono text-xs text-indigo">{item.sku}</td>
                          <td className="px-5 py-3.5 font-medium text-navy">{item.name}</td>
                          <td className="px-5 py-3.5 text-indigo">{item.category}</td>
                          <td className="px-5 py-3.5 text-right font-mono text-navy">{item.stock}</td>
                          <td className="px-5 py-3.5 text-right font-mono text-indigo">
                            {formatRupiah(item.price)}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
                            >
                              {status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Distribusi Stok per Kategori */}
            <section
              aria-label="Distribusi stok per kategori"
              className="flex flex-col rounded-xl border border-sand bg-white/65"
            >
              <div className="border-b border-sand px-5 py-4">
                <h2 className="text-base font-semibold text-navy">Stok per Kategori</h2>
                <p className="text-xs text-indigo">Proporsi dari {totalUnit} unit tersedia</p>
              </div>
              <div className="flex-1 space-y-5 p-5">
                {categoryTotals.map(([category, count]) => {
                  const pct = totalUnit > 0 ? Math.round((count / totalUnit) * 100) : 0;
                  return (
                    <div key={category}>
                      <div className="mb-1.5 flex items-baseline justify-between text-sm">
                        <span className="font-medium text-navy">{category}</span>
                        <span className="font-mono text-xs text-indigo">
                          {count} unit ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream">
                        <div
                          className={`h-full rounded-full ${CATEGORY_COLORS[category] ?? "bg-lavender"}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-sand bg-cream/50 px-5 py-4">
                <p className="text-xs font-semibold text-navy">Langkah Berikutnya</p>
                <p className="mt-1 text-xs leading-relaxed text-indigo">
                  Hubungkan database Neon PostgreSQL dari Vercel lalu ganti data dummy dengan operasi CRUD nyata.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
