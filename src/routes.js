
const express = require("express")
const router = express.Router()

const usuario = require("./controllers/usuario")
const usoia = require("./controllers/usoia")

router.get("/usuario", usuario.listar)
router.post("/usuario", usuario.cadastrar)
router.put("/usuario/:id", usuario.atualizar)
router.delete("/usuario/:id", usuario.excluir)


router.get("/usoia", usoia.listar)
router.post("/usoia", usoia.cadastrar)
router.put("/usoia/:id", usoia.atualizar)
router.delete("/usoia/:id", usoia.excluir)


module.exports = router
