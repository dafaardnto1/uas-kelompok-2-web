<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project Overview — UAS Kelompok 2 (Web Stok Barang)

- **Nama Aplikasi**: StokKu — Dashboard Stok Barang
- **Anggota Kelompok**: Dafa Ardianto, Roni Kurnia, Miko, Naufal
- **Stack Saat Ini**:
  - Next.js `16.5.3` (App Router, `cacheComponents: true`, `partialPrefetching: true`)
  - React `19.3.1`
  - Tailwind CSS `4.3.3` via `@tailwindcss/turbopack`
  - TypeScript `^5`, ESLint `^10`
- **Target Backend/Database**: Neon PostgreSQL (diintegrasikan melalui Vercel)

### Palet Warna

Didefinisikan sebagai token `@theme inline` di `app/globals.css`:

| Token Tailwind | Hex | Penggunaan |
| --- | --- | --- |
| `cream` | `#ece6df` | Background utama, teks terang di atas `navy` |
| `sand` | `#cebdb0` | Border halus, divider, teks sekunder di sidebar gelap |
| `mauve` | `#ac9098` | Status `Menipis`, aksen peringatan, indikator status DB |
| `lavender` | `#6a6997` | Aksen sekunder, badge `Aman`, bar kategori |
| `indigo` | `#585783` | Teks sekunder di background terang, nav aktif sidebar |
| `navy` | `#2c2851` | Sidebar, teks utama, tombol utama, badge `Habis` |

### Log Perubahan

#### Tahap 1 — Dashboard Sederhana (Selesai — 2026-12-19)
- `app/globals.css`: Menambahkan token warna `@theme inline` sesuai palet yang diminta, menetapkan `--background: #ece6df` dan `--foreground: #2c2851`, serta menghapus override `prefers-color-scheme: dark` agar tema konsisten.
- `app/layout.tsx`: Mengubah `lang="id"`, metadata (`title` & `description` untuk StokKu), dan class default `body` ke `bg-cream text-navy`.
- `app/page.tsx`: Mengganti halaman starter Next.js dengan dashboard stok barang sederhana (sidebar responsif, header halaman + badge tahap 1 + tombol `+ Tambah Barang` nonaktif, 4 kartu ringkasan KPI yang dihitung dari data dummy, tabel daftar stok barang, dan panel proporsi stok per kategori).
- `AGENTS.md`: Menambahkan dokumentasi proyek, palet warna, log perubahan, dan roadmap kelanjutan (tanpa mengubah blok otomatis Next.js di atas).

### Rencana Kelanjutan (Roadmap Bertahap)

1. **Tahap 2 — Integrasi Database Neon (Vercel)**
   - Buat project Neon PostgreSQL lewat Vercel Storage (atau hubungkan akun Neon ke project Vercel).
   - Simpan `DATABASE_URL` di `.env.local` (pastikan tidak ikut ter-commit) dan Vercel Environment Variables.
   - Install driver/ORM yang disepakati kelompok (mis. `@neondatabase/serverless` atau `drizzle-orm` + `drizzle-kit`).
   - Definisikan skema tabel utama:
     - `items`: `id`, `sku` (unique), `name`, `category`, `stock`, `min_stock`, `price`, `created_at`, `updated_at`.
     - (Opsional) `stock_movements`: mencatat stok masuk/keluar untuk halaman Riwayat Stok.
   - Buat skrip seed data awal dan helper koneksi database di `lib/db.ts`.
2. **Tahap 3 — Read & Create**
   - Ganti `STOCK_ITEMS` dummy di `app/page.tsx` dengan query langsung dari Neon (perhatikan `cacheComponents: true` di Next.js 16 — gunakan `<Suspense>` / strategi caching & revalidasi sesuai docs `node_modules/next/dist/docs/app/getting-started/`).
   - Buat halaman/route `/barang` dan form tambah barang dengan Server Actions, validasi input (mis. SKU unik, stok & harga >= 0), serta `revalidatePath` / `updateTag`.
   - Aktifkan tombol `+ Tambah Barang` dan navigasi `Data Barang`.
3. **Tahap 4 — Update & Delete**
   - Tambahkan aksi edit barang (ubah nama, kategori, stok, minimum stok, harga) dan hapus barang dengan konfirmasi pengguna.
   - Tambahkan penanganan error dan umpan balik sukses/gagal (inline alert/toast sederhana).
   - (Opsional) Tambahkan halaman `Riwayat Stok` jika tabel `stock_movements` digunakan.
4. **Tahap 5 — Penyempurnaan & Deployment**
   - Pencarian barang, filter berdasarkan kategori/status (`Aman`, `Menipis`, `Habis`), dan sorting sederhana.
   - Autentikasi sederhana jika dibutuhkan untuk penilaian UAS.
   - Review responsivitas, aksesibilitas, `npm run lint`, `npm run build`, dan deploy ke Vercel.

### Catatan Kerja
- **Jangan hapus** blok `BEGIN/END:nextjs-agent-rules`, `nextjs-agent-upgrade`, dan `nextjs-agent-feedback` di bagian atas file ini.
- Selalu perbarui bagian **Log Perubahan** dan **Rencana Kelanjutan** di `AGENTS.md` setiap kali menyelesaikan tahap atau perubahan baru.

