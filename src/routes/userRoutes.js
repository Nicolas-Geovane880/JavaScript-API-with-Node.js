import express from "express";
import * as userController from "../controller/userController.js";
const router = express.Router();

router.post ("/", userController.createUser);
router.get ("/:id", userController.findById);
router.put ("/:id", userController.update);
router.delete ("/:id", userController.deleteById);

export default router;

