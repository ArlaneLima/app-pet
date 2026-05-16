const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'API do Diário Pet funcionando.' }));

app.use('/api/entries', require('./routes/diaryRoutes'));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pet_diary')
  .then(() =>
    app.listen(process.env.PORT || 3000, () =>
      console.log(`Servidor rodando`)
    )
  );

  const PetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  species: { type: String, required: true },
  breed: String,
  age: Number
});

const Pet = mongoose.model('Pet', PetSchema);

// Listar todos os pets
app.get('/api/pets', async (req, res) => {
  const pets = await Pet.find();
  res.json(pets);
});

// Criar um novo pet
app.post('/api/pets', async (req, res) => {
  const pet = new Pet(req.body);
  await pet.save();
  res.json(pet);
});

// Editar um pet
app.put('/api/pets/:id', async (req, res) => {
  const pet = await Pet.findByIdAndUpdate(req.id, req.body, { new: true });
  res.json(pet);
});

// Deletar um pet
app.delete('/api/pets/:id', async (req, res) => {
  await Pet.findByIdAndDelete(req.id);
  res.json({ message: 'Pet removido' });
});