import { Link, NavLink, useNavigate } from "react-router-dom"
import { Car as CarIcon, LogOut, User as UserIcon } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useLogoutMutation } from "@/features/auth/authApi"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

export default function Header() {
  const { user, isAuthenticated, isAdmin } = useAuth()
  const [logout] = useLogoutMutation()
  const navigate = useNavigate()

  const onLogout = async () => {
    try {
      await logout().unwrap()
    } catch {
      /* ignore */
    }
    navigate("/login", { replace: true })
  }

  const navLinkClass = ({ isActive }) =>
    cn(
      "text-sm font-medium transition-colors",
      isActive ? "text-primary" : "text-fg-muted hover:text-fg"
    )

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-elevated/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-fg">
            <CarIcon size={18} />
          </div>
          <span className="font-semibold text-fg">RentaCar</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navLinkClass} end>
            Ana Sayfa
          </NavLink>
          <NavLink to="/cars" className={navLinkClass}>
            Araçlar
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/reservations" className={navLinkClass}>
              Rezervasyonlarım
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={navLinkClass}>
              Admin Panel
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="hidden sm:flex items-center gap-2 text-sm text-fg-muted">
                <UserIcon size={16} />
                <span>{user?.firstName}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                <LogOut size={16} /> Çıkış
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
                Giriş
              </Button>
              <Button size="sm" onClick={() => navigate("/register")}>
                Kayıt Ol
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
