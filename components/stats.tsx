import { siteConfig, statsAreReady } from '@/content/site-config';

export function Stats() {
  const stats = siteConfig.stats;
  if (!statsAreReady(stats)) {
    return null;
  }

  return (
    <section className="section-padding bg-onyx grain-overlay">
      <div className="container-custom">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="relative z-10 text-center">
              <div className="font-sans text-5xl font-light tracking-[-0.02em] text-white sm:text-6xl">
                {stat.value}
                <span>{stat.suffix}</span>
              </div>
              <p className="mt-2 text-sm uppercase tracking-wider text-neutral-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
