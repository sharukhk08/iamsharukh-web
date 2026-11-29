import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { monaSans } from '../fonts/monaSans'
import '../animations/animate.css'
import AnimatedBody from '../animations/AnimatedBody'
import AnimatedWords2 from '../animations/AnimatedWords2'
import AnimatedTitle from '../animations/AnimatedTitle'
import { bodyAnimation } from '../animations/animations'
import { motion } from 'framer-motion'
import heartIcon from '../../public/heart icon.png'

interface ContactProps {
  onContactClick: () => void
}

const Contact: React.FC<ContactProps> = ({ onContactClick }) => {
  return (
    <motion.section
      className="relative z-10 flex h-[95vh] w-full items-center justify-center overflow-hidden bg-onfg bg-cover bg-center py-16 md:h-[80vh] md:py-20 lg:h-[90vh] lg:pt-0 lg:pb-28 3xl:h-[75vh]"
      id="contact"
      initial="initial"
      animate="animate"
    >
      <div className="mx-auto flex w-[90%] flex-col items-center justify-center pt-10 md:pt-0">
        <div
          className={`flex flex-col items-start justify-center ${monaSans.className} relative w-full sm:items-center lg:max-w-[1440px]`}
        >
          <AnimatedWords2
            title={"Let's Talk"}
            style="flex max-w-[500px] flex-col items-start text-left text-[150px] font-medium leading-[1.02] tracking-tight text-fg sm:max-w-full sm:flex-row sm:items-center sm:justify-center sm:text-center sm:text-[170px] md:text-[200px] lg:text-center lg:text-[270px] xl:text-[390px]"
          />
          {/* <Image
            src={heartIcon}
            alt="Heart Icon"
            className="heartbeat md:-bottom-18 absolute -bottom-5 left-64 w-[120px] sm:-bottom-14 sm:left-[40%] md:left-[40%] md:w-[150px] lg:-bottom-16 lg:left-[42%] lg:w-[230px]"
          /> */}
        </div>

        <div className="mt-20 flex w-full flex-col items-end justify-center gap-16 sm:mt-32 sm:gap-12 md:mt-40 md:flex-row md:items-start md:justify-between lg:mt-12 lg:max-w-[1440px]">
          <div className="flex w-[350px] max-w-[90%] flex-col items-end text-right text-[15px] font-medium leading-relaxed text-fg-soft sm:w-[350px] md:w-[310px] md:items-start md:text-left md:text-[17px] lg:w-[420px]">
            <AnimatedBody
              text="Got a question, proposal, project, or want to work together on something?"
              className="-mb-1 inline-block overflow-hidden pt-1 sm:-mb-2 md:-mb-3 lg:-mb-4"
            />
            <div>
              <motion.button
                onClick={onContactClick}
                className="btn-fill mt-10 rounded-full border border-fg/30 px-5 py-2.5 text-[14px] font-medium text-fg md:text-[15px]"
                variants={bodyAnimation}
              >
                Contact me
              </motion.button>
            </div>
            <div className="mt-5 flex w-[298px] items-center gap-1 md:w-[335px] md:gap-2.5">
              <Link
                href="/contact"
                aria-label="Send me a message"
                className="mt-1 w-[147px] flex-1 text-fg underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent sm:mt-2 sm:w-[170px] md:mt-3 lg:mt-4"
              >
                <AnimatedBody
                  text="Send me a message"
                  className="w-[190px] pr-[40px] md:w-[170px] md:pr-0"
                />
              </Link>
              <AnimatedBody
                text="or"
                className="-mb-1 ml-2 inline-block overflow-hidden sm:-mb-2 md:-ml-[8px] md:-mb-3 lg:-mb-4"
              />
              <Link
                href="https://cal.com/iamsharukh/30min"
                target="_blank"
                aria-label="Book a call"
                className="mt-1 w-[110px] flex-1 text-fg underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent sm:mt-2 sm:w-[147px] md:mt-3 md:-ml-[3px] md:w-[120px] lg:mt-4"
              >
                <AnimatedBody
                  text="Book a call"
                  className="w-[110px] md:w-[120px]"
                />
              </Link>
            </div>
          </div>

          <div className="flex gap-10 text-[16px] font-medium text-fg sm:gap-14 sm:text-[24px] md:gap-10 md:text-[16px] lg:gap-20 lg:text-[28px]">
            <Link
              href="https://github.com/sharukhk08"
              target="_blank"
              className="transition-colors hover:text-accent"
              aria-label="View GitHub Profile"
            >
              <AnimatedTitle
                text="GH"
                className="text-[16px] font-medium tracking-tight sm:text-[20px] md:text-[16px] lg:text-[28px]"
                wordSpace="mr-[0.25em]"
                charSpace="mr-[0.01em]"
              />
            </Link>
            <Link
              href="https://www.linkedin.com/in/sharukh08"
              target="_blank"
              className="transition-colors hover:text-accent"
              aria-label="View LinkedIn Profile"
            >
              <AnimatedTitle
                text="LN"
                className="text-[16px] font-medium tracking-tight sm:text-[20px] md:text-[16px] lg:text-[28px]"
                wordSpace="mr-[0.25em]"
                charSpace="mr-[0.01em]"
              />
            </Link>
            <Link
              href="https://x.com/sharukhk08"
              target="_blank"
              className="transition-colors hover:text-accent"
              aria-label="View Twitter Profile"
            >
              <AnimatedTitle
                text="TW"
                className="text-[16px] font-medium tracking-tight sm:text-[20px] md:text-[16px] lg:text-[28px]"
                wordSpace="mr-[0.25em]"
                charSpace="mr-[0.01em]"
              />
            </Link>
            <Link
              href="https://contra.com/iamsharukh"
              target="_blank"
              className="transition-colors hover:text-accent"
              aria-label="View Contra Profile"
            >
              <AnimatedTitle
                text="CO"
                className="text-[16px] font-medium tracking-tight sm:text-[20px] md:text-[16px] lg:text-[28px]"
                wordSpace="mr-[0.25em]"
                charSpace="mr-[0.01em]"
              />
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default Contact
