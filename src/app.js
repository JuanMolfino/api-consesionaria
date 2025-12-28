require("dotenv").config();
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

// GET /products - Vista de productos con paginación
app.get("/products", async (req, res) => {
  try {
    const { limit, page, sort, category } = req.query;
    
    const options = {
      limit: limit ? parseInt(limit) : 10,
      page: page ? parseInt(page) : 1,
      sort: sort || undefined,
      query: {}
    };

    // Parsear query params - soportar múltiples formatos
    if (category) {
      options.query.category = category;
    } else if (req.query.query && typeof req.query.query === 'object' && req.query.query.category) {
      options.query.category = req.query.query.category;
    } else if (req.query['query[category]']) {
      options.query.category = req.query['query[category]'];
    }

    if (req.query.availability !== undefined) {
      options.query.availability = req.query.availability;
    } else if (req.query.query && typeof req.query.query === 'object' && req.query.query.availability !== undefined) {
      options.query.availability = req.query.query.availability;
    } else if (req.query['query[availability]'] !== undefined) {
      options.query.availability = req.query['query[availability]'];
    }

    const result = await productManager.getProducts(options);
    
    // Corregir los links para que apunten a /products en lugar de /api/products
    if (result.prevLink) {
      result.prevLink = result.prevLink.replace('/api/products', '/products');
    }
    if (result.nextLink) {
      result.nextLink = result.nextLink.replace('/api/products', '/products');
    }
    
    res.render("pages/products", result);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).render("pages/products", { 
      status: 'error', 
      payload: [],
      error: "Error al cargar los productos" 
    });
  }
});

// GET /products/:pid - Vista de detalle de producto
app.get("/products/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await productManager.getProductById(pid);
    
    if (!product) {
      return res.status(404).render("pages/productDetail", { 
        error: "Producto no encontrado" 
      });
    }
    
    res.render("pages/productDetail", { product });
  } catch (error) {
    console.error("Error al obtener producto:", error);
    res.status(500).render("pages/productDetail", { 
      error: "Error al cargar el producto" 
    });
  }
});

// GET /carts/:cid - Vista de carrito específico
app.get("/carts/:cid", async (req, res) => {
  try {
    const { cid } = req.params;
    const CartManager = require("./managers/CartManager");
    const cartManager = new CartManager();
    
    const cart = await cartManager.getCartById(cid);
    
    if (!cart) {
      return res.status(404).render("pages/cart", { 
        error: "Carrito no encontrado",
        cart: null,
        products: []
      });
    }
    
    res.render("pages/cart", { 
      cart,
      products: cart.products || []
    });
  } catch (error) {
    console.error("Error al obtener carrito:", error);
    res.status(500).render("pages/cart", { 
      error: "Error al cargar el carrito",
      cart: null,
      products: []
    });
  }
});
//------------------Primer Render------------------------
//------------------Socket.io----------------------------

//------------------Socket.io----------------------------
// Ejecución del servidor (solo si se ejecuta directamente)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
  });
}

module.exports = app;