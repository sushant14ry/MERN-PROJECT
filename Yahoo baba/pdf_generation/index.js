import express from "express";
import puppeteer from "puppeteer";
import path from "node:path";
import ejs from "ejs";

const app = express();
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/invoice", async (req, res) => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    const invoiceData = {
      invoiceNumber: "INV-123",
      customerName: "John Doe",
      product: "Express Js",
      price: "99",
    };

    const htmlContent = await ejs.renderFile(
      path.join("views", "invoice.ejs"),
      invoiceData
    );

    await page.setContent(htmlContent, { waitUntil: "domcontentloaded" });
    const pdfBuffer = await page.pdf({
      format: "a4",
      printBackground: true,
      margin: {
        top: "100px",
        right: "20px",
        bottom: "90px",
        left: "20px",
      },
      // Multiple Files
      displayHeaderFooter: true,
      headerTemplate: `
        <div> NexShop Online </div>
        `,
      footerTemplate: `
        <div>Page
        <span class="pageNumber"></span> of 
        <span class="totalPages"></span>
        </div>
      `,
    });
    await browser.close();
    res.contentType("application/pdf");
    res.send(pdfBuffer);
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).send("Error generating PDF");
  }
});

app.listen(3000, () => {
  console.log("Server is Running on Port no : 3000");
});
