import { AmbientAudioControl } from './components/AmbientAudioControl.tsx'
import { DownloadSection } from './components/DownloadSection.tsx'
import { FeaturesSection } from './components/FeaturesSection.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'

export function App() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <FeaturesSection />
        <DownloadSection />
      </main>
      <Footer />
      <AmbientAudioControl />
    </div>
  )
}

export default App
