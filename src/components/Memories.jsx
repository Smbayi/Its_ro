import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import SectionTitle from './SectionTitle'
import { images } from '../data/images'
import { memoryCaptions } from '../data/memories'

export default function Memories() {
  const photos = images.length
    ? images
    : Array.from({ length: 4 }).map((_, i) => ({
        id: `placeholder-${i}`,
        src: '',
        alt: `Souvenir ${i + 1}`,
        placeholder: true,
      }))

  return (
    <section className="section-pad">
      <SectionTitle
        eyebrow="Notre histoire"
        title="Nos souvenirs"
        subtitle="Une timeline de moments précieux — ajoute simplement tes photos dans /public/images."
      />

      {/* Carrousel */}
      <div className="mx-auto mb-16 max-w-5xl">
        <h3 className="mb-6 text-center font-display text-2xl text-dore-soft">Carrousel</h3>
        {images.length > 0 ? (
          <Swiper
            modules={[Autoplay, EffectCoverflow, Navigation, Pagination]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView="auto"
            coverflowEffect={{ rotate: 20, stretch: 0, depth: 120, modifier: 1, slideShadows: false }}
            autoplay={{ delay: 2800, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            className="!pb-12"
          >
            {photos.map((photo) => (
              <SwiperSlide key={photo.id} className="!w-[240px] md:!w-[320px]">
                <div className="overflow-hidden rounded-3xl border border-white/30 shadow-soft">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-72 w-full object-cover md:h-80"
                    loading="lazy"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <EmptyPhotos />
        )}
      </div>

      {/* Polaroids */}
      <div className="mx-auto mb-16 max-w-6xl">
        <h3 className="mb-8 text-center font-display text-2xl text-dore-soft">Polaroids</h3>
        <div className="flex flex-wrap items-start justify-center gap-6">
          {photos.slice(0, 8).map((photo, index) => (
            <motion.figure
              key={`polaroid-${photo.id}`}
              initial={{ opacity: 0, rotate: index % 2 === 0 ? -8 : 8, y: 40 }}
              whileInView={{ opacity: 1, rotate: index % 2 === 0 ? -4 : 4, y: 0 }}
              whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="w-44 bg-white p-3 pb-10 shadow-soft md:w-52"
            >
              {photo.placeholder ? (
                <div className="flex h-44 items-center justify-center bg-rose-soft/40 text-rouge-deep md:h-52">
                  📷
                </div>
              ) : (
                <img src={photo.src} alt={photo.alt} className="h-44 w-full object-cover md:h-52" loading="lazy" />
              )}
              <figcaption className="mt-3 text-center font-handwritten text-lg text-rouge-deep">
                {memoryCaptions[index % memoryCaptions.length]}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Mur de souvenirs / Timeline */}
      <div className="mx-auto max-w-3xl">
        <h3 className="mb-8 text-center font-display text-2xl text-dore-soft">Mur de souvenirs</h3>
        <div className="relative space-y-10 before:absolute before:left-4 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-dore-rich before:via-rose-blush before:to-transparent md:before:left-1/2">
          {photos.map((photo, index) => (
            <motion.div
              key={`timeline-${photo.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className={`relative flex flex-col gap-4 pl-12 md:w-1/2 md:pl-0 ${
                index % 2 === 0 ? 'md:mr-auto md:pr-10 md:text-right' : 'md:ml-auto md:pl-10'
              }`}
            >
              <span className="absolute left-2 top-4 h-4 w-4 rounded-full bg-dore-rich shadow-gold md:left-1/2 md:-translate-x-1/2" />
              <div className="glass overflow-hidden rounded-3xl">
                {photo.placeholder ? (
                  <div className="flex h-48 items-center justify-center bg-white/10 text-4xl">❤️</div>
                ) : (
                  <img src={photo.src} alt={photo.alt} className="h-48 w-full object-cover" loading="lazy" />
                )}
                <p className="p-4 font-handwritten text-xl text-white">
                  {memoryCaptions[index % memoryCaptions.length]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EmptyPhotos() {
  return (
    <div className="glass rounded-3xl p-10 text-center text-rose-soft">
      <p className="font-display text-2xl text-white">Ajoute vos photos dans</p>
      <p className="mt-2 font-mono text-dore-light">/public/images</p>
      <p className="mt-4">Elles apparaîtront automatiquement ici ❤️</p>
    </div>
  )
}
