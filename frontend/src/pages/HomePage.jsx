import { Link } from "react-router-dom"
import { Clock, Shield, ThumbsUp, Wallet } from "lucide-react"
import HeroCarousel from "@/components/HeroCarousel"
import SearchBar from "@/components/SearchBar"
import { useListCarsQuery } from "@/features/car/carApi"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    icon: Shield,
    title: "Güvenli Kiralama",
    desc: "Tüm araçlarımız tam kasko sigortalı ve düzenli bakımlı",
  },
  {
    icon: Wallet,
    title: "Uygun Fiyat",
    desc: "Rekabetçi günlük fiyatlar, ek ücretsiz şeffaf faturalama",
  },
  {
    icon: Clock,
    title: "Hızlı Rezervasyon",
    desc: "Birkaç tıkla online rezervasyon, anında onay",
  },
  {
    icon: ThumbsUp,
    title: "7/24 Destek",
    desc: "Yol yardım ve müşteri hizmetleri her zaman yanınızda",
  },
]

export default function HomePage() {
  const { data: cars = [] } = useListCarsQuery()
  const featured = cars.slice(0, 6)

  return (
    <div>
      <HeroCarousel />

      {/* Overlapping search bar */}
      <section className="relative z-20 container mx-auto max-w-7xl px-4 -mt-20 sm:-mt-16">
        <div className="rounded-2xl bg-bg-elevated/95 backdrop-blur-xl border border-border shadow-2xl p-6 sm:p-8">
          <SearchBar />
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto max-w-7xl px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-fg mb-3">Neden Bizi Seçmelisiniz?</h2>
          <p className="text-fg-muted">Kiralama sürecinin her adımında yanınızdayız</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <Card key={f.title} className="hover:border-primary transition-colors">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                  <f.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-fg mb-2">{f.title}</h3>
                <p className="text-sm text-fg-muted">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured cars */}
      {featured.length > 0 && (
        <section className="bg-bg-elevated border-y border-border">
          <div className="container mx-auto max-w-7xl px-4 py-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-fg mb-2">Öne Çıkan Araçlar</h2>
                <p className="text-fg-muted">Filomuzdan seçmeler</p>
              </div>
              <Link to="/cars" className="text-primary hover:underline text-sm font-medium">
                Tümünü gör →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((car) => (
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
                          {car.status === "AVAILABLE" ? "Müsait" : car.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-fg-muted mb-4">{car.transmission} · {car.fuelType}</p>
                      <div className="flex items-baseline justify-between pt-3 border-t border-border">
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
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="container mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-primary-hover text-primary-fg p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Hazır mısın?</h2>
          <p className="text-primary-fg/80 mb-6 max-w-xl mx-auto">
            Hemen aracını seç, dakikalar içinde rezervasyonunu tamamla
          </p>
          <Link
            to="/cars"
            className="inline-flex items-center h-11 px-8 rounded-lg bg-primary-fg text-primary font-semibold hover:opacity-90 transition"
          >
            Araçları keşfet
          </Link>
        </div>
      </section>
    </div>
  )
}
