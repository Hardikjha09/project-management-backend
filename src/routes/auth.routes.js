import { Router } from "express";
import { login, registerUser, logout } from "../controller/auth.controllers.js";
import { validate } from "../middleware/validator.middleware.js";
import { userLoginValidator, userRegisterValidator } from "../validators/index.js";
import { verifyJWT } from "../middleware/auth.middleware.js"

const router = Router();

router.route("/register").post(userRegisterValidator(), validate, registerUser);
router.route("/login").post(userLoginValidator(),validate, login );
// secure route
router.route("/logout").post(verifyJWT, logout)

export default router;