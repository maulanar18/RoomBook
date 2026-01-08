const bookingService = require("../services/booking.service");
const pdfService = require("../utils/pdf.util");
const qrService = require("../utils/qr.util");

const createBooking = async (req, res, next) => {
  try {
    const { roomId, startTime, endTime, title, purpose } = req.body;

    if (!roomId || !startTime || !endTime || !title) {
      return res.status(400).json({
        success: false,
        message: "Room ID, start time, end time, and title are required",
      });
    }

    const booking = await bookingService.createBooking(
      req.user.id,
      roomId,
      startTime,
      endTime,
      title,
      purpose,
      req.user.role
    );

    res.status(201).json({
      success: true,
      message: "Booking request submitted successfully",
      data: booking,
    });
  } catch (error) {
    const clientErrors = [
      "End time must be after start time",
      "Cannot book in the past",
      "Room not found",
      "Room is currently unavailable",
      "Room is already booked for this time slot",
      "Daily booking limit exceeded",
    ];

    if (clientErrors.some((msg) => error.message.includes(msg))) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

const getMyBookings = async (req, res, next) => {
  try {
    const { status } = req.query;
    const bookings = await bookingService.getUserBookings(req.user.id, status);

    res.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

const getBookingById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bookings = await bookingService.getUserBookings(req.user.id);
    const booking = bookings.find((b) => b.id === parseInt(id));

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

const cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await bookingService.cancelBooking(id, req.user.id);

    res.json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking,
    });
  } catch (error) {
    const clientErrors = [
      "Booking not found",
      "You can only cancel your own bookings",
      "Cannot cancel booking",
      "has already started",
    ];

    if (clientErrors.some((msg) => error.message.includes(msg))) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

const checkIn = async (req, res, next) => {
  try {
    const { qrCodeToken } = req.body;

    if (!qrCodeToken) {
      return res.status(400).json({
        success: false,
        message: "QR code token is required",
      });
    }

    const booking = await bookingService.checkIn(qrCodeToken);

    res.json({
      success: true,
      message: "Check-in successful",
      data: booking,
    });
  } catch (error) {
    const clientErrors = [
      "Invalid QR code",
      "Cannot check-in",
      "Too early",
      "expired",
    ];

    if (clientErrors.some((msg) => error.message.includes(msg))) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

const getBookingQR = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bookings = await bookingService.getUserBookings(req.user.id);
    const booking = bookings.find((b) => b.id === parseInt(id));

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.status !== "APPROVED") {
      return res.status(400).json({
        success: false,
        message: "QR code only available for approved bookings",
      });
    }

    const qrDataUrl = await qrService.generateQRCode(booking.qrCodeToken);

    res.json({
      success: true,
      data: {
        qrCodeToken: booking.qrCodeToken,
        qrCodeImage: qrDataUrl,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getBookingPermit = async (req, res, next) => {
  try {
    const { id } = req.params;
    const bookings = await bookingService.getUserBookings(req.user.id);
    const booking = bookings.find((b) => b.id === parseInt(id));

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (!["APPROVED", "CHECKED_IN", "COMPLETED"].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: "Permit only available for approved bookings",
      });
    }

    const pdfBuffer = await pdfService.generatePermitPDF(booking, req.user);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=booking-permit-${booking.id}.pdf`
    );
    res.send(pdfBuffer);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  checkIn,
  getBookingQR,
  getBookingPermit,
};
