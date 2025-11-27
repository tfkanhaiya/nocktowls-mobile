"use client"

import { useState } from "react"
import { Heart, ShoppingCart } from "lucide-react"

interface Product {
  id: number
  name: string
  image: string
  rating: number
  price: number
  originalPrice: number
  onSale: boolean
}

interface ProductCardProps {
  product: Product
  onAddToCart: () => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div className="relative group">
      {/* Product Image */}
      <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-2 aspect-square border border-gray-800">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Sale Badge */}
        {product.onSale && (
          <div className="absolute bottom-2 left-2 bg-red-600 text-white px-2 py-1 text-xs font-bold rounded">Sale</div>
        )}

        {/* Like Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-2 right-2 bg-black/50 p-2 rounded-full hover:bg-black transition"
        >
          <Heart size={16} fill={isLiked ? "#ef4444" : "none"} color={isLiked ? "#ef4444" : "#fff"} />
        </button>
      </div>

      {/* Product Info */}
      <h3 className="text-xs font-bold uppercase tracking-wider mb-1 line-clamp-2">{product.name}</h3>

      {/* Rating */}
      <div className="flex gap-0.5 mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < product.rating ? "⭐" : "☆"}></span>
        ))}
      </div>

      {/* Price */}
      <div className="flex gap-2 items-center mb-2">
        <span className="text-sm font-bold">₹{product.price.toLocaleString()}</span>
        <span className="text-xs text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={onAddToCart}
        className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 rounded transition flex items-center justify-center gap-1"
      >
        <ShoppingCart size={14} />
        Add
      </button>
    </div>
  )
}
