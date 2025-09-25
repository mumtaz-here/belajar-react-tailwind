scaffold: struktur sementara yang digunakan dalam konstruksi untuk menyangga pekerja dan material selama proses pembangunan.

membuat kerangka dasar secara otomatis

dalam hal ini membuat kerangka proyek React otomatis menggunakan vite, jd ga buat dari nol, kyk kalo kita mau buat bahan presentasi, kita bisa buka canva, banyak template di sana

Tailwind: nama framework CSS
tail: ekor/buntut
wind: angin

atau dorongan/kecepatan dari belakang
dlm konteks ini tailwind ngebuat styling web jd lbih cpt

CSS: Cascading Style Sheets, untuk ngatur tampilan web

---

target minggu ini:
- kamu buat repo baru
(DONE, belajar-react-tailwind)
- scaffold project react pake vite
Scaffold: menyiapkan kerangka awal proyek.
React: alat untuk membuat tampilan web
Vite: alat bantu yang membuat proses menjadi soper cepat dan ringan.

- install tailwind css 
tailwind css adalah alat untuk bikin tampilan web langsung dari HTML. Jadi, ga perlu nulis panjang-panjang.

---
hari ini belajar gimana caranya bikin button yg:
- semirip mungkin dengan desain yg figma dulu aku kirim 
- bisa custom teksnya
- bisa custom muncul icon di samping kiri atau kanan teksnya (lewat prop tersendiri)
- ketika cursor di atas button, warna backgroundnya berubah jadi lebih gelap
- ketika ditekan tahan klik, tampilan button-nya jadi sedikit mengecil
- kapan menggunakan komponen button (kamu ketik sebagai comment di kode komponen button-nya)
semua css-nya harus ditulis pakai class dari tailwindcss

---
Button: tombol di web, kotak kedil yang bisa diklik
Komponen custom: buat satu, tapi bisa digunakan berkali-kali dengan beda penempatan, fungsi, dll. Kayak cetakan trs bisa terserah kasih topping.
Tujuan: buat komponen button yang bisa digunakan dimana-mana dan bisa diubah-ubah:
- teks bisa diganti
- bisa ada icon di kiri atau kanan
- kalau cursor di atas, warnany berubah
- kalau ditekan, tombolnya kayak menciut sedikit

1. BUAT TOMBOL POLOS

```jsx
<button className="px-4 py-2 bg-blue-600 text-white rounded-md">
Click Me
</button>
```
px-4 py-2: tombolnya ada ruang di dalamnya (padding)
bg-blue-600: warnanya biru
text-white: tulisannya putih
rounded-md: sudutnya agak bulat

2. BUAT AGAR BISA GANTI TEKS

```jsx
const Button = ({ text }) => {
    return (
        <button className="...">
            {text}
        </button>
    );
};
```

Kayak botol minum, kita bisa ganti isinya. 'text' tersebut adalah isi botolnya.

3. MENAMBAH ICON DI KIRI ATAU KANAN

Misal mau ada gambar motor di bagian tombol 'antar'

---

Tailwind kayak kotak krayon untuk mewarnai tombol. Kita bisa menambahkan warna, bentuk, dan efek.
---

![Setup Project Vite React](image.png)
