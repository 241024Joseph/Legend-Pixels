import { Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Emeka Okafor',
    role: 'Event Promoter, Lagos',
    avatar: 'EO',
    rating: 5,
    text: 'Absolutely stunned by the flyer designs! My event sold out within 48 hours of posting. Legend Pixels understands design on another level — fast, professional, and on point every time.',
    avatarColor: '#0a66ff',
  },
  {
    name: 'Fatimah Bello',
    role: 'Fashion Brand Owner',
    avatar: 'FB',
    rating: 5,
    text: 'They redesigned our entire brand identity and the results were incredible. Our social media engagement doubled in two weeks. I have worked with several designers before, but Legend Pixels is on a different level.',
    avatarColor: '#0050cc',
  },
  {
    name: 'Chidi Adeyemi',
    role: 'Restaurant Owner, Abuja',
    avatar: 'CA',
    rating: 5,
    text: 'Quick turnaround, great communication on WhatsApp, and the logo they designed for my restaurant is now getting compliments every day. Highly recommended for any serious business.',
    avatarColor: '#0033aa',
  },
  {
    name: 'Ngozi Eze',
    role: 'Social Media Marketer',
    avatar: 'NE',
    rating: 5,
    text: 'The social media content packs they delivered were fire! Clean, modern, and matched my brand aesthetic perfectly. My clients are now asking who makes my graphics. Worth every naira.',
    avatarColor: '#1a5cc7',
  },
  {
    name: 'Tunde Williams',
    role: 'Music Artist & Promoter',
    avatar: 'TW',
    rating: 5,
    text: 'Got my EP cover and promotional materials done here. The quality is unmatched. They took my rough idea and turned it into something I am proud to show the world. Legend Pixels for life.',
    avatarColor: '#0066e6',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #04040e 0%, #07071a 100%)' }}>
      <div
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'rgba(10,102,255,0.07)',
          bottom: '10%',
          left: '-100px',
          borderRadius: '50%',
          filter: 'blur(100px)',
          pointerEvents: 'none',
        }}
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">Client Reviews</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-lg">
            Real results from real businesses. Our clients speak for themselves.
          </p>
          <div className="section-divider mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`card-glass p-7 relative reveal reveal-delay-${(i % 3) + 1}`}
            >
              <Quote size={32} className="absolute top-6 right-6 opacity-10 text-accent" />
              <StarRating count={review.rating} />
              <p className="text-slate-300 text-sm leading-relaxed mb-6 relative z-10">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${review.avatarColor}, ${review.avatarColor}99)` }}
                >
                  {review.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{review.name}</p>
                  <p className="text-slate-500 text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center reveal">
          <div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border"
            style={{ borderColor: 'rgba(10,102,255,0.2)', background: 'rgba(10,102,255,0.05)' }}
          >
            <div className="flex -space-x-2">
              {['EO', 'FB', 'CA'].map((init, i) => (
                <div
                  key={init}
                  className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
                  style={{ borderColor: '#07071a', background: `hsl(${210 + i * 20}, 80%, 40%)` }}
                >
                  {init}
                </div>
              ))}
            </div>
            <span className="text-slate-300 text-sm font-medium">200+ satisfied clients and counting</span>
          </div>
        </div>
      </div>
    </section>
  );
}
