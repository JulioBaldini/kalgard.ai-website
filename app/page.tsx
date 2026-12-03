import Hero from '@/components/Hero'
import Mission from '@/components/Mission'
import Autonomy from '@/components/Autonomy'
import Technology from '@/components/Technology'
import FieldResults from '@/components/FieldResults'
import InsideYourAircraft from '@/components/InsideYourAircraft'
import Europe from '@/components/Europe'
import Careers from '@/components/Careers'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-bedrock">
      <Hero />
      <Mission />
      <Autonomy />
      <Technology />
      <FieldResults />
      <InsideYourAircraft />
      <Europe />
      <Careers />
      <Footer />
    </main>
  )
}
