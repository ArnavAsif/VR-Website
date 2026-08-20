import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Cinematic from './sections/Cinematic'
import Metrics from './sections/Metrics'
import Technology from './sections/Technology'
import Architecture from './sections/Architecture'
import Footer from './sections/Footer'

export default function App() {
  const [entranceComplete, setEntranceComplete] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setEntranceComplete(true), 800)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{ fontFamily: '"Space Mono", monospace' }} className="bg-black min-h-screen">
      <Navbar entranceComplete={entranceComplete} />
      <Hero entranceComplete={entranceComplete} />
      <Cinematic />
      <Metrics />
      <Technology />
      <Architecture />
      <Footer />
    </div>
  )
}
