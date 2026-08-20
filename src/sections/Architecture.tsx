import { motion } from 'framer-motion'

const LAYERS = [
  { layer: 'Layer 1', name: 'Capture' },
  { layer: 'Layer 2', name: 'Process' },
  { layer: 'Layer 3', name: 'Interface' },
]

export default function Architecture() {
  return (
    <section className="relative min-h-screen w-full bg-black flex items-center justify-center">
      <div className="max-w-3xl px-6 py-32 flex flex-col items-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0 }}
          className="text-center"
        >
          <p className="text-white/40 text-[13px] sm:text-[14px] tracking-[0.2em] uppercase mb-8">
            Architecture
          </p>
          <h2 className="text-white font-light text-[clamp(28px,6vw,56px)] leading-[1.15] tracking-[-0.02em] mb-10">
            Three layers. Zero friction.
          </h2>
          <p className="text-white/45 text-[15px] sm:text-[17px] leading-relaxed max-w-xl mx-auto">
            Sensor layer captures raw bioelectric signals. Processing layer isolates intent.
            Interface layer delivers structured output to any connected system.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-20 flex flex-col items-center gap-4 w-full"
        >
          {LAYERS.map((l) => (
            <div
              key={l.layer}
              className="w-full max-w-md h-[72px] border border-white/10 rounded-lg flex items-center justify-between px-6"
            >
              <span className="text-white/30 text-[12px] tracking-[0.15em] uppercase">
                {l.layer}
              </span>
              <span className="text-white text-[16px] sm:text-[18px] font-light">{l.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
