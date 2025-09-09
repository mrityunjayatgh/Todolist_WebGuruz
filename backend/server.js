const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/todosDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

// Schema + Model
const todoSchema = new mongoose.Schema({
  title: String,
  status: { type: String, default: "pending" }
});
const Todo = mongoose.model("Todo", todoSchema);

// Routes
app.post("/todos", async (req, res) => {
  try {
    const { title, status } = req.body;
    const newTodo = new Todo({ title, status });
    await newTodo.save();
    res.json(newTodo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
