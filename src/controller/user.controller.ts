/** user controller  */
import type { Request, Response, NextFunction } from "express";
import UserModel from "../models/user.model.js";
import type { CreateUserBody } from "../types/user.type.js";
import type { UserResponseDTO } from "../types/user.type.js";




export const addUser = async (req: Request<{}, {}, CreateUserBody>, resp: Response, next: NextFunction) => {

  try {
    const user = await UserModel.create(req.body);
    const response: UserResponseDTO = {
      id: user._id.toString(),
      userName: user.userName,
      userEmail: user.userEmail,
      userAge: user.userAge,
      userAddress: user.userAddress
    };

    return resp.status(201).json({
      status: "success",
      data: response
    });

  } catch (error) {
    return resp.status(500).json({ status: "failed", message: error })
  }
}
export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await UserModel.getAllUsers();
    return res.status(200).json({
      status: "success",
      data: users
    });
  } catch (error) {
    return res.status(500).json({ status: "failed", message: error });
  }
};

export const getUserById = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ status: "failed", message: "User not found" });
    }
    return res.status(200).json({
      status: "success",
      data: user
    });
  } catch (error) {
    return res.status(500).json({ status: "failed", message: error });
  }
};

export const updateUser = async (req: Request<{ id: string }, {}, CreateUserBody>, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.updateUser(req.params.id, req.body);
    if (!user) {
      return res.status(404).json({ status: "failed", message: "User not found" });
    }
    return res.status(200).json({
      status: "success",
      data: user
    });
  } catch (error) {
    return res.status(500).json({ status: "failed", message: error });
  }
};

export const deleteUser = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.deleteUser(req.params.id);
    if (!user) {
      return res.status(404).json({ status: "failed", message: "User not found" });
    }
    return res.status(200).json({
      status: "success",
      data: user
    });
  } catch (error) {
    return res.status(500).json({ status: "failed", message: error });
  }
};