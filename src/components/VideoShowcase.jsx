import { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const CLD_VIDEO = (name) =>
  `https://res.cloudinary.com/dowskut5u/video/upload/w_360,br_500k,q_auto:eco,vc_h264,f_auto/${name}.mp4`;

const CLD_POSTER = (name) =>
  `https://res.cloudinary.com/dowskut5u/video/upload/so_0,w_360,f_auto,q_auto/${name}.jpg`;

const VIDEOS = [
  { id: 1, title: "Premium Stainless Steel", name: "nameplate-1_bgmqhe" },
  { id: 2, title: "Golden Acrylic",           name: "nameplate-2_zzihkw" },
  { id: 3, title: "Wooden Collection",        name: "nameplate-3_bajgll" },
  { id: 4, title: "LED Dwarka Name Plate",    name: "nameplate-4_qb69jf" },
  { id: 5, title: "ACP Wooden Theme",         name: "nameplate-5_yhlkrn" },
];

function VideoSlideItem({ item }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const posterUrl = CLD_POSTER(item.name);
  const videoUrl = CLD_VIDEO(item.name);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative rounded-2xl overflow-hidden bg-gray-900 group aspect-[9/16]">
      {inView ? (
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster={posterUrl}
          preload="none"
        >
          <source src={videoUrl} type="video/mp4" />
          <track kind="captions" src="data:text/vtt,WEBVTT" label="English" default={false} />
        </video>
      ) : (
        <img
          src={posterUrl}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      )}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 pointer-events-none">
        <p className="text-white text-sm font-semibold">{item.title}</p>
      </div>
    </div>
  );
}

const VideoShowcase = () => (
  <section className="py-10 md:py-16 bg-white overflow-hidden relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-slate-200 before:to-transparent">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 md:mb-10">
      <h2 className="text-2xl md:text-3xl font-bold text-decorom-obsidian mb-2">Our Nameplates in Action</h2>
      <p className="text-decorom-stone text-sm md:text-base">Watch the craftsmanship — real videos before delivery.</p>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={12}
        slidesPerView={1.4}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        breakpoints={{
          480:  { slidesPerView: 2.2, spaceBetween: 14 },
          768:  { slidesPerView: 3.2, spaceBetween: 16 },
          1024: { slidesPerView: 4.2, spaceBetween: 20 },
          1280: { slidesPerView: 5,   spaceBetween: 20 },
        }}
      >
        {[...VIDEOS, ...VIDEOS].map((v, index) => (
          <SwiperSlide key={`${v.id}-${index}`}>
            <VideoSlideItem item={v} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default VideoShowcase;
