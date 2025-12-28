const app = require("./src/app");
const PORT = 8080;
const http = require("http");
const { Server } = require("socket.io");
const ProductManager = require("./src/managers/ProductManager");
const connectDB = require("./src/config/database");

// Crear instancia de ProductManager
const productManager = new ProductManager();

// Crear servidor HTTP (necesario para Socket.io)
const server = http.createServer(app);
const io = new Server(server);

// Configurar Socket.io
io.on("connection", (socket) => {
    console.log("Cliente conectado");

    socket.on("nuevoProducto", async (data) => {
        try {
            // Validar que todos los campos requeridos estén presentes
            if (!data.marca || !data.modelo || !data.año || !data.precio || !data.categoria) {
                socket.emit("error", { mensaje: "Todos los campos son requeridos" });
                return;
            }

            // Validar categoría
            const categoriasValidas = ["deportivo", "suv"];
            if (!categoriasValidas.includes(data.categoria.toLowerCase())) {
                socket.emit("error", { mensaje: "La categoría debe ser 'deportivo' o 'suv'" });
                return;
            }

            // Preparar datos del producto
            const productData = {
                marca: data.marca,
                modelo: data.modelo,
                año: parseInt(data.año),
                precio: parseFloat(data.precio),
                categoria: data.categoria.toLowerCase()
            };

            // Validar precio
            if (productData.precio <= 0) {
                socket.emit("error", { mensaje: "El precio debe ser mayor a 0" });
                return;
            }
            
            await productManager.addProduct(productData);
            const result = await productManager.getProducts({ limit: 100 });
            io.emit("productosActualizados", result.payload);
        } catch (error) {
            console.error("Error al agregar producto:", error);
            socket.emit("error", { mensaje: `Error al agregar el producto: ${error.message}` });
        }
    });

    socket.on("eliminarProducto", async (id) => {
        try {
            await productManager.deleteProduct(id);
            const result = await productManager.getProducts({ limit: 100 });
            io.emit("productosActualizados", result.payload);
        } catch (error) {
            console.error("Error al eliminar producto:", error);
            socket.emit("error", { mensaje: "Error al eliminar el producto" });
        }
    });
});

// Conectar MongoDB y luego iniciar el servidor
connectDB().then(() => {
server.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
  });
});

