import openpyxl

wb_val = openpyxl.load_workbook("new_data.xlsx", data_only=True)
wb_form = openpyxl.load_workbook("new_data.xlsx", data_only=False)

for name in wb_val.sheetnames:
    print(f"\n=================== SHEET: {name} ===================")
    sh_val = wb_val[name]
    sh_form = wb_form[name]
    
    # We want to print any cell that has a formula or is a non-empty cell
    for r in range(1, sh_val.max_row + 1):
        for c in range(1, sh_val.max_column + 1):
            val = sh_val.cell(r, c).value
            form = sh_form.cell(r, c).value
            if val is not None or form is not None:
                # If formula is different from value, print both
                if str(form).startswith("="):
                    print(f"Cell {openpyxl.utils.get_column_letter(c)}{r}: Formula={form} | Value={val}")
                elif val is not None:
                    # Print regular labels and values that are important
                    val_str = str(val).strip()
                    if val_str:
                        # Only print labels or numerical constants
                        print(f"Cell {openpyxl.utils.get_column_letter(c)}{r}: ConstValue={val_str}")
