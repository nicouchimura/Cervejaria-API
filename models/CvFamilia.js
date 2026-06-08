const Sequelize = require('sequelize');
const database = require('../config/db');

const CvFamilia = database.define(
    'CvFamilias', {
        id:{
            type: Sequelize.INTEGER(11),
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
        },
        familia:{
            type:Sequelize.STRING(45)
        }
    },{timestamps:false}
);

module.exports = CvFamilia;