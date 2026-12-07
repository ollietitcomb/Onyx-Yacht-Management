import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// This endpoint should be called by Vercel Cron daily
// Configure in vercel.json or Vercel dashboard
export async function GET(request: Request) {
  // Verify this is called by Vercel Cron (optional security check)
  const authHeader = request.headers.get('authorization');
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! // Use service role key to bypass RLS
  );

  try {
    // Get all documents with expiry dates
    const { data: documents, error: docsError } = await supabase
      .from('documents')
      .select('*, vessels(id, name), vessel_owners(email, full_name)')
      .not('expiry_date', 'is', null);

    if (docsError) {
      console.error('Error fetching documents:', docsError);
      return NextResponse.json({ error: docsError.message }, { status: 500 });
    }

    if (!documents || documents.length === 0) {
      return NextResponse.json({ message: 'No documents to check', sent: 0 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let sentCount = 0;

    for (const doc of documents) {
      const expiryDate = new Date(doc.expiry_date);
      expiryDate.setHours(0, 0, 0, 0);

      const daysUntilExpiry = Math.ceil(
        (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
      );

      // Check each reminder offset
      for (const offsetDays of doc.remind_offsets_days || [30, 14, 7]) {
        if (daysUntilExpiry === offsetDays) {
          // Check if we've already sent this reminder
          const { data: existingReminder } = await supabase
            .from('document_reminders')
            .select('id')
            .eq('document_id', doc.id)
            .eq('offset_days', offsetDays)
            .single();

          if (existingReminder) {
            continue; // Already sent
          }

          // Get vessel owner email
          const ownerEmail = doc.vessel_owners?.email;
          if (!ownerEmail) {
            continue; // No email to send to
          }

          // Send reminder email
          const portalUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://onyxyachtmanagement.com';
          const documentUrl = `${portalUrl}/portal/vessels/${doc.vessel_id}/documents`;

          try {
            await resend.emails.send({
              from: 'Onyx Yacht Management <noreply@onyxyachtmanagement.com>',
              to: ownerEmail,
              subject: `Document Expiry Reminder: ${doc.title}`,
              html: `
                <h2>Document Expiry Reminder</h2>
                <p>Hello ${doc.vessel_owners?.full_name || 'Owner'},</p>
                <p>This is a reminder that the following document for <strong>${doc.vessels?.name || 'your vessel'}</strong> is expiring in ${offsetDays} days:</p>
                <ul>
                  <li><strong>Document:</strong> ${doc.title}</li>
                  <li><strong>Type:</strong> ${doc.type.replace('_', ' ')}</li>
                  <li><strong>Expiry Date:</strong> ${expiryDate.toLocaleDateString('en-GB')}</li>
                </ul>
                <p>Please ensure this document is renewed before the expiry date.</p>
                <p><a href="${documentUrl}">View Document in Portal →</a></p>
                <p>Best regards,<br>Onyx Yacht Management</p>
              `,
            });

            // Record reminder
            await supabase.from('document_reminders').insert({
              document_id: doc.id,
              offset_days: offsetDays,
              sent_to_email: ownerEmail,
            });

            sentCount++;
          } catch (emailError) {
            console.error(`Error sending email for document ${doc.id}:`, emailError);
          }
        }
      }
    }

    return NextResponse.json({
      message: 'Document reminders processed',
      sent: sentCount,
      checked: documents.length,
    });
  } catch (error) {
    console.error('Error processing document reminders:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}



