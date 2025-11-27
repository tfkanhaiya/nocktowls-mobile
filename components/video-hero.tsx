"use client"

export default function VideoHero() {
  return (
    <div className="relative w-full bg-black py-6 px-4">
      <div className="w-full max-w-full mx-auto rounded-lg overflow-hidden shadow-2xl">
        <video
          playsInline
          autoPlay
          loop
          muted
          className="w-full h-auto block"
          poster="https://noctowls.com/cdn/shop/files/preview_images/6e50dd838d174c26ac91cd4bae030257.thumbnail.0000000000_800x.jpg?v=1762318161"
        >
          <source
            src="https://noctowls.com/cdn/shop/videos/c/vp/6e50dd838d174c26ac91cd4bae030257/6e50dd838d174c26ac91cd4bae030257.HD-1080p-7.2Mbps-61699876.mp4?v=0"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="absolute inset-0 flex items-end justify-center pb-6">
        <div className="bg-gradient-to-t from-black to-transparent w-full py-6 px-4">
          <p className="text-center text-sm font-semibold text-red-500">FEATURED COLLECTION</p>
          <h2 className="text-center text-lg font-bold text-white mt-1">Premium Anime Merch</h2>
        </div>
      </div>
    </div>
  )
}
