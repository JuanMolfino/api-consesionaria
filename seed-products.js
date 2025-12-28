require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./src/models/Product");
const connectDB = require("./src/config/database");

const products = [
  {
    marca: "Ferrari",
    modelo: "488 Spider",
    año: 2020,
    precio: 250000,
    categoria: "deportivo",
    disponibilidad: true
  },
  {
    marca: "Lamborghini",
    modelo: "Huracan EVO",
    año: 2021,
    precio: 300000,
    categoria: "deportivo",
    disponibilidad: true
  },
  {
    marca: "Porsche",
    modelo: "911 Turbo S",
    año: 2019,
    precio: 150000,
    categoria: "deportivo",
    disponibilidad: true
  },
  {
    marca: "Range Rover",
    modelo: "Velar",
    año: 2020,
    precio: 90000,
    categoria: "suv",
    disponibilidad: true
  },
  {
    marca: "Jeep",
    modelo: "Grand Cherokee",
    año: 2021,
    precio: 75000,
    categoria: "suv",
    disponibilidad: true
  },
  {
    marca: "Toyota",
    modelo: "Land Cruiser",
    año: 2019,
    precio: 85000,
    categoria: "suv",
    disponibilidad: true
  },
  {
    marca: "McLaren",
    modelo: "720S",
    año: 2022,
    precio: 350000,
    categoria: "deportivo",
    disponibilidad: true
  },
  {
    marca: "Aston Martin",
    modelo: "DB11",
    año: 2021,
    precio: 280000,
    categoria: "deportivo",
    disponibilidad: true
  },
  {
    marca: "BMW",
    modelo: "X5",
    año: 2022,
    precio: 80000,
    categoria: "suv",
    disponibilidad: true
  },
  {
    marca: "Mercedes-Benz",
    modelo: "GLE",
    año: 2021,
    precio: 85000,
    categoria: "suv",
    disponibilidad: true
  },
  {
    marca: "Audi",
    modelo: "R8",
    año: 2020,
    precio: 200000,
    categoria: "deportivo",
    disponibilidad: true
  },
  {
    marca: "Tesla",
    modelo: "Model X",
    año: 2022,
    precio: 120000,
    categoria: "suv",
    disponibilidad: true
  }
];

async function seedProducts() {
  try {
    console.log("🔌 Conectando a MongoDB...");
    await connectDB();
    console.log("✅ Conectado a MongoDB\n");

    console.log("🧹 Limpiando productos existentes...");
    await Product.deleteMany({});
    console.log("✅ Productos eliminados\n");

    console.log("📦 Insertando productos...");
    const insertedProducts = await Product.insertMany(products);
    console.log(`✅ ${insertedProducts.length} productos insertados exitosamente\n`);

    console.log("📊 Resumen:");
    console.log(`   - Deportivos: ${insertedProducts.filter(p => p.categoria === 'deportivo').length}`);
    console.log(`   - SUVs: ${insertedProducts.filter(p => p.categoria === 'suv').length}`);
    console.log(`   - Total: ${insertedProducts.length}\n`);

    console.log("✅ Productos cargados exitosamente en la base de datos");
    
    await mongoose.connection.close();
    console.log("🔌 Desconectado de MongoDB");
    process.exit(0);

  } catch (error) {
    console.error("❌ Error al cargar productos:", error.message);
    console.error(error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

seedProducts();

