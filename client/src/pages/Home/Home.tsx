import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

interface Court {
  _id: string;
  name: string;
  type: string;
  pricePerHour: number;
  image?: string;
  description?: string;
}

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [featuredCourts, setFeaturedCourts] = useState<Court[]>([]);
  const [totalCourts, setTotalCourts] = useState<number>(8);

  useEffect(() => {
    const fetchCourts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/courts');
        const data = await res.json();
        if (Array.isArray(data)) {
          setTotalCourts(data.length);
          setFeaturedCourts(data.slice(0, 4));
        }
      } catch (err) {
        console.error('Lỗi tải danh sách sân trang chủ:', err);
      }
    };
    fetchCourts();
  }, []);

  return (
    <div className="home-container">
      {/* 1. Hero Banner chính */}
      <section className="home-hero">
        <div className="home-hero__content">
          <span className="home-badge">Nền tảng đặt sân bóng đá 24/7</span>
          <h1>Đặt Sân Bóng Nhanh Chóng, Giữ Giờ Chuẩn Xác</h1>
          <p>
            Hệ thống kết nối các cụm sân cỏ tự nhiên và cỏ nhân tạo hàng đầu Việt Nam.
            Xem ảnh thực tế từng sân, kiểm tra lịch trống theo thời gian thực và xác nhận chỉ trong 30 giây.
          </p>
          <div className="home-hero__actions">
            <button
              type="button"
              className="btn-hero-primary"
              onClick={() => navigate('/booking')}
            >
              Đặt Sân Ngay
            </button>
            <button
              type="button"
              className="btn-hero-secondary"
              onClick={() => navigate('/history')}
            >
              Xem Lịch Sử Đặt Sân
            </button>
          </div>
        </div>
      </section>

      {/* 2. Dải chỉ số nổi bật */}
      <section className="home-stats">
        <div className="stat-box">
          <strong>{totalCourts}+</strong>
          <span>Cụm sân tiêu chuẩn trên toàn quốc</span>
        </div>
        <div className="stat-box">
          <strong>06:00 – 23:30</strong>
          <span>Khung giờ mở cửa linh hoạt mỗi ngày</span>
        </div>
        <div className="stat-box">
          <strong>100%</strong>
          <span>Khóa lịch tự động, không lo trùng giờ</span>
        </div>
      </section>

      {/* 3. Khu vực Sân Bóng Nổi Bật lấy từ MongoDB */}
      <section className="home-section">
        <div className="home-section__header">
          <div>
            <h2>Sân Bóng Nổi Bật</h2>
            <p>Lựa chọn các sân thi đấu chất lượng cao được nhiều đội bóng yêu thích</p>
          </div>
          <button
            type="button"
            className="btn-view-all"
            onClick={() => navigate('/booking')}
          >
            Xem tất cả {totalCourts} sân →
          </button>
        </div>

        <div className="home-courts-grid">
          {featuredCourts.map((court) => (
            <div key={court._id} className="home-court-card">
              <div className="home-court-card__img">
                <img src={court.image || '/courts/my-dinh.jpg.jpg'} alt={court.name} />
                <span className="home-court-type">Sân {court.type} người</span>
              </div>
              <div className="home-court-card__body">
                <h3>{court.name}</h3>
                <p>{court.description}</p>
                <div className="home-court-card__footer">
                  <span className="home-court-price">
                    <strong>{court.pricePerHour.toLocaleString('vi-VN')} đ</strong> / giờ
                  </span>
                  <button
                    type="button"
                    className="btn-book-mini"
                    onClick={() => navigate('/booking')}
                  >
                    Đặt lịch
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quy trình đặt sân 3 bước */}
      <section className="home-section">
        <div className="home-section__header">
          <div>
            <h2>Quy Trình Đặt Sân 3 Bước Đơn Giản</h2>
            <p>Chủ động sắp xếp lịch thi đấu cho đội bóng của bạn mọi lúc mọi nơi</p>
          </div>
        </div>

        <div className="home-steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <h3>Chọn Sân & Xem Ảnh Thực Tế</h3>
            <p>So sánh mặt sân 5, sân 7, sân 11 người, vị trí và giá thuê công khai từng giờ.</p>
          </div>
          <div className="step-card">
            <span className="step-number">02</span>
            <h3>Chọn Ngày & Khung Giờ Trống</h3>
            <p>Hệ thống hiển thị trực quan các ca còn trống và tự động khóa các giờ đã có người đặt.</p>
          </div>
          <div className="step-card">
            <span className="step-number">03</span>
            <h3>Xác Nhận Giỏ Đặt Sân</h3>
            <p>Có thể gom nhiều khung giờ cùng lúc vào giỏ và xác nhận giữ sân ngay lập tức.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;