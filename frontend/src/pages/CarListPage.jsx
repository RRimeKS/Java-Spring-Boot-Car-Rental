import { Link, useSearchParams } from "react-router-dom"
import { Calendar, Fuel, Gauge, Settings, Users } from "lucide-react"
import { useListCarsQuery, useListAvailableCarsQuery } from "@/features/car/carApi"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import SearchBar from "@/components/SearchBar"

export default function CarListPage() {
  const [searchParams] = useSearchParams()
  const pickupDate = searchParams.get("pickupDate")
  const returnDate = searchParams.get("returnDate")
  const isSearchMode = !!pickupDate && !!returnDate

  const allQuery = useListCarsQuery(undefined, { skip: isSearchMode })
  const availQuery = useListAvailableCarsQuery(
    { pickupDate, returnDate },
    { skip: !isSearchMode }
  )

  const cars = isSearchMode ? availQuery.data : allQuery.data
  const isLoading = isSearchMode ? availQuery.isLoading : allQuery.isLoading
  const isError = isSearchMode ? availQuery.isError : allQuery.isError

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-fg mb-2">
          {isSearchMode ? "Müsait Araçlar" : "Tüm Araçlar"}
        </h1>
        {isSearchMode ? (
          <p className="text-fg-muted text-sm flex items-center gap-2">
            <Calendar size={14} />
            {formatDate(pickupDate)} → {formatDate(returnDate)}
          </p>
        ) : (
          <p className="text-fg-muted">Filodaki araçlarımız</p>
        )}
      </div>

      {/* Search bar — inline, marjin sifir */}
      <div className="mb-10">
        <SearchBarInline />
      </div>

      {isLoading && (
        <p className="text-center text-fg-muted py-12">Araçlar yükleniyor...</p>
      )}

      {isError && (
        <p className="text-center text-danger py-12">Araçlar yüklenemedi</p>
      )}

      {!isLoading && !isError && (!cars || cars.length === 0) && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-fg-muted">
              {isSearchMode
                ? "Seçilen tarihler için müsait araç bulunamadı"
                : "Henüz araç yok"}
            </p>
          </CardContent>
        </Card>
      )}

      {!isLoading && cars && cars.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <Link key={car.id} to={`/cars/${car.id}`}>
              <Card className="hover:border-primary transition-all hover:shadow-xl cursor-pointer overflow-hidden group">
                <div className="h-48 bg-bg-hover flex items-center justify-center overflow-hidden">
                  {car.imageUrl ? (
                    <img
                      src={car.imageUrl}
                      alt={car.plateNumber}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="text-fg-muted text-sm">Resim yok</div>
                  )}
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-fg">
                      {car.brand?.name} · {car.year}
                    </h3>
                    <Badge variant={car.status === "AVAILABLE" ? "success" : "warning"}>
                      {car.status === "AVAILABLE" ? "Müsait" :
                       car.status === "RESERVED" ? "Rezerve" : car.status}
                    </Badge>
                  </div>

                  <p className="text-sm text-fg-muted mb-4">{car.plateNumber}</p>

                  <div className="grid grid-cols-2 gap-2 text-xs text-fg-muted mb-4">
                    <div className="flex items-center gap-1.5">
                      <Settings size={14} /> {car.transmission}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Fuel size={14} /> {car.fuelType}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users size={14} /> {car.seatCount} koltuk
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Gauge size={14} /> {car.mileage?.toLocaleString()} km
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between pt-4 border-t border-border">
                    <span className="text-2xl font-bold text-primary">
                      ₺{car.dailyPrice?.toLocaleString()}
                    </span>
                    <span className="text-xs text-fg-muted">/gün</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

// Inline versiyon — negatif margin yok (container icinde)
function SearchBarInline() {
  return (
    <div className="relative">
      <div className="rounded-2xl bg-bg-elevated border border-border shadow-lg p-6">
        <SearchBar />
      </div>
    </div>
  )
}

function formatDate(iso) {
  if (!iso) return ""
  return new Date(iso).toLocaleString("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}
