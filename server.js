const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://anvarbeksobirov2006_db_user:AvdAsjzZUDxmSjRE@bek.ulnyzrk.mongodb.net/REJA"

mongodb.connect(connectionString, 
    {
    useNewUrlParser: true, 
    useUnifiedTopology: true,
}, 
    (err, client) => {
        if(err)  console.log("ERROR on connection Mongodb", err);
        else {
            console.log("Mongodb connection successed")
            module.exports = client;
            const app = require("./app")
            const server = http.createServer(app);
            let PORT = 4000;
            server.listen(PORT, function () {
            console.log(
                `THE server is running successfully on port: ${PORT}, http://localhost:${PORT}`
            );
        });
     }
  }
);  
