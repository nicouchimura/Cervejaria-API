const Sequelize = require('sequelize');
const database = require('../config/db');

const CvCor = database.define(
    'CvCores',{
        id:{
            type: Sequelize.INTEGER(11),
            autoIncrement: true,
            allowNull:false,
            primaryKey:true
        },
        cor:{
            type:Sequelize.STRING(45),
            allowNull:true
        }
    },{timestamps:false}
);

module.exports(CvCor);
