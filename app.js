console.log("Web Serverni Boshlash");
const express = require("express");
const res = express("express/lib/response");
const app = express();


// MongaDBm chaqirish 
const db = require("./server").db();
const mongodb = require("mongodb");



// 1 Kirish codelar 
app.use(express.static("public")); // Middleware DP > public ochiqladi 
app.use(express.json()); // Middleware DP > Rest API xizmat
app.use(express.urlencoded({extended: true})); // Middleware DP > Traditional API hizmat



// 2 Session codelari
// 3 Views codelari
app.set("views", "views");
app.set("view engine", "ejs");


// 4 Routing codelari
//malumotni ozi bilan olib kelish uchun 

app.post("/create-item", (req, res) => {
    console.log("user entered / create-item");
    const new_reja = req.body.reja;
    db.collection("plans").insertOne({reja: new_reja }, (err, data) => {
        console.log(data.ops);
       res.json(data.ops[0]);
    });
});

app.post("/delete-item", (req, res) => {
    const id = req.body.id;
    db.collection("plans").deleteOne(
        {_id: new mongodb.ObjectId(id)},
        function (err, data) {
            res.json({state: "success"});
        }
    );
});

app.post("/edit-item", (req,res) => {
    const data = req.body;
    console.log(data);
    db.collection("plans").findOneAndUpdate(
    {_id: new mongodb.ObjectId(data.id)},
    {$set: {reja: data.new_input} }, 
    function(err, data) {
        res.json({state: "success"});
    }
  );
    
});

app.post("/delete-all", (req, res) => {
    if(req.body.delete_all) {
        db.collection("plans").deleteMany(function() {
            res.json({state: "hamma rejalarni ochirildi "})
        });
    }
});

app.get("/", function (req, res) {
    console.log("user entered /");
    db.collection("plans").find().toArray((err, data) => {
        if(err) {
            console.log(err);       
            res.end("somthing wnet wrong ");
        }
        else {
            res.render("reja", {items: data });
        }
    });
});


//get malumotni olish uchun ishlatamiz 
app.get("/author", function (req, res) {
    res.render("author", { user: { name: "Marcos", profession: "Heart" } });
});
 
module.exports = app;
