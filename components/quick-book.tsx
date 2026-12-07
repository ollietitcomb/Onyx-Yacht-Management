'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { submitQuickBook } from '@/app/quick-book/actions';
import {
  marinaList,
  siteConfig,
  whatsappHref,
} from '@/content/site-config';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

const checkIds = siteConfig.quickBook.checks.map((check) => check.id) as [
  string,
  ...string[],
];

const schema = z.object({
  checkType: z.enum(checkIds, {
    required_error: 'Choose a check',
  }),
  marina: z.string().min(2, 'Choose a marina'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(7, 'Enter a phone number we can reach'),
  notes: z.string().optional(),
  honeypot: z.string().max(0),
});

type QuickBookFormData = z.infer<typeof schema>;

const marinas = marinaList();
const otherMarina = 'Other / further afield';

export function QuickBook() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuickBookFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      honeypot: '',
    },
  });

  const onSubmit = async (data: QuickBookFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const result = await submitQuickBook(data);
      if (result?.success === true) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="quick-book" className="section-padding scroll-mt-24 bg-onyx">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-sans text-[38px] font-light tracking-[-0.02em] text-white sm:text-5xl">
            {siteConfig.quickBook.heading}
          </h2>
          <p className="mt-4 text-[16px] font-normal leading-relaxed text-white/85">
            {siteConfig.quickBook.subcopy}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mx-auto mt-12 max-w-2xl border border-white/20 bg-white p-6 sm:p-8"
        >
          <input
            type="text"
            {...register('honeypot')}
            style={{ position: 'absolute', left: '-9999px' }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-ink">
              Check type <span className="text-[#444]">*</span>
            </legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {siteConfig.quickBook.checks.map((check) => (
                <label
                  key={check.id}
                  className="flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#e5e5e5] px-3 py-2 has-[:checked]:border-ink"
                >
                  <input
                    type="radio"
                    value={check.id}
                    {...register('checkType')}
                    className="h-4 w-4 accent-ink"
                  />
                  <span className="text-[14px] font-normal text-[#444]">
                    {check.label}
                  </span>
                </label>
              ))}
            </div>
            {errors.checkType && (
              <p className="text-sm text-red-700">{errors.checkType.message}</p>
            )}
          </fieldset>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="qb-marina">
                Marina <span className="text-[#444]">*</span>
              </Label>
              <select
                id="qb-marina"
                {...register('marina')}
                className="flex h-11 w-full rounded-none border border-neutral-300 bg-white px-4 py-2 text-sm text-ink focus-visible:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                aria-invalid={errors.marina ? 'true' : 'false'}
                defaultValue=""
              >
                <option value="" disabled>
                  Choose a marina
                </option>
                {marinas.map((marina) => (
                  <option key={marina} value={marina}>
                    {marina}
                  </option>
                ))}
                <option value={otherMarina}>{otherMarina}</option>
              </select>
              {errors.marina && (
                <p className="text-sm text-red-700">{errors.marina.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="qb-name">
                Name <span className="text-[#444]">*</span>
              </Label>
              <Input
                id="qb-name"
                {...register('name')}
                className="rounded-none"
                autoComplete="name"
                aria-invalid={errors.name ? 'true' : 'false'}
              />
              {errors.name && (
                <p className="text-sm text-red-700">{errors.name.message}</p>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <Label htmlFor="qb-phone">
              Phone <span className="text-[#444]">*</span>
            </Label>
            <Input
              id="qb-phone"
              type="tel"
              {...register('phone')}
              className="rounded-none"
              autoComplete="tel"
              placeholder="07xxx xxxxxx"
              aria-invalid={errors.phone ? 'true' : 'false'}
            />
            {errors.phone && (
              <p className="text-sm text-red-700">{errors.phone.message}</p>
            )}
          </div>

          <div className="mt-6 space-y-2">
            <Label htmlFor="qb-notes">Notes</Label>
            <Textarea
              id="qb-notes"
              {...register('notes')}
              className="rounded-none"
              rows={3}
              placeholder="Boat type, length, anything we should know."
            />
          </div>

          <p className="mt-6 text-[13px] font-normal leading-relaxed text-[#444]">
            We only use this to book the check.{' '}
            <a href="/legal/privacy" className="underline underline-offset-2">
              Privacy policy
            </a>
            .
          </p>

          {submitStatus === 'success' && (
            <p className="mt-4 border border-ink bg-fog px-4 py-3 text-sm text-ink">
              Thanks. We will call or text to confirm the visit.
            </p>
          )}
          {submitStatus === 'error' && (
            <p className="mt-4 border border-[#444] px-4 py-3 text-sm text-[#444]">
              Something went wrong. Call {siteConfig.contact.phoneDisplay} or
              WhatsApp us.
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="min-h-[44px] rounded-none"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                siteConfig.quickBook.submitLabel
              )}
            </Button>
            <a
              href={whatsappHref(
                `Hi, I'd like to book a ${siteConfig.hero.primaryCta.text.toLowerCase()}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-ink bg-transparent px-6 text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-colors duration-150 hover:bg-ink hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {siteConfig.quickBook.whatsappLabel}
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
