import Link from 'next/link';

export function PageCta({
  href = '/#quick-book',
  text = 'Book a £95 boat check',
}: {
  href?: string;
  text?: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center justify-center border border-ink bg-ink px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-white transition-colors duration-150 hover:bg-transparent hover:text-ink"
    >
      {text}
    </Link>
  );
}
