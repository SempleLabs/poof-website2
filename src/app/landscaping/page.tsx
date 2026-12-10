import type { Metadata } from 'next'
import IndustryPage, { TRADES_PARENT, COST_ANSWER, PERSON_ANSWER, SWITCH_ANSWER } from '@/components/IndustryPage'

export const metadata: Metadata = {
  title: 'Poof for landscaping and lawn care: maintenance billed monthly, installs quoted with deposits | Poof',
  description:
    'Bookkeeping for landscaping, lawn care and tree crews: maintenance clients billed on schedule, installs quoted with good-better-best and a deposit, crews working from a text, and every job on its own P&L. Poof is free; Poof Agent is $49/mo.',
  alternates: { canonical: 'https://www.poofai.com/landscaping' },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof for landscaping and lawn care',
    description: 'Maintenance billed on schedule, installs quoted with deposits, every job on the P&L. Poof is free.',
    url: 'https://www.poofai.com/landscaping',
    siteName: 'Poof',
    type: 'website',
  },
}

export default function LandscapingPage() {
  return (
    <IndustryPage
      slug="landscaping"
      parent={TRADES_PARENT}
      guidesH2="Guides and templates for your trade."
      eyebrow="For landscaping and lawn care"
      h1={<>Maintenance billed on schedule. Installs quoted with a deposit.</>}
      lede={
        <>
          Mowing and maintenance clients invoice themselves, installs are signed online with the deposit held until the
          work is done, and <b className="text-ink font-semibold">every job and every crew’s hours land on a P&amp;L</b>.
          Poof is free; Poof Agent is $49 a month.
        </>
      }
      stepsEyebrow="One season, start to finish"
      stepsH2="A patio install and a season of mowing. One set of books."
      steps={[
        [
          'The install is quoted and signed',
          'Good, better and best on one quote with photos, accepted online with the client’s name typed in. A deposit on acceptance is held as a liability, not revenue.',
        ],
        [
          'The crew works it from a text',
          'No app, no password. On my way, arrived and completed are stamped when they happen, with before and after photos and the client’s signature.',
        ],
        [
          'Draws and change orders are billed on cards',
          'Deposit and balance, or two to six draws. A card asks to bill the draw when the work starts and when it finishes, and an “extra, bill it” from the crew becomes a change order.',
        ],
        [
          'Maintenance clients bill themselves',
          'A recurring invoice runs weekly or monthly for each maintenance client, and reminders stop the moment they pay by card or bank.',
        ],
      ]}
      builtForEyebrow="Built for crews and seasons"
      builtForH2="The parts a scheduling app leaves out of the books."
      builtFor={[
        [
          'Quoted against actual on every install',
          'Plants, stone, rentals, subs and the crew’s labor at what payroll actually cost, against the quote, with a card when a job runs over.',
          '/features#job-costing-month-end-close-and-payments',
          'See job costing',
        ],
        [
          'Mowers, trucks and trailers',
          'An asset register with monthly depreciation as one card, and equipment loans with trade-ins and the lender’s statements.',
          '/features#fixed-assets-and-loans',
          'See fixed assets and loans',
        ],
        [
          'Clock-in and timesheets',
          'Crews clock in from a link, timesheets are approved weekly, and hours land on the jobs they were spent on. Your payroll provider pays them, and Poof posts the pay run.',
          '/features#payroll-and-time',
          'See payroll and time',
        ],
        [
          'The week on one board',
          'Load per crew, drag a visit to another day, and the client’s history in front of you while you book.',
          '/features#ai-receptionist-and-dispatch',
          'See the board',
        ],
        [
          'Subs’ 1099s, filed by Poof',
          'The W-9 goes out at a sub’s first payment, so January is one approval. Poof files with the IRS and mails the copies.',
          '/1099s',
          'File your 1099s',
        ],
        [
          'A slow-season cash plan',
          'A 12-month cash forecast, and a warning when cash is heading below zero within 13 weeks.',
          '/features#budgeting-and-forecasting',
          'See forecasting',
        ],
      ]}
      reportAsk="show me margin on installs this year, worst first"
      reportFollowUp="Change it by asking (“just jobs over $5,000”)."
      guides={[
        ['Landscaping chart of accounts, with a free template', '/blog/landscaping-chart-of-accounts', 'The accounts a landscaping company needs, and why each one exists.'],
        ['Buying a work truck before year end', '/blog/buy-work-truck-before-year-end', 'What it does to this year’s tax, and what it costs in cash.'],
        ['Job margin check', '/job-margin-check', 'Put in one job’s numbers and see what it really made.'],
      ]}
      faqH2="What landscaping owners ask first."
      faqs={[
        { question: 'Do I have to give up Jobber or Housecall Pro?', answer: SWITCH_ANSWER('the tool your crews already know if you like it, and send Poof its exports') },
        {
          question: 'Will my crews actually use it?',
          answer:
            'They don’t install anything. Each crew lead gets the job as a link in a text, replies YES once, and works it from the phone: on my way, arrived, photos, the client’s signature.',
        },
        { question: 'What does it cost?', answer: COST_ANSWER('quotes and deposits, the board, recurring invoices, per-job P&L', { trades: true }) },
        { question: 'Can someone just do the books for us?', answer: PERSON_ANSWER },
        {
          question: 'Who is this for?',
          answer:
            'Landscaping, lawn care, tree service and irrigation companies that mix recurring maintenance with installs, from one truck to ten.',
        },
      ]}
    />
  )
}
