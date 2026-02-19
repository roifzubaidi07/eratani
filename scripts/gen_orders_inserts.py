"""
Generate inserts_orders.sql dari Excel Test Case.xlsx (sheet Data Belanja).
Jalankan: python scripts/gen_orders_inserts.py
Output: scripts/inserts_orders.sql
"""
import os
import openpyxl

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
EXCEL_PATH = os.path.join(PROJECT_ROOT, "Test Case.xlsx")
if not os.path.isfile(EXCEL_PATH):
    EXCEL_PATH = os.path.join(os.path.expanduser("~"), "Downloads", "Test Case.xlsx")

wb = openpyxl.load_workbook(EXCEL_PATH)
ws = wb["Data Belanja"]
rows = list(ws.iter_rows(values_only=True))
data_rows = [r for r in rows[1:] if r[0] is not None and r[1] is not None and r[2] is not None]

batch = 100
lines = []
for i in range(0, len(data_rows), batch):
    chunk = data_rows[i : i + batch]
    values = []
    for row in chunk:
        id_val = int(float(row[0]))
        id_user = int(float(row[1]))
        total_buy = int(float(row[2])) if row[2] is not None else 0
        values.append(f"({id_val}, {id_user}, {total_buy})")
    if values:
        sql = "INSERT INTO orders (id, id_user, total_buy) VALUES " + ",".join(values) + ";"
        lines.append(sql)

out_path = os.path.join(SCRIPT_DIR, "inserts_orders.sql")
with open(out_path, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))
print("Written", len(lines), "INSERT statements,", len(data_rows), "rows total ->", out_path)
