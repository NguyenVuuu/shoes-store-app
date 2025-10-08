const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Kết nối MongoDB local
mongoose.connect("mongodb://127.0.0.1:27017/mobile");

// Schema
const shoeSchema = new mongoose.Schema({
  productCode: String,
  productName: String,
  size: String,
  price: String,
  quantity: Number,
  image: String,
  description: String,
});

const Shoe = mongoose.model("Shoe", shoeSchema);

// ---------------- API ----------------
// GET ALL
app.get("/s", async (req, res) => {
  const list = await Shoe.find();
  res.send(list);
});

// GET BY ID
app.get("/s/:id", async (req, res) => {
  const shoe = await Shoe.findById(req.params.id);
  res.send(shoe);
});

// POST
app.post("/s", async (req, res) => {
  try {
    console.log("📥 Received data:", req.body);
    const newShoe = new Shoe(req.body);
    const savedShoe = await newShoe.save();
    res.status(201).json(savedShoe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT
app.put("/s/:id", async (req, res) => {
  const updated = await Shoe.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.send(updated);
});

// DELETE
app.delete("/s/:id", async (req, res) => {
  const deleted = await Shoe.findByIdAndDelete(req.params.id);
  res.send(deleted);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
