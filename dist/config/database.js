import mongoose from "mongoose";
import config from "./config.js";
const connectDB = async () => {
    try {
        const connect = await mongoose.connect(config.dbUrl);
        console.log(`mongodb is connected : ${connect.connection.host}`);
    }
    catch (error) {
        console.log(error);
    }
};
export default connectDB;
//# sourceMappingURL=database.js.map