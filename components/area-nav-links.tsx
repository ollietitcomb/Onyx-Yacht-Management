import Link from 'next/link';
import { areaNav } from '@/content/seo-pages';

export function AreaNavLinks({
  excludeHref,
  className = 'mt-4 space-y-2',
}: {
  excludeHref?: string;
  className?: string;
}) {
  const links = areaNav.filter((link) => link.href !== excludeHref);

  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="text-[16px] font-normal leading-relaxed text-[#444] underline-offset-4 hover:text-ink hover:underline"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
