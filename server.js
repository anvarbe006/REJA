console.log("Web Serverni Boshlash");
const express = require("express");
const app = express();
const http = require("http");


// 1 Kirish codelar 
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));


// 2 Session codelari



// 3 Views codelari
app.set("views", "views");
app.set("view engine", "ejs");


// 4 Routing codelari
//malumotni ozi bilan olib kelish uchun 
app.post("/create-item", (req, res) => {
    console.log(req.body);
    res.json({test: "success"})
});

app.get("/", function (req, res) {
    res.render("reja");
});

//get malumotni olish uchun ishlatamiz 
app.get("/author", function (req, res) {
    res.render("author", { user: { name: "Marcos", profession: "Heart" } });
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
    console.log(`THE server is running successfully on port: ${PORT}, http://localhost:${PORT}`
 );
});





