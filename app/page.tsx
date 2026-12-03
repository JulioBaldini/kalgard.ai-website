import Hero from '@/components/Hero'
import PartnersMarquee from '@/components/PartnersMarquee'
import Mission from '@/components/Mission'
import Autonomy from '@/components/Autonomy'
import Module from '@/components/Module'
import FieldResults from '@/components/FieldResults'
import InsideYourAircraft from '@/components/InsideYourAircraft'
import Europe from '@/components/Europe'
import Careers from '@/components/Careers'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-bedrock">
      <Hero />
      <PartnersMarquee />
      <Mission />
      <Autonomy />
      <Module />
      <FieldResults />
      <InsideYourAircraft />
      <Europe />
      <Careers />
      <Footer />
    </main>
  )
}
