import { useState } from "react"
import { useListBrandsQuery, useCreateBrandMutation, useDeleteBrandMutation } from "@/features/brand/brandApi"
import { useListCarsQuery } from "@/features/car/carApi"
import { useAllReservationsQuery } from "@/features/reservation/reservationApi"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Trash2 } from "lucide-react"

export default function AdminDashboard() {
  const { data: brands = [] } = useListBrandsQuery()
  const { data: cars = [] } = useListCarsQuery()
  const { data: reservations = [] } = useAllReservationsQuery()
  const [createBrand, { isLoading: isCreating }] = useCreateBrandMutation()
  const [deleteBrand] = useDeleteBrandMutation()

  const [brandName, setBrandName] = useState("")
  const [error, setError] = useState(null)

  const onCreateBrand = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await createBrand({ name: brandName }).unwrap()
      setBrandName("")
    } catch (err) {
      setError(err?.data?.error || "Marka eklenemedi")
    }
  }

  const onDeleteBrand = async (id) => {
    if (!confirm("Bu markayı silmek istediğinize emin misiniz?")) return
    try {
      await deleteBrand(id).unwrap()
    } catch (err) {
      alert(err?.data?.error || "Silinemedi")
    }
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-fg mb-2">Admin Panel</h1>
        <p className="text-fg-muted">Sistemi buradan yönet</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Markalar" value={brands.length} />
        <StatCard label="Araçlar" value={cars.length} />
        <StatCard label="Rezervasyonlar" value={reservations.length} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Marka Yönetimi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={onCreateBrand} className="flex gap-2 items-end">
            <div className="flex-1">
              <Label htmlFor="brandName">Yeni marka adı</Label>
              <Input
                id="brandName"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="BMW"
                required
              />
            </div>
            <Button type="submit" disabled={isCreating}>Ekle</Button>
          </form>

          {error && <p className="text-sm text-danger">{error}</p>}

          <div className="space-y-2">
            {brands.map((b) => (
              <div key={b.id} className="flex items-center justify-between p-3 border border-border rounded-md">
                <span className="text-fg">{b.name}</span>
                <Button variant="ghost" size="icon" onClick={() => onDeleteBrand(b.id)}>
                  <Trash2 size={16} />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Son Rezervasyonlar</CardTitle>
        </CardHeader>
        <CardContent>
          {reservations.length === 0 ? (
            <p className="text-fg-muted text-sm">Rezervasyon yok</p>
          ) : (
            <div className="space-y-2">
              {reservations.slice(0, 10).map((r) => (
                <div key={r.id} className="flex items-center justify-between p-3 border border-border rounded-md">
                  <div>
                    <div className="font-medium text-fg">
                      #{r.id} · {r.car?.brand?.name} · {r.car?.plateNumber}
                    </div>
                    <div className="text-xs text-fg-muted">
                      {r.user?.firstName} {r.user?.lastName} · ₺{r.totalPrice?.toLocaleString()}
                    </div>
                  </div>
                  <Badge variant={r.status === "CONFIRMED" ? "success" : "outline"}>
                    {r.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({ label, value }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="text-sm text-fg-muted mb-1">{label}</div>
        <div className="text-3xl font-bold text-fg">{value}</div>
      </CardContent>
    </Card>
  )
}
