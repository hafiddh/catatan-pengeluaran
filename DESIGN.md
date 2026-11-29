# DESIGN

Aplikasi pencatatan pengeluaran rumah tangga untuk dua pengguna. Dipakai harian di ponsel, jadi kepadatan dan kecepatan baca lebih penting daripada dekorasi.

Design Read: app utilitas harian untuk dua anggota rumah tangga, dial ENERGY 1 / RHYTHM 1 / MOTION 1. Tidak ada halaman pemasaran; semua layar mengikuti satu ritme agar form dan daftar konsisten.

## Alasan keputusan visual

- Palet: slate sebagai netral, cyan untuk aksi dan pilihan aktif, emerald khusus pemasukan, merah khusus hapus/error. Tiga warna semantik ini dipakai konsisten agar status terbaca tanpa warna saja.
- Tipografi: system UI stack (`ui-sans-serif`, `system-ui`, Montserrat) dipilih agar tidak ada unduhan font dan teks langsung tampil; Geist dihapus karena selama ini tertimpa aturan font di `globals.css`.
- Radius bertingkat sebagai penanda jenis elemen: input `rounded-xl`, tombol dan kartu `rounded-2xl`, modal `rounded-3xl`, pill kategori `rounded-full` karena berbentuk chip.
- Glass hanya di nav bawah dan panel modal, maksimal dua permukaan. Kartu, input, dan tombol solid agar teks tetap tajam.
- Shadow hanya untuk elevasi kartu utama, nav, dan modal. Tombol dan input dibuat datar supaya yang terangkat hanya yang memang mengambang.
- Ikon memakai Lucide dengan nama per kategori (Belanja, Jajan, Perabot, Transport, dst) karena maknanya langsung terbaca; pilihan ikon dicatat di `lib/client/expense-icons.ts`.
- Kontras teks sekunder dinaikkan lewat aturan `:root:not(.dark) .text-gray-500` dan pasangannya di `app/globals.css`, supaya label kecil tetap lolos WCAG AA.
