import type { CreateUserBody } from "../types/user.type.js";
/** user model  */
declare class UserModel {
    static create(data: CreateUserBody): Promise<import("mongoose").Document<unknown, {}, import("../schema/user.schema.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../schema/user.schema.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    static getAllUsers(): Promise<(import("mongoose").Document<unknown, {}, import("../schema/user.schema.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../schema/user.schema.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    static getUserById(id: string): Promise<(import("mongoose").Document<unknown, {}, import("../schema/user.schema.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../schema/user.schema.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    static updateUser(id: string, data: CreateUserBody): Promise<(import("mongoose").Document<unknown, {}, import("../schema/user.schema.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../schema/user.schema.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    static deleteUser(id: string): Promise<(import("mongoose").Document<unknown, {}, import("../schema/user.schema.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../schema/user.schema.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
export default UserModel;
//# sourceMappingURL=user.model.d.ts.map