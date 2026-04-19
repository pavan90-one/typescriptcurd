import express from "express";
import dot from "dotenv";
dot.config();
import cors from "cors";
import config from "./config/config.js";
import connectDB from "./config/database.js";
const app = express();
import userRoutes from "./routes/user.route.js";
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/api/v1/user", userRoutes);
connectDB().then(() => {
    console.log("mongodb is connected");
}).catch((err) => {
    console.log(err);
});
app.listen(config.port, () => {
    console.log(`server is running on port ${config.port}`);
});
//# sourceMappingURL=index.js.map