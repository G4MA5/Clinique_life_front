import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Siren, Volume2, VolumeX } from "lucide-react";
import { Link } from "react-router-dom";

import { initialSlides, videoSlide, CarouselSlide } from "../../data/carouselData";

const features = [
  { title: "Urgences 24h/24", text: "Une équipe mobilisée jour et nuit, 7 jours sur 7." },
  { title: "Équipe experte", text: "Des spécialistes qualifiés, attentifs à chaque patient." },
  { title: "Plateau technique", text: "Imagerie et équipements modernes pour des soins précis." },
];

const IMAGE_DURATION = 8000;

const CarouselHero: React.FC = () => {
  const [slides, setSlides] = useState<CarouselSlide[]>([
    initialSlides[0],
    videoSlide,
    ...initialSlides.slice(1),
  ]);
  const [index, setIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // La première slide est l'image "Votre santé, notre engagement", suivie de la vidéo puis des autres visuels
  useEffect(() => {
    try {
      const saved = localStorage.getItem("carouselSlides");
      if (!saved) return;
      const images = (JSON.parse(saved) as CarouselSlide[]).filter(
        (s) => s.isActive !== false && s.type !== "video"
      );
      if (images.length) {
        setSlides([images[0], videoSlide, ...images.slice(1)]);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const next = useCallback(() => {
    setIsVideoPlaying(false);
    setIsMuted(true);
    setIndex((i) => (i + 1) % slides.length);
  }, [slides.length]);

  const prev = () => {
    setIsVideoPlaying(false);
    setIsMuted(true);
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    const nextMuted = !isMuted;
    if (v) v.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  // Les slides défilent automatiquement, sauf pendant la lecture manuelle de la vidéo
  useEffect(() => {
    if (slides[index]?.type === "video" && isVideoPlaying) return;
    const t = setTimeout(next, IMAGE_DURATION);
    return () => clearTimeout(t);
  }, [index, slides, next, isVideoPlaying]);

  const slide = slides[index];
  if (!slide) return null;

  return (
    <div className="relative w-full h-[62svh] sm:h-[75svh] lg:h-[100svh] min-h-[460px] sm:min-h-[540px] lg:min-h-[640px] overflow-hidden bg-slate-950 group">
      {/* Média */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id + slide.url}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          {slide.type === "video" ? (
            <video
              ref={videoRef}
              src={`${slide.url}#t=1`}
              preload="metadata"
              muted={isMuted}
              playsInline
              onPlay={() => setIsVideoPlaying(true)}
              onPause={() => setIsVideoPlaying(false)}
              onEnded={next}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <img src={slide.url} alt={slide.title} className="w-full h-full object-cover object-center" />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Voiles pour la lisibilité du texte (s'effacent pendant la lecture vidéo) */}
      <div
        className={`transition-opacity duration-500 pointer-events-none ${
          isVideoPlaying ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent sm:from-black/45 sm:via-black/15" />
        <div className="absolute inset-x-0 top-0 h-20 sm:h-28 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 sm:h-2/5 bg-gradient-to-t from-black/55 to-transparent" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col justify-end pb-5 sm:pb-10 md:pb-14 pt-20 sm:pt-24 md:pt-28">
        <div
          className={`flex-1 flex items-center transition-opacity duration-500 ${
            isVideoPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + slide.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <h1 className="font-poppins font-semibold text-white tracking-tight leading-[1.08] text-2xl sm:text-4xl lg:text-6xl xl:text-7xl">
                {slide.title}
                {slide.accent && (
                  <>
                    <br />
                    <span className="text-white/70">{slide.accent}</span>
                  </>
                )}
              </h1>
              <p className="mt-2.5 sm:mt-6 text-xs sm:text-base md:text-lg text-white/85 max-w-lg leading-relaxed line-clamp-2 sm:line-clamp-none">
                {slide.description}
              </p>

              <div className="mt-4 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  to="/rdv"
                  className="inline-flex items-center gap-2 sm:gap-3 bg-white text-slate-900 pl-4 sm:pl-6 pr-1.5 py-1 sm:py-1.5 rounded-full font-semibold text-xs sm:text-sm md:text-base hover:bg-white/90 transition shadow-lg"
                >
                  Prendre rendez-vous
                  <span className="grid place-items-center w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-slate-900 text-white">
                    <ArrowRight size={15} className="sm:w-[18px] sm:h-[18px]" />
                  </span>
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-white/50 text-white font-semibold text-xs sm:text-sm md:text-base hover:bg-white/10 transition"
                >
                  Nos services
                </Link>
                {slide.type === "video" && (
                  <button
                    type="button"
                    onClick={toggleVideo}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-3 rounded-full bg-white/15 backdrop-blur-md border border-white/40 text-white font-semibold text-xs sm:text-sm md:text-base hover:bg-white/25 transition shadow-lg"
                  >
                    <Play size={16} fill="currentColor" />
                    Lire la vidéo
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carte urgences (desktop) */}
        <Link
          to="/contact"
          className={`hidden lg:flex absolute right-12 bottom-48 items-center gap-3 max-w-xs rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 text-white hover:bg-white/15 transition duration-500 ${
            isVideoPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <span className="grid place-items-center w-10 h-10 rounded-full bg-white text-slate-900 shrink-0">
            <Siren size={18} />
          </span>
          <span>
            <span className="block font-semibold">Urgences ouvertes 24h/24</span>
            <span className="block text-sm text-white/70">Contactez-nous à tout moment</span>
          </span>
        </Link>

        {/* Bandeau des points forts (visible dès tablette sm) */}
        <div
          className={`hidden sm:grid border-t border-white/25 pt-6 grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 transition-opacity duration-500 ${
            isVideoPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {features.map((f) => (
            <div key={f.title} className="hidden sm:block first:block">
              <h3 className="text-white font-medium text-lg">{f.title}</h3>
              <p className="mt-1 text-sm text-white/65 max-w-xs">{f.text}</p>
            </div>
          ))}
        </div>

        {/* Indicateurs + Contrôles vidéo pendant la lecture */}
        <div className="mt-3 sm:mt-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id + s.url}
                aria-label={`Slide ${i + 1}`}
                onClick={() => {
                  setIsVideoPlaying(false);
                  setIsMuted(true);
                  setIndex(i);
                }}
                className={`h-1 rounded-full transition-all ${
                  i === index ? "w-8 sm:w-10 bg-white" : "w-4 sm:w-5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          {slide.type === "video" && isVideoPlaying && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Activer le son" : "Couper le son"}
                className="inline-flex items-center justify-center gap-2 p-2.5 sm:px-4 sm:py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-semibold hover:bg-black/75 transition shadow-lg"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span className="hidden sm:inline">{isMuted ? "Activer le son" : "Couper le son"}</span>
              </button>
              <button
                type="button"
                onClick={toggleVideo}
                aria-label="Mettre en pause"
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white text-slate-900 text-xs sm:text-sm font-semibold hover:bg-white/90 transition shadow-lg"
              >
                <Pause size={15} />
                <span>Pause</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Flèches */}
      <button
        onClick={prev}
        aria-label="Précédent"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={next}
        aria-label="Suivant"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition opacity-0 group-hover:opacity-100"
      >
        <ChevronRight size={28} />
      </button>
    </div>
  );
};

export default CarouselHero;
