'use server';

import { z } from 'zod';
import { rateLimit } from '@/lib/rate-limit';
import { sendQuickBookEmail } from '@/lib/mailer';
import { headers } from 'next/headers';
import { siteConfig } from '@/content/site-config';

const checkIds = siteConfig.quickBook.checks.map((check) => check.id) as [
  string,
  ...string[],
];

const quickBookSchema = z.object({
  checkType: z.enum(checkIds),
  marina: z.string().min(2),
  name: z.string().min(2),
  phone: z.string().min(7),
  notes: z.string().optional(),
  honeypot: z.string().max(0),
});

export async function submitQuickBook(data: unknown) {
  try {
    const validated = quickBookSchema.parse(data);

    if (validated.honeypot && validated.honeypot.length > 0) {
      return { success: false, error: 'Invalid submission' };
    }

    const headersList = headers();
    const ip = headersList.get('x-forwarded-for') || 'unknown';

    if (!rateLimit(`quick-book:${ip}`, 3, 60000)) {
      return { success: false, error: 'Too many requests. Please try again later.' };
    }

    const checkLabel =
      siteConfig.quickBook.checks.find((check) => check.id === validated.checkType)
        ?.label ?? validated.checkType;

    const sent = await sendQuickBookEmail({
      checkType: checkLabel,
      marina: validated.marina,
      name: validated.name,
      phone: validated.phone,
      notes: validated.notes,
    });

    if (!sent) {
      return { success: false, error: 'Failed to send booking' };
    }

    return { success: true };
  } catch (error) {
    console.error('Quick book error:', error);
    return { success: false, error: 'Failed to send booking' };
  }
}
