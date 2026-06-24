const Exemplo = require('../models/mainModel.js')

const mostraPaginaInicial = (req, res) => {

    console.log('pacienteController.js','mostraPaginaInicial()')
}


    // Busca os dados no banco
    // Exemplo.readAllExemplos().then(
    //     (dadosdb) => {

    //         dados = {
    //             mensagem:'rota raiz', 
    //             titulo:'pagina principal',

    //             // É possível enviar dados diretamente para testes da view sem precisar consultar o banco
    //             exemplos: dadosdb
    //         }
            
    //         res.render('main', { dados})
    //     }
    // )

//     res.render('main', { dados})
// }
res.render('main', { dados})


const mostraPaginaCadastrar = (req, res) => {

    console.log('mainController.js','mostraPaginaCadastrar()')

    dados = {
        mensagem:'rota cadastrar', 
        titulo:'Cadastrar exemplo',
    }

    res.render('cadastrar', { dados:dados})

}

// chamado a partir da rota GET /cadastrar
const  mostraPaginaAlterar = (req, res) => {

    console.log('mainController.js','mostraPaginaAlterar()')

    const id = req.params.id;

    let dados

    dados = {
                mensagem:'rota cadastrar', 
                titulo:'Cadastrar exemplo',
    }

    Exemplo.readExemplo(id).then(
        (dadosdb) => {
            dados.exemplo = dadosdb[0]
            res.render('cadastrar', {dados})
        }
    )
     
}


// chamado a partir da rota POST /cadastrar
const  cadastrarExemplo = (req, res) => {
    
    console.log('mainController.js','cadastrarExemplo()')
    const dados = req.body;
    console.log('Dados no body: ',dados)

    Exemplo.createExemplo(dados)

    return res.redirect('/')

}


const  alterarExemplo = (req, res) => {

    console.log('mainController.js','alterarExemplo()')
    const dados = req.body;

    Exemplo.updateExemplo(dados.id_exemplo,dados)

    return res.redirect('/')

}

const  excluirExemplo = (req, res) => {

    console.log('mainController.js','alterarExemplo()')
    const id = req.params.id;

    Exemplo.deleteExemplo(id)
    
    return res.send('dados excluidos com sucesso')

}

module.exports =  {
    mostraPaginaInicial,
    mostraPaginaCadastrar,
    mostraPaginaAlterar,
    cadastrarExemplo,
    alterarExemplo,
    excluirExemplo,
};