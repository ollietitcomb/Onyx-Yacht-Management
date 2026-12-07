import { siteConfig } from '@/content/site-config';

export function HowItStarts() {
  const { howItStarts } = siteConfig;

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            {howItStarts.label}
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {howItStarts.heading}
          </h2>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {howItStarts.steps.map((step) => (
            <li key={step.number}>
              <p className="font-sans text-[13px] font-medium tabular-nums tracking-[0.12em] text-neutral-400">
                {step.number}
              </p>
              <h3 className="mt-3 font-sans text-[17px] font-medium text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-[16px] font-normal leading-relaxed text-[#444]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
