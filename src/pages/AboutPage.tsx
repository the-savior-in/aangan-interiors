import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';
import { siteConfig } from '../config/siteConfig';

export default function AboutPage() {
  const { about } = siteConfig;

  return (
    <div className="bg-[#FAF7EE] text-[#2E2718]">
      {/* 1. M5 Fixed: "The Mind Behind Aangan" + Full-Width Hero */}
      <section className="pt-14 md:pt-20 pb-16 md:pb-24 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="max-w-3xl mb-10 md:mb-14 animate-fade-up">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
              {about.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.08] text-[#2E2718]">
              {about.heading}
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#5C5442] leading-relaxed">
              {about.subtitle}
            </p>
          </div>

          <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
            <img
              src={about.heroImage.src}
              alt={about.heroImage.alt}
              className="w-full aspect-[16/9] max-h-[700px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. "Designing for Quiet Joy" — Singular Founder 2-Column Split */}
      <section className="py-20 md:py-28 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
                <img
                  src={about.founder.image.src}
                  alt={about.founder.image.alt}
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="uppercase tracking-[0.2em] text-[#2E2718] font-medium">
                  {about.founder.name}
                </span>
                <span className="text-[#5C5442]">{about.founder.role}</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
                  {about.founder.eyebrow}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.12] text-[#2E2718]">
                  {about.founder.storyHeading}
                </h2>
              </div>

              <div className="space-y-5 text-base text-[#5C5442] leading-relaxed">
                {about.founder.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-[#DFD8C5] space-y-3">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
                  Practice Credentials
                </p>
                <ul className="space-y-2.5 text-sm text-[#2E2718]/85">
                  {about.founder.credentials.map((credential) => (
                    <li key={credential} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8C6239] shrink-0"
                      />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. M4 Fixed: "Our Approach" — 4 Process Steps with Visuals */}
      <section className="py-20 md:py-28 bg-[#FBF9F2] border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-16">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
                {about.processSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2E2718]">
                {about.processSection.heading}
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-5 lg:text-right">
              <p className="text-sm md:text-base text-[#5C5442] leading-relaxed lg:ml-auto max-w-xl">
                {about.processSection.intro}
              </p>
              <div>
                <Link
                  to={about.processSection.ctaTo}
                  className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#2E2718] border-b border-[#2E2718] pb-1.5 hover:text-[#8C6239] hover:border-[#8C6239] transition-colors"
                >
                  <span>{about.processSection.ctaLabel}</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {about.processSteps.map((step) => (
              <article
                key={step.number}
                className="bg-[#FAF7EE] border border-[#DFD8C5] flex flex-col"
              >
                <div className="overflow-hidden bg-[#F4EFE0] border-b border-[#DFD8C5]">
                  <img
                    src={step.image.src}
                    alt={step.image.alt}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>

                <div className="p-8 space-y-3 flex-1">
                  <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em]">
                    <span className="text-[#8C6239] font-medium">
                      Step {step.number}
                    </span>
                    <span className="text-[#5C5442]">{step.duration}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#2E2718]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#5C5442] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#DFD8C5] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-serif text-2xl text-[#2E2718]">
              Planning a new residence or renovation in India?
            </p>
            <Link
              to={about.processSection.ctaTo}
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#2E2718] text-[#FAF7EE] text-xs uppercase tracking-[0.2em] hover:bg-[#3B3322] transition-colors self-start sm:self-auto"
            >
              <span>{about.processSection.ctaLabel}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Closing Wide Inset Photo */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1180px] mx-auto px-6 md:px-10">
          <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
            <img
              src={about.closingImage.src}
              alt={about.closingImage.alt}
              className="w-full aspect-[3/2] object-cover"
            />
          </div>
          <p className="mt-6 text-center font-serif italic text-xl text-[#5C5442]">
            {about.closingCaption}
          </p>
        </div>
      </section>
    </div>
  );
}
