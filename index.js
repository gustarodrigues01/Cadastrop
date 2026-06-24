const express = require('express');
const app = express();

const mainRoutes = require('./routes/mainRoutes'); 
const consultaRoutes = require('./routes/consultaRoutes');

require('dotenv').config();

app.set('views', './views');
app.set('view engine', 'ejs');
app.use(express.static('./public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const porta = Number(process.env.PORTA) || 3000;

app.use('/', mainRoutes);
app.use('/consultas', consultaRoutes);

app.use((req, res) => {
    res.status(404).render('erro404', { 
        titulo: 'Página Não Encontrada' 
    });
});

app.listen(porta, () => {
    console.log('Servidor rodando');
    console.log('Endereco: http://localhost:' + porta);
});