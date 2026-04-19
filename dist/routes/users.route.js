import express from "express";
const Routes = express.Router();
import { addUser, getAllUsers, getUserById, updateUser, deleteUser } from "../controller/user.controller.js";
Routes.post("/user/add", addUser);
Routes.get("/user/get", getAllUsers);
Routes.get("/user/get/:id", getUserById);
Routes.put("/user/update/:id", updateUser);
Routes.delete("/user/delete/:id", deleteUser);
export default Routes;
//# sourceMappingURL=users.route.js.map