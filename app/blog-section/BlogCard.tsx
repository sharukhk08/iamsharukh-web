import { blogProps } from './blogDetails'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { monaSans } from '../fonts/monaSans'
import '../globals.css'

const BlogCard = ({ title, image, url, date, available, index }: blogProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.7,
          delay: 0.1 * index,
          ease: [0.44, 0, 0.22, 0.99] as const,
        },
      }}
      viewport={{
        amount: 'some',
        once: true,
      }}
      className="h-[430px] w-full max-w-[400px]"
    >
      {/* Hover lift sits on an inner box: framer-motion owns the outer transform. */}
      <div className="card-lift group relative flex h-full w-full flex-col items-center justify-start rounded-3xl border border-fg/10 bg-secondary">
        <div className="mt-4 h-full w-[90%] lg:mt-5 lg:w-[92%]">
          <div className="img-zoom h-[60%] w-full overflow-hidden rounded-2xl md:h-[56%]">
            <Image
              src={image}
              alt={title}
              width={1600}
              height={840}
              className="h-full w-full object-cover"
            />
          </div>

          <h3 className={`${monaSans.className} mt-4 break-words text-[20px] font-medium leading-snug tracking-tight line-clamp-2`}>
            {title}
          </h3>
        </div>

        <div className="absolute bottom-0 mb-5 flex w-[90%] items-center justify-between text-[14px] font-medium text-muted lg:w-[92%]">
          {available ? (
            <>
              {' '}
              <p>{date}</p>{' '}
              <Link
                href={url}
                target="_blank"
                className="rounded-full"
                aria-label="Open Blog Post"
              >
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="w-[16px] rounded-full bg-fg p-3 text-[16px] text-onfg transition-colors group-hover:bg-accent md:w-[20px] md:text-[20px] lg:w-[18px] lg:p-4 lg:text-[18px]"
                  data-blobity
                  data-blobity-radius="30"
                  data-blobity-offset-x="4"
                  data-blobity-offset-y="4"
                  data-blobity-magnetic="false"
                />
              </Link>
            </>
          ) : (
            <>
              <p>Coming soon</p>
              <div className="mb-10 md:mb-14"></div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default BlogCard
