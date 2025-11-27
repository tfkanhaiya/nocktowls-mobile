"use client"

import { useState } from "react"
import Header from "./components/Header"
import PromoCarousel from "./components/PromoCarousel"
import VideoHero from "./components/VideoHero"
import ProductGrid from "./components/ProductGrid"
import FloatingCart from "./components/FloatingCart"
import Footer from "./components/Footer"

export default function App() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden flex flex-col">
      <Header cartCount={cartCount} />
      <PromoCarousel />
      <VideoHero />
      <ProductGrid onAddToCart={() => setCartCount((c) => c + 1)} />
      <Footer />
      <FloatingCart count={cartCount} />
    </main>
  )
}
