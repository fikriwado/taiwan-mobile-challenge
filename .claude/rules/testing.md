---
paths:
  - "tests/**"
  - "vite.config.js"
---

# Testing

- Vitest (`globals: true`, env jsdom). Jalankan `npm test`.
- Satu file per lapisan: `utils.test.js`, `composables.test.js`, `*.store.test.js`, `app.test.js` (alur UI), `notifications.test.js`.
- Store/composable: buat Pinia baru tiap test (`setActivePinia(createPinia())`).
- Test UI: mount `App` dengan Pinia baru; pilih elemen lewat `data-test`, bukan class.
- Timer (loading 1.5 dtk, bayar 2 dtk, toast 2 dtk): pakai `vi.useFakeTimers()` + `advanceTimersByTimeAsync`; kembalikan `useRealTimers()` di `afterEach`. Unmount wrapper di `afterEach`.
- Dialog dicek lewat `document.querySelector('[role="dialog"]')`.
- Setiap fitur wajib mencakup kasus valid **dan** invalid: cart kosong, id tidak ada, quantity minimum, pencarian tanpa hasil, batal pada dialog.
- Bug diperbaiki = tambah test yang gagal sebelum perbaikan.
