import { useState, type FormEvent } from 'react';
import { siteConfig } from '../config/siteConfig';
import { ArrowRightIcon, CheckCircleIcon } from './Icons';

interface EnquiryFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: string;
  brief: string;
}

type FormErrors = Partial<Record<keyof EnquiryFormState, string>>;

const INITIAL_FORM: EnquiryFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  projectType: siteConfig.contact.projectTypeOptions[0].value,
  brief: '',
};

export default function ContactSection() {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<EnquiryFormState | null>(null);

  const selectedOption =
    siteConfig.contact.projectTypeOptions.find((opt) => opt.value === form.projectType) ??
    siteConfig.contact.projectTypeOptions[0];

  const validate = (state: EnquiryFormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!state.firstName.trim()) {
      nextErrors.firstName = 'Please enter your first name.';
    }
    if (!state.lastName.trim()) {
      nextErrors.lastName = 'Please enter your last name.';
    }
    if (!state.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = state.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian phone number.';
    }
    if (state.brief.trim().length < 12) {
      nextErrors.brief = 'Please share a brief note on your home, city, or timeline.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmittedData(form);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  const handleChange = (field: keyof EnquiryFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#3B3322] text-[#FAF7EE] py-20 md:py-28"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left column: Editorial material flat-lay + studio contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="overflow-hidden bg-[#2E2718]">
              <img
                src={siteConfig.contact.sectionImage.src}
                alt={siteConfig.contact.sectionImage.alt}
                className="w-full aspect-[3/4] object-cover"
              />
            </div>

            <div className="border-t border-[#FAF7EE]/20 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs leading-relaxed text-[#FAF7EE]/80">
              <div>
                <p className="uppercase tracking-[0.22em] text-[#DFD8C5]/70 mb-1.5">
                  Direct Desk
                </p>
                <p>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="text-[#FAF7EE] hover:underline underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p className="mt-1">
                  <a href={siteConfig.contact.phoneHref} className="text-[#FAF7EE] hover:underline underline-offset-4">
                    {siteConfig.contact.phone}
                  </a>
                </p>
              </div>
              <div>
                <p className="uppercase tracking-[0.22em] text-[#DFD8C5]/70 mb-1.5">
                  Studios
                </p>
                <p>New Delhi · Bengaluru</p>
                <p className="mt-1 text-[#DFD8C5]/70">Commissions Pan-India</p>
              </div>
            </div>
          </div>

          {/* Right column: Refined underline enquiry form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-10">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#DFD8C5]/80 mb-3">
                Private Consultation
              </p>
              <h2
                id="contact-heading"
                className="font-serif text-4xl md:text-5xl font-normal tracking-tight text-[#FAF7EE]"
              >
                {siteConfig.contact.heading}
              </h2>
              <p className="mt-4 text-sm md:text-base text-[#FAF7EE]/80 leading-relaxed max-w-xl">
                {siteConfig.contact.subheading}
              </p>
            </div>

            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#FAF7EE]/25 bg-[#2E2718]/70 p-8 md:p-10 space-y-6 animate-fade-up"
              >
                <div className="flex items-start gap-4">
                  <CheckCircleIcon className="w-6 h-6 text-[#DFD8C5] shrink-0 mt-1" />
                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#DFD8C5]">
                      Enquiry Received
                    </p>
                    <h3 className="font-serif text-3xl text-[#FAF7EE]">
                      Thank you, {submittedData.firstName}.
                    </h3>
                    <p className="text-sm text-[#FAF7EE]/85 leading-relaxed">
                      Your residential brief for{' '}
                      <span className="text-[#FAF7EE] font-medium">
                        {siteConfig.contact.projectTypeOptions.find(
                          (o) => o.value === submittedData.projectType
                        )?.label ?? 'your home'}
                      </span>{' '}
                      has been noted. Meera Deshmukh will write back to{' '}
                      <span className="underline underline-offset-4">
                        {submittedData.email}
                      </span>{' '}
                      within two working days.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#FAF7EE]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#DFD8C5]/80">
                  <span>Reference Phone: {submittedData.phone}</span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="uppercase tracking-[0.2em] text-[#FAF7EE] border border-[#FAF7EE]/40 px-4 py-2 hover:bg-[#FAF7EE] hover:text-[#2E2718] transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="block text-[11px] uppercase tracking-[0.22em] text-[#DFD8C5]/80 mb-2"
                    >
                      First Name *
                    </label>
                    <input
                      id="contact-first-name"
                      name="firstName"
                      type="text"
                      required
                      value={form.firstName}
                      onChange={(e) => handleChange('firstName', e.target.value)}
                      placeholder="Aarav"
                      className="w-full bg-transparent border-b border-[#FAF7EE]/35 focus:border-[#FAF7EE] outline-none py-2.5 text-sm text-[#FAF7EE] placeholder:text-[#FAF7EE]/35 transition-colors"
                    />
                    {errors.firstName && (
                      <p className="mt-1.5 text-xs text-[#F3C6B6]">{errors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="block text-[11px] uppercase tracking-[0.22em] text-[#DFD8C5]/80 mb-2"
                    >
                      Last Name *
                    </label>
                    <input
                      id="contact-last-name"
                      name="lastName"
                      type="text"
                      required
                      value={form.lastName}
                      onChange={(e) => handleChange('lastName', e.target.value)}
                      placeholder="Sharma"
                      className="w-full bg-transparent border-b border-[#FAF7EE]/35 focus:border-[#FAF7EE] outline-none py-2.5 text-sm text-[#FAF7EE] placeholder:text-[#FAF7EE]/35 transition-colors"
                    />
                    {errors.lastName && (
                      <p className="mt-1.5 text-xs text-[#F3C6B6]">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] uppercase tracking-[0.22em] text-[#DFD8C5]/80 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="name@domain.in"
                      className="w-full bg-transparent border-b border-[#FAF7EE]/35 focus:border-[#FAF7EE] outline-none py-2.5 text-sm text-[#FAF7EE] placeholder:text-[#FAF7EE]/35 transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#F3C6B6]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] uppercase tracking-[0.22em] text-[#DFD8C5]/80 mb-2"
                    >
                      Phone (+91) *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98110 42780"
                      className="w-full bg-transparent border-b border-[#FAF7EE]/35 focus:border-[#FAF7EE] outline-none py-2.5 text-sm text-[#FAF7EE] placeholder:text-[#FAF7EE]/35 transition-colors"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#F3C6B6]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <label
                      htmlFor="contact-project-type"
                      className="block text-[11px] uppercase tracking-[0.22em] text-[#DFD8C5]/80"
                    >
                      Project Scope & INR Range
                    </label>
                    <span className="text-[11px] text-[#DFD8C5]/75">
                      Typical allocation: {selectedOption.budgetHint}
                    </span>
                  </div>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    className="w-full bg-[#3B3322] border-b border-[#FAF7EE]/35 focus:border-[#FAF7EE] outline-none py-2.5 text-sm text-[#FAF7EE] transition-colors cursor-pointer"
                  >
                    {siteConfig.contact.projectTypeOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="bg-[#2E2718] text-[#FAF7EE]"
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-[11px] uppercase tracking-[0.22em] text-[#DFD8C5]/80 mb-2"
                  >
                    Project Brief (City, Area in sq.ft., Timeline) *
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    rows={3}
                    required
                    value={form.brief}
                    onChange={(e) => handleChange('brief', e.target.value)}
                    placeholder="Tell us about your residence, approximate sq.ft., city, and desired handover window..."
                    className="w-full bg-transparent border-b border-[#FAF7EE]/35 focus:border-[#FAF7EE] outline-none py-2.5 text-sm text-[#FAF7EE] placeholder:text-[#FAF7EE]/35 transition-colors resize-none"
                  />
                  {errors.brief && (
                    <p className="mt-1.5 text-xs text-[#F3C6B6]">{errors.brief}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-[#FAF7EE] text-[#2E2718] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#DFD8C5] transition-colors cursor-pointer"
                  >
                    <span>Request Studio Consultation</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-[#DFD8C5]/70">
                    All enquiries are treated in confidence.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
