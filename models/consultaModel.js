const consultas = [];
let idAtual = 1;

class Consulta {
    constructor(nomePaciente, nomeMedico, dataConsulta, horaConsulta) {
        this.id = idAtual++;
        this.nomePaciente = nomePaciente;
        this.nomeMedico = nomeMedico;
        this.dataConsulta = dataConsulta;
        this.horaConsulta = horaConsulta;
    }

    salvar() {
        consultas.push(this);
    }

    static listarTodas() {
        return consultas;
    }

    static deletar(id) {
        const index = consultas.findIndex(c => c.id === parseInt(id));
        if (index !== -1) {
            consultas.splice(index, 1);
        }
    }
}

module.exports = Consulta;