import express from "express";
const Routes = express.Router();
import { addUser, getAllUsers, getUserById, updateUser, deleteUser } from "../controller/user.controller.js";
Routes.post("/", addUser);
Routes.get("/", getAllUsers);
Routes.get("/:id", getUserById);
Routes.put("/:id", updateUser);
Routes.delete("/:id", deleteUser);
export default Routes;
//# sourceMappingURL=user.route.js.map