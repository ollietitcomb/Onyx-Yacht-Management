import { siteConfig } from '@/content/site-config';

export function HowItStarts() {
  const { howItStarts } = siteConfig;

  return (
    <section className="bg-white py-12 sm:py-14">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            {howItStarts.label}
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {howItStarts.heading}
          </h2>
        </div>
        <ol className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-center sm:gap-0">
          {howItStarts.steps.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-4 text-[16px] font-normal leading-snug text-[#444]"
            >
              {index > 0 ? (
                <span
                  className="hidden px-5 text-neutral-400 sm:inline"
                  aria-hidden="true"
                >
                  →
                </span>
              ) : null}
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
