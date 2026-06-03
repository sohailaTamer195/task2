import express from "express";
import { databaseConnection } from "./database/connection.js";
import { env } from '../config/env.service.js';
import authRouter from "./modules/auth/auth.controller.js";
import bookingRouter from "./modules/booking/booking.controller.js";
import { ApiError,BadRequestException,NotFoundException,UnauthorizedException,ForbiddenException} from "./utils/ApiError.js";
import {globalHandlingError} from "./middlewares/error.middleware.js"   

export const bootstrap = () => {
const app = express();
databaseConnection();

app.use(express.json());
app.use('/api/auth', authRouter);
app.use('/api/bookings', bookingRouter);
app.use(globalHandlingError);
app.get('/check-health', (req, res) => {
    res.json({message:"server is healthy"});    
});
 app.listen(env.port, () => {
  console.log("server is running ");         

})





}