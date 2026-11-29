'use client'
import { ArrowUpRight } from 'lucide-react'
import { BOOKING_URL } from '../lib/contact'

// Closing call to action before the contact section.
export default function CtaBand({ onContactClick }: { onContactClick: () => void }) {
  return (
    <section className="w-full bg-primary pb-16 md:pb-24">
      <div className="relative mx-auto w-[90%] overflow-hidden rounded-[32px] bg-accent p-8 text-center md:p-16 lg:max-w-[1440px]">
        <h2 className="mx-auto max-w-[820px] text-[34px] font-medium leading-[1.05] tracking-tight text-white md:text-[64px]">
          Have a product in mind? Let&apos;s build it.
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-[16px] text-white/85 md:text-[18px]">
          Tell me about your project and I will reply with next steps, or book a free call.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onContactClick}
            className="flex items-center gap-3 rounded-full bg-black py-3.5 pl-6 pr-5 text-[15px] font-medium text-white transition-transform hover:scale-[1.03]"
          >
            Start a project <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/60 px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-white hover:text-black"
          >
            Book a 30-minute call
          </a>
        </div>
      </div>
    </section>
  )
}
