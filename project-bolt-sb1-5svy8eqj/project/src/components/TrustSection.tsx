import { Shield, Zap, TrendingUp, Award } from 'lucide-react';

const pillars = [
  {
    icon: Shield,
    title: 'Premium Quality',
    desc: 'Every pixel crafted with intention. No templates, no shortcuts — only purposeful design.',
    color: '#0a66ff',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    desc: 'Most designs delivered within 24–48 hours. Your deadlines are our priority.',
    color: '#0a66ff',
  },
  {
    icon: TrendingUp,
    title: 'Results-Driven',
    desc: 'Designs built to attract attention, build trust, and convert your audience into customers.',
    color: '#0a66ff',
  },
  {
    icon: Award,
    title: 'Modern Standards',
    desc: 'Up-to-date with the latest design trends. Your brand looks fresh, relevant, and professional.',
    color: '#0a66ff',
  },
];

export default function TrustSection() {
  return (
    <section className="py-24 relative" style={{ background: 'linear-gradient(180deg, #04040e 0%, #07071a 100%)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">Why Choose Us</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Design That Actually Works
          </h2>
          <div className="section-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`card-glass p-7 reveal reveal-delay-${i + 1}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: 'rgba(10,102,255,0.15)', border: '1px solid rgba(10,102,255,0.25)' }}
                >
                  <Icon size={22} style={{ color: pillar.color }} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{pillar.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
