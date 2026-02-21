import { Router } from "express";
import {
  createTask,
  createSubTask,
  deleteSubTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
  updateSubTask,
} from "../controller/task.controllers.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { validateProjectPermission } from "../middleware/permission.middleware.js";
import { validate } from "../middleware/validator.middleware.js";
import { upload } from "../middleware/multer.middleware.js";
import {
  createTaskValidator,
  updateTaskValidator,
  createSubTaskValidator,
  updateSubTaskValidator,
} from "../validators/index.js";
import { AvailableUserRoles, UserRolesEnum } from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

/*==========Task Routes============*/
router
  .route("/:projectId")
  .get(validateProjectPermission(AvailableUserRoles), getTasks)
  // Only Admin & Project Admin can create tasks
  .post(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
    ]),
    upload.array("attachments", 5),
    createTaskValidator(),
    validate,
    createTask,
  );

router
  .route("/projectId/t/:taskId")
  // All roles can view individual tasks
  .get(validateProjectPermission(AvailableUserRoles), getTaskById)
  // Only Admin & Project Admin can modify tasks
  .put(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
    ]),
    updateTaskValidator(),
    validate,
    updateTask,
  )
  .delete(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
    ]),
    deleteTask,
  );

/*==========SubTask Routes============*/
// Only Admin & Project_Admin can create SubTasks
router
  .route("/:projectId/t/:taskId/subtasks")
  .post(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
    ]),
    createSubTaskValidator(),
    validate,
    createSubTask,
  );

// All roles can update completion status
router
  .route("/:projectId/st/:subTaskId")
  .put(
    validateProjectPermission(AvailableUserRoles),
    updateSubTaskValidator(),
    validate,
    updateSubTask,
  )
  // Only Admins & Project Admin can delete SubTasks
  .delete(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
    ]),
    deleteSubTask,
  );
export default router;
