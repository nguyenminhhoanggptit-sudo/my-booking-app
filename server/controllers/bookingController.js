const Booking = require("../models/Booking");

// Hàm 1: Lấy danh sách các giờ đã bị đặt của 1 sân trong ngày
const layGioDaDat = async (req, res) => {
  try {
    const maSan = req.query.maSan || req.query.courtId;
    const ngayDat = req.query.ngayDat || req.query.date;

    if (!maSan || !ngayDat) {
      return res.status(400).json({ message: "Thiếu mã sân hoặc ngày đặt!" });
    }

    const danhSach = await Booking.find({
      courtId: maSan,
      date: ngayDat,
      status: { $ne: "cancelled" },
    }).select("startTime endTime");

    // Trả về cả 2 tên trường để Frontend đọc kiểu nào cũng được
    const ketQua = danhSach.map((item) => ({
      gioBatDau: item.startTime,
      gioKetThuc: item.endTime,
      startTime: item.startTime,
      endTime: item.endTime,
    }));

    res.status(200).json(ketQua);
  } catch (loi) {
    res.status(500).json({ message: "Lỗi máy chủ!", chiTiet: loi.message });
  }
};

// Hàm 2: Lưu đơn đặt sân mới (Có kiểm tra chặn trùng giờ)
const taoDonDatSan = async (req, res) => {
  try {
    const { danhSachGio } = req.body;
    const maNguoiDung = req.user?.id;

    if (!danhSachGio || danhSachGio.length === 0) {
      return res.status(400).json({ message: "Giỏ đặt sân đang trống!" });
    }

    // Kiểm tra trùng giờ từng ca khách chọn
    for (const ca of danhSachGio) {
      const maSan = ca.maSan || ca.courtId;
      const ngayDat = ca.ngayDat || ca.date;
      const gioBatDau = ca.gioBatDau || ca.startTime;
      const gioKetThuc = ca.gioKetThuc || ca.endTime;

      const biTrung = await Booking.findOne({
        courtId: maSan,
        date: ngayDat,
        status: { $ne: "cancelled" },
        startTime: { $lt: gioKetThuc },
        endTime: { $gt: gioBatDau },
      });

      if (biTrung) {
        return res.status(409).json({
          message: `Khung giờ ${gioBatDau} - ${gioKetThuc} ngày ${ngayDat} đã có người đặt!`,
        });
      }
    }

    // Chuẩn bị dữ liệu đúng khuôn Booking của nhóm để lưu vào MongoDB
    const duLieuLuu = danhSachGio.map((ca) => ({
      courtId: ca.maSan || ca.courtId,
      userId: maNguoiDung,
      date: ca.ngayDat || ca.date,
      startTime: ca.gioBatDau || ca.startTime,
      endTime: ca.gioKetThuc || ca.endTime,
      totalPrice: ca.giaTien || ca.totalPrice,
      status: "confirmed",
    }));

    const ketQua = await Booking.insertMany(duLieuLuu);
    res.status(201).json({
      message: "Đặt sân thành công!",
      duLieu: ketQua,
    });
  } catch (loi) {
    console.error("Lỗi tạo đơn đặt sân:", loi);
    res.status(500).json({ message: "Lỗi khi lưu đơn đặt sân!", chiTiet: loi.message });
  }
};

module.exports = { layGioDaDat, taoDonDatSan };