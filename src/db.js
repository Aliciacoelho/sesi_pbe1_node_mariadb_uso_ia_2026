
const mysql = require("mysql")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "usos_ia"
})

db.connect((erro) => {
    if (erro) {
        console.log("Erro ao conectar com o banco de dados:", erro)
    } else {
        console.log("Conectado ao banco de dados!")
    }
})

module.exports = db
