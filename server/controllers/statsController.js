const Booking = require('../models/Booking');
const Court = require('../models/Court');

// Thoát ký tự đặc biệt để từ khóa không bị hiểu thành regex
const thoatKyTuDacBiet = (chuoi) => chuoi.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Lấy lịch sử đặt sân (tìm kiếm, lọc trạng thái, phân trang)
// GET /api/stats/lich-su?trang=1&soLuong=5&tuKhoa=&trangThai=
const layLichSu = async (req, res) => {
  try {
    const { tuKhoa, trangThai } = req.query;

    const trang = Math.max(parseInt(req.query.trang, 10) || 1, 1);
    const soLuong = Math.min(Math.max(parseInt(req.query.soLuong, 10) || 5, 1), 50);

    const boLoc = {};

    // Nếu người dùng nhập từ khóa tìm theo tên sân -> tìm các sân khớp tên trước
    if (tuKhoa && String(tuKhoa).trim()) {
      const regexTenSan = new RegExp(thoatKyTuDacBiet(String(tuKhoa).trim()), 'i');
      const danhSachSanKhop = await Court.find({ name: regexTenSan }).select('_id');
      boLoc.courtId = { $in: danhSachSanKhop.map((s) => s._id) };
    }

    // Chuyển bộ lọc trạng thái tiếng Việt sang tiếng Anh trong MongoDB
    if (trangThai === 'da_xac_nhan') {
      boLoc.status = 'confirmed';
    } else if (trangThai === 'da_huy') {
      boLoc.status = 'cancelled';
    }

    const tongSoDon = await Booking.countDocuments(boLoc);
    const tongSoTrang = Math.max(Math.ceil(tongSoDon / soLuong), 1);
    const trangHienTai = Math.min(trang, tongSoTrang);

    // Lấy dữ liệu kèm tên sân từ bảng Court, đơn mới nhất hiện trước
    const danhSachGoc = await Booking.find(boLoc)
      .populate('courtId', 'name')
      .sort({ date: -1, startTime: -1, createdAt: -1 })
      .skip((trangHienTai - 1) * soLuong)
      .limit(soLuong)
      .lean();

    // Đổi tên trường sang tiếng Việt đúng định dạng bảng của Chuẩn
    const duLieu = danhSachGoc.map((don) => ({
      _id: don._id,
      ngayDat: don.date,
      gioBatDau: don.startTime,
      gioKetThuc: don.endTime,
      tenSan: don.courtId?.name || 'Sân bóng',
      giaTien: don.totalPrice,
      trangThai: don.status === 'cancelled' ? 'da_huy' : 'da_xac_nhan',
    }));

    res.status(200).json({
      duLieu,
      phanTrang: { trangHienTai, tongSoDon, tongSoTrang },
    });
  } catch (loi) {
    console.error('Lỗi tải lịch sử:', loi);
    res.status(500).json({ thongBao: 'Lỗi khi tải lịch sử đặt sân!', chiTiet: loi.message });
  }
};

module.exports = { layLichSu };