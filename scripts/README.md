# Scripts: Generate INSERT SQL

Backup / generator untuk file INSERT dari Excel **Test Case.xlsx**.

## Isi folder

| File | Keterangan |
|------|------------|
| `gen_inserts.py` | Generate `inserts.sql` (tabel **users**) dari sheet "Data User" |
| `gen_orders_inserts.py` | Generate `inserts_orders.sql` (tabel **orders**) dari sheet "Data Belanja" |
| `inserts.sql` | Output: INSERT untuk users (jalankan setelah CREATE TABLE users) |
| `inserts_orders.sql` | Output: INSERT untuk orders (jalankan setelah CREATE TABLE orders) |

## Cara pakai

1. Letakkan **Test Case.xlsx** di root project atau di `~/Downloads/`.
2. Install dependency: `pip install openpyxl`
3. Generate users: `python scripts/gen_inserts.py` → menghasilkan `scripts/inserts.sql`
4. Generate orders: `python scripts/gen_orders_inserts.py` → menghasilkan `scripts/inserts_orders.sql`
5. Di database, jalankan schema lalu insert:
   - PostgreSQL: `\i scripts/inserts.sql` lalu `\i scripts/inserts_orders.sql`
   - (atau path penuh ke file ini)
