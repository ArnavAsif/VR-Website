import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SynapseXLogo from './SynapseXLogo'
import SquashHamburger from './SquashHamburger'
import ScrambleText from './ScrambleText'

interface NavbarProps {
  entranceComplete: boolean
}

const NAV_LINKS = [
  { label: 'About', target: () => window.innerHeight },
  { label: 'Metrics', target: () => window.innerHeight * 2 },
]

function NavLink({ label, target }: { label: string; target: () => number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={() => window.scrollTo({ top: target(), behavior: 'smooth' })}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="text-[16px] font-normal text-white/85 hover:text-white whitespace-nowrap"
    >
      <ScrambleText text={label} isHovered={hovered} />
    </button>
  )
}

export default function Navbar({ entranceComplete }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [downloadHovered, setDownloadHovered] = useState(false)

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-4 sm:px-6 md:px-8"
    >
      {/* Desktop */}
      <div className="hidden sm:flex items-center gap-2">
        <motion.div
          whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.22)' }}
          whileTap={{ scale: 0.98 }}
          className={`h-12 px-5 bg-white/15 backdrop-blur-md rounded-[14px] items-center gap-2.5 ${
            menuOpen ? 'hidden md:flex' : 'flex'
          }`}
        >
          <SynapseXLogo className="text-white" size={18} />
          <span className="text-white text-[16px] font-medium tracking-tight">SynapseX</span>
        </motion.div>

        <motion.div
          animate={{ width: menuOpen ? 290 : 48 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="h-12 rounded-[14px] bg-white/15 backdrop-blur-md flex items-center overflow-hidden"
        >
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`flex items-center justify-center shrink-0 transition-colors ${
              menuOpen
                ? 'w-9 h-9 rounded-[11px] bg-white/10 hover:bg-white/20 ml-1.5'
                : 'w-12 h-12 rounded-[14px]'
            }`}
          >
            <SquashHamburger open={menuOpen} />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="flex items-center gap-6 px-5"
              >
                {NAV_LINKS.map((l) => (
                  <NavLink key={l.label} label={l.label} target={l.target} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Mobile */}
      <div className="flex sm:hidden items-center gap-2 flex-1">
        <motion.div
          animate={{ width: menuOpen ? 0 : 'auto', opacity: menuOpen ? 0 : 1 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="h-9 px-3.5 bg-white/15 backdrop-blur-md rounded-[10px] flex items-center gap-2 overflow-hidden shrink-0"
        >
          <SynapseXLogo className="text-white" size={14} />
          <span className="text-white text-[13px] font-medium tracking-tight whitespace-nowrap">
            SynapseX
          </span>
        </motion.div>

        <motion.div
          animate={{ width: menuOpen ? '100%' : 36 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="h-9 rounded-[10px] bg-white/15 backdrop-blur-md flex items-center overflow-hidden"
        >
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`flex items-center justify-center shrink-0 transition-colors ${
              menuOpen ? 'w-8 h-8 rounded-[9px] bg-white/10 ml-1' : 'w-9 h-9 rounded-[10px]'
            }`}
          >
            <SquashHamburger open={menuOpen} mobile />
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="flex items-center gap-5 px-4"
              >
                {NAV_LINKS.map((l) => (
                  <button
                    key={l.label}
                    onClick={() => {
                      window.scrollTo({ top: l.target(), behavior: 'smooth' })
                      setMenuOpen(false)
                    }}
                    className="text-[13px] font-normal text-white/85 whitespace-nowrap"
                  >
                    {l.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Download button */}
      <motion.button
        whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
        whileTap={{ scale: 0.97 }}
        onMouseEnter={() => setDownloadHovered(true)}
        onMouseLeave={() => setDownloadHovered(false)}
        className="h-9 sm:h-12 px-3.5 sm:px-6 bg-white rounded-full flex items-center gap-2 shrink-0"
      >
        <i className="bi bi-apple text-black text-[15px]" />
        <span className="text-black text-[13px] sm:text-[16px] font-normal">
          <ScrambleText text="Download" isHovered={downloadHovered} />
        </span>
      </motion.button>
    </motion.nav>
  )
}
