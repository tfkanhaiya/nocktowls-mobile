import { ShoppingCart, MessageCircle } from "lucide-react"

interface FloatingCartProps {
  count: number
}

export default function FloatingCart({ count }: FloatingCartProps) {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-30">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition shadow-lg"
      >
        <MessageCircle size={24} />
      </a>

      {/* Cart Button */}
      <button className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition shadow-lg relative">
        <ShoppingCart size={24} />
        {count > 0 && (
          <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
            {count}
          </span>
        )}
      </button>
    </div>
  )
}
