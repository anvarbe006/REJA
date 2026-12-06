console.log("Web Serverni Boshlash");
const express = require("express");
const res = express("express/lib/response");
const app = express();


// MongaDBm qachirish 
const db = require("./server").db();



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


module.exports = app;




