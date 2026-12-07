import { Camera, User, Wrench } from 'lucide-react';
import { siteConfig } from '@/content/site-config';

const icons = {
  user: User,
  camera: Camera,
  wrench: Wrench,
} as const;

export function TrustStrip() {
  return (
    <section className="border-y border-neutral-200 bg-white">
      <div className="container-custom">
        <ul className="grid grid-cols-1 gap-6 py-8 sm:h-[120px] sm:grid-cols-3 sm:gap-8 sm:py-0">
          {siteConfig.trustStrip.map((item) => {
            const Icon = icons[item.icon as keyof typeof icons];
            return (
              <li
                key={item.text}
                className="flex items-center justify-center gap-3 px-2 sm:h-full"
              >
                <Icon
                  className="h-5 w-5 flex-shrink-0 text-ink"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="text-[15px] font-normal leading-snug text-[#444]">
                  {item.text}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
