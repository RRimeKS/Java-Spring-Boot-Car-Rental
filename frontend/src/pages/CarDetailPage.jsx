import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Calendar } from "lucide-react"
import { useGetCarQuery } from "@/features/car/carApi"
import { useCreateReservationMutation } from "@/features/reservation/reservationApi"
import { useAuth } from "@/hooks/useAuth"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function CarDetailPage() {
  const { carId } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { data: car, isLoading, isError } = useGetCarQuery(carId)
  const [createReservation, { isLoading: isCreating }] = useCreateReservationMutation()

  const [pickup, setPickup] = useState("")
  const [ret, setRet] = useState("")
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const onReserve = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: `/cars/${carId}` } } })
      return
    }
    try {
      await createReservation({
        carId: Number(carId),
        pickupDate: pickup,
        returnDate: ret,
      }).unwrap()
      setSuccess("Rezervasyon oluşturuldu!")
      setTimeout(() => navigate("/reservations"), 1500)
    } catch (err) {
      setError(err?.data?.error || "Rezervasyon başarısız")
    }
  }

  if (isLoading) return <p className="text-center text-fg-muted py-12">Yükleniyor...</p>
  if (isError || !car) return <p className="text-center text-danger py-12">Araç bulunamadı</p>

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft size={16} /> Geri
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden">
            <div className="h-80 bg-bg-hover flex items-center justify-center">
              {car.imageUrl ? (
                <img src={car.imageUrl} alt={car.plateNumber} className="h-full w-full object-cover" />
              ) : (
                <div className="text-fg-muted">Resim yok</div>
              )}
            </div>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold text-fg">
                  {car.brand?.name} · {car.year}
                </h1>
                <Badge variant={car.status === "AVAILABLE" ? "success" : "warning"}>
                  {car.status}
                </Badge>
              </div>
              <p className="text-fg-muted mb-6">{car.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Stat label="Plaka" value={car.plateNumber} />
                <Stat label="Vites" value={car.transmission} />
                <Stat label="Yakıt" value={car.fuelType} />
                <Stat label="Renk" value={car.color} />
                <Stat label="Koltuk" value={car.seatCount} />
                <Stat label="KM" value={car.mileage?.toLocaleString()} />
                <Stat label="Yıl" value={car.year} />
                <Stat label="Durum" value={car.status} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <div className="mb-6">
                <span className="text-3xl font-bold text-primary">
                  ₺{car.dailyPrice?.toLocaleString()}
                </span>
                <span className="text-fg-muted"> / gün</span>
              </div>

              <form onSubmit={onReserve} className="space-y-4">
                <div>
                  <Label htmlFor="pickup">
                    <Calendar size={14} className="inline mr-1" /> Teslim alış
                  </Label>
                  <Input
                    id="pickup"
                    type="datetime-local"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="return">
                    <Calendar size={14} className="inline mr-1" /> İade
                  </Label>
                  <Input
                    id="return"
                    type="datetime-local"
                    value={ret}
                    onChange={(e) => setRet(e.target.value)}
                    required
                  />
                </div>

                {error && <p className="text-sm text-danger">{error}</p>}
                {success && <p className="text-sm text-success">{success}</p>}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isCreating || car.status !== "AVAILABLE"}
                >
                  {!isAuthenticated
                    ? "Rezervasyon için giriş yap"
                    : car.status !== "AVAILABLE"
                    ? "Araç müsait değil"
                    : isCreating
                    ? "Oluşturuluyor..."
                    : "Rezerve et"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-xs text-fg-muted uppercase tracking-wide">{label}</div>
      <div className="text-sm font-medium text-fg mt-1">{value}</div>
    </div>
  )
}
