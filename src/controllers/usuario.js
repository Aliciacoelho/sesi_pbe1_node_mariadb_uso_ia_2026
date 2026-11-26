
const db = require("../db")

// Listar usuarios
const listar = (req, res) => {
    const sql = "SELECT * FROM usuario"

    db.query(sql, (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }
        res.json(resultado)
    })
}

// Cadastrar usuario
const cadastrar = (req, res) => {
    const { nome, email, senha } = req.body

    const sql = "INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)"

    db.query(sql, [nome, email, senha], (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }
        res.json({ mensagem: "Usuario cadastrado com sucesso!" })
    })
}

// Atualizar usuario
const atualizar = (req, res) => {
    const { id } = req.params
    const { nome, email, senha } = req.body

    const sql = "UPDATE usuario SET nome = ?, email = ?, senha = ? WHERE id = ?"

    db.query(sql, [nome, email, senha, id], (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }
        res.json({ mensagem: "Usuario atualizado com sucesso!" })
    })
}

// Excluir usuario
const excluir = (req, res) => {
    const { id } = req.params

    const sql = "DELETE FROM usuario WHERE id = ?"

    db.query(sql, [id], (erro, resultado) => {
        if (erro) {
            return res.status(500).json(erro)
        }
        res.json({ mensagem: "Usuario excluido com sucesso!" })
    })
}

module.exports = {
    listar,
    cadastrar,
    atualizar,
    excluir
}
