import { WebMCP } from '@/components/agent/WebMCP'
import { Clients } from '@/components/clients/Clients'
import { Contact } from '@/components/contact/Contact'
import { Footer } from '@/components/footer/Footer'
import { Models } from '@/components/models/Models'
import { Navbar } from '@/components/navbar/Navbar'
import { System } from '@/components/system/System'

export default function Home() {
  return (
    <>
      <WebMCP />
      <a className="skip" href="#servizi">
        Vai ai servizi
      </a>
      <Navbar />
      <main id="top">
        <System />
        <Clients />
        <Models />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
