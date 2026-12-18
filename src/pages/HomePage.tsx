import { useState } from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import { ArrowLeftIcon, ArrowRightIcon, ServiceIcon } from '../components/Icons';
import { siteConfig } from '../config/siteConfig';
import { projects } from '../data/projects';

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = siteConfig.testimonials;
  const currentQuote = testimonials[activeTestimonial];

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="bg-[#FAF7EE] text-[#2E2718]">
      {/* 1. Editorial Hero + Full-Bleed Living Scene */}
      <section className="pt-14 md:pt-20 pb-16 md:pb-24 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 md:pb-14">
            <div className="lg:col-span-8 animate-fade-up">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-4">
                {siteConfig.home.hero.eyebrow}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[66px] leading-[1.06] font-normal tracking-tight text-[#2E2718]">
                {siteConfig.home.hero.title}
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-6 animate-fade-up">
              <p className="text-sm md:text-base text-[#5C5442] leading-relaxed">
                {siteConfig.home.hero.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  to={siteConfig.home.hero.primaryCta.to}
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#2E2718] text-[#FAF7EE] text-xs uppercase tracking-[0.2em] hover:bg-[#3B3322] transition-colors"
                >
                  <span>{siteConfig.home.hero.primaryCta.label}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  to={siteConfig.home.hero.secondaryCta.to}
                  className="text-xs uppercase tracking-[0.2em] text-[#2E2718] border-b border-[#2E2718]/50 pb-1 hover:border-[#8C6239] hover:text-[#8C6239] transition-colors"
                >
                  {siteConfig.home.hero.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>

          <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
            <img
              src={siteConfig.home.hero.image.src}
              alt={siteConfig.home.hero.image.alt}
              className="w-full aspect-[16/9] max-h-[760px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. "We See Your Home As Ours" + Full-Width Lifestyle Dining */}
      <section className="py-20 md:py-28 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-12 md:mb-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
                {siteConfig.home.philosophy.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.12] text-[#2E2718]">
                {siteConfig.home.philosophy.heading}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {siteConfig.home.philosophy.body.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base text-[#5C5442] leading-relaxed max-w-2xl"
                >
                  {paragraph}
                </p>
              ))}
              <div className="pt-2">
                <Link
                  to={siteConfig.home.philosophy.ctaTo}
                  className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#2E2718] border-b border-[#2E2718] pb-1.5 hover:text-[#8C6239] hover:border-[#8C6239] transition-colors"
                >
                  <span>{siteConfig.home.philosophy.ctaLabel}</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
            <img
              src={siteConfig.home.philosophy.image.src}
              alt={siteConfig.home.philosophy.image.alt}
              className="w-full aspect-[16/9] max-h-[680px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. M2 Fixed: "How We Help" — 3 Structured Service Blocks */}
      <section className="py-20 md:py-28 bg-[#FBF9F2] border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 md:mb-16">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
                {siteConfig.home.servicesSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2E2718]">
                {siteConfig.home.servicesSection.heading}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:text-right">
              <p className="text-sm md:text-base text-[#5C5442] leading-relaxed lg:ml-auto max-w-xl">
                {siteConfig.home.servicesSection.intro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#DFD8C5] bg-[#FAF7EE] divide-y lg:divide-y-0 lg:divide-x divide-[#DFD8C5]">
            {siteConfig.services.map((service) => (
              <article
                key={service.id}
                className="p-8 md:p-10 flex flex-col justify-between gap-6 lg:gap-8 hover:bg-[#F4EFE0]/55 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#DFD8C5]">
                    <span className="text-xs uppercase tracking-[0.24em] text-[#8C6239] font-medium">
                      {service.number}
                    </span>
                    <ServiceIcon
                      iconKey={service.iconKey}
                      className="w-7 h-7 text-[#2E2718]"
                    />
                  </div>

                  <div className="pt-6 space-y-3">
                    <h3 className="font-serif text-3xl font-normal text-[#2E2718]">
                      {service.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.18em] text-[#8C6239]">
                      <span>{service.priceFrom}</span>
                      <span aria-hidden="true" className="text-[#DFD8C5]">
                        /
                      </span>
                      <span className="text-[#5C5442]">{service.timeline}</span>
                    </div>
                    <p className="text-sm text-[#5C5442] leading-relaxed pt-1">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#DFD8C5] space-y-4">
                  <ul className="space-y-2 text-xs text-[#2E2718]/85">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8C6239] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to="/#contact"
                      className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#2E2718] hover:text-[#8C6239] transition-colors"
                    >
                      <span>Enquire on Scope</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. M6 Fixed: "Our Latest Transformations" — 2x2 Grid of 4 Indian Concept Projects */}
      <section className="py-20 md:py-28 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
                {siteConfig.home.portfolioSection.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2E2718]">
                {siteConfig.home.portfolioSection.heading}
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#5C5442] max-w-xl leading-relaxed">
                {siteConfig.home.portfolioSection.intro}
              </p>
            </div>

            <Link
              to={siteConfig.home.portfolioSection.ctaTo}
              className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#2E2718] border-b border-[#2E2718] pb-1.5 hover:text-[#8C6239] hover:border-[#8C6239] transition-colors self-start md:self-auto"
            >
              <span>{siteConfig.home.portfolioSection.ctaLabel}</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {projects.map((project) => (
              <article key={project.slug} className="group">
                <Link to={`/portfolio/${project.slug}`} className="block">
                  <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
                    <img
                      src={project.heroImage}
                      alt={project.heroAlt}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="pt-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
                      <span>{project.conceptLabel}</span>
                      <span className="text-[#5C5442]">
                        {project.areaSqFt} · {project.budgetInr}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#2E2718] group-hover:text-[#8C6239] transition-colors">
                        {project.title}
                      </h3>
                      <ArrowRightIcon className="w-4 h-4 text-[#5C5442] group-hover:text-[#8C6239] group-hover:translate-x-1 transition-all shrink-0" />
                    </div>

                    <p className="text-sm text-[#5C5442] leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. M1 Fixed: "Words from Our Clients" — Typographic Editorial Quote Slider */}
      <section
        aria-labelledby="testimonials-heading"
        className="py-20 md:py-28 bg-[#F4EFE0]/70 border-b border-[#DFD8C5]"
      >
        <div className="max-w-[980px] mx-auto px-6 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
            {siteConfig.home.testimonialsSection.eyebrow}
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl sm:text-4xl font-normal text-[#2E2718] mb-10 md:mb-14"
          >
            {siteConfig.home.testimonialsSection.heading}
          </h2>

          <div
            key={currentQuote.id}
            aria-live="polite"
            className="animate-fade-up min-h-[190px] flex flex-col justify-center"
          >
            <blockquote className="font-serif text-2xl sm:text-3xl md:text-[34px] leading-[1.35] font-normal italic text-[#2E2718]">
              “{currentQuote.quote}”
            </blockquote>
            <div className="mt-8 space-y-1">
              <p className="text-xs uppercase tracking-[0.24em] text-[#2E2718] font-medium">
                {currentQuote.author}
              </p>
              <p className="text-xs text-[#5C5442] tracking-wide">
                {currentQuote.location} — {currentQuote.projectTitle}
              </p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[#DFD8C5] flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={handlePrevTestimonial}
              aria-label="Previous client quote"
              className="p-2.5 border border-[#DFD8C5] bg-[#FAF7EE] text-[#2E2718] hover:border-[#2E2718] hover:bg-[#2E2718] hover:text-[#FAF7EE] transition-colors cursor-pointer"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Select client testimonial">
              {testimonials.map((item, idx) => {
                const isSelected = idx === activeTestimonial;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Testimonial ${idx + 1} of ${testimonials.length}`}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'w-7 bg-[#2E2718]'
                        : 'w-2 bg-[#DFD8C5] hover:bg-[#8C6239]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNextTestimonial}
              aria-label="Next client quote"
              className="p-2.5 border border-[#DFD8C5] bg-[#FAF7EE] text-[#2E2718] hover:border-[#2E2718] hover:bg-[#2E2718] hover:text-[#FAF7EE] transition-colors cursor-pointer"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. M3 Fixed: Balanced Brown Image + Form Section */}
      <ContactSection />

      {/* 7. Asymmetric Bottom Photo Pair Above Footer */}
      <section className="py-20 md:py-28 bg-[#FAF7EE]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="md:col-span-4 overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
              <img
                src={siteConfig.home.bottomPair.left.src}
                alt={siteConfig.home.bottomPair.left.alt}
                className="w-full aspect-[3/4] object-cover"
              />
            </div>

            <div className="md:col-span-8 space-y-5">
              <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
                <img
                  src={siteConfig.home.bottomPair.right.src}
                  alt={siteConfig.home.bottomPair.right.alt}
                  className="w-full aspect-[3/2] object-cover"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="font-serif italic text-lg text-[#5C5442]">
                  {siteConfig.home.bottomPair.caption}
                </p>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#2E2718] hover:text-[#8C6239] transition-colors shrink-0"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
