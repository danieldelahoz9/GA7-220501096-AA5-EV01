const express = require("express");
const mongoose = require("mongoose");
const dbconnect = require("./config");
const ModelUser = require("./model");

const app = express();
const router = express.Router();

app.use(express.json());

// Ignorar favicon
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Create
router.post('/', async (req, res) => {
  const respuesta = await ModelUser.create(req.body);
  res.json(respuesta);
});

// Consultar todos
router.get('/', async (req, res) => {
  const respuesta = await ModelUser.find({});
  res.json(respuesta);
});

// Consultar por id
router.get('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID no válido' });
  }

  const respuesta = await ModelUser.findById(id);

  if (!respuesta) {
    return res.status(404).json({ error: 'No encontrado' });
  }

  res.json(respuesta);
});

// Actualizar
router.put('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID no válido' });
  }

  const respuesta = await ModelUser.findByIdAndUpdate(
    id,
    req.body,
    { new: true }
  );

  res.json(respuesta);
});

//Eliminar
// Eliminar
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID no válido' });
  }

  const respuesta = await ModelUser.findByIdAndDelete(id);

  if (!respuesta) {
    return res.status(404).json({ error: 'No encontrado' });
  }

  res.json({
    mensaje: "Usuario eliminado correctamente",
    data: respuesta
  });
});



app.use('/', router);


app.listen(3005, () => {
  console.log("El servidor está en el puerto 3005");
});

dbconnect();
