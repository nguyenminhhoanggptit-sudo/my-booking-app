require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Court = require("./models/Court");
const Booking = require("./models/Booking");

const taoDuLieuMau = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Đã kết nối MongoDB Atlas...");

  // 1. Tài khoản (Hoàng)
  let admin = await User.findOne({ username: "admin" });
  if (!admin) {
    admin = await User.create({
      username: "admin",
      password: "admin123",
      fullName: "Nguyễn Minh Hoàng",
      role: "admin",
    });
  }

  let khachHang = await User.findOne({ username: "user" });
  if (!khachHang) {
    khachHang = await User.create({
      username: "user",
      password: "user123",
      fullName: "Vũ Đức Kiên",
      role: "user",
    });
  }

  // 2. Dữ liệu 8 sân bóng Việt Nam kèm 8 ảnh thực tế trong public/courts/
  await Court.deleteMany({});
  const danhSachSan = await Court.insertMany([
    {
      name: "Sân Bóng Mỹ Đình - Sân 11 Tiêu Chuẩn (Hà Nội)",
      type: "11",
      pricePerHour: 900000,
      status: "AVAILABLE",
      description: "Khu liên hợp thể thao Quốc gia Mỹ Đình (Nam Từ Liêm, Hà Nội), mặt cỏ tự nhiên chuẩn quốc tế.",
      imageUrl: "/courts/my-dinh.jpg.jpg",
    },
    {
      name: "Sân Bóng Hàng Đẫy - Sân 11 (Đống Đa, Hà Nội)",
      type: "11",
      pricePerHour: 850000,
      status: "AVAILABLE",
      description: "Sân bóng trung tâm Thủ đô, hệ thống đèn chiếu sáng ban đêm cực nét, thuận tiện di chuyển.",
      imageUrl: "/courts/hang-day.jpg.jpg",
    },
    {
      name: "Sân Bóng Thống Nhất - Sân 11 (Quận 10, TP.HCM)",
      type: "11",
      pricePerHour: 850000,
      status: "AVAILABLE",
      description: "Sân bóng lâu đời bậc nhất Sài Gòn, mặt cỏ xanh mượt, có khu vực khán đài và phòng thay đồ.",
      imageUrl: "/courts/thong-nhat.jpg.jpg",
    },
    {
      name: "Sân Bóng Lạch Tray - Sân 7 (Ngô Quyền, Hải Phòng)",
      type: "7",
      pricePerHour: 450000,
      status: "AVAILABLE",
      description: "Cụm sân trung tâm thành phố Cảng Hải Phòng, không khí bóng đá sôi động, bãi xe rộng.",
      imageUrl: "/courts/lach-tray.jpg.jpg",
    },
    {
      name: "Sân Bóng Hòa Xuân - Sân 7 (Cẩm Lệ, Đà Nẵng)",
      type: "7",
      pricePerHour: 420000,
      status: "AVAILABLE",
      description: "Sân bóng hiện đại ven sông tại Đà Nẵng, mặt cỏ phẳng, hệ thống thoát nước tốt.",
      imageUrl: "/courts/hoa-xuan.jpg.jpg",
    },
    {
      name: "Sân Bóng Thiên Trường - Sân 7 (Nam Định)",
      type: "7",
      pricePerHour: 400000,
      status: "AVAILABLE",
      description: "Cụm sân chất lượng cao tại thành Nam, mặt cỏ êm, đèn LED phủ đều toàn sân.",
      imageUrl: "/courts/thien-truong.jpg.jpg",
    },
    {
      name: "Sân Bóng Cẩm Phả - Sân 5 (Quảng Ninh)",
      type: "5",
      pricePerHour: 300000,
      status: "AVAILABLE",
      description: "Sân bóng mini phong trào vùng Mỏ, lưới chắn cao, có căng-tin phục vụ nước uống.",
      imageUrl: "/courts/cam-pha.jpg.jpg",
    },
    {
      name: "Sân Bóng Cần Thơ - Sân 5 (Ninh Kiều, Cần Thơ)",
      type: "5",
      pricePerHour: 280000,
      status: "AVAILABLE",
      description: "Sân bóng thoáng mát khu vực miền Tây, giá ưu đãi cho học sinh, sinh viên.",
      imageUrl: "/courts/can-tho.jpg.jpg",
    },
  ]);

  // 3. Dữ liệu đơn đặt sân mẫu
  await Booking.deleteMany({});
  const homNay = new Date().toISOString().split("T")[0];
  const homQua = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  await Booking.insertMany([
    {
      courtId: danhSachSan[0]._id,
      userId: khachHang._id,
      date: homNay,
      startTime: "17:30",
      endTime: "19:00",
      totalPrice: 1350000,
      status: "confirmed",
    },
    {
      courtId: danhSachSan[3]._id,
      userId: khachHang._id,
      date: homNay,
      startTime: "19:00",
      endTime: "20:30",
      totalPrice: 675000,
      status: "confirmed",
    },
    {
      courtId: danhSachSan[4]._id,
      userId: admin._id,
      date: homNay,
      startTime: "20:30",
      endTime: "22:00",
      totalPrice: 630000,
      status: "confirmed",
    },
    {
      courtId: danhSachSan[6]._id,
      userId: khachHang._id,
      date: homQua,
      startTime: "16:00",
      endTime: "17:30",
      totalPrice: 450000,
      status: "confirmed",
    },
    {
      courtId: danhSachSan[2]._id,
      userId: khachHang._id,
      date: homQua,
      startTime: "08:30",
      endTime: "10:00",
      totalPrice: 1275000,
      status: "cancelled",
    },
  ]);

  await mongoose.disconnect();
  console.log("Hoàn tất cập nhật 8 sân bóng thật lên MongoDB Atlas!");
};

taoDuLieuMau().catch((err) => {
  console.error("Lỗi tạo dữ liệu:", err);
  process.exit(1);
});