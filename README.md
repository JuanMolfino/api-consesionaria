# API de Concesionaria Fast Track

API RESTful para gestión de productos, carritos de compra y clientes.

## Instalación

```bash
npm install
```

## Iniciar el servidor

```bash
npm start
```

El servidor estará disponible en: `http://localhost:8080`

## Endpoints

### Productos

#### Listar todos los productos
```
GET /api/products
```

#### Obtener producto por ID
```
GET /api/products/:pid
```

Ejemplo:
```
GET /api/products/1
```

#### Crear nuevo producto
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

#### Actualizar producto
```
PUT /api/products/:pid
```

Body (JSON) - campos opcionales:
```json
{
  "precio": 300000
}
```

#### Eliminar producto
```
DELETE /api/products/:pid
```

### Productos por Categoría

#### Listar productos deportivos
```
GET /api/deportivos
```

#### Obtener deportivo por ID
```
GET /api/deportivos/:id
```

#### Listar productos SUV
```
GET /api/suv
```

#### Obtener SUV por ID
```
GET /api/suv/:id
```

### Carritos

#### Crear nuevo carrito
```
POST /api/carts
```

Respuesta:
```json
{
  "creado": true,
  "cart": {
    "id": 1,
    "products": []
  }
}
```

#### Obtener carrito por ID
```
GET /api/carts/:cid
```

#### Agregar producto al carrito
```
POST /api/carts/:cid/product/:pid
```

Ejemplo:
```
POST /api/carts/1/product/2
```

### Clientes

#### Listar clientes activos
```
GET /api/clientes
```

#### Obtener cliente por ID
```
GET /api/clientes/:id
```

#### Crear nuevo cliente
```
POST /api/clientes
```

Body (JSON):
```json
{
  "nombre": "Juan Pérez",
  "email": "juan.perez@gmail.com",
  "edad": 30,
  "genero": "Masculino"
}
```

Campos requeridos: `nombre`, `email`, `edad`, `genero`

#### Actualizar cliente
```
PUT /api/clientes/:id
```

#### Eliminar cliente (Soft Delete)
```
DELETE /api/clientes/:id
```

## Vistas

### Página de inicio
```
GET http://localhost:8080/
```

### Productos en tiempo real
```
GET http://localhost:8080/api/products/realtimeproducts
```

## Códigos de Estado

- `200 OK`: Operación exitosa
- `201 Created`: Recurso creado
- `400 Bad Request`: Datos inválidos
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error del servidor

## Ejemplos de Respuestas

### Producto
```json
{
  "id": 1,
  "marca": "Ferrari",
  "modelo": "488 Spider",
  "año": 2020,
  "precio": 250000,
  "categoria": "deportivo"
}
```

### Error
```json
{
  "error": "Producto no encontrado"
}
```
