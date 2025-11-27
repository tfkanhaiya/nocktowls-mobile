import { Mail, MessageCircle, Facebook, Instagram, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 text-white mt-16">
      {/* Main Footer Content */}
      <div className="px-4 py-12 max-w-md mx-auto">
        <div className="space-y-12">
          {/* Logo and Brand Info */}
          <div className="space-y-4 text-center">
            <img
              src="//noctowls.com/cdn/shop/files/logo.png?v=1757503029&width=190"
              alt="Noctowls - India's best deskmat shop"
              width={120}
              height={70}
              className="mx-auto"
            />
            <div className="space-y-2 text-sm">
              <h2 className="text-lg font-semibold">Noctowls</h2>
              <p className="text-zinc-400">
                Noctowls is a creator-first brand crafting premium deskmats and workspace gear.
              </p>
              <div className="space-y-1 text-zinc-300 text-xs">
                <p className="font-semibold">Contact Us:</p>
                <div className="flex items-center justify-center gap-2">
                  <MessageCircle size={14} />
                  <span>Whatsapp: 8348341112 (Not for Calling)</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Mail size={14} />
                  <span>help.noctowls@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Quick Links</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href="/search" className="hover:text-red-500 transition-colors">
                  Search
                </a>
              </li>
            </ul>
          </div>

          {/* Information Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Information</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Follow Us</h3>
            <div className="flex justify-center gap-6">
              <a
                href="https://www.facebook.com/share/1H1oTfrnJf/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-red-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/noctowls.mats/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-red-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.youtube.com/@techboxhindi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-red-500 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-zinc-800 px-4 py-6">
        <div className="max-w-md mx-auto text-center text-xs text-zinc-500 space-y-2">
          <p>
            © 2025,{" "}
            <a href="/" className="hover:text-red-500 transition-colors">
              Noctowls
            </a>
          </p>
          <p>
            <a
              href="https://www.shopify.com"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="hover:text-red-500 transition-colors"
            >
              Powered by Shopify
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
