import { Eye } from 'lucide-react';

const projects = [
  {
    label: 'Brand Identity',
    sublabel: 'Project Handled',
    gradient: 'linear-gradient(135deg, #0a66ff 0%, #003399 40%, #001166 100%)',
    accent: '#5ba4ff',
    pattern: 'circles',
  },
  {
    label: 'Event Flyer',
    sublabel: 'Project Handled',
    gradient: 'linear-gradient(135deg, #001a4d 0%, #0a66ff 50%, #0033cc 100%)',
    accent: '#7db8ff',
    pattern: 'lines',
  },
  {
    label: 'Social Media Pack',
    sublabel: 'Project Handled',
    gradient: 'linear-gradient(135deg, #0d1b3e 0%, #1a4080 50%, #0a66ff 100%)',
    accent: '#5ba4ff',
    pattern: 'dots',
  },
  {
    label: 'Logo Design',
    sublabel: 'Project Handled',
    gradient: 'linear-gradient(135deg, #000d26 0%, #0a3380 40%, #0a66ff 100%)',
    accent: '#99c0ff',
    pattern: 'circles',
  },
  {
    label: 'Business Branding',
    sublabel: 'Project Handled',
    gradient: 'linear-gradient(135deg, #001133 0%, #0050cc 50%, #003399 100%)',
    accent: '#66aaff',
    pattern: 'lines',
  },
  {
    label: 'Promotional Design',
    sublabel: 'Project Handled',
    gradient: 'linear-gradient(135deg, #000826 0%, #0a4db3 40%, #0a66ff 100%)',
    accent: '#5ba4ff',
    pattern: 'dots',
  },
];

function PatternSVG({ type, color }: { type: string; color: string }) {
  if (type === 'circles') {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`cp-${color}`} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <circle cx="30" cy="30" r="20" fill="none" stroke={color} strokeWidth="1" />
            <circle cx="30" cy="30" r="10" fill="none" stroke={color} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#cp-${color})`} />
      </svg>
    );
  }
  if (type === 'lines') {
    return (
      <svg className="absolute inset-0 w-full h-full opacity-8" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`lp-${color}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="40" y2="40" stroke={color} strokeWidth="0.5" />
            <line x1="40" y1="0" x2="0" y2="40" stroke={color} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#lp-${color})`} />
      </svg>
    );
  }
  return (
    <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={`dp-${color}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1.5" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#dp-${color})`} />
    </svg>
  );
}

export default function SampleWork() {
  return (
    <section id="work" className="py-24 relative" style={{ background: '#04040e' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">Our Work</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Designs That Deliver
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            A look at the kind of work we produce for our clients — polished, purposeful, and powerful.
          </p>
          <div className="section-divider mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.label}
              className={`sample-card reveal reveal-delay-${(i % 3) + 1}`}
              style={{ background: project.gradient, minHeight: '220px' }}
            >
              <PatternSVG type={project.pattern} color={project.accent} />

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3"
                  style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)' }}
                >
                  <div
                    className="w-8 h-8 rounded-lg"
                    style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.3))' }}
                  />
                </div>
                <p className="text-white font-bold text-lg">{project.label}</p>
                <span
                  className="text-xs px-3 py-1 rounded-full mt-2 font-medium"
                  style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.75)', border: '1px solid rgba(255,255,255,0.15)' }}
                >
                  {project.sublabel}
                </span>
              </div>

              <div className="sample-card-overlay">
                <div className="flex items-center gap-2">
                  <Eye size={16} className="text-white" />
                  <span className="text-white text-sm font-semibold">Legend Pixels</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <p className="text-slate-400 mb-6 text-base">Ready to add your project to this list?</p>
          <a
            href="https://wa.me/2347073854490"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
