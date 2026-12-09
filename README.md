HE THONG DAT LICH SAN BONG DA TRUC TUYEN (MY-BOOKING-APP)

Gioi thieu du an
My-booking-app la ung dung web Full-stack giup nguoi choi xem hinh anh thuc te tung san bong, kiem tra khung gio trong theo ngay va dat san truc tuyen. Dong thoi he thong cung cap giao dien quan tri danh cho chu san de quan ly danh sach san bong, theo doi lich su dat san va thong ke doanh thu.

Cong nghe su dung
Frontend: React, TypeScript, Vite, Redux Toolkit, React Router DOM, CSS3
Backend: Node.js, Express.js, Mongoose, JSON Web Token (JWT), bcryptjs
Co so du lieu: MongoDB Atlas (luu tru dam may)
Quan ly ma nguon: Git va GitHub (chia nhanh theo tinh nang va gop ma qua Pull Request)

Phan cong nhiem vu chi tiet cua tung thanh vien

1. Hoang(Ma SV-B25DCCC072)
Nhanh Git phu trach: main, auth
Vai tro: Xac thuc nguoi dung, phan quyen va kien truc he thong
Nhiem vu cu the:
- Thiet ke cau truc thu muc chung cho ca hai phan client va server.
- Cau hinh dinh tuyen chuyen trang (App.tsx), thanh dieu huong va bang mau giao dien dung chung (App.css).
- Xay dung giao dien va chuc nang Dang ky, Dang nhap tai khoan (authController.js, authRoutes.js).
- Cai dat middleware xac thuc token JWT va kiem tra quyen truy cap giua tai khoan Khach hang (user) va Quan tri vien (admin).
- Quan ly viec gop ma nguon tu cac nhanh thanh vien vao nhanh chinh main.

2. Duy(Ma-SV:B25DCCC054
Nhanh Git phu trach: feature/duy-courts
Vai tro: Quan ly danh sach san bong (CRUD)
Nhiem vu cu the:
- Thiet ke cau truc du lieu Court trong co so du lieu bao gom ten san, loai san 5 nguoi, 7 nguoi, 11 nguoi, gia thue theo gio, mo ta va hinh anh.
- Xay dung day du cac API Them san moi, Xem danh sach san, Sua thong tin san va Xoa san bong (courtController.js, courtRoutes.js).
- Phat trien trang quan ly san danh cho Quan tri vien de cap nhat thong tin va bang gia thue san.
- Xây dựng cơ chế chuyển đổi linh hoạt giữa chế độ nền Sáng (Light Mode) và Tối (Dark Mode) trên toàn bộ ứng dụng, lưu trạng thái giao diện người dùng

3. Vu Duc Kien (Ma SV: B25DCCC120)
Nhanh Git phu trach: feature/booking-flow
Vai tro:Trang chu, luong dat san, gio dat san va ket noi co so du lieu MongoDB Atlas
Nhiem vu cu the:

- Xây dựng giao diện trang chủ giới thiệu hệ thống đặt sân, hiển thị danh sách sân bóng nổi bật kèm hình ảnh thực tế, giá thuê, loại sân và điều hướng nhanh sang trang đặt lịch(Home.tsx, Home.css)
- Thiet ke cau truc du lieu don dat san Booking (models/Booking.js) lien ket khoa ngoai toi bang User va bang Court.
- Xay dung API lay danh sach khung gio da co nguoi dat theo tung san va tung ngay, dong thoi xu ly API tao don dat san moi kem co che kiem tra chong dat trung gio o tang Backend (bookingController.js, bookingRoutes.js).
- Xay dung giao dien trang Dat lich san bong (Booking.tsx, Booking.css) tich hop hinh anh thuc te 8 san bong Viet Nam va component luoi chon khung gio (TimeSlotPicker.tsx, TimeSlotpicker.css) tu dong khoa cac o gio da bi dat.
- Quan ly trang thai gio dat san nhieu khung gio bang Redux Toolkit (BookingSlice.ts) giup nguoi dung them ca da, xoa ca da va tu dong tinh tong tien thanh toan.
-  Viet dich vu goi API dat san qua Axios (bookingService.ts) de lay danh sach gio da dat va gui don dat san kem ma xac thuc JWT Bearer token len may chu.
- Cau hinh ket noi co so du lieu dam may MongoDB Atlas (server.js, .env) va viet script khoi tao du lieu mau dong bo cho toan bo du an (seedAll.js).

4. Chuan(Ma SV: B25DCCC042)
Nhanh Git phu trach: feature/history-search
Vai tro: Lich su dat san va thong ke doanh thu
Nhiem vu cu the:
- Xay dung API truy van lich su dat san ket hop thong tin chi tiet ten nguoi dat va ten san thong qua ham populate cua Mongoose (statsController.js, statsRoutes.js).
- Xay dung API tinh tong doanh thu va tong so luot dat san tu cac don da xac nhan.
- Phat trien giao dien trang Lich su dat san tich hop chuc nang tim kiem theo ten, loc theo trang thai don va phan trang du lieu.
- Hien thi bang thong ke doanh thu thuc te danh cho Quan tri vien theo doi hoat dong kinh doanh.

Cau truc thu muc du an
my-booking-app
  client (Ma nguon giao dien React va TypeScript)
    public/courts (Luu tru 8 hinh anh thuc te cac san bong Viet Nam)
    src/components (Cac thanh phan giao dien dung chung nhu Navbar, TimeSlotGrid)
    src/pages (Cac trang chuc nang Login, Booking, Courts, History)
    src/store (Quan ly state toan cuc bang Redux Toolkit, cartSlice.ts)
    src/App.tsx (Cau hinh dinh tuyen va phan quyen trang)
    src/App.css (Quy dinh mau sac va bo cuc chung)
  server (Ma nguon may chu Node.js va Express)
    controllers (Xu ly logic nghiep vu auth, court, booking, stats)
    middleware (Kiem tra xac thuc JWT va quyen Admin)
    models (Dinh nghia cau truc bang User, Court, Booking)
    routes (Khai bao duong dan API)
    seedAll.js (Script nap du lieu mau len MongoDB Atlas)
    server.js (Khoi chay may chu Express va ket noi MongoDB)
    .env (Luu tru bien moi truong PORT, MONGO_URI, JWT_SECRET)
  README.md (Tai lieu huong dan va phan cong nhiem vu)

Huong dan cai dat va chay du an

Buoc 1: Tai ma nguon ve may
Mo Terminal va chay lenh:
git clone <duong-dan-kho-luu-tru-github>
cd my-booking-app

Buoc 2: Cai dat va khoi chay Backend (server)
Di chuyen vao thu muc server va cai dat thu vien:
cd server
npm install

Tao file .env trong thu muc server voi noi dung sau:
PORT=5000
MONGO_URI=mongodb+srv://vdkien151007_db_user:%40Vuduckien1510@cluster0.w3tcs0e.mongodb.net/booking_app?retryWrites=true&w=majority
MONGODB_URI=mongodb+srv://vdkien151007_db_user:%40Vuduckien1510@cluster0.w3tcs0e.mongodb.net/booking_app?retryWrites=true&w=majority
JWT_SECRET=secret_key_ptit_2026
Nap du lieu mau (bao gom 2 tai khoan, 8 san bong Viet Nam va don dat san mau) len MongoDB Atlas:
node seedAll.js

Khoi chay may chu Backend:
npm run dev
May chu hoat dong tai dia chi: http://localhost:5000

Buoc 3: Cai dat va khoi chay Frontend (client)
Mo mot cua so Terminal moi, di chuyen vao thu muc client va cai dat thu vien:
cd client
npm install
npm run dev
Ung dung web hoat dong tai dia chi: http://localhost:5173

Tai khoan dang nhap mau de kiem thu
Tai khoan Quan tri vien (Admin):
Email: admin
Mat khau: admin123

Tai khoan Khach hang (User):
User : user
Mat khau: user123
