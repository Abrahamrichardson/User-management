import express from "express";
import { body } from "express-validator";
import { register, login } from "../controllers/authController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post(
  "/register",
  upload.single("profile_image"),
  [
    body("name").isLength({ min: 3 }).withMessage("Name min 3 chars"),
    body("email").isEmail().withMessage("Invalid email"),
    body("phone").optional().isLength({ min: 10, max: 15 }),
    body("password").isLength({ min: 6 }),
    body("state").notEmpty(),
    body("city").notEmpty(),
    body("country").notEmpty(),
    body("pincode").isLength({ min: 4, max: 10 })
  ],
  register
);

router.post("/login", login);

export default router;
