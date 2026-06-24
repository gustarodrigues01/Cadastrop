const express = require('express');
const pacienteController = require('../controllers/pacienteController.js');
const router = express.Router();

router.get('/', pacienteController.mostraPaginaInicial);

// router.get('/cadastrar', mainController.mostraPaginaCadastrar);
// router.post('/cadastrar', mainController.cadastrarExemplo);

// router.get('/alterarexemplo/:id', mainController.mostraPaginaAlterar);
// router.post('/alterarexemplo/', mainController.alterarExemplo);

// router.get('/excluirexemplo/:id', mainController.excluirExemplo);

module.exports = router;



