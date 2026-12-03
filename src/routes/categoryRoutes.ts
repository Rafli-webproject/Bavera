// categoryRoutes.ts
import { Router } from "express";
import { createCategory, getCategories, updateCategory, deleteCategory } from "../controllers/categoryController";
import { authenticateToken, authorizeRole } from "../middlewares/authMiddleware";

const router = Router();
router.get("/", getCategories); // Publik bisa lihat
router.post("/", authenticateToken, authorizeRole(["admin"]), createCategory);
router.put("/:id", authenticateToken, authorizeRole(["admin"]), updateCategory);
router.delete("/:id", authenticateToken, authorizeRole(["admin"]), deleteCategory);

export default router;