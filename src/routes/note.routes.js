import { Router } from "express";
import {
  getNotes,
  getNoteById,
  createNotes,
  updateNotes,
  deleteNotes,
} from "../controller/note.controllers.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { validateProjectPermission } from "../middleware/permission.middleware.js";
import { validate } from "../middleware/validator.middleware.js";
import {
  createNoteValidator,
  updateNoteValidator,
} from "../validators/index.js";
import { AvailableUserRoles, UserRolesEnum } from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

// Get all notes of project
router
  .route("/:projectId")
  .get(validateProjectPermission(AvailableUserRoles), getNotes)
  // Only Admins can create notes
  .post(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    createNoteValidator(),
    validate,
    createNotes,
  );

// Get, Update, Delete individual note
router
  .route("/:projectId/n/:noteId")
  .get(validateProjectPermission(AvailableUserRoles), getNoteById)
  // Only Admin can update and delete note
  .put(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    updateNoteValidator(),
    validate,
    updateNotes,
  )
  .delete(validateProjectPermission([UserRolesEnum.ADMIN]), deleteNotes);

export default router;
