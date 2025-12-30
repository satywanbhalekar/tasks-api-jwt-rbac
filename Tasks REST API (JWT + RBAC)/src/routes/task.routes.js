import { Router } from "express";
import { auth } from "../middlewares/auth.js";
import { authorize } from "../middlewares/role.js";
import {
  createTask,
  deleteTask,
  getTask,
  listTasks,
  updateTask,
} from "../controllers/task.controller.js";

const router = Router();

router.use(auth, authorize("user", "admin"));

router.get("/", listTasks);
router.post("/", createTask);

router.get("/:id", getTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
