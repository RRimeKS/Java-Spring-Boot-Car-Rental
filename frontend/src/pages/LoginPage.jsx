import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Car } from "lucide-react"
import { useLoginMutation } from "@/features/auth/authApi"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export default function LoginPage() {
  const [login, { isLoading }] = useLoginMutation()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || "/"

  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await login(form).unwrap()
      navigate(from, { replace: true })
    } catch (err) {
      setError(err?.data?.error || "Giriş başarısız")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-bg">
      <Card className="w-full max-w-md">
        <CardContent className="p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-fg">
              <Car size={22} />
            </div>
            <span className="text-2xl font-bold text-fg">RentaCar</span>
          </div>

          <h1 className="text-xl font-semibold text-fg mb-1">Hoş geldin</h1>
          <p className="text-sm text-fg-muted mb-6">Hesabına giriş yap</p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">E-posta</Label>
              <Input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                required
              />
            </div>

            <div>
              <Label htmlFor="password">Şifre</Label>
              <Input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={onChange}
                required
              />
            </div>

            {error && (
              <p className="text-sm text-danger" role="alert">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Giriş yapılıyor..." : "Giriş yap"}
            </Button>
          </form>

          <p className="text-sm text-fg-muted text-center mt-6">
            Hesabın yok mu?{" "}
            <Link to="/register" className="text-primary hover:underline font-medium">
              Kayıt ol
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
