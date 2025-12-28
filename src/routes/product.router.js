const express = require("express");
const router = express.Router();
const ProductManager = require("../managers/ProductManager");

const productManager = new ProductManager();

// GET /api/products/ - Listar todos los productos
router.get("/", async (req, res) => {
  try {
    const { limit, page, sort } = req.query;
    
    const options = {
      limit: limit ? parseInt(limit) : 10,
      page: page ? parseInt(page) : 1,
      sort: sort || undefined,
      query: {}
    };

    // Parsear query params - Express parsea query[category] como string literal
    if (req.query.query && typeof req.query.query === 'object' && req.query.query.category) {
      options.query.category = req.query.query.category;
    } else if (req.query['query[category]']) {
      options.query.category = req.query['query[category]'];
    } else if (req.query.category) {
      options.query.category = req.query.category;
    }

    if (req.query.query && typeof req.query.query === 'object' && req.query.query.availability !== undefined) {
      options.query.availability = req.query.query.availability;
    } else if (req.query['query[availability]'] !== undefined) {
      options.query.availability = req.query['query[availability]'];
    } else if (req.query.availability !== undefined) {
      options.query.availability = req.query.availability;
    }

    const result = await productManager.getProducts(options);
    res.status(200).json(result);
  } catch (error) {
    console.error("Error al obtener los productos:", error);
    res.status(500).json({ status: 'error', error: "Error al obtener los productos" });
  }
});

// GET /api/products/realtimeproducts - Vista de productos en tiempo real
// IMPORTANTE: Esta ruta debe ir ANTES de /:pid para evitar conflictos
router.get("/realtimeproducts", (req, res) => {
  return res.render("../views/pages/realTimeProducts", {});
});

// GET /api/products/:pid - Obtener producto por ID
router.get("/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    
    const product = await productManager.getProductById(pid);
    
    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({ error: "Producto no encontrado" });
    }
  } catch (error) {
    console.error("Error al obtener el producto:", error);
    res.status(500).json({ error: "Error al obtener el producto" });
  }
});

// POST /api/products - Crear nuevo producto
router.post("/", async (req, res) => {
  try {
    const { marca, modelo, año, precio, categoria } = req.body;
    
    // Validar campos requeridos
    if (!marca || !modelo || !año || !precio || !categoria) {
      return res.status(400).json({ 
        error: "Faltan campos requeridos: marca, modelo, año, precio y categoria son obligatorios" 
      });
    }
    
    // Validar tipos de datos
    if (typeof marca !== "string" || typeof modelo !== "string" || typeof categoria !== "string") {
      return res.status(400).json({ error: "marca, modelo y categoria deben ser strings" });
    }
    
    const añoNum = parseInt(año);
    const precioNum = parseFloat(precio);
    
    if (isNaN(añoNum) || isNaN(precioNum)) {
      return res.status(400).json({ error: "año debe ser un número entero y precio un número" });
    }
    
    if (precioNum <= 0) {
      return res.status(400).json({ error: "El precio debe ser mayor a 0" });
    }
    
    // Validar categoría
    const categoriasValidas = ["deportivo", "suv"];
    if (!categoriasValidas.includes(categoria.toLowerCase())) {
      return res.status(400).json({ error: `La categoría debe ser una de: ${categoriasValidas.join(", ")}` });
    }
    
    const productData = {
      marca,
      modelo,
      año: añoNum,
      precio: precioNum,
      categoria: categoria.toLowerCase()
    };
    
    const newProduct = await productManager.addProduct(productData);
    
    if (newProduct) {
      res.status(201).json({ creado: true, product: newProduct });
    } else {
      res.status(500).json({ error: "Error al crear el producto" });
    }
  } catch (error) {
    console.error("Error al crear el producto:", error);
    res.status(500).json({ error: `Error al crear el producto: ${error.message}` });
  }
});

// PUT /api/products/:pid - Actualizar producto
router.put("/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const updateData = req.body;
    
    // Validar categoría si se proporciona
    if (updateData.categoria) {
      const categoriasValidas = ["deportivo", "suv"];
      if (!categoriasValidas.includes(updateData.categoria.toLowerCase())) {
        return res.status(400).json({ error: `La categoría debe ser una de: ${categoriasValidas.join(", ")}` });
      }
      updateData.categoria = updateData.categoria.toLowerCase();
    }
    
    // Validar precio si se proporciona
    if (updateData.precio !== undefined) {
      const precioNum = parseFloat(updateData.precio);
      if (isNaN(precioNum) || precioNum <= 0) {
        return res.status(400).json({ error: "El precio debe ser un número mayor a 0" });
      }
      updateData.precio = precioNum;
    }
    
    // Validar año si se proporciona
    if (updateData.año !== undefined) {
      const añoNum = parseInt(updateData.año);
      if (isNaN(añoNum)) {
        return res.status(400).json({ error: "El año debe ser un número entero" });
      }
      updateData.año = añoNum;
    }
    
    const updatedProduct = await productManager.updateProduct(pid, updateData);
    
    if (updatedProduct) {
      res.status(200).json({ actualizado: true, product: updatedProduct });
    } else {
      res.status(404).json({ error: "Producto no encontrado" });
    }
  } catch (error) {
    console.error("Error al actualizar el producto:", error);
    res.status(500).json({ error: `Error al actualizar el producto: ${error.message}` });
  }
});

// DELETE /api/products/:pid - Eliminar producto
router.delete("/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    
    const deleted = await productManager.deleteProduct(pid);
    
    if (deleted) {
      res.status(200).json({ eliminado: true, mensaje: "Producto eliminado correctamente" });
    } else {
      res.status(404).json({ error: "Producto no encontrado" });
    }
  } catch (error) {
    console.error("Error al eliminar el producto:", error);
    res.status(500).json({ error: `Error al eliminar el producto: ${error.message}` });
  }
});

module.exports = router;

