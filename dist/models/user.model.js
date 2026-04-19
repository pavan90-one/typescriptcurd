import User from "../schema/user.schema.js";
/** user model  */
class UserModel {
    static async create(data) {
        const user = new User(data);
        return await user.save();
    }
    static async getAllUsers() {
        try {
            return await User.find();
        }
        catch (error) {
            throw error;
        }
    }
    static async getUserById(id) {
        try {
            return await User.findById(id);
        }
        catch (error) {
            throw error;
        }
    }
    static async updateUser(id, data) {
        try {
            return await User.findByIdAndUpdate(id, data, { new: true });
        }
        catch (error) {
            throw error;
        }
    }
    static async deleteUser(id) {
        try {
            return await User.findByIdAndDelete(id);
        }
        catch (error) {
            throw error;
        }
    }
}
export default UserModel;
//# sourceMappingURL=user.model.js.map