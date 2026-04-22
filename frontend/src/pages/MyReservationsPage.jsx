import { Calendar, Car as CarIcon, X } from "lucide-react"
import {
  useMyReservationsQuery,
  useCancelReservationMutation,
} from "@/features/reservation/reservationApi"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function MyReservationsPage() {
  const { data: reservations = [], isLoading } = useMyReservationsQuery()
  const [cancel, { isLoading: isCancelling }] = useCancelReservationMutation()

  const onCancel = async (id) => {
    if (!confirm("Bu rezervasyonu iptal etmek istediğinize emin misiniz?")) return
    try {
      await cancel(id).unwrap()
    } catch (err) {
      alert(err?.data?.error || "İptal başarısız")
    }
  }

  if (isLoading) return <p className="text-center text-fg-muted py-12">Yükleniyor...</p>

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold text-fg mb-8">Rezervasyonlarım</h1>

      {reservations.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <CarIcon className="mx-auto mb-4 text-fg-muted" size={48} />
            <p className="text-fg-muted">Henüz rezervasyonun yok</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {reservations.map((r) => (
            <Card key={r.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-fg">
                        {r.car?.brand?.name} · {r.car?.plateNumber}
                      </h3>
                      <Badge variant={statusVariant(r.status)}>{r.status}</Badge>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-fg-muted text-xs mb-1">Teslim alış</div>
                        <div className="text-fg flex items-center gap-1">
                          <Calendar size={14} /> {formatDate(r.pickupDate)}
                        </div>
                      </div>
                      <div>
                        <div className="text-fg-muted text-xs mb-1">İade</div>
                        <div className="text-fg flex items-center gap-1">
                          <Calendar size={14} /> {formatDate(r.returnDate)}
                        </div>
                      </div>
                      <div>
                        <div className="text-fg-muted text-xs mb-1">Toplam</div>
                        <div className="text-primary font-semibold">
                          ₺{r.totalPrice?.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {r.status === "CONFIRMED" && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onCancel(r.id)}
                      disabled={isCancelling}
                    >
                      <X size={14} /> İptal
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

function statusVariant(status) {
  switch (status) {
    case "CONFIRMED": return "success"
    case "ACTIVE": return "default"
    case "COMPLETED": return "outline"
    case "CANCELLED": return "danger"
    default: return "default"
  }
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
