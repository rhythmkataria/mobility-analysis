import openpyxl

wb = openpyxl.load_workbook("new_data.xlsx", data_only=True)

for name in wb.sheetnames:
    print(f"\n=================== SHEET: {name} ===================")
    sheet = wb[name]
    # Print first 40 rows and first 10 columns that have content
    max_r = min(sheet.max_row, 50)
    max_c = min(sheet.max_column, 12)
    for r in range(1, max_r + 1):
        row_vals = [sheet.cell(r, c).value for c in range(1, max_c + 1)]
        # Skip completely empty rows
        if any(v is not None for v in row_vals):
            # Format row values for neat printing
            formatted_vals = []
            for v in row_vals:
                if v is None:
                    formatted_vals.append("")
                elif isinstance(v, float):
                    formatted_vals.append(f"{v:.4f}")
                else:
                    formatted_vals.append(str(v).strip())
            print(f"Row {r:02d}: {formatted_vals}")
