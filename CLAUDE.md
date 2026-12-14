# Taiwan Mobile Shop

Front-end toko online sederhana (daftar produk, cart, checkout simulasi) berdasarkan `sample/index.html`.
**`spec.md` adalah sumber kebenaran** — baca sebelum mengubah fitur. `sample/` hanya referensi, jangan diubah.

## Stack
Vue 3 (`<script setup>`), Tailwind CSS v4, Pinia, Vite. Test: Vitest + Vue Test Utils + jsdom.
**Jangan menambah library lain** (tanpa router, UI kit, icon pack, dsb.) kecuali diminta.

## Perintah
- `npm run dev` — dev server
- `npm test` — semua test (wajib hijau sebelum selesai)
- `npm run build` — build produksi (wajib sukses sebelum selesai)

## Struktur
| Folder | Isi |
|---|---|
| `src/style.css` | Design tokens (`@theme`) |
| `src/components/ui/` | Komponen generik: Button, Card/CardImage/CardBody, Header/HeaderAction, Dialog, SearchInput, Toast/ToastList |
| `src/components/shop/` | Komponen khusus toko: ProductCard, CartItem, CartDrawer |
| `src/pages/` | ShopPage, CheckoutPage (navigasi lewat `stores/ui.js`, bukan router) |
| `src/stores/` | State global Pinia: cart, products, ui, notifications |
| `src/composables/` | Logika reaktif yang dipakai ulang (`useX`) |
| `src/utils/` | Helper murni tanpa Vue |
| `tests/` | Test per lapisan (utils, composables, stores, alur UI) |

## Prinsip
- Sederhana, mudah dibaca, tidak over-engineer. Jangan membuat abstraksi untuk satu pemakaian.
- Teks UI tetap Traditional Chinese (zh-TW) sesuai sample; komentar code boleh Bahasa Indonesia.
- Fitur baru = test baru (kasus valid dan invalid).

Aturan detail ada di `.claude/rules/` (dimuat otomatis sesuai file yang dikerjakan).
