import SongCard from './SongCard'
import { songs, SongProps } from './songDetails'
import '../animations/animate.css'

const SongCarousel = () => {
  return (
    // Centred in its fixed-height parent: .animate (animate.css) adds translateY(-50%).
    <div className="animate absolute left-0 top-1/2 flex w-[1100%] sm:w-[680%] md:w-[710%] lg:w-[600%] xl:w-[400%]">
      <div className="mx-auto flex w-[50%] justify-around gap-1  lg:my-[1px]">
        {songs.map((song: SongProps, index) => (
          <SongCard
            key={index}
            title={song.title}
            artist={song.artist}
            image={song.image}
            link={song.link}
            initials={song.initials}
          />
        ))}
      </div>
      <div className="mx-auto flex w-[50%] justify-around gap-1  lg:my-[1px]">
        {songs.map((song: SongProps, index) => (
          <SongCard
            key={index}
            title={song.title}
            artist={song.artist}
            image={song.image}
            link={song.link}
            initials={song.initials}
          />
        ))}
      </div>
    </div>
  )
}

export default SongCarousel
