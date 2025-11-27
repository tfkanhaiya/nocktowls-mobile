"use client"
import ProductCard from "./product-card"

const products = [
  {
    id: 1,
    name: "CHAINS OF DESIRE",
    image: "/anime-merchandise-desk-mat-red-black.jpg",
    rating: 4,
    price: 649,
    originalPrice: 1199,
    onSale: true,
  },
  {
    id: 2,
    name: "VENOMOUS INSTINCT",
    image: "/anime-character-figure.jpg",
    rating: 5,
    price: 649,
    originalPrice: 1199,
    onSale: true,
  },
  {
    id: 3,
    name: "ZENSETSU'S WHISPER",
    image: "/anime-gaming-gear-desk-setup.jpg",
    rating: 5,
    price: 649,
    originalPrice: 1199,
    onSale: true,
  },
  {
    id: 4,
    name: "DEATH'S GARDEN",
    image: "/anime-collector-mouse-pad.jpg",
    rating: 5,
    price: 649,
    originalPrice: 1199,
    onSale: true,
  },
  {
    id: 5,
    name: "KAGEROU FUJI",
    image: "/anime-mystical-art-print.jpg",
    rating: 5,
    price: 649,
    originalPrice: 1199,
    onSale: true,
  },
  {
    id: 6,
    name: "ECHOES OF ANSARD",
    image: "/anime-dark-landscape.jpg",
    rating: 5,
    price: 649,
    originalPrice: 1199,
    onSale: true,
  },
  {
    id: 7,
    name: "INFERNAL DEAMON",
    image: "/anime-fire-character.jpg",
    rating: 5,
    price: 649,
    originalPrice: 1199,
    onSale: true,
  },
  {
    id: 8,
    name: "SILENT KATANA",
    image: "/anime-warrior-silhouette.jpg",
    rating: 5,
    price: 649,
    originalPrice: 1199,
    onSale: true,
  },
]

interface ProductGridProps {
  onAddToCart: () => void
}

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
  return (
    <section className="px-4 py-8">
      <div className="grid grid-cols-2 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}
