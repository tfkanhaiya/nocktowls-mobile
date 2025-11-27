"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const promos = [
  { id: 1, text: "🎁 ASSURED GIFT FOR THE FIRST 150 ORDERS", badge: "LIVE NOW" },
  { id: 2, text: "🎁 *FIRST 150 ORDERS GET A FREE ANIME KEYCHAIN" },
  { id: 3, text: "🎁 *BUY 2 & GET A FREE ANIME FIGURE (WORTH ₹299)*" },
  { id: 4, text: "🎁 *BUY3 & GET A FREE ANIME FIGURE*" },
]

export default function PromoCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % promos.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative bg-red-600 text-white py-3 px-4 overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => setCurrent((prev) => (prev - 1 + promos.length) % promos.length)}
          className="flex-shrink-0"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex-1 text-center text-sm font-semibold overflow-hidden">
          <div className="animate-pulse">{promos[current].text}</div>
        </div>

        <button onClick={() => setCurrent((prev) => (prev + 1) % promos.length)} className="flex-shrink-0">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}
