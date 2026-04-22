import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Calendar, Search } from "lucide-react"
import { Button } from "./ui/button"

function getDateString(offset = 0, hour = 10) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  d.setHours(hour, 0, 0, 0)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  const hh = String(d.getHours()).padStart(2, "0")
  const mi = String(d.getMinutes()).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}`
}

// Sadece form — wrapper disaridan verilecek (HomePage overlap, CarListPage inline)
export default function SearchBar() {
  const navigate = useNavigate()
  const [pickup, setPickup] = useState(getDateString(1, 10))
  const [ret, setRet] = useState(getDateString(4, 10))
  const [error, setError] = useState(null)

  const minDate = getDateString(0, new Date().getHours())

  const onSearch = (e) => {
    e.preventDefault()
    setError(null)
    if (!pickup || !ret) {
      setError("Tarih seçimi zorunludur")
      return
    }
    if (new Date(ret) <= new Date(pickup)) {
      setError("İade tarihi teslim alış tarihinden sonra olmalı")
      return
    }

    const pickupISO = `${pickup}:00`
    const returnISO = `${ret}:00`
    const params = new URLSearchParams({ pickupDate: pickupISO, returnDate: returnISO })
    navigate(`/cars?${params.toString()}`)
  }

  return (
    <form onSubmit={onSearch}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] gap-4 items-end">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-fg mb-2">
            <Calendar size={16} className="text-primary" /> Teslim alış tarihi
          </label>
          <input
            type="datetime-local"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            min={minDate}
            className="w-full h-12 px-4 rounded-lg border border-border bg-input text-fg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-fg mb-2">
            <Calendar size={16} className="text-primary" /> İade tarihi
          </label>
          <input
            type="datetime-local"
            value={ret}
            onChange={(e) => setRet(e.target.value)}
            min={pickup || minDate}
            className="w-full h-12 px-4 rounded-lg border border-border bg-input text-fg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <Button type="submit" variant="secondary" size="lg" className="h-12 px-8">
          <Search size={18} /> Ara
        </Button>
      </div>

      {error && (
        <p className="text-sm text-danger mt-3" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
