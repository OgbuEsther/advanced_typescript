import { register, getOneUser, getUser, updateUser, login, profile, deleteUser } from "../controller/user.controller.js";
import { Router } from "express";
import { createUserSchema, loginUserSchema } from "../validator/user.validator.js";
import { validateUser } from "../middlewares/validate.js";
import { authenticate } from "../middlewares/auth.middlesware.js";
import { authorize } from "../middlewares/authorize.middlesware.js";
const userRouter = Router();
userRouter.post("/register", validateUser(createUserSchema), register);
userRouter.get("/login", validateUser(loginUserSchema), login);
userRouter.get("/profile", authenticate, profile);
userRouter.get("/", getUser);
userRouter.get("/:userId", getOneUser);
userRouter.patch("/:userId", authenticate, authorize("admin"), updateUser);
userRouter.delete("/:userId", authenticate, authorize("admin"), deleteUser);
export default userRouter;
//# sourceMappingURL=user.routes.js.map