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
app.set("views engine", "ejs");


// 4 Routing codelari
app.get("/hello", function(req, res){
    res.end(`<h1>HELLOO WORLD</h1>`);
});
app.get("/gift", function(req, res){
    res.end(`<h1>siz sovgalar bolimidasiz</h1>`);
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
    console.log(`THE server is running successfully on port: ${PORT}`);
});





