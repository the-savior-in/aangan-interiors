import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-[#FAF7EE] border-t border-[#DFD8C5] text-[#2E2718]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-3xl tracking-[0.12em] uppercase text-[#2E2718]">
                {siteConfig.brand.name}
              </span>
            </Link>
            <p className="text-sm text-[#5C5442] max-w-sm leading-relaxed">
              {siteConfig.brand.tagline}. Thoughtfully tailored residential spaces across India rooted in natural stone, timber, and quiet daylight.
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C6239]">
              {siteConfig.brand.locationBadge} · {siteConfig.brand.currency}
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#5C5442]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.nav.links.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#2E2718] hover:text-[#8C6239] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio contact column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#5C5442]">
              Studios & Enquiries
            </h3>
            <div className="space-y-3 text-sm text-[#5C5442]">
              {siteConfig.contact.cities.map((studio) => (
                <div key={studio.city}>
                  <p className="font-medium text-[#2E2718]">{studio.city}</p>
                  <p>{studio.address}</p>
                </div>
              ))}
            </div>
            <div className="pt-2 space-y-1.5 text-sm">
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="text-[#2E2718] underline decoration-[#DFD8C5] underline-offset-4 hover:decoration-[#2E2718] transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-[#2E2718] hover:text-[#8C6239] transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#DFD8C5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C5442]">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {siteConfig.contact.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="uppercase tracking-[0.18em] hover:text-[#2E2718] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
