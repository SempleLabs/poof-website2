import type { Metadata } from 'next'
import IndustryPage, { TRADES_PARENT, COST_ANSWER, PERSON_ANSWER, SWITCH_ANSWER } from '@/components/IndustryPage'

export const metadata: Metadata = {
  title: 'Poof for cleaning companies: recurring clients billed, crews dispatched, every job on the P&L | Poof',
  description:
    'Bookkeeping for residential and commercial cleaning companies: recurring clients billed on schedule, the cleaner works the job from a text, the invoice drafts itself, and every job has a P&L. Poof is free; Poof Agent is $49/mo.',
  alternates: { canonical: 'https://www.poofai.com/cleaning' },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof for cleaning companies',
    description: 'Recurring clients billed on schedule, and every job on the P&L. Poof is free; Poof Agent is $49 a month.',
    url: 'https://www.poofai.com/cleaning',
    siteName: 'Poof',
    type: 'website',
  },
}

export default function CleaningPage() {
  return (
    <IndustryPage
      slug="cleaning"
      parent={TRADES_PARENT}
      guidesH2="Guides and templates for your trade."
      eyebrow="For cleaning companies"
      h1={<>Recurring clients billed on schedule. Every job on the P&amp;L.</>}
      lede={
        <>
          Weekly and monthly clients invoice themselves, the crew works each job from a text, and{' '}
          <b className="text-ink font-semibold">you can see which clients and which jobs actually make money</b>. Poof is
          free; Poof Agent is $49 a month.
        </>
      }
      stepsEyebrow="One client, start to finish"
      stepsH2="A new office client. One chain in the books."
      steps={[
        [
          'The request comes in',
          'Calls, website requests and texts land in one Requests inbox with Book, Call back and Close, and a booking form goes on your website. The office confirms every booking. A missed call can get one text with your booking link.',
        ],
        [
          'The cleaner works it from a text',
          'No app, no password. On my way, arrived and completed are stamped when they happen, with before and after photos, a checklist on the visit, and the client’s signature.',
        ],
        [
          'The invoice writes itself',
          'Completing the visit leaves a draft invoice in the office. A person reviews it and sends it, or the client pays on site from a QR code or a pay link.',
        ],
        [
          'Regulars bill on their own schedule',
          'A recurring invoice runs weekly, monthly or quarterly for each regular client, and reminders stop the moment they pay.',
        ],
      ]}
      builtForEyebrow="Built for crews and regulars"
      builtForH2="The parts a scheduling app leaves out of the books."
      builtFor={[
        [
          'The week on one board',
          'Load per cleaner, drag a visit to another day, and the client’s history in front of you while you book. Customers get confirmations, reminders and “On my way”.',
          '/features#ai-receptionist-and-dispatch',
          'See the board',
        ],
        [
          'Monthly plans, earned as billed',
          'A client on a monthly plan gets the first invoice when they join, and one card a month sends the rest. Renewals and cancellations are cards a person decides.',
          '/features#memberships',
          'See plans',
        ],
        [
          'Clock-in and timesheets',
          'Crews clock in from a link, timesheets are approved weekly, and labor lands on the jobs it was spent on. Your payroll provider pays them, and Poof posts the pay run.',
          '/features#payroll-and-time',
          'See payroll and time',
        ],
        [
          'Supplies and the van',
          'Receipts by photo or text, supplies on the job that used them, and vehicle loans and depreciation in the same books.',
          '/features#expense-and-bill-management',
          'See expenses',
        ],
        [
          'Subcontract cleaners’ 1099s',
          'The W-9 goes out at the first payment, so January is one approval. Poof files with the IRS and mails the copies. The first 3 forms a year are free.',
          '/1099s',
          'File your 1099s',
        ],
        [
          'Per-job P&L',
          'Revenue, labor at what payroll actually cost, and supplies on every job, so the clients you underpriced show up.',
          '/features#job-costing-month-end-close-and-payments',
          'See job costing',
        ],
      ]}
      reportAsk="show me profit by client this quarter, lowest margin first"
      reportFollowUp="Change it by asking (“just commercial clients”)."
      guides={[
        ['Cleaning company chart of accounts', '/blog/cleaning-company-chart-of-accounts', 'The accounts a cleaning company needs, and the setup mistakes that hide its margins.'],
        ['Contractor or employee?', '/blog/contractor-or-employee-trade-shop', 'How to tell, and what it costs to get it wrong.'],
        ['Job margin check', '/job-margin-check', 'Put in one job’s numbers and see what it really made.'],
      ]}
      faqH2="What cleaning company owners ask first."
      faqs={[
        { question: 'Do I have to give up Jobber or Housecall Pro?', answer: SWITCH_ANSWER('the tool your crews already know if you like it, and send Poof its exports') },
        {
          question: 'Will my cleaners actually use it?',
          answer:
            'They don’t install anything. Each cleaner gets their job as a link in a text, replies YES once, and works it from the phone: on my way, arrived, photos, the checklist, the client’s signature.',
        },
        { question: 'What does it cost?', answer: COST_ANSWER('the board, the crew’s link, recurring invoices, per-job P&L', { trades: true }) },
        { question: 'Can someone just do the books for us?', answer: PERSON_ANSWER },
        {
          question: 'Who is this for?',
          answer:
            'Residential and commercial cleaning companies, carpet and window cleaners, and pressure washing crews, from one van to a dozen.',
        },
      ]}
    />
  )
}
