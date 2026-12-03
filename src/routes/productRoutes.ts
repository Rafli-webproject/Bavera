// productRoutes.ts
import { Router } from "express";
import { createProduct, getProducts, getProductById, updateProduct, deleteProduct } from "../controllers/productController";
import { authenticateToken, authorizeRole } from "../middlewares/authMiddleware";
import { upload } from "../middlewares/uploadMiddleware";

const router = Router();
router.get("/", getProducts); // Publik
router.get("/:id", getProductById); // Publik
router.post("/", authenticateToken, authorizeRole(["admin"]), upload.single("image"), createProduct);
router.put("/:id", authenticateToken, authorizeRole(["admin"]), upload.single("image"), updateProduct);
router.delete("/:id", authenticateToken, authorizeRole(["admin"]), deleteProduct);

export default router;