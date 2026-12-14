---
paths:
  - "src/**/*.vue"
  - "src/style.css"
---

# Design tokens

- Warna, font, radius, dan shadow **hanya** didefinisikan di blok `@theme` pada `src/style.css`.
- Di component pakai utility turunan token: `bg-brand`, `text-muted`, `border-line`, `rounded-card`, `shadow-card`.
- Dilarang: hex/rgb langsung, `bg-[#...]`, atau warna bawaan Tailwind (`bg-red-500`).
- Butuh nilai baru? Tambah token di `@theme` dengan nama semantik (peran, bukan nilai: `--color-danger`, bukan `--color-red`), lalu pakai.
- Ukuran spacing/layout memakai skala Tailwind biasa; nilai arbitrary hanya untuk `z-[..]`.
- Class dinamis Tailwind harus string utuh lewat map (`{ success: 'bg-success' }`), jangan disusun (`` `bg-${color}` ``) karena tidak akan ter-generate.
