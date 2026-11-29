import { monaSans } from '../fonts/monaSans'

// The same heading style as the home page sections (Testimonials, Let's Talk):
// Mona Sans Narrow, heavy, uppercase, centred, with a small uppercase intro.
export default function SectionHeading({
  title,
  intro,
}: {
  title: string
  intro?: string
}) {
  return (
    <div className="flex flex-col items-center text-center text-fg">
      <h2
        className={`${monaSans.className} font-medium leading-[1.02] tracking-tight text-[clamp(36px,6vw,76px)]`}
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-5 w-[90%] max-w-[620px] text-[15px] text-fg-soft md:text-[17px]">
          {intro}
        </p>
      )}
    </div>
  )
}
