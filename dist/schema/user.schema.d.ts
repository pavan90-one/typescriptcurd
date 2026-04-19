/** user schema  */
import mongoose, { Document } from "mongoose";
export interface IUser extends Document {
    userName: string;
    userEmail: string;
    userPassword: string;
    userAge: number;
    userAddress: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
export default _default;
//# sourceMappingURL=user.schema.d.ts.map