import dotenv from "dotenv";
dotenv.config();
if (!process.env.PORT && !process.env.DB_URL)
    throw new Error("please provide env variables");
const config = {
    port: process.env.PORT ? Number(process.env.PORT) : 5000,
    dbUrl: process.env.DB_URL || "mongodb://localhost:27017"
};
export default config;
//# sourceMappingURL=config.js.map