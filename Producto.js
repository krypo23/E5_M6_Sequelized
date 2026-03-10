const {DataTypes} = require("sequelize")
const sequelize = require("./database")

//le di nombre producto_2 proque conecte 
const Producto = sequelize.define("Producto", {
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    precio: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
})


module.exports = Producto;
