const mysql=require("mysql2")
const { userInfo } = require("os")

const db = mysql.createConnection({
    host: "",
    user: "",
    password: "",
    database: "",
    port: ""
});

db.connect(err=>{
    if (err) throw err;
    console.log("conectado ao banco de dados")
});
module.exports=db;