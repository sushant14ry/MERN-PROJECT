import express from "express";
import cron from "node-cron";
import fs from "fs";
import path from "path";
import e from "express";

const app = express();

const sourceDir = path.join("data");
const backupsDir = path.join("backups");

app.get("/", (req, res) => {
  res.send("Hello World!");
  console.log(sourceDir);
  console.log(backupsDir);
});

// Cron Job
// “At 12:00 on day-of-month 3 and on Sunday in June.”
cron.schedule("* * * *  *", async () => {
  try {
    const timestamp = Date.now().toISOString().reaplace(/[:.]/g, "-");
    const destinationDir = path.join(backupsDir, `backup-${timestamp}}`);

    await fs.cp(sourceDir, destinationDir, { recursive: true }, (err) => {
      if (err) {
        console.log("Backup Failed :", err);
      } else {
        console.log("Backup Completed at :", destinationDir);
      }
    });
  } catch (error) {
    console.log("Backup Failed");
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
