---
paths:
  - "src/utils/**"
  - "src/composables/**"
  - "src/stores/**"
---

# Lapisan logika

Pilih lapisan paling sederhana yang cukup:

| Lapisan | Kapan | Aturan |
|---|---|---|
| `utils/` (helper) | Fungsi murni: hitung, format, filter | Tanpa Vue, tanpa side effect, input → output |
| `composables/` | Logika reaktif yang dipakai ulang atau memisahkan component dari logikanya | Nama `useX`, mengembalikan ref/fungsi, boleh memakai store |
| `stores/` | State global yang dibagi antar halaman | Tipis: state, getter, action. Hitungan didelegasikan ke `utils/`. Tidak memanggil UI/notifikasi |

- "Hooks" di proyek ini = composable; jangan membuat folder `hooks/` terpisah.
- Efek samping UI (notifikasi, navigasi) dipicu dari page/composable, bukan dari store cart/products.
- Simulasi API memakai `wait()` dari `utils/wait.js`.
- Jangan abstraksi untuk satu pemakaian; ekstrak setelah ada pengulangan nyata.
