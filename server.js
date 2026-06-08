const express = require('express');
const app = express();
app.disable('x-powered-by');
const database = require('./config/db');

const CvFamilia = require('./models/CvFamilia');
const CvCores = require('./models/CvCores');
const CvTipos = require('./models/CvTipos');
const { urlencoded } = require('body-parser');

app.use(express.json());
app.use(urlencoded({extended:true}));
app.use(express.static('public'));

app.get('/api/cervejas',(req,res)=>{
    try{
        const listarCervejas = await CvTipos.findAll();
        res.json(listarCervejas);
    } catch(err){
        console.error("Erro ao Listar as Cervejas", err);
        res.status(500).json({err:"Erro no Servidor . . ."});
    }
});

database
    .sync({alter:true})
    .then(()=>{
        console.log('Base de dados e tabelas criadas com sucesso!');
    })
    .catch((err)=>{
        console.error('Erro ao Sincronizar a Base de Dados!', err);
    });