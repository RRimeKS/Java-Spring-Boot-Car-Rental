import { Routes, Route, Navigate } from "react-router-dom"
import Layout from "@/components/Layout"
import ProtectedRoute from "@/components/ProtectedRoute"
import LoginPage from "@/pages/LoginPage"
import RegisterPage from "@/pages/RegisterPage"
import HomePage from "@/pages/HomePage"
import CarListPage from "@/pages/CarListPage"
import CarDetailPage from "@/pages/CarDetailPage"
import MyReservationsPage from "@/pages/MyReservationsPage"
import AdminDashboard from "@/pages/AdminDashboard"

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/cars" element={<CarListPage />} />
        <Route path="/cars/:carId" element={<CarDetailPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/reservations" element={<MyReservationsPage />} />
        </Route>

        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
