import { siteConfig } from '@/content/site-config';

export function Areas() {
  const { areas, coverage, travelLine } = siteConfig;
  const columns = [
    {
      title: 'South Coast',
      places: [...coverage.solent, ...coverage.sussex],
    },
    {
      title: 'London',
      places: coverage.london,
    },
  ];

  return (
    <section className="section-padding bg-fog">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            {areas.label}
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {areas.heading}
          </h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-16">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2">
                {column.places.map((place) => (
                  <li
                    key={place}
                    className="text-[16px] font-normal leading-relaxed text-[#444]"
                  >
                    {place}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-[16px] font-normal leading-relaxed text-[#444]">
          {travelLine}
        </p>
      </div>
    </section>
  );
}
