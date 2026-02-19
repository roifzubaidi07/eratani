"""
Generate inserts.sql dari Excel Test Case.xlsx (sheet Data User).
Jalankan dari folder project: python scripts/gen_inserts.py
Output: scripts/inserts.sql
"""
import os
import openpyxl

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
EXCEL_PATH = os.path.join(PROJECT_ROOT, "Test Case.xlsx")
if not os.path.isfile(EXCEL_PATH):
    EXCEL_PATH = os.path.join(os.path.expanduser("~"), "Downloads", "Test Case.xlsx")


def escape_sql(s):
    if s is None:
        return "NULL"
    return "'" + str(s).replace("'", "''") + "'"


wb = openpyxl.load_workbook(EXCEL_PATH)
ws = wb["Data User"]
rows = list(ws.iter_rows(values_only=True))
data_rows = rows[1:]

batch = 100
lines = []
for i in range(0, len(data_rows), batch):
    chunk = data_rows[i : i + batch]
    values = []
    for row in chunk:
        if row[0] is None:
            continue
        id_val = int(float(row[0]))
        country = escape_sql(row[1])
        card_type = escape_sql(row[2])
        card_num = escape_sql(row[3])
        first = escape_sql(row[4])
        last = escape_sql(row[5])
        values.append(f"({id_val}, {country}, {card_type}, {card_num}, {first}, {last})")
    if values:
        sql = (
            "INSERT INTO users (id, country, credit_card_type, credit_card_number, first_name, last_name) VALUES "
            + ",".join(values)
            + ";"
        )
        lines.append(sql)

out_path = os.path.join(SCRIPT_DIR, "inserts.sql")
with open(out_path, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))
print("Written", len(lines), "INSERT statements,", len(data_rows), "rows total ->", out_path)
