import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Car } from "lucide-react"
import { useLoginMutation, useRegisterMutation } from "@/features/auth/authApi"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export default function RegisterPage() {
  const [registerUser, { isLoading: isReg }] = useRegisterMutation()
  const [login, { isLoading: isLog }] = useLoginMutation()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
  })
  const [error, setError] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await registerUser(form).unwrap()
      await login({ email: form.email, password: form.password }).unwrap()
      navigate("/", { replace: true })
    } catch (err) {
      setError(err?.data?.error || "Kayıt başarısız")
    }
  }

  const isLoading = isReg || isLog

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

          <h1 className="text-xl font-semibold text-fg mb-1">Hesap oluştur</h1>
          <p className="text-sm text-fg-muted mb-6">Birkaç saniye sürer</p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="firstName">Ad</Label>
                <Input id="firstName" name="firstName" value={form.firstName}
                       onChange={onChange} required />
              </div>
              <div>
                <Label htmlFor="lastName">Soyad</Label>
                <Input id="lastName" name="lastName" value={form.lastName}
                       onChange={onChange} required />
              </div>
            </div>

            <div>
              <Label htmlFor="email">E-posta</Label>
              <Input id="email" type="email" name="email" value={form.email}
                     onChange={onChange} required />
            </div>

            <div>
              <Label htmlFor="phoneNumber">Telefon</Label>
              <Input id="phoneNumber" name="phoneNumber" value={form.phoneNumber}
                     onChange={onChange} required />
            </div>

            <div>
              <Label htmlFor="password">Şifre</Label>
              <Input id="password" type="password" name="password"
                     value={form.password} onChange={onChange} required minLength={6} />
            </div>

            {error && <p className="text-sm text-danger">{error}</p>}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Oluşturuluyor..." : "Kayıt ol"}
            </Button>
          </form>

          <p className="text-sm text-fg-muted text-center mt-6">
            Zaten hesabın var mı?{" "}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Giriş yap
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
