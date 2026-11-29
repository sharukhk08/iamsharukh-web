import SongCarousel from './SongCarousel'
import '../animations/animate.css'
import AnimatedBody from '../animations/AnimatedBody'
import { monaSans } from '../fonts/monaSans'

const skills = [
  {
    title: 'Technical Expertise',
    text: 'JavaScript (ES6+), TypeScript, React, Next.js, React Native, Redux Toolkit, Node JS, MongoDB, Firebase, Strapi, Git/GitHub, CI/CD',
  },
  {
    title: 'UI Development',
    text: 'Tailwind CSS, Material UI, Framer Motion, GSAP, Styled Components, CSS3/SCSS, Responsive Design, Performance Optimization',
  },
  {
    title: 'Leadership',
    text: 'System Architecture, Project Management, Team Leadership, Mentoring, Agile Methodologies, UI/UX Design Principles',
  },
]

// Two-column editorial block: the title stays in view on the left while the
// story and the skill list read down the right column.
const About = () => {
  return (
    <section
      className="relative z-10 w-full overflow-x-clip bg-primary py-20 text-fg md:py-32"
      id="about"
    >
      <div className="mx-auto grid w-[90%] gap-12 lg:max-w-[1440px] lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            About me
          </p>
          <h2
            className={`${monaSans.className} mt-4 text-[34px] font-medium leading-[1.05] tracking-tight md:text-[56px]`}
          >
            Crafting digital experiences that blend innovation with performance
          </h2>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-col gap-6 text-[17px] leading-relaxed text-fg-soft md:text-[19px]">
            <AnimatedBody
              className="text-[20px] leading-[1.5] text-fg md:text-[24px]"
              text="I am a full-stack developer and software engineer with 7 years of experience building websites, web applications and mobile apps with Next.js, React, React Native and Node.js, from Figma design to a launched product."
            />
            <AnimatedBody text="As co-founder and CTO of Innovaft in Hisar, I lead the technical side of client projects. I also mentor students: 50+ trained so far, 10 of them placed in jobs." />
            <AnimatedBody text="My approach combines technical expertise with clear planning and communication, so each project meets both user needs and business goals. I care about performance and about software that is simple to use." />
          </div>

          <dl className="mt-12 divide-y divide-fg/10 border-y border-fg/10 md:mt-16">
            {skills.map((skill) => (
              <div key={skill.title} className="grid gap-2 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
                <dt className="text-[16px] font-semibold text-fg">{skill.title}</dt>
                <dd className="text-[15px] leading-relaxed text-fg-soft md:text-[16px]">{skill.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Playlist: caption first, then the scrolling covers, so nothing overlaps. */}
      <div className="mt-20 md:mt-28">
        <div className="mx-auto mb-8 flex w-[90%] flex-col gap-4 md:flex-row md:items-end md:justify-between lg:max-w-[1440px]">
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Playlist
          </p>
          <AnimatedBody
            text="A curated playlist featuring some of my favorite artists across Hindi, Punjabi, and English - the perfect soundtrack for coding sessions and creative work."
            className="max-w-[620px] text-[16px] leading-relaxed text-fg-soft md:text-right md:text-[17px]"
          />
        </div>
        <div className="relative h-[142px] overflow-hidden sm:h-[144px] md:h-[164px] lg:h-[194px]">
          <SongCarousel />
        </div>
      </div>
    </section>
  )
}

export default About
