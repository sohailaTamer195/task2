import { Router } from "express"
import {auth} from "../../middlewares/auth.middleware.js"
import { createBooking, getBookings, getBookingById, updateBooking, cancelBooking } from "./booking.service.js"

const router = Router()

router.use(auth)

router.post("/", async (req, res, next) => {
    try {
        const booking = await createBooking(req.user.id, req.body)
        res.status(201).json({ success: true, data: booking })
    } catch (err) { next(err) }
})

router.get("/", async (req, res, next) => {
    try {
        const bookings = await getBookings(req.user.id)
        res.status(200).json({ success: true, data: bookings })
    } catch (err) { next(err) }
})

router.get("/:id", async (req, res, next) => {
    try {
        const booking = await getBookingById(req.user.id, req.params.id)
        res.status(200).json({ success: true, data: booking })
    } catch (err) { next(err) }
})

router.put("/:id", async (req, res, next) => {
    try {
        const booking = await updateBooking(req.user.id, req.params.id, req.body)
        res.status(200).json({ success: true, data: booking })
    } catch (err) { next(err) }
})

router.delete("/:id", async (req, res, next) => {
    try {
        const booking = await cancelBooking(req.user.id, req.params.id)
        res.status(200).json({ success: true, data: booking })
    } catch (err) { next(err) }
})

export default router