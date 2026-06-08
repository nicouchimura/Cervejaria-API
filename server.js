const database = require('./config/db');
const CvFamilia = require('./models/CvFamilia');
const CvCores = require('./models/CvCores');
const CvTipos = require('./models/CvTipos');

database
    .sync({alter:true})
    .then(()=>{
        console.log('Base de dados e tabelas criadas com sucesso!');
    })
    .catch((err)=>{
        console.error('Erro ao Sincronizar a Base de Dados!', err);
    });