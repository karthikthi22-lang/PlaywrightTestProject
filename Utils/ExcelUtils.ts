
import * as XLSX from 'xlsx';
import * as path from 'node:path';

export class ExcelUtil {

    // Read entire worksheet as JSON
    static readExcel(filePath: string, sheetName: string): Record<string, any>[] {

        const workbook = XLSX.readFile(path.resolve(filePath));

        const worksheet = workbook.Sheets[sheetName];

        if (!worksheet) {
            throw new Error(`Sheet ${sheetName} not found`);
        }

        return XLSX.utils.sheet_to_json(worksheet, {
            defval: ''
        });
    }

    // Read a specific cell using row and column numbers
    static readCell(
        filePath: string,
        sheetName: string,
        row: number,
        column: number
    ): any {

        const workbook = XLSX.readFile(path.resolve(filePath));

        const worksheet = workbook.Sheets[sheetName];

        if (!worksheet) {
            throw new Error(`Sheet ${sheetName} not found`);
        }

        // Excel rows and columns start from 1
        const cellAddress = XLSX.utils.encode_cell({
            r: row - 1,
            c: column - 1
        });

        return worksheet[cellAddress]?.v ?? '';
    }

    // Read data using column header
    static readByHeader(
        filePath: string,
        sheetName: string,
        header: string
    ): any[] {

        const data = this.readExcel(filePath, sheetName);

        return data.map(row => row[header] ?? '');
    }

    // Write data into Excel
    static writeExcel(
        filePath: string,
        sheetName: string,
        data: Record<string, any>[]
    ): void {

        const workbook = XLSX.utils.book_new();

        const worksheet = XLSX.utils.json_to_sheet(data);

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            sheetName
        );

        XLSX.writeFile(workbook, path.resolve(filePath));
    }
}
