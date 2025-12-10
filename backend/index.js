const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const cors = require('cors');
const Food = require('./Food');

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch(err => console.log("MongoDB Error:", err.message));

// ======================= ROUTES =======================

// READ - Get all foods
app.get('/read', async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE - Insert new food
app.post('/insert', async (req, res) => {
  const food = new Food({
    foodname: req.body.foodname,
    days: req.body.days
  });

  try {
    const newFood = await food.save();
    res.status(201).json(newFood);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE - Update food
app.put('/update', async (req, res) => {
  const { id, newfoodname } = req.body;

  try {
    const food = await Food.findById(id);
    if (!food) return res.status(404).json({ message: "Food not found" });

    food.foodname = newfoodname;

    const updated = await food.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE
app.delete('/delete/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food not found" });

    await food.deleteOne();
    res.json({ message: "Food deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Server
app.listen(3001, () => {
  console.log("Server running on port 3001");
});
