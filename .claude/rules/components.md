---
paths:
  - "src/components/**"
  - "src/pages/**"
---

# Komponen

Kontrak dari `spec.md`:
- **Button**: variant `default` | `badge`; color `success` | `danger`. Variant badge menampilkan angka (prop `badge`).
- **Card**: hirarki `Card` > `CardImage` + `CardBody`.
- **Header**: satu variant; teks/logo di kiri (slot default), `HeaderAction` di kanan (slot `action`) berisi Button variant badge.

Aturan:
- `components/ui/` generik: **tidak boleh** mengimpor store atau tahu soal produk/cart. Data lewat props, aksi lewat emit.
- `components/shop/` boleh memakai store.
- Page hanya merangkai komponen dan memanggil composable/store; logika yang lebih dari beberapa baris dipindah ke composable.
- Props pakai tipe dan `validator` untuk nilai terbatas. Atribut ekstra (`class`, `data-test`) diteruskan lewat fallthrough.
- Beri atribut `data-test` pada elemen yang perlu dites; jangan mengetes lewat class CSS.
- Aksi destruktif (hapus, checkout) wajib lewat `Dialog` konfirmasi.
