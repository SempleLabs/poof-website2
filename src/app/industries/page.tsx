import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaSection from '@/components/CtaSection'
import { getBreadcrumbSchema } from '@/lib/jsonLd'

export const metadata: Metadata = {
  title: 'Poof by industry: bookkeeping for service businesses, contractors, freelancers, rentals and more | Poof',
  description:
    'How Poof fits your kind of business: field service and the trades, contractors and remodelers, freelancers, IT services, short-term rentals, events, churches, auto repair and bookkeeping firms. Poof is free; Poof Agent is $49/mo.',
  alternates: { canonical: 'https://www.poofai.com/industries' },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof by industry',
    description: 'The same books for every small business, and the parts that fit yours.',
    url: 'https://www.poofai.com/industries',
    siteName: 'Poof',
    type: 'website',
  },
}

type Group = {
  name: string
  /** Who it's for, as an owner would name their business. */
  who: string
  /** What Poof does for this group beyond the books every business gets. Only features that are live. */
  fits: string[]
  /** [label, href]: the pages written for this group; the first is its main page. */
  links: [string, string][]
}

// Built from the industry coverage map (2026-12-09). A group is listed only when everything said
// about it is live in the product; industries one or two features away get added when those ship.
const GROUPS: Group[] = [
  {
    name: 'Field service and the trades',
    who: 'HVAC, plumbing, electrical, roofing, landscaping and lawn care, tree service, pest control, pool and spa, cleaning, carpet and window cleaning, pressure washing, handyman, garage door, appliance repair, locksmith, septic, irrigation, junk removal, moving',
    fits: [
      'A dispatch board, and the tech works each job from a text, with no app',
      'The invoice drafts itself from the visit',
      'Maintenance plans earned visit by visit, and every job on its own P&L',
    ],
    links: [
      ['Poof for shops', '/trades'],
      ['HVAC', '/hvac'],
      ['Plumbing', '/plumbing'],
      ['Electrical', '/electrical'],
      ['Roofing', '/roofing'],
      ['Cleaning', '/cleaning'],
      ['Landscaping', '/landscaping'],
    ],
  },
  {
    name: 'Contractors and project work',
    who: 'General contractors, remodelers, restoration, solar installers, painters, flooring, AV and security integrators',
    fits: [
      'Quotes signed online, with deposits held until they are earned',
      'Draws and change orders billed on cards a person approves',
      'Each project quoted against actual, with bills split across projects',
    ],
    links: [
      ['Contractors and remodelers', '/contractors'],
      ['AV integrators', '/av'],
    ],
  },
  {
    name: 'Freelancers and solo businesses',
    who: 'Freelancers, consultants on fixed fees or retainers, real estate agents, insurance agents',
    fits: [
      'Bank and cards sorted for you, and receipts by photo or email',
      'A tax reserve and the federal quarterly estimates on their real dates',
      'The year mapped to Schedule C, with a package for your CPA',
    ],
    links: [['Freelancers and solo businesses', '/freelancers']],
  },
  {
    name: 'IT services and MSPs',
    who: 'Managed service providers, IT support firms, web maintenance shops',
    fits: [
      'Monthly contracts billed from recurring invoices',
      'Reminders that stop when the client pays',
      'Projects with deposits and draws, and the hardware costed to them',
    ],
    links: [['IT services and MSPs', '/it-services']],
  },
  {
    name: 'Short-term rentals',
    who: 'Cabin, vacation-rental and Airbnb hosts with a few properties',
    fits: [
      'Payouts and management statements split property by property',
      'Cleaning and repair bills on the property they belong to',
      'A P&L by property every month',
    ],
    links: [['Short-term rentals', '/short-term-rentals']],
  },
  {
    name: 'Events and creative work',
    who: 'Photographers, videographers, DJs, event planners, party and equipment rentals',
    fits: [
      'Good, better and best on one quote, with a deposit on acceptance',
      'Payment schedules of two to six draws, each billed on a card',
      'Each event or shoot on its own P&L',
    ],
    links: [['Quotes and progress billing', '/features#quotes-and-progress-billing']],
  },
  {
    name: 'Auto repair',
    who: 'Repair shops and mobile mechanics',
    fits: [
      'Quotes and deposits, and parts counted from the shelf',
      'Every repair on its own P&L',
      'Shop equipment and its loans in the same books',
    ],
    links: [['Job costing', '/features#job-costing-month-end-close-and-payments']],
  },
  {
    name: 'Churches and ministries',
    who: 'Churches and ministries',
    fits: [
      'A chart of accounts built for churches, set up when you sign up',
      'Net assets with and without donor restrictions',
      'Every report, the close and 1099s for the people you pay',
    ],
    links: [['Start free', 'https://app.poofai.com/register']],
  },
  {
    name: 'Bookkeepers and accounting firms',
    who: 'Bookkeepers and accountants who keep books for small businesses',
    fits: [
      'Poof Agent at $29 a month for each client you switch it on for',
      'Every client company from one sign-in, and their 1099s on one page',
      'The close on a checklist each task proves from the books',
    ],
    links: [
      ['For bookkeepers: the close', '/close'],
      ['1099s for clients', '/blog/file-1099s-for-clients'],
    ],
  },
]

export default function IndustriesPage() {
  return (
    <main id="main-content" className="min-h-screen bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getBreadcrumbSchema([
              { name: 'Home', url: 'https://www.poofai.com' },
              { name: 'Industries', url: 'https://www.poofai.com/industries' },
            ])
          ),
        }}
      />
      <Header />

      <section className="pt-32 pb-10">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6">
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-muted mb-3">Poof by industry</p>
          <h1 className="font-display text-[44px] sm:text-6xl lg:text-[76px] leading-[1] tracking-[-0.035em] text-ink mb-5 text-balance">
            The same books for every business. The parts that fit yours.
          </h1>
          <p className="text-lg sm:text-xl text-muted max-w-[58ch] leading-[1.45]">
            Every business gets the bank feeds, AI sorting, invoices, bills, receipts, reports, the close and 1099 filing.
            Below is what Poof adds for your kind of business. Poof is free; Poof Agent is $49 a month.
          </p>
          <div className="flex flex-wrap gap-2.5 mt-6">
            <Link href="https://app.poofai.com/register" className="inline-block rounded-lg bg-ledger-500 text-white font-semibold text-[15px] px-[18px] py-[11px] hover:bg-ledger-600 transition-colors">Start free</Link>
            <Link href="/bookkeeper" className="inline-block rounded-lg border-[1.5px] border-ink text-ink font-semibold text-[15px] px-[18px] py-[11px] hover:bg-paper-2 transition-colors">Ask for a bookkeeper</Link>
          </div>
        </div>
      </section>

      <section className="py-10 border-t border-rule">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6">
          <ul className="border-t border-ink">
            {GROUPS.map((g) => (
              <li key={g.name} className="py-7 border-b border-rule">
                <h2 className="font-display text-2xl sm:text-3xl leading-[1.05] tracking-[-0.03em] text-ink text-balance">{g.name}</h2>
                <p className="text-sm text-muted mt-2 max-w-[70ch]">{g.who}</p>
                <ul className="mt-4 grid gap-1.5">
                  {g.fits.map((f) => (
                    <li key={f} className="text-[15px] text-ink leading-relaxed pl-4 relative before:content-['·'] before:absolute before:left-0 before:text-ledger-600">{f}</li>
                  ))}
                </ul>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                  {g.links.map(([label, href]) => (
                    <Link key={href} href={href} className="font-semibold text-ledger-600 hover:text-ledger-700">{label} →</Link>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 border-t border-rule">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6">
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-muted mb-3">Don’t see yours?</p>
          <h2 className="font-display text-3xl sm:text-4xl leading-[1.05] tracking-[-0.035em] text-ink mb-4 text-balance">
            Any small business in the US can keep its books in Poof.
          </h2>
          <p className="text-[15px] text-muted leading-relaxed max-w-[62ch]">
            When you sign up, Poof builds a chart of accounts for your kind of business, and everything above the industry
            parts works the same for everyone. If your books are behind or a mess, a bookkeeper who works in Poof can catch
            them up first; every job is quoted.
          </p>
          <p className="text-[15px] text-muted leading-relaxed max-w-[62ch] mt-3">
            A few things aren’t in Poof yet, so you know before you start: client trust accounts for law firms, restricted
            funds and donor records for nonprofits, leases and tenants’ deposits for property managers, perpetual
            inventory for manufacturers, and books in more than one currency.
          </p>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
            <Link href="/bookkeeper" className="font-semibold text-ledger-600 hover:text-ledger-700">Ask for a bookkeeper →</Link>
            <Link href="/features" className="font-semibold text-ledger-600 hover:text-ledger-700">Every feature →</Link>
          </p>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </main>
  )
}
