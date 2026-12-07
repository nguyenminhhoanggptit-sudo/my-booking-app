const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// token - han 1d
const taoToken = (nguoiDung) => {
  return jwt.sign(
    { id: nguoiDung._id, role: nguoiDung.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
};

// lay thong tin (bo qua mk)
const layThongTinAnToan = (nguoiDung) => {
  return {
    id: nguoiDung._id,
    username: nguoiDung.username,
    fullName: nguoiDung.fullName,
    role: nguoiDung.role,
  };
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập tên đăng nhập và mật khẩu." });
    }
    const nguoiDung = await User.findOne({
      username: username.trim().toLowerCase(),
    }).select("+password"); // mk mã hóa từ mongodb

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

// GET /api/auth/me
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
