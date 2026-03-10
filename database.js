require("dotenv").config()
const { Sequelize } = require("sequelize")

//agregar 
const sequelize = new Sequelize(process.env.DATABASE_URL_PRUEBA, {
    dialect: "postgres",
    logging: false,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
})

// Función asíncrona para probar la conexión
const probarConexion = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos establecida con éxito");
  } catch (error) {
    console.error("No se pudo conectar a la base de datos:", error);
  }
};
probarConexion();

module.exports = sequelize;
