const Sequelize = require('sequelize');
const database = require('../config/db');

const CvTipos = database.define(
    'CvTipo', {
        id: {
            type: Sequelize.INTEGER(11),
            autoIncrement:true,
            allowNull:false,
            primaryKey:true
        },
        tipo: {
            type:Sequelize.STRING(45),
            allowNull:true
        },
        cor:{
            type:Sequelize.STRING(45),
            allowNull:true
        },
        idFamilia:{ //  Chave Estrangeira!
            type:Sequelize.STRING(45),
            allowNull:false
        }
    },{timestamps:false}
);
// relacao de um (CvFamilia) para Muitos (CvTipos)
CvFamilia.hasMany(CvTipos,{
    foreignKey:'idFamilia',
    as:'tipos'
});

CvTipos.belongsTo(CvFamilia,{
    foreignKey:'idFamilia',
    as:'familiaPai'
});