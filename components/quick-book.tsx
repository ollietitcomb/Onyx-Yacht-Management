'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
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

const serviceIds = siteConfig.quickBook.services.map((service) => service.id) as [
  string,
  ...string[],
];

const schema = z.object({
  service: z.enum(serviceIds, {
    required_error: 'Choose a service',
  }),
  marina: z.string().min(2, 'Choose a marina'),
  boatLength: z.string().min(1, 'Enter the boat length in feet'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(7, 'Enter a phone number we can reach'),
  notes: z.string().optional(),
  honeypot: z.string().max(0),
});

type QuickBookFormData = z.infer<typeof schema>;

const marinas = marinaList();
const otherMarina = 'Other / further afield';
const selectClass =
  'flex h-11 w-full rounded-none border border-neutral-300 bg-white px-4 py-2 text-sm text-ink focus-visible:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2';

function requestedService(value: string | null) {
  if (!value) return '';
  return serviceIds.includes(value) ? value : '';
}

function QuickBookForm() {
  const searchParams = useSearchParams();
  const presetService = requestedService(searchParams.get('service'));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<QuickBookFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      service: presetService as QuickBookFormData['service'] | undefined,
      honeypot: '',
    },
  });

  useEffect(() => {
    if (presetService) {
      setValue('service', presetService as QuickBookFormData['service']);
    }
  }, [presetService, setValue]);

  const onSubmit = async (data: QuickBookFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const result = await submitQuickBook(data);
      if (result?.success === true) {
        setSubmitStatus('success');
        reset({
          service: presetService as QuickBookFormData['service'] | undefined,
          honeypot: '',
        });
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

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="qb-service">
            Service <span className="text-[#444]">*</span>
          </Label>
          <select
            id="qb-service"
            {...register('service')}
            className={selectClass}
            aria-invalid={errors.service ? 'true' : 'false'}
            defaultValue={presetService}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {siteConfig.quickBook.services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="text-sm text-red-700">{errors.service.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="qb-length">
            Boat length (ft) <span className="text-[#444]">*</span>
          </Label>
          <Input
            id="qb-length"
            {...register('boatLength')}
            className="rounded-none"
            inputMode="decimal"
            placeholder="e.g. 32"
            aria-invalid={errors.boatLength ? 'true' : 'false'}
          />
          {errors.boatLength && (
            <p className="text-sm text-red-700">{errors.boatLength.message}</p>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="qb-marina">
            Marina <span className="text-[#444]">*</span>
          </Label>
          <select
            id="qb-marina"
            {...register('marina')}
            className={selectClass}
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
          placeholder="Anything we should know."
        />
      </div>

      <p className="mt-6 text-[13px] font-normal leading-relaxed text-[#444]">
        We only use this to get back to you.{' '}
        <a href="/legal/privacy" className="underline underline-offset-2">
          Privacy policy
        </a>
        .
      </p>

      {submitStatus === 'success' && (
        <p className="mt-4 border border-ink bg-fog px-4 py-3 text-sm text-ink">
          Thanks. We will call or text to confirm.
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
          href={whatsappHref("Hi, I'd like to book a boat check.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-ink bg-transparent px-6 text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-colors duration-150 hover:bg-ink hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {siteConfig.quickBook.whatsappLabel}
        </a>
      </div>
    </form>
  );
}

export function QuickBook() {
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

        <Suspense
          fallback={
            <div className="mx-auto mt-12 max-w-2xl border border-white/20 bg-white p-6 sm:p-8">
              <p className="text-sm text-[#444]">Loading the form…</p>
            </div>
          }
        >
          <QuickBookForm />
        </Suspense>
      </div>
    </section>
  );
}
