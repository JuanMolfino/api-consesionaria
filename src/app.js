const express = require("express");
const app = express();
const PORT = 8080;
const { engine } = require("express-handlebars");
const path = require("path")
// Middlewares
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
// Importar routers
const apiRouter = require("./routes/index.router");
app.use("/api", apiRouter);
//statics
app.use("/public", express.static(path.join(__dirname, "../public")))
app.use("/css", express.static(path.join(__dirname, "../public/css")))
app.get("/", (req, res) => {
  try{
  res.status(200)
  return res.render("pages/home", {});
}catch (error) {
    res.status(500).json({ error: "Error al cargar la pagina" });
  }
});
const db_deportivos = [
  { id: 1, marca: "Ferrari", modelo: "488 Spider", año: 2020, precio: 250000 },
  { id: 2, marca: "Lamborghini", modelo: "Huracan EVO", año: 2021, precio: 300000 },
  { id: 3, marca: "Porsche", modelo: "911 Turbo S", año: 2019, precio: 150000 }
];

const db_suv = [
  { id: 1, marca: "Range Rover", modelo: "Velar", año: 2020, precio: 90000 },
  { id: 2, marca: "Jeep", modelo: "Grand Cherokee", año: 2021, precio: 75000 },
  { id: 3, marca: "Toyota", modelo: "Land Cruiser", año: 2019, precio: 85000 }
];

app.get("/api/deportivos", (req, res) => {
  try {
    res.status(200).json(db_deportivos);
  } catch (error) {
    res.status(500).json({ error: "Error al cargar la base de datos" });
  }
});

app.get("/api/suv", (req, res) => {
  try {
    res.status(200).json(db_suv);
  } catch (error) {
    res.status(500).json({ error: "Error al cargar la base de datos" });
  }
});

//filtrados por id
app.get("/api/deportivos/:id", (req, res) => {
  try {
    const { id } = req.params;
    const deportivo = db_deportivos.find((d) => d.id === parseInt(id));

    if (deportivo) {
      res.status(200).json(deportivo);
    } else {
      res.status(404).json({ error: "el deportivo no se encontro" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el deportivo" });
  }
});

app.get("/api/suv/:id", (req, res) => {
  try {
    const { id } = req.params;
    const suv = db_suv.find((s) => s.id === parseInt(id));
    if (suv) {
      res.status(200).json(suv);
    } else {
      res.status(404).json({ error: "el suv o camioneta familiar no se encontro" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el suv" });
  }
});
//ejecucion del servidor
app.listen(PORT, () => {
  console.log(`Example app listening on port http://localhost:${PORT}`);
});
module.exports = app;