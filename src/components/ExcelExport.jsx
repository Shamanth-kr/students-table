import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function ExcelExport({ students }) {

  const downloadExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const file = new Blob([excelBuffer], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    saveAs(file, "students.xlsx");
  };

  return (
    <button onClick={downloadExcel} style={{ marginBottom: "20px" }}>
      Download Excel
    </button>
  );
}

export default ExcelExport;