import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import type { RootState } from '../../store/store';
import { themVaoGio, xoaKhoiGio, xoaSachGio } from '../../store/bookingSlice';
import type { KhungGio } from '../../types/booking.types';
import { layGioDaDat, guiDonDatSan } from '../../services/bookingService';
import TimeSlotPicker from '../../components/TimeSlotPicker/TimeSlotPicker';
import './Booking.css';

interface SanBong {
  id: string;
  ten: string;
  loaiSan: string;
  giaMoiGio: number;
  moTa: string;
  hinhAnh: string;
}

const ANH_MAC_DINH = '/courts/my-dinh.jpg.jpg';

const khungGioCoBan = [
  { id: 'ca-1', gioBatDau: '07:00', gioKetThuc: '08:30', heSo: 1.5 },
  { id: 'ca-2', gioBatDau: '08:30', gioKetThuc: '10:00', heSo: 1.5 },
  { id: 'ca-3', gioBatDau: '16:00', gioKetThuc: '17:30', heSo: 1.5 },
  { id: 'ca-4', gioBatDau: '17:30', gioKetThuc: '19:00', heSo: 1.5 },
  { id: 'ca-5', gioBatDau: '19:00', gioKetThuc: '20:30', heSo: 1.5 },
  { id: 'ca-6', gioBatDau: '20:30', gioKetThuc: '22:00', heSo: 1.5 },
];

const Booking: React.FC = () => {
  const dispatch = useDispatch();
  const gioHang = useSelector((state: RootState) => state.booking.gioHang);

  const homNay = new Date().toISOString().split('T')[0];

  const [danhSachSan, setDanhSachSan] = useState<SanBong[]>([]);
  const [sanDangChon, setSanDangChon] = useState<SanBong | null>(null);
  const [ngayDat, setNgayDat] = useState<string>(homNay);
  const [gioDaDat, setGioDaDat] = useState<string[]>([]);
  const [dangTaiLich, setDangTaiLich] = useState<boolean>(false);
  const [dangGuiDon, setDangGuiDon] = useState<boolean>(false);
  const [thongBao, setThongBao] = useState<{ loai: 'thanh_cong' | 'loi'; noiDung: string } | null>(null);

  // 1. Lấy danh sách sân kèm hình ảnh thực tế từ MongoDB Atlas
  useEffect(() => {
    const taiDanhSachSan = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/courts');
        const rawData = Array.isArray(res.data) ? res.data : res.data.courts || res.data.data || [];
        const dsSan: SanBong[] = rawData
          .filter((s: { status?: string }) => s.status !== 'MAINTENANCE')
          .map((s: {
            _id: string;
            name: string;
            type?: string;
            pricePerHour?: number;
            description?: string;
            imageUrl?: string;
          }) => ({
            id: s._id,
            ten: s.name,
            loaiSan: s.type ? `Sân ${s.type} người` : 'Sân tiêu chuẩn',
            giaMoiGio: s.pricePerHour || 300000,
            moTa: s.description || 'Mặt cỏ nhân tạo êm ái, hệ thống đèn chiếu sáng đạt chuẩn thi đấu.',
            hinhAnh: s.imageUrl && s.imageUrl.trim() !== '' ? s.imageUrl : ANH_MAC_DINH,
          }));

        setDanhSachSan(dsSan);
        if (dsSan.length > 0) {
          setSanDangChon(dsSan[0]);
        }
      } catch (loi) {
        console.error('Lỗi tải danh sách sân:', loi);
        setThongBao({ loai: 'loi', noiDung: 'Không tải được danh sách sân từ máy chủ.' });
      }
    };

    taiDanhSachSan();
  }, []);

  // 2. Lấy các khung giờ đã đặt của sân & ngày đang chọn
  useEffect(() => {
    if (!sanDangChon) return;

    const taiGioDaDat = async () => {
      setDangTaiLich(true);
      try {
        const duLieu = await layGioDaDat(sanDangChon.id, ngayDat);
        const danhSachGioBan = duLieu.map(
          (item: { gioBatDau?: string; startTime?: string }) => item.gioBatDau || item.startTime || ''
        );
        setGioDaDat(danhSachGioBan);
      } catch (loi) {
        console.error('Lỗi khi tải lịch sân:', loi);
        setGioDaDat([]);
      } finally {
        setDangTaiLich(false);
      }
    };

    taiGioDaDat();
  }, [sanDangChon, ngayDat]);

  const danhSachKhungGio: KhungGio[] = khungGioCoBan.map((ca) => ({
    id: ca.id,
    gioBatDau: ca.gioBatDau,
    gioKetThuc: ca.gioKetThuc,
    giaTien: Math.round((sanDangChon?.giaMoiGio || 300000) * ca.heSo),
  }));

  const maGioDangChon = sanDangChon
    ? gioHang
        .filter((item) => item.maSan === sanDangChon.id && item.ngayDat === ngayDat)
        .map((item) => item.gioBatDau)
    : [];

  const xuLyChonGio = (khungGio: KhungGio) => {
    if (!sanDangChon) return;
    setThongBao(null);
    const idMon = `${sanDangChon.id}_${ngayDat}_${khungGio.gioBatDau}`;
    const daCoTrongGio = gioHang.some((item) => item.id === idMon);

    if (daCoTrongGio) {
      dispatch(xoaKhoiGio(idMon));
    } else {
      dispatch(
        themVaoGio({
          id: idMon,
          maSan: sanDangChon.id,
          tenSan: sanDangChon.ten,
          ngayDat,
          gioBatDau: khungGio.gioBatDau,
          gioKetThuc: khungGio.gioKetThuc,
          giaTien: khungGio.giaTien,
        })
      );
    }
  };

  const tongTien = gioHang.reduce((tong, item) => tong + item.giaTien, 0);

  const xuLyDatSan = async () => {
    if (gioHang.length === 0) {
      setThongBao({ loai: 'loi', noiDung: 'Vui lòng chọn ít nhất 1 khung giờ trước khi đặt.' });
      return;
    }

    setDangGuiDon(true);
    setThongBao(null);

    try {
      const ketQua = await guiDonDatSan(gioHang);
      setThongBao({
        loai: 'thanh_cong',
        noiDung: ketQua.message || ketQua.thongBao || 'Đặt sân thành công!',
      });
      dispatch(xoaSachGio());

      if (sanDangChon) {
        const duLieuMoi = await layGioDaDat(sanDangChon.id, ngayDat);
        setGioDaDat(
          duLieuMoi.map((item: { gioBatDau?: string; startTime?: string }) => item.gioBatDau || item.startTime || '')
        );
      }
    } catch (loi: unknown) {
      const loiAxios = loi as { response?: { data?: { message?: string; thongBao?: string } } };
      const loiServer =
        loiAxios.response?.data?.message ||
        loiAxios.response?.data?.thongBao ||
        'Không thể đặt sân, vui lòng thử lại.';
      setThongBao({ loai: 'loi', noiDung: loiServer });
    } finally {
      setDangGuiDon(false);
    }
  };

  return (
    <div className="booking-container">
      {/* Banner đầu trang */}
      <header className="booking-banner">
        <div className="banner-content">
          <span className="banner-tag">Hệ thống đặt sân trực tuyến</span>
          <h1>Đặt Lịch Sân Bóng Đá</h1>
          <p>Xem hình ảnh thực tế từng sân, chọn ngày thi đấu và giữ khung giờ trống ngay lập tức</p>
        </div>
      </header>

      <div className="booking-layout">
        <section className="booking-left">
          {/* Bước 1: Danh sách thẻ sân bóng có hình ảnh thực tế */}
          <div className="section-card">
            <div className="section-title-row">
              <h2>1. Chọn Sân Thi Đấu</h2>
              <span className="section-sub">{danhSachSan.length} sân đang hoạt động</span>
            </div>

            <div className="courts-grid">
              {danhSachSan.map((san) => {
                const dangChon = sanDangChon?.id === san.id;
                return (
                  <div
                    key={san.id}
                    className={`court-card ${dangChon ? 'court-card--active' : ''}`}
                    onClick={() => {
                      setSanDangChon(san);
                      setThongBao(null);
                    }}
                  >
                    <div className="court-card__img-wrap">
                      <img
                        src={san.hinhAnh}
                        alt={san.ten}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = ANH_MAC_DINH;
                        }}
                      />
                      <span className="court-badge">{san.loaiSan}</span>
                      {dangChon && <span className="court-selected-tag">✓ Đang chọn</span>}
                    </div>

                    <div className="court-card__body">
                      <h3>{san.ten}</h3>
                      <p className="court-desc">{san.moTa}</p>
                      <div className="court-price">
                        <strong>{san.giaMoiGio.toLocaleString('vi-VN')} đ</strong>
                        <span> / giờ</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bước 2: Chọn ngày và khung giờ */}
          <div className="section-card">
            <div className="slots-top-bar">
              <div>
                <h2>2. Chọn Ngày & Khung Giờ</h2>
                {sanDangChon && (
                  <p className="selected-court-note">
                    Đang xem lịch của: <strong>{sanDangChon.ten}</strong>
                  </p>
                )}
              </div>

              <div className="date-picker-box">
                <label htmlFor="chon-ngay">Ngày đá:</label>
                <input
                  id="chon-ngay"
                  type="date"
                  min={homNay}
                  value={ngayDat}
                  onChange={(e) => setNgayDat(e.target.value)}
                />
              </div>
            </div>

            <div className="legend">
              <span><i className="dot dot-trong"></i> Còn trống</span>
              <span><i className="dot dot-chon"></i> Đang chọn</span>
              <span><i className="dot dot-ban"></i> Đã có người đặt</span>
            </div>

            {dangTaiLich ? (
              <p className="loading-text">Đang tải lịch sân...</p>
            ) : (
              <TimeSlotPicker
                danhSachKhungGio={danhSachKhungGio}
                gioDaDat={gioDaDat}
                maGioDangChon={maGioDangChon}
                khiBamChonGio={xuLyChonGio}
              />
            )}
          </div>
        </section>

        {/* Cột phải: Giỏ đặt sân */}
        <aside className="booking-right">
          <div className="cart-header">
            <h2>Giỏ Đặt Sân</h2>
            <span className="cart-count">{gioHang.length} ca</span>
          </div>

          {gioHang.length === 0 ? (
            <div className="empty-cart-box">
              <p>Chưa có khung giờ nào được chọn.</p>
              <span>Hãy bấm vào các ô khung giờ còn trống bên trái để thêm vào giỏ.</span>
            </div>
          ) : (
            <ul className="cart-list">
              {gioHang.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <strong>{item.tenSan}</strong>
                    <span>
                      Ngày {item.ngayDat} • {item.gioBatDau} - {item.gioKetThuc}
                    </span>
                    <span className="cart-item-price">
                      {item.giaTien.toLocaleString('vi-VN')} đ
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => dispatch(xoaKhoiGio(item.id))}
                    title="Xóa khung giờ này"
                  >
                    Xóa
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="cart-footer">
            <div className="total-row">
              <span>Tổng thanh toán</span>
              <strong>{tongTien.toLocaleString('vi-VN')} đ</strong>
            </div>

            {thongBao && (
              <div className={`alert-box ${thongBao.loai === 'thanh_cong' ? 'alert-success' : 'alert-error'}`}>
                {thongBao.noiDung}
              </div>
            )}

            <button
              type="button"
              className="btn-confirm"
              disabled={dangGuiDon || gioHang.length === 0}
              onClick={xuLyDatSan}
            >
              {dangGuiDon ? 'Đang xử lý...' : 'Xác Nhận Đặt Sân'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Booking;