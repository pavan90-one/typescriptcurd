/** user schema  */
import mongoose, { Document, Schema } from "mongoose";
const UserSchema = new Schema({
    userName: {
        type: String,
        required: true
    },
    userEmail: {
        type: String,
        required: true,
        unique: true
    },
    userPassword: {
        type: String,
        required: true
    },
    userAge: {
        type: Number,
        required: true
    },
    userAddress: {
        type: String,
        required: true
    },
    createAt: {
        type: Date,
        default: Date.now
    },
    updateAt: {
        type: Date,
        default: null
    }
});
export default mongoose.model("User", UserSchema);
//# sourceMappingURL=user.schema.js.map