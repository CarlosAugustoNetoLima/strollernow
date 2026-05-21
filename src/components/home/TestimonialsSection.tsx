import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Play, X, Star, Quote } from 'lucide-react';
import { T, useTolgee } from '@tolgee/react';
import { Container } from '@/components/layout/Container';

type Lang = 'pt-BR' | 'en' | 'es';

interface Testimonial {
  id: string;
  author: string;
  location: string;
  quote: ReactNode;
  rating: number;
  // Video assets (placeholder paths — replace with real files in /public/videos and /public/images/testimonials)
  thumbnail?: string;
  videoSrc?: string;
  // Subtitle tracks keyed by language code. The track matching the user's language is rendered as `default`.
  subtitles?: Record<Lang, string>;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'maria',
    author: 'Maria Silva',
    location: 'São Paulo, Brazil',
    rating: 5,
    quote: (
      <T keyName="testimonials.maria.quote">
        The stroller was waiting at our hotel, sanitized and ready. We saved hours at the airport and our trip to Disney was so much lighter.
      </T>
    ),
    thumbnail: '/images/testimonials/maria.jpg',
    videoSrc: '/videos/testimonial-maria.mp4',
    subtitles: {
      'pt-BR': '/videos/testimonial-maria.pt-BR.vtt',
      en: '/videos/testimonial-maria.en.vtt',
      es: '/videos/testimonial-maria.es.vtt',
    },
  },
  {
    id: 'james',
    author: 'James Carter',
    location: 'Toronto, Canada',
    rating: 5,
    quote: (
      <T keyName="testimonials.james.quote">
        Booking was effortless. The gear was top quality and we didn't have to lug anything through customs. Worth every penny.
      </T>
    ),
  },
  {
    id: 'carmen',
    author: 'Carmen López',
    location: 'Buenos Aires, Argentina',
    rating: 5,
    quote: (
      <T keyName="testimonials.carmen.quote">
        Servicio excelente en español. La entrega fue puntual en nuestro hotel de Lake Buena Vista y el equipamiento estaba impecable.
      </T>
    ),
    thumbnail: '/images/testimonials/carmen.jpg',
    videoSrc: '/videos/testimonial-carmen.mp4',
    subtitles: {
      'pt-BR': '/videos/testimonial-carmen.pt-BR.vtt',
      en: '/videos/testimonial-carmen.en.vtt',
      es: '/videos/testimonial-carmen.es.vtt',
    },
  },
];

const TRACK_LABELS: Record<Lang, string> = {
  'pt-BR': 'Português',
  en: 'English',
  es: 'Español',
};

export const TestimonialsSection = () => {
  const [openVideo, setOpenVideo] = useState<Testimonial | null>(null);
  const tolgee = useTolgee(['language']);
  const lang = (tolgee.getLanguage() ?? 'en') as Lang;

  return (
    <section className="relative z-10 border-t border-white/5 bg-background-secondary/30 py-24 md:py-32">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-blue/30 bg-accent-blue/10 px-4 py-1.5">
            <Star className="h-3.5 w-3.5 fill-accent-blue text-accent-blue" />
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-blue">
              <T keyName="testimonials.eyebrow">Trusted by families</T>
            </span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            <T keyName="testimonials.title">Loved by Orlando families</T>
          </h2>
          <p className="mt-4 text-base text-foreground-secondary md:text-lg">
            <T keyName="testimonials.subtitle">
              Hear from parents who skipped the hassle and made their Orlando trip unforgettable.
            </T>
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              onPlayVideo={() => setOpenVideo(testimonial)}
            />
          ))}
        </div>
      </Container>

      {openVideo && (
        <VideoModal testimonial={openVideo} lang={lang} onClose={() => setOpenVideo(null)} />
      )}
    </section>
  );
};

interface TestimonialCardProps {
  testimonial: Testimonial;
  onPlayVideo: () => void;
}

const TestimonialCard = ({ testimonial, onPlayVideo }: TestimonialCardProps) => {
  const hasVideo = Boolean(testimonial.videoSrc);

  return (
    <article className="glass-card-static flex flex-col gap-5 rounded-2xl p-6">
      {hasVideo ? (
        <button
          type="button"
          onClick={onPlayVideo}
          aria-label={`Play video from ${testimonial.author}`}
          className="group relative aspect-video overflow-hidden rounded-xl bg-background-tertiary"
        >
          <TestimonialThumbnail testimonial={testimonial} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-blue text-white shadow-lg shadow-accent-blue/40 transition-transform duration-200 group-hover:scale-110">
              <Play className="h-6 w-6 fill-white" />
            </div>
          </div>
        </button>
      ) : (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-blue/15 text-accent-blue">
          <Quote className="h-5 w-5" />
        </div>
      )}

      <div className="flex items-center gap-0.5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-accent-blue text-accent-blue" />
        ))}
      </div>

      <p className="text-sm leading-relaxed text-foreground-secondary">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="mt-auto border-t border-white/10 pt-4">
        <div className="text-sm font-semibold text-white">{testimonial.author}</div>
        <div className="text-xs text-foreground-muted">{testimonial.location}</div>
      </div>
    </article>
  );
};

const TestimonialThumbnail = ({ testimonial }: { testimonial: Testimonial }) => {
  const [failed, setFailed] = useState(false);

  if (!testimonial.thumbnail || failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent-blue/30 via-indigo-500/20 to-background-elevated">
        <div className="absolute right-[-15%] top-[-25%] h-[180px] w-[180px] rounded-full bg-accent-blue/30 blur-[60px]" />
        <span className="relative text-xs font-semibold uppercase tracking-widest text-white/70">
          <T keyName="testimonials.video.placeholder">Customer story</T>
        </span>
      </div>
    );
  }

  return (
    <img
      src={testimonial.thumbnail}
      alt={testimonial.author}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
};

interface VideoModalProps {
  testimonial: Testimonial;
  lang: Lang;
  onClose: () => void;
}

const VideoModal = ({ testimonial, lang, onClose }: VideoModalProps) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {testimonial.videoSrc && (
          <video
            controls
            autoPlay
            preload="metadata"
            className="aspect-video w-full"
            poster={testimonial.thumbnail}
          >
            <source src={testimonial.videoSrc} type="video/mp4" />
            {testimonial.subtitles &&
              (Object.entries(testimonial.subtitles) as Array<[Lang, string]>).map(([trackLang, src]) => (
                <track
                  key={trackLang}
                  kind="subtitles"
                  src={src}
                  srcLang={trackLang}
                  label={TRACK_LABELS[trackLang]}
                  default={trackLang === lang}
                />
              ))}
          </video>
        )}
        <div className="bg-background-elevated px-6 py-4">
          <div className="text-sm font-semibold text-white">{testimonial.author}</div>
          <div className="text-xs text-foreground-muted">{testimonial.location}</div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
