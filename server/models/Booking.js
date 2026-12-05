const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    courtId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Court',
      required: [true, 'Thiếu thông tin sân bóng'],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    date: {
      type: String,
      required: [true, 'Thiếu ngày đặt sân'],
      trim: true,
    },
    startTime: {
      type: String,
      required: [true, 'Thiếu giờ bắt đầu'],
    },
    endTime: {
      type: String,
      required: [true, 'Thiếu giờ kết thúc'],
    },
    totalPrice: {
      type: Number,
      required: [true, 'Thiếu tổng tiền'],
      min: [0, 'Giá tiền không hợp lệ'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);