# KampusMarket 🛍️

MVP aplikasi marketplace jual-beli barang bekas mahasiswa, dibuat dengan
**React Native + Expo** untuk memenuhi UAS Praktikum Pemrograman Mobile
(Universitas Islam Riau).

Sumber data: [DummyJSON Products API](https://dummyjson.com/products)

## Cara Menjalankan

```bash
# 1. Masuk ke folder proyek
cd KampusMarket

# 2. Install dependency
npm install

# 3. Jalankan Expo
npx expo start
```

Lalu scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan
`a` untuk membuka Android emulator / `i` untuk iOS simulator.

### Akun untuk uji login

Fitur login memakai endpoint resmi `POST /auth/login` milik DummyJSON,
jadi harus memakai akun yang memang terdaftar di sana, contoh:

| Username | Password     |
|----------|--------------|
| emilys   | emilyspass   |
| michaelw | michaelwpass |

Daftar akun uji lengkap ada di https://dummyjson.com/users
(field `username`, password selalu `<username>pass`).

Halaman **Daftar Akun** memanggil `POST /users/add` — DummyJSON akan
membalas seolah-olah user baru berhasil dibuat (sesuai instruksi UAS:
"simulasi login", tidak perlu backend sendiri), namun tidak benar-benar
tersimpan permanen di server publik tersebut.

## Struktur Proyek

```
KampusMarket/
├── App.js                        # Entry point + Context Providers
├── src/
│   ├── components/                # Komponen reusable
│   │   ├── AppButton.js
│   │   ├── InputField.js
│   │   ├── ProductCard.js
│   │   └── StatusView.js          # Loading / Error / Empty state
│   ├── context/                   # State management global (Hooks)
│   │   ├── AuthContext.js
│   │   └── WishlistContext.js
│   ├── navigation/
│   │   ├── AppNavigator.js        # Root: Auth vs Main (gate login)
│   │   ├── MainTabs.js            # Bottom tabs: Home, Wishlist, Profil
│   │   └── HomeStack.js           # Home -> Detail Produk
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js          # Katalog produk (FlatList + search + filter)
│   │   ├── ProductDetailScreen.js
│   │   ├── WishlistScreen.js
│   │   └── ProfileScreen.js
│   ├── services/
│   │   └── api.js                 # Semua fetch ke DummyJSON
│   └── utils/
│       └── validation.js          # Validasi form
```

## Pemetaan ke Ketentuan Wajib UAS

| # | Ketentuan | Implementasi |
|---|-----------|---------------|
| 1 | Layout (Flexbox), 3 halaman utama | `LoginScreen`, `HomeScreen` (Katalog), `ProductDetailScreen`. Semua layout memakai Flexbox (`flex`, `flexBasis: "48%"` pada grid produk, `aspectRatio` pada gambar) sehingga otomatis menyesuaikan ukuran layar. |
| 2 | Minimal 3 komponen reusable | `AppButton`, `InputField`, `ProductCard` (+ `StatusView` sebagai bonus), dipakai berulang di beberapa layar. |
| 3 | Lists (FlatList) | `HomeScreen` menampilkan produk dengan `FlatList numColumns={2}`; `WishlistScreen` juga pakai `FlatList`. |
| 4 | State & Hooks (search + filter) | `useState`/`useEffect` di `HomeScreen` dengan **debounce 400ms** pada input pencarian dan filter kategori berbasis chip, tanpa memblokir UI. |
| 5 | Form (Login/Daftar) | `LoginScreen` & `RegisterScreen` divalidasi lewat `utils/validation.js` (nama, format email regex, panjang password ≥ 6). |
| 6 | Navigasi (tab + gating login) | `AppNavigator` menampilkan `AuthStack` jika belum login, dan `MainTabs` (Home/Wishlist/Profil) jika sudah login. `HomeStack` membuka `ProductDetailScreen` dari Home. |
| 7 | API & status jelas | `services/api.js` mengambil data dari DummyJSON; setiap layar punya state `loading / success / error` yang ditampilkan lewat `LoadingView`, `ErrorView`, `EmptyView` sehingga aplikasi tidak crash saat gagal memuat. |

## Yang Perlu Anda Lengkapi Sebelum Mengumpulkan

1. **Inisialisasi git & push ke GitHub**, lalu salin link repository.
2. **Rekam video demo** aplikasi berjalan (boot app → register/login →
   cari & filter produk → buka detail → tambah wishlist → logout).
3. Sesuaikan nama, NIM, dan anggota kelompok pada laporan/README jika
   diminta dosen.
4. Jalankan `npx expo start` dan uji di HP/emulator sebelum submit,
   perbaiki jika ada dependency version yang perlu disesuaikan dengan
   versi Expo SDK terbaru saat Anda mengerjakan (`npx expo install --fix`).
