import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';

export default function NotFoundPage() {
  return (
    <section className="py-24 md:py-36 bg-[#FAF7EE] text-[#2E2718]">
      <div className="max-w-[760px] mx-auto px-6 md:px-10 text-center space-y-6 animate-fade-up">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#8C6239]">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#2E2718]">
          A quiet room not yet composed.
        </h1>
        <p className="text-base text-[#5C5442] leading-relaxed max-w-lg mx-auto">
          The page you are looking for does not exist or has moved. Return to our studio overview or browse our Indian residential projects.
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#2E2718] text-[#FAF7EE] text-xs uppercase tracking-[0.2em] hover:bg-[#3B3322] transition-colors"
          >
            <span>Return Home</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
          <Link
            to="/portfolio"
            className="text-xs uppercase tracking-[0.2em] text-[#2E2718] border-b border-[#2E2718] pb-1 hover:text-[#8C6239] hover:border-[#8C6239] transition-colors"
          >
            Explore Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
