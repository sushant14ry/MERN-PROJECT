const express = require("express");
const app = express();

const port = 3000;
app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =================== Response Methods ===========
app.get("/", (req, res) => {
  res.send("Hello Home Page");
});

app.get("/ab", (req, res) => {
  res.send("Hello About Page");
});

app.post("/ab", (req, res) => {
  res.send(req.body);
});

app.get("/abc", (req, res) => {
  res.send(req.hostname);
});

app.get("/ip", (req, res) => {
  res.send(req.ip);
});

app.get("/ips", (req, res) => {
  res.send(req.ips);
});

app.get("/method", (req, res) => {
  res.send(req.method);
});

app.get("/url", (req, res) => {
  res.send(req.originalUrl);
});

app.get("/path", (req, res) => {
  res.send(req.path);
});

app.get("/protocol", (req, res) => {
  res.send(req.protocol);
});

app.get("/secure", (req, res) => {
  res.send(req.secure ? "Yes" : "No");
});

// app.get("/route/:userid", (req, res) => {
//   res.send(req.route);
// });

app.get("/route", (req, res) => {
  if (req.accepts("json")) {
    res.json({ userid: req.params.userid });
  } else if (req.accepts("html")) {
    res.send(`<h1>User ID: ${req.params.userid}</h1>`);
  } else if (req.accepts("text")) {
    res.send(`User ID: ${req.params.userid}`);
  } else if (req.accepts("xml")) {
    res.type("application/xml");
    res.send(`<userid>${req.params.userid}</userid>`);
  } else {
    res.status(406).send("Not Acceptable");
  }
});

app.get("/head", (req, res) => {
  res.send(req.headers.host);
});

app.get("/conn", (req, res) => {
  res.send(req.get("Connection"));
});

app.post("/is", (req, res) => {
  if (req.is("application/json")) {
    res.send("Yes");
  } else if (req.is("text/html")) {
    res.send("No");
  } else {
    res.status(400).send("Unsupported Media Type");
  }
});

// // Home Page Route
// app.get("/", (req, res) => {
//   res.send("<h1>Welcome to Home Page</h1>");
// });

// // About Page Route
// app.get("/about", (req, res) => {
//   res.send("<h1>Welcome to About Page</h1>");
// });

// // Users Page Route
// app.get("/users", (req, res) => {
//   res.send("<h1>Welcome to Users Page</h1>");
// });

// // Users Page Route
// app.get("/users/:userid/book/:bookids", (req, res) => {
//   res.send(req.params.userid + " " + req.params.bookids);
// });

// // Users Page Route
// app.get("/users/:userid-:bookids", (req, res) => {
//   res.send(req.params);
// });

// // About Page Route
// app.get("/random.text", (req, res) => {
//   res.send("<h1>Welcome to Random Text Page</h1>");
// });

// //Search Page Route
// app.get("/search", (req, res) => {
//   const name = req.query.name || "Guest";
//   const age = req.query.age || "Unknown";
//   res.send(`<h1>Welcome ${name} from ${age}</h1>`);
// });

// -----------------------------
// JSON Response Object
// app.get("/", (req, res) => {
//   res.send({
//     name: "John Doe",
//     age: 30,
//     city: "New York",
//   });
// });

// // JSON Response Array
// app.get("/", (req, res) => {
//   res.json(["apple", "banana", "cherry"]);
// });

// JSON Response Array of Objects
// app.get("/", (req, res) => {
//   const users = [
//     {
//       name: "John Doe",
//       age: 30,
//       city: "New York",
//     },
//     {
//       name: "Jane Smith",
//       age: 25,
//       city: "Los Angeles",
//     },
//     {
//       name: "Mike Johnson",
//       age: 35,
//       city: "Chicago",
//     },
//   ];
//   res.jsonp(users);
// });

// User Page Route

// Redirect from user to another page

// ========================
// app.get("/user", (req, res) => {
//   res.render("user");
// });

// app.get("/about", (req, res) => {
//   res.redirect("..");
// });

// // Redirect from /abc to /user
// app.get("/abc", (req, res) => {
//   res.redirect("/user");
// });

// // Download Route
// app.get("/download", (req, res) => {
//   res.download("./files/18.pdf", "abc.pdf");
// });

// // Send file Route
// app.get("/down", (req, res) => {
//   res.sendFile(__dirname + "/files/18.pdf");
// });

// // End Route
// app.get("/end", (req, res) => {
//   res.end("This is the end of the response");
//   res.end();
// });

// // status code Route
// app.get("/status", (req, res) => {
//   res.status(404).send("Page Not Found");
// });

// // status code Route
// app.get("/statu", (req, res) => {
//   res.sendStatus(200);
// });

// // HeaderSent Route
// app.get("/check", (req, res) => {
//   console.log(res.headersSent);
//   res.send("Hello");
//   console.log(res.headersSent);
// });

// app.get("/custom", (req, res) => {
//   res.set("Content-Type", "text/html");
//   res.send("<h1>This is a custom header</h1>");
// });

//// =================== Request Properties ===========
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
