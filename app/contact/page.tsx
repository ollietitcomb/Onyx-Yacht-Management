import { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { ContactForm } from '@/components/contact-form';
import { siteConfig } from '@/content/site-config';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Onyx Yacht Management. Tell us about your vessel and let us help.',
};

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow={siteConfig.contactPage.eyebrow}
        headline={siteConfig.contactPage.headline}
        subcopy={siteConfig.contactPage.subcopy}
        backgroundImage={siteConfig.images.pages.contact.src}
        imageAlt={siteConfig.images.pages.contact.alt}
        objectPosition={siteConfig.images.pages.contact.objectPosition}
      />

      {/* Contact Section */}
      <section className="section-padding bg-fog">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="font-sans text-3xl font-bold text-ink">
                Get in Touch
              </h2>
              <p className="mt-4 text-slate">
                Tell us how you use the boat. We will come back with honest
                advice, not a sales script.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-gold/10 p-3">
                    <Mail className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">Email</h3>
                    <a
                      href="mailto:info@onyxyachtmanagement.com"
                      className="text-slate link-gold"
                    >
                      info@onyxyachtmanagement.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-gold/10 p-3">
                    <Phone className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">Phone</h3>
                    <a
                      href="tel:+447950228858"
                      className="text-slate link-gold"
                    >
                      +44 (0) 7950 228858
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-gold/10 p-3">
                    <MapPin className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">Location</h3>
                    <p className="text-slate">
                      South Coast, United Kingdom
                      <br />
                      Trusted partners in Palma and Antibes
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-gold/10 p-3">
                    <Clock className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">Response Time</h3>
                    <p className="text-slate">
                      Within 1 business day
                      <br />
                      24/7 emergency support for existing clients
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-lg">
              <h2 className="font-sans text-2xl font-bold text-ink">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-slate">
                There is no obligation. If it is easier to talk, call or email.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
