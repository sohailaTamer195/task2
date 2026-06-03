import mongoose from "mongoose";


const BookingSchema = new mongoose.Schema({

UserId: {
     type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
   
},
title: {
    type: String,
    required: true
},
bookingDate: {
    type: Date,
    required: true
},
status:{
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
}


}, {timestamps: true,strictQuery: true});


const bookingModel = mongoose.model('booking', BookingSchema);
export default bookingModel;