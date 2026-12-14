---
paths:
  - "src/**/*.vue"
  - "src/data/**"
---

# Teks UI

- Bahasa UI: Traditional Chinese (zh-TW), `<html lang="zh-TW">`. Pertahankan teks asli dari sample (精品商店, 購物車, 加入購物車, 結帳, 總計, 載入中...).
- Teks baru mengikuti gaya sample: singkat, langsung, tanpa basa-basi. Contoh: 「搜尋商品」「確認結帳」「已加入購物車：{nama}」「找不到符合的商品」.
- Tombol berupa kata kerja (刪除, 取消, 確認付款); dialog punya judul + satu kalimat konfirmasi.
- Harga selalu lewat `formatPrice()` (`NT$ 2,999`); jangan format manual.
- Jangan campur bahasa dalam satu elemen UI.
