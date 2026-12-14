import React from 'react'
import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaSection from '@/components/CtaSection'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Switching from Xero — bring your books over in one card | Poof',
  description:
    'Download your books from Xero as files and drop them into Poof: your chart, opening balances, this year’s entries, customers, suppliers, products, open invoices and unpaid bills come over on one card you approve, tied to Xero’s trial balance to the cent.',
  keywords: 'Xero alternative, switch from Xero, leave Xero, Xero export, move from Xero, AI bookkeeping',
  alternates: {
    canonical: 'https://www.poofai.com/switch-from-xero',
  },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Switching from Xero',
    description:
      'Your Xero exports in, one card to approve, every account tied to Xero’s trial balance to the cent.',
    url: 'https://www.poofai.com/switch-from-xero',
    siteName: 'Poof',
    type: 'website',
  },
}

const steps: [string, string][] = [
  [
    'Pick the day Poof’s books start',
    'Most people pick the first day of this month. Xero’s reports are run as at the day before, and you stop entering in Xero from that day.',
  ],
  [
    'Download the exports from Xero',
    'Poof lists each one — the chart of accounts, the trial balance, contacts, the aged receivables and payables, products and services, and the journal report for this year — with where it is in Xero and the date to set.',
  ],
  [
    'Drop them in and approve one card',
    'In any order, all at once or one at a time. Poof says what each file is, then brings everything in on one card. Nothing is in your books until you approve it.',
  ],
]

const comesOver: [string, string][] = [
  ['Your chart of accounts', 'Xero’s accounts, typed from Xero’s own account types, with their codes as account numbers.'],
  ['Opening balances', 'With the journal report, as at the day before your financial year began — worked out from the trial balance you export, so there’s no second one to download. Without it, as at the day before your switch.'],
  ['This year’s entries', 'Each Xero journal as its own entry, so this year’s profit and loss reads month by month as it does in Xero.'],
  ['Customers and suppliers', 'From your contact list, sorted by what each contact did: on an invoice, a bill, or this year’s journals.'],
  ['Products and services', 'With their prices, and the sales account each one used.'],
  ['Open invoices and unpaid bills', 'Every document still open, with its date and due date.'],
]

const checks: string[] = [
  'Every account comes to Xero’s trial balance on the day before your switch, to the cent — or the year’s line waits and says which account doesn’t.',
  'Open invoices add up to accounts receivable, and unpaid bills to accounts payable, both ways.',
  'A report run for the wrong day is caught before anything comes in, with the day to run it for.',
  'Dates written day first (03/04/2026 for 3 April) are read the right way round.',
]

export default function SwitchFromXeroPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Header />

      <PageHero
        title={<>Switching from <span className="text-ledger-600">Xero</span></>}
        subtitle="Download your books from Xero as files and drop them into Poof. Your chart, opening balances, this year’s entries, customers, suppliers, products, open invoices and unpaid bills come over on one card you approve — tied to Xero’s trial balance to the cent."
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll animation="fade-up">
            <h2 className="font-display text-3xl text-ink mb-8 tracking-[-0.02em]">How it works</h2>
          </AnimateOnScroll>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {steps.map(([title, text], i) => (
              <AnimateOnScroll key={title} animation="fade-up" delay={i * 100}>
                <li className="rounded-xl border border-slate-200 bg-white p-6 h-full">
                  <div className="text-ledger-600 font-bold mb-2">{i + 1}</div>
                  <h3 className="text-lg font-bold font-display text-slate-900 mb-2">{title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{text}</p>
                </li>
              </AnimateOnScroll>
            ))}
          </ol>

          <AnimateOnScroll animation="fade-up">
            <h2 className="font-display text-3xl text-ink mb-6 tracking-[-0.02em]">What comes over</h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
            {comesOver.map(([title, text]) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <AnimateOnScroll animation="fade-up">
            <div className="mb-16 rounded-xl border border-slate-200 bg-white p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 mb-4">What Poof checks before you approve</h2>
              <ul className="space-y-2 text-slate-700 text-sm">
                {checks.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="text-ledger-600 font-bold">&bull;</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 mb-4">Good to know</h2>
              <ul className="space-y-3 text-slate-700 text-sm leading-relaxed">
                <li>
                  <strong className="text-slate-900">Poof never connects to your Xero.</strong> You download the files
                  yourself, and nothing in Xero changes. Keep it as your record of the years before you switched.
                </li>
                <li>
                  <strong className="text-slate-900">GST in New Zealand and Australia.</strong> Tell Poof whether
                  you&apos;re registered, your basis and how often you file, and it works out each GST return or BAS from
                  your books. You file it in myIR or lodge it with the ATO as you do today, then mark it done and match
                  the payment.
                </li>
                <li>
                  <strong className="text-slate-900">One currency.</strong> Poof keeps your books in one currency, the
                  one your Xero reports in.
                </li>
                <li>
                  <strong className="text-slate-900">Free on every plan.</strong> Bringing your books over costs nothing.
                </li>
              </ul>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </main>
  )
}
