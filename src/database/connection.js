import mongoose from "mongoose";
import { env } from "../../config/env.service.js";


export const databaseConnection  = async () => {

mongoose.connect(env.databaseUrl) .then(() => {
console.log("Database connected successfully");

}).catch((err) => {
console.log("Error connecting to database", err);
});

}