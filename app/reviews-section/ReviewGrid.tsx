import ReviewCard from './ReviewCard'
import { reviewDetails } from './reviewDetails'
import { monaSans } from '../fonts/monaSans'
import hireMe from '../../public/hiremeoncontra-dark.webp'
import Image from 'next/image'

// Bento layout: the first review is a large featured quote (2 x 2 on desktop),
// the rest are smaller cards. Two wide cards close the grid so no cell is empty
// with the current 7 reviews; extra reviews fall back to single cells.
const SPANS = [
  'sm:col-span-2 lg:col-span-2 lg:row-span-2',
  '',
  '',
  '',
  'lg:col-span-2',
  'lg:col-span-2',
  '',
]

const Reviews = () => {
  return (
    <section className="relative z-10 w-full bg-primary py-20 text-fg md:py-32">
      <div className="mx-auto w-[90%] lg:max-w-[1440px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Kind words
            </p>
            <h2
              className={`${monaSans.className} mt-4 max-w-[760px] text-[34px] font-medium leading-[1.05] tracking-tight md:text-[56px]`}
            >
              Testimonials
            </h2>
            <p className="mt-5 max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
              Real stories from clients and collaborators who have experienced my work firsthand.
            </p>
          </div>
          <a
            href="https://contra.com/iamsharukh"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-fit shrink-0 rounded-full transition-transform duration-300 hover:-translate-y-1"
          >
            <Image src={hireMe} alt="Hire me on Contra" className="h-auto w-[230px]" />
          </a>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {reviewDetails.map((review, index) => (
            <li key={index} className={SPANS[index] ?? ''}>
              <ReviewCard
                name={review.name}
                role={review.role}
                company={review.company}
                profileImg={review.profileImg}
                testimonial={review.testimonial}
                index={index}
                featured={index === 0}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Reviews
