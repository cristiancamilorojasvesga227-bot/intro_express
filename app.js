const express = require("express");
require("dotenv/config");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
  res.send("Hola ficha 3407184, estamos aprendiendo Express en el SENA");
});

app.get('/productos', (req, res) => {
  const orden = req.query.orden || 'sin orden';
  const pagina = req.query.pagina || 1;

  res.send(`<h1>Listado de productos en order ${orden}</h1>
    <ol>
      <li>Televisor</li>
      <li>Celular</li>
      <li>Impresora</li>
    </ol>
    <p>Pagina ${pagina}</p>`);
});

app.get('/saludo/:nombre', (req, res) => {
  const { nombre } = req.params;

  if (!nombre || nombre.length < 3) {
    return res.status(400).send('Error: El nombre debe tener al menos 3 letras');
  }

  res.send(`Hola, ${nombre}, bienvenido`);
});

app.get('/productos/:nombre', (req, res) => {
  const { nombre } = req.params;
  const { categoria = 'general', precio = '1000', cantidad = '10' } = req.query;

  const producto = {
    id: 1,
    nombre,
    cantidad_en_stock: Number(cantidad),
    precio_unitario: Number(precio),
    categoria,
  };

  res.json(producto);
});

app.get('/aprendices', (req, res) => {
  res.json({ nombre: 'Juan', ficha: '3407184', programa: 'Tecnologia ADSO' });
});

app.get('/comando', (req, res) => {
  const datosPersonals = {
    nombre: 'Cristian',
    apellido: 'Rojas',
    telefono: '3132548709'
  };

  const datosPrograma = {
    nombre: 'Análisis y Desarrollo de Software',
    tipo_programa: 'ADSO',
    ficha: '3407184'
  };

  res.json({
    personals: datosPersonals,
    programa: datosPrograma
  });
});

app.listen(port, function () {
  console.log(`Servidor funcionando ${port}`);
});
