import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
} from '../components/Icons';
import {
  getAdjacentProjects,
  getProjectBySlug,
} from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Close lightbox whenever route slug changes
  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  // Keyboard navigation for lightbox modal
  useEffect(() => {
    if (lightboxIndex === null || !project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % project.gallery.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, project]);

  if (!project) {
    return (
      <section className="py-24 md:py-36 bg-[#FAF7EE] text-[#2E2718]">
        <div className="max-w-[780px] mx-auto px-6 md:px-10 text-center space-y-6">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239]">
            Residence Not Found
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#2E2718]">
            This project dossier is unavailable.
          </h1>
          <p className="text-base text-[#5C5442] leading-relaxed">
            The residence you requested may have moved or its link may be incomplete. Explore our complete Indian residential portfolio below.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-5">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#2E2718] text-[#FAF7EE] text-xs uppercase tracking-[0.2em] hover:bg-[#3B3322] transition-colors"
            >
              <span>View Portfolio</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              to="/"
              className="text-xs uppercase tracking-[0.2em] text-[#2E2718] border-b border-[#2E2718] pb-1 hover:text-[#8C6239] hover:border-[#8C6239] transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const { previous, next } = getAdjacentProjects(project.slug);
  const activeLightboxImage =
    lightboxIndex !== null ? project.gallery[lightboxIndex] : null;

  return (
    <div className="bg-[#FAF7EE] text-[#2E2718]">
      {/* 1. Breadcrumb & Editorial Header + Hero Image */}
      <section className="pt-10 md:pt-14 pb-14 md:pb-20 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5C5442] mb-8"
          >
            <Link to="/" className="hover:text-[#2E2718] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/portfolio" className="hover:text-[#2E2718] transition-colors">
              Portfolio
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#2E2718]">{project.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 md:mb-12 animate-fade-up">
            <div className="lg:col-span-8">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-3">
                {project.conceptLabel} · {project.year}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.08] text-[#2E2718]">
                {project.title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm md:text-base text-[#5C5442] leading-relaxed">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
            <img
              src={project.heroImage}
              alt={project.heroAlt}
              className="w-full aspect-[16/10] max-h-[760px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Metadata Bar & Narrative */}
      <section className="py-16 md:py-24 border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          {/* Structured Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border border-[#DFD8C5] bg-[#FBF9F2] divide-y sm:divide-y-0 sm:divide-x divide-[#DFD8C5] mb-14 md:mb-20">
            <div className="p-6 space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6239]">
                City
              </p>
              <p className="text-sm font-medium text-[#2E2718]">
                {project.location}
              </p>
            </div>
            <div className="p-6 space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6239]">
                Typology
              </p>
              <p className="text-sm font-medium text-[#2E2718]">
                {project.typology}
              </p>
            </div>
            <div className="p-6 space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6239]">
                Area
              </p>
              <p className="text-sm font-medium text-[#2E2718]">
                {project.areaSqFt}
              </p>
            </div>
            <div className="p-6 space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6239]">
                Timeline
              </p>
              <p className="text-sm font-medium text-[#2E2718]">
                {project.timeline}
              </p>
            </div>
            <div className="p-6 space-y-1.5 col-span-2 sm:col-span-1">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6239]">
                INR Investment
              </p>
              <p className="text-sm font-medium text-[#2E2718]">
                {project.budgetInr}
              </p>
            </div>
          </div>

          {/* Narrative + Materials Palette */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239]">
                Architectural Narrative
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2E2718]">
                Light, Proportion & Material Restraint
              </h2>
              <div className="space-y-4 pt-2 text-base text-[#5C5442] leading-relaxed">
                {project.story.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#DFD8C5] bg-[#FBF9F2] p-8 space-y-5">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6239]">
                  Material Palette
                </p>
                <ul className="divide-y divide-[#DFD8C5] text-sm text-[#2E2718]">
                  {project.materials.map((material) => (
                    <li key={material} className="py-3 first:pt-0 last:pb-0">
                      {material}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. M6 Supporting Multi-Image Gallery with Interactive Lightbox */}
      <section className="py-16 md:py-24 bg-[#FBF9F2] border-b border-[#DFD8C5]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6239] mb-2">
                Spatial Studies
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2E2718]">
                Project Gallery
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#5C5442]">
              Select any photograph to enlarge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {project.gallery.map((item, index) => (
              <figure key={`${item.src}-${index}`} className="group space-y-3">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open full view: ${item.caption}`}
                  className="w-full text-left overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5] focus:outline-none focus:ring-2 focus:ring-[#2E2718] cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="text-xs text-[#5C5442] leading-relaxed">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA to Contact + Next/Previous Project Navigation */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-10 space-y-16">
          <div className="bg-[#3B3322] text-[#FAF7EE] p-8 sm:p-12 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#DFD8C5]/80">
                Enquire About Similar Scope
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FAF7EE]">
                Considering a residence shaped with this sensibility?
              </h2>
              <p className="text-sm text-[#FAF7EE]/80 leading-relaxed">
                Reference <span className="text-[#FAF7EE] font-medium">{project.title}</span> ({project.budgetInr}) when sharing your brief with Meera Deshmukh.
              </p>
            </div>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#FAF7EE] text-[#2E2718] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#DFD8C5] transition-colors self-start lg:self-auto shrink-0"
            >
              <span>Discuss Your Residence</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          {/* Adjacent Projects */}
          <div className="pt-10 border-t border-[#DFD8C5] grid grid-cols-1 sm:grid-cols-2 gap-8">
            <Link
              to={`/portfolio/${previous.slug}`}
              className="group p-6 border border-[#DFD8C5] bg-[#FBF9F2] hover:border-[#2E2718] transition-colors flex flex-col justify-between gap-3"
            >
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
                <ArrowLeftIcon className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>Previous Residence</span>
              </span>
              <div>
                <p className="font-serif text-2xl text-[#2E2718] group-hover:text-[#8C6239] transition-colors">
                  {previous.title}
                </p>
                <p className="text-xs text-[#5C5442] mt-1">
                  {previous.location} · {previous.budgetInr}
                </p>
              </div>
            </Link>

            <Link
              to={`/portfolio/${next.slug}`}
              className="group p-6 border border-[#DFD8C5] bg-[#FBF9F2] hover:border-[#2E2718] transition-colors flex flex-col justify-between gap-3 sm:text-right"
            >
              <span className="inline-flex items-center sm:justify-end gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
                <span>Next Residence</span>
                <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div>
                <p className="font-serif text-2xl text-[#2E2718] group-hover:text-[#8C6239] transition-colors">
                  {next.title}
                </p>
                <p className="text-xs text-[#5C5442] mt-1">
                  {next.location} · {next.budgetInr}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {activeLightboxImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxImage.caption}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#2E2718]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#FAF7EE] border border-[#DFD8C5] p-4 sm:p-6 space-y-4 animate-fade-up"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
                {project.title} · {lightboxIndex + 1} / {project.gallery.length}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="p-2 text-[#2E2718] hover:text-[#8C6239] transition-colors cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-hidden bg-[#F4EFE0] border border-[#DFD8C5]">
              <img
                src={activeLightboxImage.src}
                alt={activeLightboxImage.alt}
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <p className="text-sm text-[#5C5442]">
                {activeLightboxImage.caption}
              </p>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + project.gallery.length) %
                        project.gallery.length
                    )
                  }
                  aria-label="Previous gallery photograph"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#DFD8C5] text-xs uppercase tracking-[0.18em] text-[#2E2718] hover:border-[#2E2718] transition-colors cursor-pointer"
                >
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % project.gallery.length
                    )
                  }
                  aria-label="Next gallery photograph"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#DFD8C5] text-xs uppercase tracking-[0.18em] text-[#2E2718] hover:border-[#2E2718] transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
