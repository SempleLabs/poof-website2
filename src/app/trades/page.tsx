import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import TradesShow from '@/components/TradesShow'
import Footer from '@/components/Footer'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import GlowCard from '@/components/GlowCard'
import ReceptionistSection from '@/components/ReceptionistSection'
import UnearnedRevenueSection from '@/components/UnearnedRevenueSection'
import BackOfficeSection from '@/components/BackOfficeSection'
import CtaSection from '@/components/CtaSection'
import { getFaqPageSchema, getBreadcrumbSchema } from '@/lib/jsonLd'

export const metadata: Metadata = {
  title: 'Poof for shops — the back office for HVAC, plumbing, and electrical | Poof',
  description:
    'The phone answered, the job on the board, the tech closing it from a text, and the invoice on a per-job P&L. Poof is free; Poof Agent is $49/mo, free for 30 days. The AI receptionist is an add-on.',
  alternates: {
    canonical: 'https://www.poofai.com/trades',
  },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof for shops — the back office for HVAC, plumbing, and electrical',
    description:
      'From the 9:40pm call to the per-job P&L, with a person on every entry. Poof is free; Poof Agent is $49 a month; the AI receptionist is an add-on.',
    url: 'https://www.poofai.com/trades',
    siteName: 'Poof',
    type: 'website',
  },
}

const loop = [
  {
    number: '1',
    title: 'The phone gets answered',
    body: 'Poof answers your line when nobody can, works out what the caller needs, and books the job against real availability — your techs, their windows, their time off, minus what is already booked. Gas smell, smoke, sparking, an active alarm: those are rules in code, not a prompt, and they escalate instead of booking.',
  },
  {
    number: '2',
    title: 'The tech closes the job from a text',
    body: 'The assigned tech gets their job as a link. No account, no app to install. On my way, arrived, parts used, photos, the customer’s signature at the end. The office reviews it before anything reaches the customer.',
  },
  {
    number: '3',
    title: 'The invoice writes itself',
    body: 'Parts come from your price list at catalogue cost, labor from the tech\'s own timestamps. The draft invoice lands in the office in the tech\'s words, and a person sends it.',
  },
  {
    number: '4',
    title: 'The job lands on a per-job P&L',
    body: 'Revenue, parts, labor, and the supply-house receipt tie to the job that earned them. Nobody types it in twice. At month end the close runs on a checklist with evidence on each task.',
  },
]

const builtFor = [
  {
    title: 'A chart of accounts tuned to your trade',
    body: 'Templates for HVAC, plumbing, electrical, roofing, pest control, landscaping, garage door, and pool service — free to download, or the starting point when you set up your books in Poof.',
    href: '/resources',
    cta: 'Get the templates',
  },
  {
    title: 'Deposits and plans that stay unearned',
    body: 'A deposit on an install is held as a liability from the day it lands and released to that job\'s revenue when the job is done. Prepaid maintenance plans are deferred at the sale and earned per completed visit.',
    href: '/features#job-costing-month-end-close-and-payments',
    cta: 'See how it works',
  },
  {
    title: 'Month-end that ticks itself off',
    body: 'A checklist of nineteen jobs with due dates. Fifteen tick themselves when the books prove they’re done; three need a person. Your signature locks the month.',
    href: '/close',
    cta: 'See month-end',
  },
  {
    title: 'Your subs\' 1099s, filed by Poof',
    body: 'The W-9 goes out at a sub\'s first payment, so January is one approval. Poof files with the IRS and mails the copies. The first 3 forms a year are free, then $2.49 a form.',
    href: '/1099s',
    cta: 'File your 1099s',
  },
  {
    title: 'Rather not do the books? A person will.',
    body: 'A bookkeeper who works in Poof keeps the shop\'s books, in the same place the jobs already are. Tell us how far behind you are; every job is quoted.',
    href: '/bookkeeper',
    cta: 'Ask for a bookkeeper',
  },
]

const faqs = [
  {
    q: 'What does Poof for shops cost?',
    a: 'The same as every other Poof account: Poof is free, including the dispatch board, the technician\'s field link, and per-job profitability. Poof Agent, the AI you can ask anything, any time, that reads every receipt and sorts with no monthly limit, is $49 a month, and your first 30 days of it are free. There is no shop tier and no per-truck or per-technician pricing — the fee does not grow when you hire. The AI receptionist that answers your phone is an add-on at $99 a month with 1,000 minutes included, then 12¢ a minute.',
  },
  {
    q: 'Is the AI receptionist part of Poof Agent?',
    a: 'No. The receptionist is an add-on: $99 a month with 1,000 minutes of calls included, then 12¢ a minute. You turn it on and buy it yourself in Settings → Receptionist; no demo needed.',
  },
  {
    q: 'Does the AI text my customers?',
    a: 'Only if you turn it on. Customer messages (a booking confirmation with "Reply C to confirm," moved and cancelled notices, a day-before reminder, and "on my way") are off until an owner or admin switches them on. They go by email until your Poof line is registered for business texting (texting customers comes with Poof Agent), they stay quiet from 9pm to 8am, and STOP works. The dispatched technician is texted their job link once they have replied YES to Poof. On the books side, no ledger rule can send anything to a customer: invoices and credit notes are always a person\'s decision.',
  },
  {
    q: 'Do I have to switch off Jobber or Housecall Pro?',
    a: 'No. Keep using what your techs use today. You bring your Jobber or Housecall Pro export and your bank feeds into Poof; your dispatcher and techs see no change. What Poof replaces is the handoff into the books, not the tool your crew already knows.',
  },
  {
    q: 'What happens to a customer\'s deposit, or a prepaid maintenance plan, in my books?',
    a: 'It stays unearned until you have earned it. A deposit on an install is held as a liability from the day it lands and released to that job\'s revenue when the job is done — previewed first, with a warning if the job was also invoiced, and it refuses to release money that was never categorized as a deposit. A prepaid plan is deferred at the sale and earned per completed visit, automatically when the tech taps Complete. Cancellation is a refund-or-forfeit decision someone records, never automatic.',
  },
  {
    q: 'Does the technician need an account or an app?',
    a: 'Neither, and that is the point — it is the answer to "my guys will not use another app." The tech taps a link in a text. It records on my way, arrived, and complete when they happen rather than tracking location, takes the customer\'s signature with a finger, can take card or bank by QR code or pay link once online payments are on (cash becomes a card the office approves), and needs a signal. Jobsite photos are opted into the customer invoice one photo at a time, and the supply-house receipt showing your cost defaults to not printing.',
  },
  {
    q: 'Can someone just do the books for me?',
    a: 'Yes. Ask for a bookkeeper who works in Poof: say how far behind the books are, roughly how many transactions a month, and whether you run payroll, and a person usually gets back to you within a business day with a quote for the job. There is no price on this site because a year of catch-up and a tidy monthly close are different jobs. Your techs and your dispatcher see no change.',
  },
  {
    q: 'Who is this actually for?',
    a: 'Service shops that run on inbound calls and want the job, the invoice and the books to be one chain instead of three. It is built for shops running 2 to 10 trucks, and nothing stops a one-truck shop or a bigger one from using it.',
  },
]

export default function TradesPage() {
  return (
    <main id="main-content" className="min-h-screen bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })))) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getBreadcrumbSchema([
              { name: 'Home', url: 'https://www.poofai.com' },
              { name: 'For shops', url: 'https://www.poofai.com/trades' },
            ])
          ),
        }}
      />
      <Header />

      <div className="pt-16" />
      <TradesShow />

      <nav aria-label="Poof by trade" className="border-y border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="font-mono text-xs tracking-[0.08em] uppercase text-slate-500">By trade</span>
          {[
            ['/hvac', 'HVAC'],
            ['/plumbing', 'Plumbing'],
            ['/electrical', 'Electrical'],
            ['/roofing', 'Roofing'],
            ['/av', 'AV integrators'],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="font-semibold text-ledger-600 hover:text-ledger-700">
              {label} →
            </Link>
          ))}
        </div>
      </nav>

      {/* The loop, stated plainly for anyone who skipped the demo */}
      <section id="loop" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll animation="fade-up">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-center mb-3">
              One chain, from the call to the P&amp;L
            </h2>
            <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
              For anyone who skipped the demo: four steps, and nobody types the job in twice.
            </p>
          </AnimateOnScroll>

          <div className="space-y-0">
            {loop.map((step, i) => (
              <AnimateOnScroll key={step.number} animation="fade-up" delay={i * 100}>
                <div className="flex gap-5 items-start relative">
                  {i < loop.length - 1 && (
                    <div className="absolute left-6 top-14 w-px h-[calc(100%-2rem)] bg-ledger-300" />
                  )}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-ledger-500 text-white flex items-center justify-center font-bold text-lg relative z-10">
                    {step.number}
                  </div>
                  <div className="pb-10">
                    <h3 className="font-semibold text-lg text-slate-900 mb-1">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.body}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <ReceptionistSection />

      <UnearnedRevenueSection />

      {/* What a shop gets that a general ledger doesn't give you */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll animation="fade-up">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-center mb-12">
              Built for how shop work actually gets billed
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {builtFor.map((b, i) => (
              <AnimateOnScroll key={b.title} animation="fade-up" delay={i * 100}>
                <GlowCard className="bg-slate-50 border border-slate-200 rounded-xl p-6 card-hover-lift h-full flex flex-col">
                  <h3 className="font-semibold text-slate-900 mb-2 leading-snug">{b.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">{b.body}</p>
                  <Link href={b.href} className="text-sm font-semibold text-ledger-600 hover:text-ledger-700">
                    {b.cta} →
                  </Link>
                </GlowCard>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <BackOfficeSection />

      {/* Pricing: the same two plans as everywhere else */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll animation="fade-up">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Poof is free. Poof Agent is $49 a month.
            </h2>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              The dispatch board, the field loop, and per-job profitability are free. Poof Agent, the AI that does the
              work, does not go up when you add a truck or a tech — the field-service tools shops compare us to are priced per
              technician per month. Poof Agent is free for your first 30 days. The AI receptionist is an add-on at $99 a
              month with 1,000 minutes included. Rather hand the books to a person?{' '}
              <Link href="/bookkeeper" className="text-ledger-600 font-semibold hover:text-ledger-700">Ask for a bookkeeper</Link>; every job is quoted.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={100}>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="https://app.poofai.com/register"
                className="bg-ledger-500 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-ledger-600 transition-colors"
              >
                Start free
              </Link>
              <Link
                href="/pricing"
                className="border-[1.5px] border-slate-900 text-slate-900 font-semibold px-8 py-3.5 rounded-lg hover:bg-white transition-colors"
              >
                See pricing
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll animation="fade-up">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-center mb-12">
              Questions shop owners ask
            </h2>
          </AnimateOnScroll>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <AnimateOnScroll key={f.q} animation="fade-up" delay={i * 50}>
                <details className="group bg-slate-50 border border-slate-200 rounded-xl p-6 open:bg-white open:border-ledger-300 transition-colors">
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-slate-900 leading-snug">{f.q}</h3>
                    <svg className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-slate-600 leading-relaxed text-sm">{f.a}</p>
                </details>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </main>
  )
}
