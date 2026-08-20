import SynapseXLogo from '../components/SynapseXLogo'

const VIDEO_5 =
  'https://cdn.shopify.com/videos/c/o/v/c971ec60341e455da5184c8fe6c52b8c.mp4'

export default function Footer() {
  return (
    <footer className="relative w-full bg-black overflow-hidden">
      <div className="flex flex-col md:flex-row min-h-[400px]">
        <div className="w-full md:w-1/2 h-[300px] md:h-auto">
          <video
            src={VIDEO_5}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-between p-10 sm:p-16">
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <SynapseXLogo className="text-white/70" size={18} />
              <span className="text-white/70 text-[15px] font-medium tracking-tight">
                SynapseX
              </span>
            </div>
            <p className="text-white/40 text-[14px] sm:text-[15px] leading-relaxed max-w-sm">
              The next evolution of human-machine interaction. Built for those who refuse to be
              limited by biology alone.
            </p>
          </div>

          <p className="text-white/25 text-[12px] mt-12">
            (c) 2026 SynapseX Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
