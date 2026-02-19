-- Tabel Data User (berdasarkan Test Case.xlsx)
-- Kolom: id, country, credit_card_type, credit_card_number, first_name, last_name

CREATE TABLE users (
  id                INT          NOT NULL PRIMARY KEY,
  country           VARCHAR(100) NOT NULL,
  credit_card_type  VARCHAR(50)  NOT NULL,
  credit_card_number VARCHAR(30) NOT NULL,
  first_name        VARCHAR(100) NOT NULL,
  last_name         VARCHAR(100) NOT NULL
);

-- Contoh indeks jika sering filter/search:
-- CREATE INDEX idx_users_country ON users(country);
-- CREATE INDEX idx_users_credit_card_type ON users(credit_card_type);

-- ========== Tabel Data Belanja (berdasarkan Test Case.xlsx) ==========
-- Kolom: id, id_user, total_buy

CREATE TABLE orders (
  id         INT NOT NULL PRIMARY KEY,
  id_user    INT NOT NULL,
  total_buy  BIGINT NOT NULL,
  CONSTRAINT fk_orders_users FOREIGN KEY (id_user) REFERENCES users(id)
);

-- CREATE INDEX idx_orders_id_user ON orders(id_user);

-- ========== INSERT (data dari Test Case.xlsx) ==========
-- Setelah CREATE TABLE, jalankan file insert dari folder scripts/:
--   users:   scripts/inserts.sql
--   orders:  scripts/inserts_orders.sql
--   PostgreSQL: \i scripts/inserts.sql  lalu  \i scripts/inserts_orders.sql
--   (atau path penuh ke folder project/scripts/)
