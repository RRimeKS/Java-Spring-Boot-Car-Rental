import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&q=80",
    title: "Özgürlüğünü Kirala",
    subtitle: "Premium araçlarımızla unutulmaz yolculuklar seni bekliyor",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80",
    title: "Her Bütçeye Uygun",
    subtitle: "Ekonomik seçeneklerden lüks araçlara kadar geniş filo",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80",
    title: "Güvenli ve Konforlu",
    subtitle: "Tam sigortalı, bakımlı araçlar ile endişesiz seyahat",
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length)
    }, 5500)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto max-w-7xl px-4 sm:px-8">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4 backdrop-blur-sm border border-secondary/40">
                  RentaCar
                </span>
                <h1 className="text-4xl sm:text-6xl font-bold text-white leading-tight mb-4">
                  {slide.title}
                </h1>
                <p className="text-white/80 text-base sm:text-lg max-w-lg">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-24 left-0 right-0 flex justify-center z-20">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === current ? "w-8 bg-secondary" : "w-3 bg-white/40 hover:bg-white/60"
              )}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
