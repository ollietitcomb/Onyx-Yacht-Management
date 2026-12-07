import { marinaList, siteConfig } from '@/content/site-config';

export function Areas() {
  const { areas, travelLine } = siteConfig;
  const places = marinaList();
  const mid = Math.ceil(places.length / 2);
  const columns = [places.slice(0, mid), places.slice(mid)];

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
        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-2 sm:gap-x-16">
          {columns.map((column) => (
            <ul key={column[0]} className="space-y-2">
              {column.map((place) => (
                <li
                  key={place}
                  className="text-[16px] font-normal leading-relaxed text-[#444]"
                >
                  {place}
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-[16px] font-normal leading-relaxed text-[#444]">
          {travelLine}
        </p>
      </div>
    </section>
  );
}
