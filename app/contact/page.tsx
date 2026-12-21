import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { FadeIn } from '@/components/home/AnimatedSection';

export const metadata: Metadata = {
  title: 'Book SEQ Landscaping and Garden Maintenance — Brisbane',
  description:
    'To book SEQ Landscaping & Garden Maintenance, email samhindmarsh@seqlandscaping.net or text 0432 404 881. Based in Tarragindi, serving all of Brisbane Southside.',
};

const breadcrumbs = [
  { name: 'Home', url: '/' },
  { name: 'Contact', url: '/contact' },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero */}
      <section style={{ backgroundColor: '#1C3A2A' }} className="pt-32 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <nav className="mb-6 text-sm" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 flex-wrap">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-2">
                  {i > 0 && <span style={{ color: '#4A8C5C' }}>/</span>}
                  {i < breadcrumbs.length - 1 ? (
                    <Link href={crumb.url} style={{ color: '#E8C99A' }} className="hover:underline">{crumb.name}</Link>
                  ) : (
                    <span style={{ color: '#FDFAF5' }}>{crumb.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
            Make a Booking
          </h1>
          <p className="text-lg" style={{ color: '#E8C99A' }}>
            To make a booking, email samhindmarsh@seqlandscaping.net or text 0432 404 881.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left: Contact info + email */}
          <div className="space-y-8">
            <FadeIn>
              {/* Contact details */}
              <section style={{ backgroundColor: '#F5F0E8' }} className="py-8 px-5 sm:px-8 rounded-2xl">
                <h2 className="text-xl font-bold mb-5" style={{ color: '#1C3A2A', fontFamily: 'var(--font-playfair), Georgia, serif' }}>Get in Touch</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#C17F3E' }} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: '#6B6B6B' }}>Text</p>
                      <a href="sms:0432404881" className="text-sm font-semibold hover:underline" style={{ color: '#1C3A2A' }}>0432 404 881</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#C17F3E' }} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: '#6B6B6B' }}>Email</p>
                      <a href="mailto:samhindmarsh@seqlandscaping.net" className="text-sm font-semibold hover:underline break-all" style={{ color: '#1C3A2A' }}>samhindmarsh@seqlandscaping.net</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#C17F3E' }} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: '#6B6B6B' }}>Based In</p>
                      <p className="text-sm" style={{ color: '#1A1A1A' }}>Tarragindi, Brisbane QLD 4105</p>
                      <p className="text-xs mt-0.5" style={{ color: '#6B6B6B' }}>Serving all of Brisbane Southside & Greater Brisbane</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={18} className="mt-0.5 flex-shrink-0" style={{ color: '#C17F3E' }} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: '#6B6B6B' }}>Hours</p>
                      <p className="text-sm" style={{ color: '#1A1A1A' }}>Mon–Fri 8am–9pm<br />Sat 8am–7pm<br />Sun 8am–5pm</p>
                    </div>
                  </li>
                </ul>
              </section>
            </FadeIn>

            <FadeIn>
              <section style={{ backgroundColor: '#1C3A2A' }} className="py-8 px-5 sm:px-8 rounded-2xl">
                <h2 className="text-xl font-bold mb-3 text-white" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>How to Book</h2>
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#E8C99A' }}>
                  To make a booking, email samhindmarsh@seqlandscaping.net or text 0432 404 881. Tell us your suburb, what you need done and a couple of photos if you have them.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href="mailto:samhindmarsh@seqlandscaping.net?subject=Booking%20request"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{ backgroundColor: '#C17F3E', color: '#FDFAF5' }}
                >
                  <Mail size={16} />
                  Email Sam
                </a>
                <a
                  href="sms:0432404881"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold border-2 border-white text-white transition-opacity hover:opacity-80"
                >
                  <Phone size={16} />
                  Text 0432 404 881
                </a>
                </div>
              </section>
            </FadeIn>
          </div>

          {/* Right: Google Maps */}
          <FadeIn>
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="rounded-2xl overflow-hidden" style={{ height: '420px' }}>
                <iframe
                  src="https://maps.google.com/maps?q=Tarragindi+QLD+4105&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SEQ Landscaping and Garden Maintenance — Tarragindi, Brisbane"
                />
              </div>
              <div style={{ backgroundColor: '#F5F0E8' }} className="py-6 px-6 rounded-2xl">
                <h3 className="font-bold mb-3" style={{ color: '#1C3A2A', fontFamily: 'var(--font-playfair), Georgia, serif' }}>Service Area</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B6B6B' }}>
                  Based in Tarragindi, we service all of Brisbane Southside including Greenslopes, Moorooka, Mount Gravatt, Annerley, Holland Park, Coorparoo, Camp Hill, Sunnybank, Salisbury, Rocklea, and all surrounding suburbs. We also service Logan and Ipswich — email samhindmarsh@seqlandscaping.net or text 0432 404 881 to confirm your area.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </>
  );
}
