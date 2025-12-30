import { Task } from "../models/Task.js";

export async function createTask(req, res) {
  const task = await Task.create({ ...req.body, owner: req.user.id });
  return res.status(201).json({ success: true, message: "Task created", data: task });
}

export async function listTasks(req, res) {
  const filter = req.user.role === "admin" ? {} : { owner: req.user.id };
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  return res.status(200).json({ success: true, message: "Success", data: tasks });
}

export async function getTask(req, res) {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  if (req.user.role !== "admin" && task.owner.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: "Forbidden" });
  }

  return res.status(200).json({ success: true, message: "Success", data: task });
}

export async function updateTask(req, res) {
  const { id } = req.params;

  const task = await Task.findById(id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  if (req.user.role !== "admin" && task.owner.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: "Forbidden" });
  }

  Object.assign(task, req.body);
  await task.save();

  return res.status(200).json({ success: true, message: "Task updated", data: task });
}

export async function deleteTask(req, res) {
  const { id } = req.params;

  const task = await Task.findById(id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  if (req.user.role !== "admin" && task.owner.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: "Forbidden" });
  }

  await task.deleteOne();
  return res.status(200).json({ success: true, message: "Task deleted", data: null });
}


