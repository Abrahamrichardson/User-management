import express from "express";
import { body } from "express-validator";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminMiddleware } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Admin protected routes
router.get("/", authMiddleware, adminMiddleware, getAllUsers);
router.get("/:id", authMiddleware, adminMiddleware, getUserById);

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  [
    body("name").optional().isLength({ min: 3 }),
    body("email").optional().isEmail(),
    body("phone").optional().isLength({ min: 10, max: 15 }),
    body("pincode").optional().isLength({ min: 4, max: 10 })
  ],
  updateUser
);

router.delete("/:id", authMiddleware, adminMiddleware, deleteUser);

export default router;
