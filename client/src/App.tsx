import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Booking from "./pages/Booking/Booking";
import BookingHistory from "./pages/BookingHistory/BookingHistory";
import AdminCourts from "./pages/AdminCourts/AdminCourts";
import type { UserRole } from "./types/user.types";
import "./App.css";

const ROLE_LABEL: Record<UserRole, string> = {
  admin: "Quản trị viên",
  user: "Người dùng",
};

// Khung chung có thanh điều hướng chuyển qua lại giữa tất cả các trang
function MainLayout() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div
          className="app-header__brand"
          style={{ display: "flex", gap: "20px", alignItems: "center" }}
        >
          <Link
            to="/"
            style={{
              color: "#fff",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            ⚽ Đặt Sân Bóng
          </Link>
          <nav style={{ display: "flex", gap: "16px" }}>
            <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
              Trang chủ
            </Link>
            <Link
              to="/booking"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Đặt sân
            </Link>
            <Link
              to="/history"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Lịch sử
            </Link>
            {user?.role === "admin" && (
              <Link
                to="/admin/courts"
                style={{ color: "#fff", textDecoration: "none" }}
              >
                Quản lý sân
              </Link>
            )}
          </nav>
        </div>

        <div className="app-header__user">
          <span>{user?.fullName}</span>
          {user && (
            <span className="app-header__role">{ROLE_LABEL[user.role]}</span>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            style={{
              background: "rgba(255, 255, 255, 0.18)",
              color: "#fff",
              border: "1px solid rgba(255, 255, 255, 0.35)",
              borderRadius: "6px",
              padding: "5px 10px",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            {theme === "light" ? "🌙 Tối" : "☀️ Sáng"}
          </button>
          <button type="button" className="app-logout" onClick={logout}>
            Đăng xuất
          </button>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/history" element={<BookingHistory />} />

                {/* Chỉ admin mới vào được trang quản lý sân */}
                <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                  <Route path="/admin/courts" element={<AdminCourts />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </Provider>
  );
}
