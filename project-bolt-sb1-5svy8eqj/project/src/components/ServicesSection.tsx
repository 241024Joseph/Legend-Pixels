import { FileImage, Share2, Layers, PenTool, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: FileImage,
    title: 'Flyer Design',
    tagline: 'Print & Digital',
    desc: 'Eye-catching flyers that stop the scroll and communicate your message instantly. Perfect for events, promotions, and announcements.',
    features: ['Event Flyers', 'Promotional Designs', 'A4/A5 Print-Ready', 'Digital Formats'],
  },
  {
    icon: Share2,
    title: 'Social Media Design',
    tagline: 'All Platforms',
    desc: 'Scroll-stopping graphics for Instagram, Facebook, Twitter & more. Consistent, branded, and built to drive engagement.',
    features: ['Feed Posts', 'Stories & Reels Cover', 'Profile Banners', 'Content Packs'],
  },
  {
    icon: Layers,
    title: 'Brand Identity',
    tagline: 'Full Package',
    desc: 'A complete visual identity system that tells your brand story. Cohesive, professional, and memorable across every touchpoint.',
    features: ['Brand Guidelines', 'Color Systems', 'Typography', 'Visual Language'],
  },
  {
    icon: PenTool,
    title: 'Logo Design',
    tagline: 'Custom & Unique',
    desc: 'Distinctive logos crafted from scratch. No stock icons, no generic shapes — just a mark that is uniquely yours.',
    features: ['Concept Development', 'Multiple Variations', 'All File Formats', 'Lifetime Ownership'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative" style={{ background: '#07071a' }}>
      <div
        className="orb"
        style={{
          width: '500px',
          height: '500px',
          background: 'rgba(10,102,255,0.08)',
          top: '10%',
          right: '-150px',
          position: 'absolute',
          borderRadius: '50%',
          filter: 'blur(100px)',
          pointerEvents: 'none',
        }}
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Services Built for Impact
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Every service is designed with one goal — making your business look undeniably professional.
          </p>
          <div className="section-divider mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`card-glass p-8 reveal reveal-delay-${(i % 4) + 1} group`}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{ background: 'rgba(10,102,255,0.15)', border: '1px solid rgba(10,102,255,0.25)' }}
                  >
                    <Icon size={26} className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold text-white">{service.title}</h3>
                      <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ background: 'rgba(10,102,255,0.15)', color: '#5ba4ff', border: '1px solid rgba(10,102,255,0.2)' }}>
                        {service.tagline}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{service.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feat) => (
                        <span key={feat} className="text-xs text-slate-400 flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-accent inline-block" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-white/5">
                  <a
                    href="https://wa.me/2347073854490"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Get This Service <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
