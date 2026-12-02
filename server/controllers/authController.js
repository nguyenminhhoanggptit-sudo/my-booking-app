const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Hàm tạo token đăng nhập (hết hạn sau 1 ngày)
const taoToken = (nguoiDung) => {
  return jwt.sign(
    { id: nguoiDung._id, role: nguoiDung.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

// Hàm lấy thông tin an toàn (bỏ qua mật khẩu)
const layThongTinAnToan = (nguoiDung) => {
  return {
    id: nguoiDung._id,
    username: nguoiDung.username,
    fullName: nguoiDung.fullName,
    role: nguoiDung.role,
  };
};

// 1. Xử lý đăng nhập: POST /api/auth/login
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập tên đăng nhập và mật khẩu." });
    }

    // Thêm .select("+password") để lấy được mật khẩu đã mã hóa từ MongoDB
    const nguoiDung = await User.findOne({
      username: username.trim().toLowerCase(),
    }).select("+password");

    if (!nguoiDung) {
      return res
        .status(401)
        .json({ message: "Tên đăng nhập hoặc mật khẩu không đúng." });
    }

    // So sánh mật khẩu nhập vào với mật khẩu trong MongoDB
    const dungMatKhau = await bcrypt.compare(password, nguoiDung.password);
    if (!dungMatKhau) {
      return res
        .status(401)
        .json({ message: "Tên đăng nhập hoặc mật khẩu không đúng." });
    }

    res.json({
      token: taoToken(nguoiDung),
      user: layThongTinAnToan(nguoiDung),
    });
  } catch (error) {
    console.error("Lỗi đăng nhập:", error);
    res.status(500).json({ message: "Lỗi máy chủ. Vui lòng thử lại sau." });
  }
};

// 2. Lấy thông tin người dùng đang đăng nhập: GET /api/auth/me
const getMe = async (req, res) => {
  try {
    const nguoiDung = await User.findById(req.user.id);
    if (!nguoiDung) {
      return res.status(404).json({ message: "Không tìm thấy người dùng." });
    }

    res.json({ user: layThongTinAnToan(nguoiDung) });
  } catch (error) {
    console.error("Lỗi lấy thông tin người dùng:", error);
    res.status(500).json({ message: "Lỗi máy chủ. Vui lòng thử lại sau." });
  }
};

module.exports = { login, getMe };
