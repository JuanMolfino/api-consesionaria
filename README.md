# API de Concesionaria Fast Track

API RESTful para gestión de productos y carritos de compra con MongoDB como sistema de persistencia.

## Características

- Persistencia con MongoDB y Mongoose
- Consultas profesionales con filtros, paginación y ordenamiento
- Gestión de carritos con referencias a productos (populate)
- Vistas con Handlebars para visualización de productos y carritos
- API RESTful completa

## Requisitos

- Node.js
- MongoDB (local o remoto)
- npm

## Instalación

```bash
npm install

## Iniciar el servidor

```bash
npm start
```

El servidor estará disponible en: `http://localhost:8080`

## Cargar productos de ejemplo

Para cargar productos de ejemplo en la base de datos:

```bash
node seed-products.js
```

## Endpoints de Productos

### Listar productos con paginación y filtros

```
GET /api/products
```

Query params opcionales:
- `limit`: Número de elementos por página (default: 10)
- `page`: Número de página (default: 1)
- `sort`: Ordenamiento por precio - `asc` o `desc`
- `category`: Filtrar por categoría - `deportivo` o `suv`
- `availability`: Filtrar por disponibilidad - `true` o `false`

Ejemplos:
```
GET /api/products
GET /api/products?limit=5&page=1
GET /api/products?category=deportivo
GET /api/products?category=suv&sort=asc
GET /api/products?limit=5&page=2&sort=desc&category=deportivo
```

Respuesta:
```json
{
  "status": "success",
  "payload": [
    {
      "_id": "...",
      "marca": "Ferrari",
      "modelo": "488 Spider",
      "año": 2020,
      "precio": 250000,
      "categoria": "deportivo",
      "disponibilidad": true,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ],
  "totalPages": 2,
  "prevPage": null,
  "nextPage": 2,
  "page": 1,
  "hasPrevPage": false,
  "hasNextPage": true,
  "prevLink": null,
  "nextLink": "/api/products?page=2"
}
```

### Obtener producto por ID

```
GET /api/products/:pid
```

Ejemplo:
```
GET /api/products/507f1f77bcf86cd799439011
```

### Crear nuevo producto

```
POST /api/products
```

Body (JSON):
```json
{
  "marca": "Ferrari",
  "modelo": "488 Spider",
  "año": 2020,
  "precio": 250000,
  "categoria": "deportivo"
}
```

Campos requeridos: `marca`, `modelo`, `año`, `precio`, `categoria`
Categorías válidas: `"deportivo"` o `"suv"`
Campo opcional: `disponibilidad` (default: `true`)

### Actualizar producto

```
PUT /api/products/:pid
```

Body (JSON) - campos opcionales:
```json
{
  "precio": 300000,
  "disponibilidad": false
}
```

### Eliminar producto

```
DELETE /api/products/:pid
```

## Endpoints de Carritos

### Crear nuevo carrito

```
POST /api/carts
```

Respuesta:
```json
{
  "creado": true,
  "cart": {
    "_id": "...",
    "products": [],
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### Obtener carrito por ID (con populate)

```
GET /api/carts/:cid
```

Retorna el carrito con los productos completos (no solo IDs).

Respuesta:
```json
{
  "_id": "...",
  "products": [
    {
      "product": {
        "_id": "...",
        "marca": "Ferrari",
        "modelo": "488 Spider",
        "precio": 250000
      },
      "quantity": 2
    }
  ]
}
```

### Agregar producto al carrito

```
POST /api/carts/:cid/product/:pid
```

Si el producto ya existe en el carrito, incrementa la cantidad. Si no existe, lo agrega con cantidad 1.

### Actualizar todos los productos del carrito

```
PUT /api/carts/:cid
```

Body (JSON):
```json
{
  "products": [
    {
      "product": "507f1f77bcf86cd799439011",
      "quantity": 3
    },
    {
      "product": "507f1f77bcf86cd799439012",
      "quantity": 1
    }
  ]
}
```

### Actualizar cantidad de un producto en el carrito

```
PUT /api/carts/:cid/products/:pid
```

Body (JSON):
```json
{
  "quantity": 5
}
```

### Eliminar producto del carrito

```
DELETE /api/carts/:cid/products/:pid
```

### Eliminar todos los productos del carrito

```
DELETE /api/carts/:cid
```

## Vistas

### Página de inicio

```
GET http://localhost:8080/
```

Muestra botones para filtrar por categoría o ver todos los productos.

### Lista de productos con paginación

```
GET http://localhost:8080/products
```

Query params opcionales:
- `limit`: Elementos por página
- `page`: Número de página
- `sort`: Ordenamiento (`asc` o `desc`)
- `category`: Filtrar por categoría (`deportivo` o `suv`)

Ejemplos:
```
GET /products
GET /products?category=deportivo
GET /products?category=suv&sort=asc
GET /products?limit=5&page=2
```

### Detalle de producto

```
GET http://localhost:8080/products/:pid
```

Muestra información completa del producto y botón para agregar al carrito.

### Vista de carrito

```
GET http://localhost:8080/carts/:cid
```

Muestra todos los productos del carrito con sus detalles completos.

### Productos en tiempo real

```
GET http://localhost:8080/api/products/realtimeproducts
```

Vista para agregar y eliminar productos en tiempo real con Socket.io.

## Modelos de Datos

### Product

```javascript
{
  marca: String (required),
  modelo: String (required),
  año: Number (required),
  precio: Number (required),
  categoria: String (enum: ["deportivo", "suv"], required),
  disponibilidad: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Cart

```javascript
{
  products: [{
    product: ObjectId (ref: Product, required),
    quantity: Number (required, default: 1)
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Códigos de Estado

- `200 OK`: Operación exitosa
- `201 Created`: Recurso creado
- `400 Bad Request`: Datos inválidos
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error del servidor

## Ejemplos de Uso

### Crear un producto

```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "marca": "Ferrari",
    "modelo": "488 Spider",
    "año": 2020,
    "precio": 250000,
    "categoria": "deportivo"
  }'
```

### Listar productos deportivos ordenados por precio ascendente

```bash
curl "http://localhost:8080/api/products?category=deportivo&sort=asc"
```

### Crear un carrito

```bash
curl -X POST http://localhost:8080/api/carts
```

### Agregar producto al carrito

```bash
curl -X POST http://localhost:8080/api/carts/CART_ID/product/PRODUCT_ID
```

## Tecnologías Utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- Handlebars
- Socket.io
- dotenv

## Notas

- Los IDs de productos y carritos son ObjectIds de MongoDB
- Los productos en el carrito se almacenan como referencias (ObjectId) y se populan al consultar
- La paginación por defecto muestra 10 productos por página
- Los filtros se pueden combinar (categoría + disponibilidad + ordenamiento)
