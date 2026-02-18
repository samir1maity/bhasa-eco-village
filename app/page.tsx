// app/page.tsx
import Hero from '@/components/Hero'
import BookNowForm from '@/components/BookNowForm'
import Pricing from '@/components/Pricing'
import Facilities from '@/components/Facilities'
import Gallery from '@/components/Gallery'
import Registration from '@/components/Registration'
import EMI from '@/components/EMI'
import Mutation from '@/components/Mutation'
import Security from '@/components/Security'
import ContactForm from '@/components/ContactForm'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <BookNowForm />
      <Pricing />
      <Facilities />
      <Gallery />
      <Registration />
      <EMI />
      <Mutation />
      <Security />
      <ContactForm />
    </div>
  )
}

