## Credit Card Analytics API (Node.js)

Simple Node.js/Express project untuk menjawab soal:

- **Query a**: country mana saja dengan total spend terbesar.
- **Query b**: tipe kartu kredit yang paling banyak digunakan.
- **GET API c**: ambil data transaksi untuk country dengan spend terbesar.
- **POST API d**: terima data transaksi baru.
- **Fungsi e**: generate dan sort bilangan acak menggunakan algoritma (quicksort).

### Cara setup

1. Buka terminal di folder proyek:

   ```bash
   cd c:\test\eratani
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Siapkan environment variables:

   - Copy file `.env.example` menjadi `.env`:
     - Windows: `copy .env.example .env`
     - Linux/macOS: `cp .env.example .env`
   - Edit `.env` dan isi nilai sesuai database Anda (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`).

4. Jalankan server (mode normal):

   ```bash
   npm start
   ```

   Atau mode development dengan auto-restart:

   ```bash
   npm run dev
   ```

5. Server akan berjalan di `http://localhost:3000`.

### Endpoint yang tersedia

- **GET** `http://localhost:3000/`
  - Info singkat dan daftar route.

- **GET** `http://localhost:3000/countries/top-spend`
  - Mengembalikan daftar country dan `total_spend` diurutkan dari terbesar.

- **GET** `http://localhost:3000/credit-card-types/most-used`
  - Mengembalikan tipe kartu kredit dengan jumlah transaksi terbanyak.

- **GET** `http://localhost:3000/transactions/top-spend`
  - Mengembalikan:
    - `country_with_highest_spend`
    - `total_spend`
    - `transactions`: array dengan field `id, country, credit_card_type, credit_card, first_name, last_name`.

- **POST** `http://localhost:3000/transactions`
  - **Body JSON**:

    ```json
    {
      "country": "",
      "credit_card_type": "",
      "credit_card": "",
      "first_name": "",
      "last_name": ""
    }
    ```

  - Menambahkan transaksi baru ke data in-memory.

- **GET** `http://localhost:3000/random-sorted?count=10&min=0&max=100`
  - Generate bilangan acak oleh sistem (count dalam range [min, max]), lalu sort ascending. Response: `{ "original": [...], "sorted": [...], "algorithm": { "name", "description", "time_complexity", "space_complexity" } }`.
  - **Algoritma:** QuickSort — pivot elemen tengah, partisi kiri (lebih kecil), kanan (lebih besar), rekursif. Kompleksitas waktu rata-rata O(n log n), worst case O(n²); ruang O(log n).

- **POST** `http://localhost:3000/test-case-1/polycarp` — body `{ "numbers": [1, 2, 3, 4, 5, 6] }`
  - Input array bilangan. Angka yang habis dibagi 3 dihilangkan; response: `{ "original": [...], "filtered": [...] }`.

- **POST** `http://localhost:3000/test-case-2/palindrome` — body `{ "str": "kodokkodok" }`
  - Cek apakah string palindrome; response: `{ "str": "...", "palindrome": true/false }`.

