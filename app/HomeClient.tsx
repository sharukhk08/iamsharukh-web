'use client'
import { Suspense, useEffect, useState } from 'react'
import Hero from './hero-section/Hero'
import NavBar from './navbar/NavBar'
import ContactFormModal from './contact-section/ContactFormModal'
import ServiceDeepLink from './contact-section/ServiceDeepLink'

import dynamic from 'next/dynamic'
import type { Project } from './lib/projects'
import Reviews from './reviews-section/ReviewGrid'
import ServicesSection from './services-section/ServicesSection'
import LearnTeaser from './services-section/LearnTeaser'
import LatestPosts from './services-section/LatestPosts'
import ExploreSection from './services-section/ExploreSection'
import InnovaftBand from './components/InnovaftBand'
import ProofStrip from './home-sections/ProofStrip'
import Showreel from './home-sections/Showreel'
import Process from './home-sections/Process'
import StatsBand from './home-sections/StatsBand'
import CtaBand from './home-sections/CtaBand'
const Work = dynamic(() => import('./work-section/Work'))
const About = dynamic(() => import('./about-section/About'))
const Contact = dynamic(() => import('./contact-section/Contact'))
const Footer = dynamic(() => import('./footer/Footer'))

type HomeClientProps = {
  projects: Project[]
  showreel: Project[]
  projectNames: string[]
  // Plain data for the home page teaser, read on the server.
  posts: { slug: string; title: string; description: string; date: string }[]
}

export default function HomeClient({ projects, showreel, projectNames, posts }: HomeClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [initialService, setInitialService] = useState<string | undefined>()
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
    })
  }, [])

  return (
    <>
      <Suspense fallback={null}>
        <ServiceDeepLink
          onService={(service) => {
            setInitialService(service)
            setIsModalOpen(true)
          }}
        />
      </Suspense>
      <NavBar />

      <main className="flex flex-col items-center justify-center">
        <Hero onContactClick={() => setIsModalOpen(true)} projects={projects} />
        <ProofStrip names={projectNames.slice(0, 20)} />
        <Work projects={projects} />
        <Showreel projects={showreel} />
        <ServicesSection />
        <Process />
        <StatsBand />
        <Reviews />
        <About />
        <section className="w-full bg-primary pb-16 pt-4 md:pb-24">
          <div className="mx-auto w-[90%] lg:max-w-[1440px]">
            <InnovaftBand />
          </div>
        </section>
        <LearnTeaser />
        <LatestPosts posts={posts} />
        <ExploreSection />
        <CtaBand onContactClick={() => setIsModalOpen(true)} />
        <Contact onContactClick={() => setIsModalOpen(true)} />
        <Footer />
      </main>

      <ContactFormModal
        isOpen={isModalOpen}
        initialService={initialService}
        onClose={() => {
          setIsModalOpen(false)
          setInitialService(undefined)
        }}
      />
    </>
  )
}
