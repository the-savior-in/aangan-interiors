import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';
import {
  PROJECT_TYPOLOGIES,
  projects,
  type ProjectTypology,
} from '../data/projects';

export default function PortfolioPage() {
  const [selectedTypology, setSelectedTypology] = useState<'All' | ProjectTypology>('All');

  const filteredProjects =
    selectedTypology === 'All'
      ? projects
      : projects.filter((project) => project.typology === selectedTypology);

  return (
    <div className="bg-[#FAF7EE] text-[#2E2718]">
      {/* Editorial Portfolio Header & Typology Filters */}
      <section className="pt-14 md:pt-20 pb-12 md:pb-16 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 animate-fade-up">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
                Selected Works · India
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.08] text-[#2E2718]">
                Residential Portfolio
              </h1>
            </div>

            <div className="lg:col-span-5 animate-fade-up">
              <p className="text-sm md:text-base text-[#5C5442] leading-relaxed">
                Four Indian residential concept studies shaped by regional stone, seasoned Burma teak, natural daylight, and transparent INR project scopes.
              </p>
            </div>
          </div>

          {/* Interactive Typology Filter Pills */}
          <div className="mt-10 pt-8 border-t border-[#DFD8C5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter projects by typology"
              className="flex flex-wrap items-center gap-2.5"
            >
              {PROJECT_TYPOLOGIES.map((typology) => {
                const isActive = selectedTypology === typology;
                return (
                  <button
                    key={typology}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedTypology(typology)}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#2E2718] text-[#FAF7EE] border-[#2E2718]'
                        : 'bg-transparent text-[#5C5442] border-[#DFD8C5] hover:border-[#2E2718] hover:text-[#2E2718]'
                    }`}
                  >
                    {typology}
                  </button>
                );
              })}
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-[#5C5442]">
              Showing {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'Residence' : 'Residences'}
            </p>
          </div>
        </div>
      </section>

      {/* 2-Column Project Cards */}
      <section className="py-16 md:py-24 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          {filteredProjects.length === 0 ? (
            <div className="py-20 text-center border border-[#DFD8C5] bg-[#FBF9F2] space-y-4">
              <p className="font-serif text-2xl text-[#2E2718]">
                No residences match this category yet.
              </p>
              <button
                type="button"
                onClick={() => setSelectedTypology('All')}
                className="px-5 py-2.5 text-xs uppercase tracking-[0.2em] bg-[#2E2718] text-[#FAF7EE] cursor-pointer"
              >
                View All Works
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14">
              {filteredProjects.map((project) => (
                <article key={project.slug} className="group animate-fade-up">
                  <Link to={`/portfolio/${project.slug}`} className="block">
                    <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
                      <img
                        src={project.heroImage}
                        alt={project.heroAlt}
                        className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="pt-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em]">
                        <span className="text-[#8C6239]">{project.typology}</span>
                        <span className="text-[#5C5442]">{project.location}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-serif text-3xl font-normal text-[#2E2718] group-hover:text-[#8C6239] transition-colors">
                          {project.title}
                        </h2>
                        <ArrowRightIcon className="w-4 h-4 text-[#5C5442] group-hover:text-[#8C6239] group-hover:translate-x-1 transition-all shrink-0" />
                      </div>

                      <p className="text-sm text-[#5C5442] leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="pt-3 border-t border-[#DFD8C5] flex flex-wrap items-center justify-between gap-3 text-xs text-[#2E2718]/80">
                        <span>{project.areaSqFt}</span>
                        <span>{project.timeline}</span>
                        <span className="font-medium text-[#2E2718]">
                          Scope: {project.budgetInr}
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Consultation CTA */}
      <section className="py-16 md:py-24 bg-[#FBF9F2]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239]">
              Private Commissions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2E2718]">
              Have a residence in mind across India?
            </h2>
            <p className="text-sm md:text-base text-[#5C5442]">
              Meera accepts 6 to 8 residential commissions each year across New Delhi, Bengaluru, Udaipur, Alibaug, and Mumbai.
            </p>
          </div>
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#2E2718] text-[#FAF7EE] text-xs uppercase tracking-[0.2em] hover:bg-[#3B3322] transition-colors self-start md:self-auto shrink-0"
          >
            <span>Book a Consultation</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
