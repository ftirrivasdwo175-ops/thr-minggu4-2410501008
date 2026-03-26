<<<<<<< HEAD
# THR Manager App - THR Minggu 4 State Management

## Informasi Mahasiswa
- Nama  : [Fatir Riva Sadewo]
- NIM   : [2410501008]
- Opsi  : B - THR Manager App

## Deskripsi Aplikasi
Aplikasi ini digunakan untuk mencatat pemasukan dan pengeluaran uang THR selama Hari Raya. 
Pengguna dapat menambahkan transaksi berupa pemasukan atau pengeluaran, melihat daftar transaksi, 
melihat total saldo, serta memfilter transaksi berdasarkan tipe.

## Fitur Aplikasi
- Menambah pemasukan
- Menambah pengeluaran
- Menampilkan daftar transaksi
- Menghapus transaksi
- Filter transaksi (semua / pemasukan / pengeluaran)
- Menampilkan total saldo, total pemasukan, dan total pengeluaran
- Data tersimpan menggunakan AsyncStorage

## Hooks yang Digunakan
- useState:
  Digunakan untuk mengelola input user (jumlah uang, tipe transaksi) dan filter transaksi.

- useEffect:
  Digunakan untuk mengambil data dari AsyncStorage saat aplikasi dibuka, dan menyimpan data setiap terjadi perubahan.

- useReducer:
  Digunakan untuk mengelola state transaksi dengan action:
  - ADD_INCOME
  - ADD_EXPENSE
  - DELETE_TRANSACTION
  - SET_TRANSACTIONS

- useContext:
  Digunakan untuk mengakses state global transaksi di berbagai komponen.

- Custom Hook (useWallet):
  Digunakan untuk menghitung total pemasukan, total pengeluaran, dan saldo.

## Screenshot
Tambahkan minimal 3 screenshot:
1. Tampilan Uang Masuk
2. Tampilan Dark Mode
3. Tampilan Uang Masuk
4. Fitur Uang Keluar

## Cara Menjalankan
```bash
npm install
npx expo start
=======
# thr-minggu4-2410501008
>>>>>>> e2cffd1a801152ccc4df4e72bc36c812b617f45e
