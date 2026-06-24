const express = require('express');
const router = express.Router();
const consultaController = require('../controllers/consultaController');

router.get('/novo', consultaController.exibirFormulario);
router.post('/salvar', consultaController.salvarConsulta);
router.get('/', consultaController.listarConsultas);
router.get('/cancelar/:id', consultaController.cancelarConsulta);

module.exports = router;