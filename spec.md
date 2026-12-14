Analisis dan pelajari sample/index.html!

Buatkan front-end website menggunakan modern framework di root berdasarkan sample/index.html (gunakan vue.js, tailwindcss, pinia sebagai state management, tanpa library tambahan lain)

Kontrak Components:
- Button: memiliki 2 variant (default, badge), props color (success, danger)
- Card: memiliki hirarky component (Card, CardImage, CardBody)
- Header: memiliki 1 variant saja dengan text atau logo di kiri, kemudian HeaderAction di kanan berisi Button Cart dari component Button dengan variant Badge


Aturan:
- ketika klik checkout munculkan dialog konfirmasi yang berisi detail cart seperti jumlah produk dan total
- ketika menghapus item harus muncul dialog konfirmasi apakah yakin akan menghilangkan item tersebut
- hitung total quantity pada shopping card button badge
- hitung total price dan simpan pada cart
- tambahkan search input diatas card list dibawah header seperti pada sample/index.html yang masih belum ada
- berikan halaman baru untuk menampilkan simulasi checkout yang berisi konfirmasi item, total, dan element lainnya
- tambahkan notifikasi ketika user menambahkan item ke cart
- sederhanakan code menjadi bagian bagian kecil seperti hooks dan composable

Sertakan test untuk melakukan pengecekan jumlah cart, jumlah bayar, tambah cart, hapus cart, muncul dialog, dan valid / invalid case lainnya.

Jaga code tetap sederhana, mudah dibaca, mudah dimaintain, serta tidak over engineering.
