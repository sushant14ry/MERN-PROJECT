import express from "express";
import multer from "multer";
import xlsx from "xlsx";
import path from "path";

const app = express();
app.set("view engine", "ejs");
const port = process.env.PORT || 3000;

const upload = multer({
  dest: "uploads/",
});

app.get("/", (req, res) => {
  res.render("excel");
});

// Read Excel data to json File
app.post("/Upload-excel", upload.single("excelFile"), (req, res) => {
  const filePath = path.join("uploads", req.file.filename);
  const workbook = xlsx.readFile(filePath);
  const worksheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = xlsx.utils.sheet_to_json(worksheet);

  res.json({
    message: "Excel File Uploaded Successfully",
    data: data,
  });
});

// Export Excel File
app.get("/export-excel", (req, res) => {
  const data = [
    { name: "John", age: 30 },
    { name: "Alice", age: 25 },
    { name: "Bob", age: 35 },
  ];

  const worksheet = xlsx.utils.json_to_sheet(data);
  const workbook = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  const ExcelBuffer = xlsx.write(workbook, {
    bookType: "xlsx",
    type: "buffer",
  });

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader("Content-Disposition", "attachment; filename=data.xlsx");
  res.send(ExcelBuffer);

  res.json({
    message: "Excel File Exported Successfully",
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
