import express from "express";
const app = express();

app.listen(3000, () => {
  console.log("Successfully Connected on port 3000");
});

// // Send to id
// // app.get("/user/:userid/book/:bookid", (req, res) => {
// //   res.send("Book Id : " + req.params.bookid);
// // });
// app.get("/user/:userid-:bookid", (req, res) => {
//   res.send(req.params);
// });

// app.get("/gallery", (req, res) => {
//   res.send("<h1>Gallery Page</h1>");
// });

// app.get("/random.text", (req, res) => {
//   res.send("<h1>Random Page</h1>");
// });

// // Query Parameters
// app.get("/search", (req, res) => {
//   const name = req.query.name;
//   const age = req.query.age;
//   res.send(`Search Result for name : ${name} , Age : ${age}.`);
// });

// Send with Array
// app.get("/", (req, res) => {
//   res.send(["apple", "Orange", "Banana"],);
// });

// // Send with Object
// app.get("/", (req, res) => {
//   res.send({
//     name: "sushant",
//     age: 34,
//   });
// });

// // Json
// app.get("/", (req, res) => {
//   const user = [
//     { id: 1, name: "salman" },
//     { id: 2, name: "ram" },
//     { id: 3, name: "syam" },
//     { id: 4, name: "hamri" },
//   ];
//   res.json(user);
// });

// // Jsonp
// app.get("/", (req, res) => {
//   res.jsonp({ id: 1, name: "salman" });
// });

// // redirect
// app.get("/about", (req, res) => {
//     // user page Redirect
//     res.redirect("/user");
//     // Parmanent Redirect
//     res.redirect(301, "https://www.google.com/");
//   res.redirect("..");
// });

// // Render send Text
// app.get("/user", (req, res) => {
//   res.send("<h1>User Page</h1>");
// });

// // Render pages
// app.get("/user", (req, res) => {
//   res.render("user");
// });

// // Download
// app.get("/download", (req, res) => {
//   res.download("./files/18.pdf", "documment.pdf");
// });

// // SendFile
// app.get("/sendf", (req, res) => {
//   res.sendFile(__dirname + "/files/18.pdf");
// });

// // End
// app.get("/end", (req, res) => {
//   res.write("This is Testing");
//   res.end();
// });

// // Send Status Code
// app.get("/error", (req, res) => {
//   res.sendStatus(404);
// });

// // Send Status
// app.get("/err", (req, res) => {
//   res.status(200).send("Status Code : 200");
// });

// // Header Check
// app.get("/check", (req, res) => {
//   console.log(res.headersSent);
//   res.send("hello");
//   console.log(res.headersSent);
// });

// // // Header Set or Get
// // app.get("/ck", (req, res) => {
// //   res.set("custom-header", "Hello12");
// //   console.log(res.get("custom-header"));
// //   res.send("Header Set");
// // });

// // Request body
// app.post("/about", (req, res) => {
//   res.send(req.body);
// });

// // Request body
// app.get("/host", (req, res) => {
//   res.send(req.hostname);
// });

// // Request ip
// app.get("/ip", (req, res) => {
//   res.send(req.ip);
// });

// // Request ips
// app.get("/ips", (req, res) => {
//   res.send(req.ips);
// });

// // Request Method
// app.get("/method", (req, res) => {
//   res.send(req.method);
// });

// // Request Original URL
// app.get("/org", (req, res) => {
//   res.send(req.originalUrl);
// });

// // Request Path
// app.get("/path", (req, res) => {
//   res.send(req.path);
// });

// // Request protocol
// app.get("/protocol", (req, res) => {
//   res.send(req.protocol);
// });

// // Request secure
// app.get("/secure", (req, res) => {
//   res.send(req.secure);
// });

// // Request route
// app.get("/route", (req, res) => {
//   res.send(req.route);
// });

// app.get("/route/:userid", (req, res) => {
//   res.send(req.route);
// });

// // Request Method Accepts Kaun si device se
// app.get("/supp", (req, res) => {
//   if (req.accepts("html")) {
//     res.send("<h1>Hello HTML");
//   } else if (req.accepts("json")) {
//     res.send({ message: "Hello JSON" });
//   } else if (req.accepts("xml")) {
//     res.send("<message>Hello XML </message");
//   } else {
//     res.send("Content type not Supported.");
//   }
// });

// Method Accept
app.get("/supp", (req, res) => {
  // res.send(req.headers.host);
  // res.send(req.get("host"));
  res.send(req.get("Accept"));
});

// Method IS
app.post("/is", (req, res) => {
  if (req.is("application/json")) {
    res.send("Valid JSON Data");
  } else if (req.is("text/html")) {
    res.send("HTML Data");
  } else {
    res.status(400).send("Unsupported Content-Type");
  }
});
