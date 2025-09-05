import express from "express";
import { getTodos, addTodo, toggleTodo, deleteTodo } from "../models/todo.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(getTodos());
});

router.post("/", (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Text required" });
  res.json(addTodo(text));
});

router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = toggleTodo(id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  deleteTodo(id);
  res.json({ success: true });
});

export default router;
