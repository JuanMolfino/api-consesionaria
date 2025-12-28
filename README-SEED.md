# Cargar Productos en la Base de Datos

## Método 1: Script de Seed (Recomendado)

Ejecuta el script que carga productos de ejemplo:

```bash
node seed-products.js
```

Este script:
- Conecta a MongoDB
- Elimina todos los productos existentes
- Inserta 12 productos de ejemplo (6 deportivos y 6 SUVs)

## Método 2: Usando la API REST

### Crear un producto individual:

```bash
POST http://localhost:8080/api/products
Content-Type: application/json

{
  "marca": "Ferrari",
  "modelo": "488 Spider",
  "año": 2020,
  "precio": 250000,
  "categoria": "deportivo"
}
```

### Ejemplo con curl:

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

## Método 3: Desde el navegador (Vista RealTime)

1. Inicia el servidor: `npm start`
2. Ve a: `http://localhost:8080/api/products/realtimeproducts`
3. Usa el formulario para agregar productos

## Método 4: Modificar el script seed-products.js

Puedes editar `server/seed-products.js` y agregar más productos al array `products`, luego ejecuta:

```bash
node seed-products.js
```

## Notas

- El campo `disponibilidad` es opcional (por defecto: `true`)
- Las categorías válidas son: `"deportivo"` o `"suv"`
- El precio debe ser un número mayor a 0
- El año debe ser un número entero

