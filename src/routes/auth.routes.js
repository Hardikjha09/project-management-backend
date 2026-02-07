import { Router } from "express";
import {
  registerUser,
  login,
  logout,
  getCurrentUser,
  changeCurrentPassword,
  refreshAccessToken,
  verifyEmail,
  forgotPassword,
  resetPassword,
  resendEmailVerification,
} from "../controller/auth.controllers.js";
import { validate } from "../middleware/validator.middleware.js";
import {
  userLoginValidator,
  userRegisterValidator,
  userforgotPasswordValidator,
  userResetPasswordValidator,
  userChangeCurrentPasswordValidator,
} from "../validators/index.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

// unsecured route
router.route("/register").post(userRegisterValidator(), validate, registerUser);
router.route("/login").post(userLoginValidator(), validate, login);
router.route("/verify-email/:verificationToken").get(verifyEmail);
router.route("/refresh-token").post(refreshAccessToken);
router
  .route("/forgot-password")
  .post(userforgotPasswordValidator(), validate, forgotPassword);
router
  .route("/reset-password/:resetToken")
  .post(userResetPasswordValidator(), validate, resetPassword);
// secure route
router.route("/logout").post(verifyJWT, logout);
router.route("/current-user").post(verifyJWT, getCurrentUser);
router
  .route("/change-password")
  .post(
    verifyJWT,
    userChangeCurrentPasswordValidator(),
    validate,
    changeCurrentPassword,
  );
router
  .route("/resend-email-verification")
  .post(verifyJWT, resendEmailVerification);

export default router;
