const express = require("express");
const app = express();
const PORT = 8080;
const { engine } = require("express-handlebars");
const path = require("path");
const ProductManager = require("./managers/ProductManager");

//------------------Middlewares--------------------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//handlebars
app.engine(
  "hbs",
  engine({
    extname : ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: path.join(__dirname, "views/partials"),
  })
)
app.set("view engine", "hbs")
app.set("views", path.join(__dirname, "views"))
//------------------Middlewares--------------------------

//------------------Router-------------------------------
// Importar routers
const apiRouter = require("./routes/index.router");
app.use("/api", apiRouter);
//statics
app.use("/public", express.static(path.join(__dirname, "../public")))
app.use("/css", express.static(path.join(__dirname, "../public/css")))

// Instanciar ProductManager
const productManager = new ProductManager();

//------------------Router-------------------------------

//------------------Primer Render------------------------
app.get("/", (req, res) => {
  try {
    res.status(200);
    return res.render("pages/home", {});
  } catch (error) {
    res.status(500).json({ error: "Error al cargar la pagina" });
  }
});
//------------------Primer Render------------------------
//------------------Socket.io----------------------------

//------------------Socket.io----------------------------
// Rutas para obtener productos por categoría usando ProductManager
app.get("/api/deportivos", async (req, res) => {
  try {
    const allProducts = await productManager.getProducts();
    const deportivos = allProducts.filter((p) => p.categoria === "deportivo");
    res.status(200).json(deportivos);
  } catch (error) {
    console.error("Error al cargar deportivos:", error);
    res.status(500).json({ error: "Error al cargar la base de datos" });
  }
});

app.get("/api/suv", async (req, res) => {
  try {
    const allProducts = await productManager.getProducts();
    const suvs = allProducts.filter((p) => p.categoria === "suv");
    res.status(200).json(suvs);
  } catch (error) {
    console.error("Error al cargar SUVs:", error);
    res.status(500).json({ error: "Error al cargar la base de datos" });
  }
});

// Filtrados por id
app.get("/api/deportivos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validar que el ID sea un número válido
    const productId = parseInt(id);
    if (isNaN(productId)) {
      return res.status(400).json({ error: "El ID debe ser un número válido" });
    }
    
    const allProducts = await productManager.getProducts();
    const deportivo = allProducts.find(
      (p) => p.id === productId && p.categoria === "deportivo"
    );

    if (deportivo) {
      res.status(200).json(deportivo);
    } else {
      res.status(404).json({ error: "El deportivo no se encontró" });
    }
  } catch (error) {
    console.error("Error al obtener el deportivo:", error);
    res.status(500).json({ error: "Error al obtener el deportivo" });
  }
});

app.get("/api/suv/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validar que el ID sea un número válido
    const productId = parseInt(id);
    if (isNaN(productId)) {
      return res.status(400).json({ error: "El ID debe ser un número válido" });
    }
    
    const allProducts = await productManager.getProducts();
    const suv = allProducts.find(
      (p) => p.id === productId && p.categoria === "suv"
    );
    if (suv) {
      res.status(200).json(suv);
    } else {
      res.status(404).json({ error: "El SUV o camioneta familiar no se encontró" });
    }
  } catch (error) {
    console.error("Error al obtener el suv:", error);
    res.status(500).json({ error: "Error al obtener el suv" });
  }
});
// Ejecución del servidor (solo si se ejecuta directamente)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
  });
}

module.exports = app;