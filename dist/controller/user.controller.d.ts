/** user controller  */
import type { Request, Response, NextFunction } from "express";
import type { CreateUserBody } from "../types/user.type.js";
export declare const addUser: (req: Request<{}, {}, CreateUserBody>, resp: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const getAllUsers: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const getUserById: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const updateUser: (req: Request<{
    id: string;
}, {}, CreateUserBody>, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const deleteUser: (req: Request<{
    id: string;
}>, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=user.controller.d.ts.map