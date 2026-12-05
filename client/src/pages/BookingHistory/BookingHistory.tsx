/* eslint-disable */
import React, { useEffect, useState } from 'react';
import { SearchFilterBar } from '../../components/SearchFilterBar/SearchFilterBar';
import { Pagination } from '../../components/Pagination/Pagination';
import { dichVuLichSu } from '../../services/historyService';
import {
  BO_LOC_MAC_DINH,
  type BoLocLichSu,
  type DonDatSan,
  type ThongTinPhanTrang,
} from '../../types/history.types';
import './BookingHistory.css';

const SO_DON_MOI_TRANG = 5;

// Đổi "2026-11-20" thành "20/11/2026"
const dinhDangNgay = (ngay: string) => {
  const [nam, thang, ngayTrongThang] = ngay.split('-');
  return `${ngayTrongThang}/${thang}/${nam}`;
};

export const BookingHistory: React.FC = () => {
  const [boLoc, setBoLoc] = useState<BoLocLichSu>(BO_LOC_MAC_DINH);
  const [trang, setTrang] = useState(1);
  const [danhSachDon, setDanhSachDon] = useState<DonDatSan[]>([]);
  const [phanTrang, setPhanTrang] = useState<ThongTinPhanTrang>({
    trangHienTai: 1,
    tongSoDon: 0,
    tongSoTrang: 1,
  });
  const [dangTai, setDangTai] = useState(false);
  const [loi, setLoi] = useState('');

  // Tải lịch sử mỗi khi đổi bộ lọc hoặc đổi trang
  const taiLichSu = async () => {
    setDangTai(true);
    setLoi('');
    try {
      const ketQua = await dichVuLichSu.layLichSu(boLoc, trang, SO_DON_MOI_TRANG);
      setDanhSachDon(ketQua.duLieu);
      setPhanTrang(ketQua.phanTrang);
    } catch {
      setDanhSachDon([]);
      setLoi('Không tải được lịch sử đặt sân!');
    } finally {
      setDangTai(false);
    }
  };

  useEffect(() => {
    taiLichSu();
  }, [boLoc, trang]);

  // Bấm Lọc: áp dụng bộ lọc mới và quay về trang 1
  const xuLyDoiBoLoc = (boLocMoi: BoLocLichSu) => {
    setBoLoc(boLocMoi);
    setTrang(1);
  };

  return (
    <div className="ls-container">
      <header className="ls-banner">
        <span className="ls-banner-tag">Hệ thống đặt sân trực tuyến</span>
        <h1>Lịch Sử Đặt Sân</h1>
        <p>Xem lại các ca đã đặt, tìm kiếm theo tên sân và lọc theo trạng thái.</p>
      </header>

      <div className="ls-card">
        <div className="ls-title-row">
          <h2>Danh sách đơn đặt</h2>
          <span className="ls-pill">{phanTrang.tongSoDon} đơn</span>
        </div>

        <SearchFilterBar boLoc={boLoc} khiLoc={xuLyDoiBoLoc} />

        {loi && <div className="ls-error">{loi}</div>}

        {dangTai ? (
          <p className="ls-note">Đang tải dữ liệu...</p>
        ) : danhSachDon.length === 0 ? (
          <p className="ls-note">Không có đơn đặt sân nào phù hợp.</p>
        ) : (
          <div className="ls-table-wrap">
            <table className="ls-table">
              <thead>
                <tr>
                  <th>Ngày</th>
                  <th>Khung giờ</th>
                  <th>Sân</th>
                  <th>Giá tiền</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {danhSachDon.map((don) => (
                  <tr key={don._id}>
                    <td>{dinhDangNgay(don.ngayDat)}</td>
                    <td>
                      {don.gioBatDau} - {don.gioKetThuc}
                    </td>
                    <td>{don.tenSan}</td>
                    <td className="ls-price">{don.giaTien.toLocaleString('vi-VN')} đ</td>
                    <td>
                      <span
                        className={`ls-badge ${
                          don.trangThai === 'da_huy' ? 'ls-badge-cancel' : 'ls-badge-ok'
                        }`}
                      >
                        {don.trangThai === 'da_huy' ? 'Đã hủy' : 'Đã xác nhận'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination
          trangHienTai={phanTrang.trangHienTai}
          tongSoTrang={phanTrang.tongSoTrang}
          khiDoiTrang={setTrang}
        />
      </div>
    </div>
  );
};

export default BookingHistory;