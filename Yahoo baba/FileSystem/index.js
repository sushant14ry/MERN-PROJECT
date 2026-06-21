import express from "express";
import fs from "fs";

const app = express();

// Write File
app.get("/write", (req, res) => {
  fs.writeFile("./public/output.txt", "this is testing", (err) => {
    if (err) {
      return res.status(500).send("Failed to Write File");
    }
    res.send("File Write Successfully.");
  });
});

// Read File
app.get("/reads", (req, res) => {
  fs.readFile("./public/output.txt", (err, data) => {
    if (err) {
      return res.status(500).send("Failed Not Found");
    }
    res.setHeader("Content-Type", "text/plain");
    res.send(data);
  });
});

// Append File
app.get("/append", (req, res) => {
  fs.appendFile("./public/output.txt", " \n New Line Appended", (err) => {
    if (err) {
      return res.status(500).send("Failed to Append File");
    }
    res.send("Content Appended.");
  });
});

// Delete File
app.get("/delete", (req, res) => {
  fs.unlink("./public/output.txt", (err) => {
    if (err) {
      return res.status(500).send("Failed to Delete File");
    }
    res.send("File Deleted Successfully");
  });
});

// Read Folder
app.get("/readfolder", (req, res) => {
  fs.readdir("./public", (err, files) => {
    if (err) {
      console.log(err);
      return;
    }
    files.forEach((file) => {
      console.log(file);
    });
  });
});

// Rename File
app.get("/renamefile", (req, res) => {
  fs.rename("./public/output.txt", "./public/abc.txt", (err) => {
    if (err) {
      return res.status(500).send("Failed to Rename File");
    }
    res.send("File Rename Successfully");
  });
});

// Stream Data
app.get("/stream", (req, res) => {
  const fileStream = fs.createReadStream("./public/abc.txt");

  fileStream.on("open", () => {
    fileStream.pipe(res);
  });

  fileStream.on("error", () => {
    res.status(500).send("File not Found or Error Reading File.");
  });
});

// Create Folder
app.get("/cfolder", (req, res) => {
  fs.mkdir("./public/myfolder", (err) => {
    if (err) {
      return res.status(500).send("Failed to Create Folder");
    }
    res.send("Folder Created Successfully");
  });
});

// Read Folder
app.get("/rfolder", (req, res) => {
  fs.rename("./public/myfolder", "./public/hello", (err) => {
    if (err) {
      return res.status(500).send("Failed to Rename Folder", err);
    }
    res.send("Folder Rename Successfully");
  });
});

// Only Delete Empty Folder
app.get("/dfolder", (req, res) => {
  fs.rmdir("./public/hello", (err) => {
    if (err) {
      return res.status(500).send("Failed to Delete Folder", err);
    }
    res.send("Folder Delete Successfully");
  });
});

// Delete Folder with all Files inside the Folder
app.get("/clfolder", (req, res) => {
  fs.rm("./public/hello", (err) => {
    if (err) {
      return res.status(500).send("Failed to Delete Folder", err);
    }
    res.send("Folder Delete Successfully");
  });
});

// Read PDF
app.get("/rpdf", (req, res) => {
  fs.readFile("./public/r.pdf", (err, data) => {
    if (err) {
      return res.status(500).send("PDF File Not Found", err);
    }
    res.setHeader("Content-Type", "application/pdf");
    res.send(data);
  });
});

// Read JSON FIle
app.get("/rjson", (req, res) => {
  fs.readFile("./public/data.json", (err, data) => {
    if (err) {
      return res.status(500).send("JSON File Not Found", err);
    }
    res.setHeader("Content-Type", "application/json");
    res.send(data);
  });
});

// Write JSON FIle
app.get("/wjson", (req, res) => {
  const filePath = "./public/data.json";
  const data = { name: "sushant", email: "sushant@gmail.com", age: 25 };

  fs.writeFile(filePath, JSON.stringify(data), (err) => {
    if (err) {
      return res.status(500).send("Failed to Write JSON File", err);
    }
    res.send("JSON File Written Successfully");
  });
});

// Write JSON File and Keep Existing Data
app.get("/ajson", (req, res) => {
  const filePath = "./public/data.json";
  const newdata = { name: "alex", email: "alex@gmail.com", age: 23 };

  // Read Existing Json Data
  fs.readFile(filePath, (err, data) => {
    if (err) {
      return res.status(500).send("Failed to Read JSON File", err);
    }
    let jsonData;
    jsonData = JSON.parse(data);
    if (!Array.isArray(jsonData)) {
      jsonData = [jsonData];
    }
    jsonData.push(newdata);

    // Append Json Data
    fs.writeFile(filePath, JSON.stringify(data), (err) => {
      if (err) {
        return res.status(500).send("Failed to Append JSON File", err);
      }
      res.send("JSON File Append Successfully");
    });
  });
});

// Read Image File
app.get("/image", (req, res) => {
  fs.readFile("./public/s.PNG", (err, data) => {
    if (err) {
      return res.status(500).send("Image File Not Found", err);
    }
    res.setHeader("Content-Type", "image/PNG");
    res.send(data);
  });
});

// Read Video File
app.get("/video", (req, res) => {
  fs.readFile("./public/v.mp4", (err, data) => {
    if (err) {
      return res.status(500).send("Video File Not Found", err);
    }
    res.setHeader("Content-Type", "video/mp4");
    res.send(data);
  });
});

// Getting Information of any file like image and video
app.get("/fileinfo", (req, res) => {
  fs.stat("./public/v.mp4", (err, stats) => {
    if (err) {
      return res.status(500).send("File Not Found", err);
    }
    res.send(stats.size / 1024 + " MB");
    console.log("File : " + stats.isFile());
    console.log("Folder : " + stats.isDirectory());
  });
});

// Check if File Exists
app.get("/fileexist", (req, res) => {
  fs.access("./public/v.mp4", (err) => {
    if (err) {
      res.send("File does not exists");
    }
    res.send("File exists");
  });
});

app.listen(3000, (req, res) => {
  console.log("Server is Running on Port no : 3000");
});
