const { RAW } = require("sequelize/lib/query-types");
const sequelize = require("./database");
const Producto = require("./Producto");
const main = async () => {
  try {
    await sequelize.sync();
    console.log("Crear varios productos"); 
    //reemplace .create() x bulkCreate() para agregar varios
    await Producto.bulkCreate([
      { nombre: "Notebook", precio: 499990 },
      { nombre: "Impresora", precio: 198990 },
      { nombre: "DataShow", precio: 3500000 },
    ]);
    console.log("Leer Todos los Productos");
    const todosLosProductos = await Producto.findAll({ raw: true }); //true para solo traer los datos y mostrarlos en la tabla
    console.table(todosLosProductos,["nombre" , "precio"]);
    console.log("Buscar por id #2");
    const producto = await Producto.findByPk(2,{ raw: false }); 
    console.table([producto.toJSON()],["nombre" , "precio"]);//un pequeño arreglo para dejarlo en la tabla
    console.log("Actualizar el precio de los notebook");
    await Producto.update(
      { precio: 444000 },
      { where: { nombre: "Notebook" } },
    );
    console.log("Eliminar el producto #2 ");
    const eliminar = await Producto.destroy({ where: { id: 2 } });
    console.log((() => (eliminar === 0 ? "No exist" : "Eliminado correctamente"))());
  
  } catch (error) {
    console.log(error);
  }
};

main();
