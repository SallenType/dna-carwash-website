import ServiceCard from "@/components/ServiceCard"
import TestimonialCard from "@/components/TestimonialCard"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import WhyChooseUs from "@/components/WhyChooseUs"
import Pricing from "@/components/Pricing"

export default function HomePage() {
  return (
    <>
      <main className="bg-white min-h-screen">
        <Navbar/>

        <Hero/>

        <WhyChooseUs/>

        <ServiceCard/>

        <Pricing/>

      </main>
    </>
  )
}