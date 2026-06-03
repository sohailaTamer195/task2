import bookingModel from '../../database/models/Booking.model.js'
import { BadRequestException, NotFoundException, ForbiddenException } from '../../utils/ApiError.js'

export const createBooking = async (userId, { bookingDate, title }) => {
    if (!bookingDate || !title) throw new BadRequestException({"message": "Booking date and title are required"})
    if (new Date(bookingDate) < new Date()) throw new BadRequestException({"message": "Booking date cannot be in the past"})
    const booking = await bookingModel.create({ userId, bookingDate, title, status: 'pending' })
    return booking
}

export const getBookings = async (userId) => {
    const bookings = await bookingModel.find({ userId })
    return bookings
}

export const getBookingById = async (userId, bookingId) => {
    const booking = await bookingModel.findOne({ _id: bookingId })
    if (!booking) throw new NotFoundException({"message": "Booking not found"})
    if (booking.userId.toString() !== userId) throw new ForbiddenException({"message": "You are not allowed to access this booking"})
    return booking
}

export const updateBooking = async (userId, bookingId, { bookingDate, title, status }) => {
    const booking = await bookingModel.findOne({ _id: bookingId })
    if (!booking) throw new NotFoundException({"message": "Booking not found"})
    if (booking.userId.toString() !== userId) throw new ForbiddenException({"message": "You are not allowed to update this booking"})
    if (booking.status === 'cancelled') throw new BadRequestException({"message": "Cannot update a cancelled booking"})
    if (bookingDate) booking.bookingDate = bookingDate
    if (title) booking.title = title
    if (status) booking.status = status
    return await booking.save()
}

export const cancelBooking = async (userId, bookingId) => {
    const booking = await bookingModel.findOne({ _id: bookingId })
    if (!booking) throw new NotFoundException({"message": "Booking not found"})
    if (booking.userId.toString() !== userId) throw new ForbiddenException({"message": "You are not allowed to cancel this booking"})
    booking.status = 'cancelled'
    return await booking.save()
}

