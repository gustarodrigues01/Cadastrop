const Consulta = require('../models/consultaModel');

const exibirFormulario = (req, res) => {
    res.render('agendarConsulta', { titulo: 'Agendar Consulta' });
};

const salvarConsulta = (req, res) => {
    const { nomePaciente, nomeMedico, dataConsulta, horaConsulta } = req.body;
    
    const novaConsulta = new Consulta(nomePaciente, nomeMedico, dataConsulta, horaConsulta);
    novaConsulta.salvar();

    res.redirect('/consultas');
};

const listarConsultas = (req, res) => {
    const lista = Consulta.listarTodas();
    res.render('listarConsultas', { titulo: 'Consultas Agendadas', consultas: lista });
};

const cancelarConsulta = (req, res) => {
    const { id } = req.params;
    Consulta.deletar(id);
    res.redirect('/consultas');
};

module.exports = {
    exibirFormulario,
    salvarConsulta,
    listarConsultas,
    cancelarConsulta
};