import { Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import {
  publishedTestimonials,
  type TestimonialItem,
} from '@/content/site-config';

function Testimonial({ item }: { item: TestimonialItem }) {
  return (
    <Card>
      <CardContent className="p-8">
        <Quote className="h-10 w-10 text-neutral-300" />
        <blockquote className="mt-4 font-sans text-xl font-light leading-relaxed text-ink">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <p className="mt-6 text-sm text-slate">
          {item.name} · {item.vessel} · {item.location}
        </p>
      </CardContent>
    </Card>
  );
}

export function TestimonialSection() {
  const items = publishedTestimonials();
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Trusted aboard
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            The vessel looked after
          </h2>
          <p className="mt-4 text-lg font-light text-slate">
            Trusted by owners who want to use the boat, not manage it.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {items.map((item) => (
            <Testimonial key={`${item.name}-${item.vessel}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
