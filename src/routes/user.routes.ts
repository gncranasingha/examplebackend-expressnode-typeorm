import { Router } from "express";
import { UserController } from "../controller/UserController";
import { authenticateToken } from "../middleware/auth";

const router = Router();
const userController = new UserController();

// Public routes
router.post("/login", userController.login.bind(userController));
router.post("/register", userController.createUser.bind(userController));

// Protected routes
router.get("/", authenticateToken, userController.getAllUsers.bind(userController));
router.get("/:id", authenticateToken, userController.getUserById.bind(userController));
router.put("/:id", authenticateToken, userController.updateUser.bind(userController));
router.delete("/:id", authenticateToken, userController.deleteUser.bind(userController));

export default router;

