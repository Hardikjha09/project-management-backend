import { body } from "express-validator";

const userRegisterValidator = () => {
  return [
    body("email").trim().isEmail().withMessage("Email is invalid"),
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isLowercase()
      .withMessage("Username must be in Lowercase")
      .isLength({ min: 3 })
      .withMessage("Username must be at least 3 characters long"),
    body("password")
      .trim()
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 8 })
      .withMessage("Password must be atleast 8 characters long")
      .matches(/[A-Z]/)
      .withMessage("Password must have atleast one uppercase character")
      .matches(/\d/)
      .withMessage("Must contain a number")
      .matches(/[!@#$%^&*]/)
      .withMessage("Must contain a special character"),
    body("fullname").optional().trim(),
  ];
};

const userLoginValidator = () => {
  return [
    body("email") 
      .trim()
      .isEmail()
      .withMessage("Email is Invalid"),
    body("password").notEmpty().withMessage("Password is required"),
  ];
};
export { userRegisterValidator, userLoginValidator };
