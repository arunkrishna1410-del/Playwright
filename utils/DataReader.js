import fs from "fs";
import { parse } from "csv-parse/sync";
import XLSX from "xlsx";

export class DataProvider {
  static readJson(filePath) {
    const fileContent = fs.readFileSync(filePath, "utf8");
    return JSON.parse(fileContent);
  }

  static readCsv(filePath) {
    const fileContent = fs.readFileSync(filePath);
    return parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
    });
  }

  static readExcel(filePath) {
    const workbook = XLSX.readFile(filePath);
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];

    return XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
    });
  }
}
