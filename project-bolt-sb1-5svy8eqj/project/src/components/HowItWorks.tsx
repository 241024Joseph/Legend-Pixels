import { MessageCircle, Palette, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Message on WhatsApp',
    desc: 'Reach out directly on WhatsApp with your project details. Tell us what you need, when you need it, and any references you have.',
    cta: 'Start Here',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Discuss Your Design',
    desc: 'We discuss your vision, target audience, color preferences, and goals. No forms, no back-and-forth emails — just a quick chat.',
    cta: 'Simple Process',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Receive Your Design',
    desc: 'Your high-quality design is delivered within the agreed timeframe. Revisions included until you are 100% satisfied.',
    cta: 'Get Delivered',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #07071a 0%, #04040e 100%)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">The Process</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Getting Started is Simple
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-lg">
            From first message to final design — here is how it works.
          </p>
          <div className="section-divider mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div
            className="hidden md:block absolute top-16 left-1/3 right-1/3"
            style={{ height: '2px', background: 'linear-gradient(90deg, rgba(10,102,255,0.6), rgba(10,102,255,0.1))' }}
          />
          <div
            className="hidden md:block absolute top-16 left-2/3 right-0 mr-24"
            style={{ height: '2px', background: 'linear-gradient(90deg, rgba(10,102,255,0.4), rgba(10,102,255,0.05))' }}
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className={`relative reveal reveal-delay-${i + 1}`}>
                <div className="card-glass p-8 text-center group">
                  <div className="relative inline-block mb-6">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, rgba(10,102,255,0.2), rgba(10,102,255,0.05))',
                        border: '1.5px solid rgba(10,102,255,0.3)',
                      }}
                    >
                      <Icon size={32} className="text-accent" />
                    </div>
                    <div
                      className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black"
                      style={{ background: '#0a66ff', color: 'white' }}
                    >
                      {i + 1}
                    </div>
                  </div>

                  <div
                    className="text-5xl font-black mb-4 select-none"
                    style={{ color: 'rgba(10,102,255,0.12)', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {step.number}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12 reveal">
          <a
            href="https://wa.me/2347073854490"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base py-4 px-10"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Start the Conversation
          </a>
        </div>
      </div>
    </section>
  );
}
