export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#020209', borderTop: '1px solid rgba(10,102,255,0.08)' }}>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/LOGO_REBRAND-removebg-preview_LE_upscale_prime_light_ai_30_remove_background_general_clip_to_object_off.png"
              alt="Legend Pixels"
              className="h-8 w-auto object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            {[
              { label: 'Services', href: '#services' },
              { label: 'How It Works', href: '#how-it-works' },
              { label: 'Work', href: '#work' },
              { label: 'Reviews', href: '#reviews' },
              { label: 'Contact', href: '#contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="text-slate-600 text-xs">
            &copy; {year} Legend Pixels. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
