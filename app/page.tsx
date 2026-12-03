import Hero from '@/components/Hero'
import Partners from '@/components/Partners'
import Mission from '@/components/Mission'
import Highlights from '@/components/Highlights'
import Autonomy from '@/components/Autonomy'
import Module from '@/components/Module'
import Open from '@/components/Open'
import FieldResults from '@/components/FieldResults'
import Company from '@/components/Company'
import Careers from '@/components/Careers'
import Footer from '@/components/Footer'

// Backgrounds: dark, then light for Mission and Highlights, then dark to the
// end (two changes).
export default function Home() {
  return (
    <main className="min-h-screen bg-bedrock">
      <Hero />
      <Partners />
      <Mission />
      <Highlights />
      <Autonomy />
      <Module />
      <Open />
      <FieldResults />
      <Company />
      <Careers />
      <Footer />
    </main>
  )
}
