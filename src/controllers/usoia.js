
const db = require("../db")


const listar = (req, res) => {
    const sql = "SELECT * FROM usoia"

    db.query(sql, (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }
        res.json(resultado)
    })
}


const cadastrar = (req, res) => {
    const {
        usuarioId,
        sistema,
        tipo,
        finalidade,
        tecnologia,
        nivelRisco,
        revisaoHumana
    } = req.body

    const sql = `INSERT INTO usoia
    (usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana)
    VALUES (?, ?, ?, ?, ?, ?, ?)`

    db.query(sql, [
        usuarioId,
        sistema,
        tipo,
        finalidade,
        tecnologia,
        nivelRisco,
        revisaoHumana
    ], (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }
        res.json({ mensagem: "Uso de IA cadastrado com sucesso!" })
    })
}


const atualizar = (req, res) => {
    const { id } = req.params

    const {
        usuarioId,
        sistema,
        tipo,
        finalidade,
        tecnologia,
        nivelRisco,
        revisaoHumana
    } = req.body

    const sql = `UPDATE usoia SET
    usuarioId = ?,
    sistema = ?,
    tipo = ?,
    finalidade = ?,
    tecnologia = ?,
    nivelRisco = ?,
    revisaoHumana = ?
    WHERE id = ?`

    db.query(sql, [
        usuarioId,
        sistema,
        tipo,
        finalidade,
        tecnologia,
        nivelRisco,
        revisaoHumana,
        id
    ], (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }
        res.json({ mensagem: "Uso de IA atualizado com sucesso!" })
    })
}


const excluir = (req, res) => {
    const { id } = req.params

    const sql = "DELETE FROM usoia WHERE id = ?"

    db.query(sql, [id], (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }
        res.json({ mensagem: "Uso de IA excluido com sucesso!" })
    })
}

module.exports = {
    listar,
    cadastrar,
    atualizar,
    excluir
}
