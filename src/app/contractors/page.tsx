import type { Metadata } from 'next'
import IndustryPage, { COST_ANSWER, PERSON_ANSWER, BOOKS_SWITCH_ANSWER } from '@/components/IndustryPage'

export const metadata: Metadata = {
  title: 'Poof for contractors and remodelers: project P&L from the signed quote to the last draw | Poof',
  description:
    'Bookkeeping for general contractors, remodelers, restoration and solar crews: quotes signed online, deposits held until earned, draws and change orders, bills split across projects, and every project quoted against actual. Poof is free; Poof Agent is $49/mo.',
  alternates: { canonical: 'https://www.poofai.com/contractors' },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof for contractors and remodelers',
    description: 'Every project on its own P&L, from the signed quote to the last draw. Poof is free; Poof Agent is $49 a month.',
    url: 'https://www.poofai.com/contractors',
    siteName: 'Poof',
    type: 'website',
  },
}

export default function ContractorsPage() {
  return (
    <IndustryPage
      slug="contractors"
      eyebrow="For contractors and remodelers"
      h1={<>Every project on its own P&amp;L, from the signed quote to the last draw.</>}
      lede={
        <>
          Quotes signed online, deposits held until they are earned, draws and change orders billed on cards, and{' '}
          <b className="text-ink font-semibold">each project quoted against actual</b> while there is still time to act.
          Poof is free; Poof Agent is $49 a month.
        </>
      }
      stepsEyebrow="One remodel, start to finish"
      stepsH2="A $48,000 kitchen. One chain in the books."
      steps={[
        [
          'The client signs the quote online',
          'Up to three options on one quote, good, better and best, on a branded page where the client types their name and agrees. That makes a signed record that cannot change, and acceptance creates the project at the accepted total.',
        ],
        [
          'The deposit is held, not booked as revenue',
          'A deposit on acceptance, a percentage or a fixed amount, is paid online by card or bank and held as a liability. Accepting the quote books no revenue.',
        ],
        [
          'Draws and change orders are billed on cards',
          'Deposit and balance, 30/40/30, or two to six custom draws. A card asks to bill the draw when the work starts and when it finishes, and a person decides. A change order is spread over the bills left, billed with the final, or billed now.',
        ],
        [
          'Costs land on the project',
          'Supplier invoices emailed to Poof become bills, and one bill can be split across several projects to the cent. Materials, subs and labor sit against the quote, with a card when a project runs over.',
        ],
      ]}
      builtForEyebrow="Built for how projects are billed"
      builtForH2="The parts a general ledger leaves to a spreadsheet."
      builtFor={[
        [
          'Progress billing you can close on',
          'What is left to bill, the backlog, and receivables by project, with three close checks. The builders report adds margin, backlog, billed and contract size by project.',
          '/features#quotes-and-progress-billing',
          'See progress billing',
        ],
        [
          'Quoted against actual on every project',
          'Revenue, materials, labor, subs, gross profit and margin, quoted against actual, with a figure for cost not tagged to any project.',
          '/features#job-costing-month-end-close-and-payments',
          'See project costing',
        ],
        [
          'Purchase orders and receiving',
          'Purchase orders from the quote, partial receipts, and the supplier’s bill matched to the PO, with materials received but not yet billed accrued at month end.',
          '/features#purchasing-and-truck-stock',
          'See purchasing',
        ],
        [
          'Your subs’ 1099s, filed by Poof',
          'The W-9 goes out at a sub’s first payment, so January is one approval. Poof files with the IRS and mails the copies. The first 3 forms a year are free, then $2.49 a form.',
          '/1099s',
          'File your 1099s',
        ],
        [
          'Trucks, equipment and their loans',
          'An asset register with monthly depreciation as one card, and vehicle and equipment loans with trade-ins and the lender’s statements.',
          '/features#fixed-assets-and-loans',
          'See fixed assets and loans',
        ],
        [
          'A bookkeeper when you’re behind',
          'Months or a year behind? A bookkeeper who works in Poof can catch the books up, then keep them, and every job is quoted.',
          '/bookkeeper',
          'Ask for a bookkeeper',
        ],
      ]}
      reportAsk="show me margin by project this year, lowest first"
      reportFollowUp="Change it by asking (“just projects over $25,000”)."
      guides={[
        ['General contractor chart of accounts, with a free template', '/blog/general-contractor-chart-of-accounts', 'The accounts a GC needs, and the setup mistakes that hide project margins.'],
        ['Restoration chart of accounts', '/blog/restoration-chart-of-accounts', 'Water, fire and mold work, and how insurance jobs land in the books.'],
        ['Solar installer chart of accounts', '/blog/solar-installer-chart-of-accounts', 'Equipment, installs and incentives, account by account.'],
        ['Job margin check', '/job-margin-check', 'Put in one job’s numbers and see what it really made.'],
      ]}
      faqH2="What contractors ask first."
      faqs={[
        {
          question: 'Does Poof handle retainage and AIA pay applications?',
          answer:
            'Not yet. Poof bills deposits, draws and change orders, but it doesn’t withhold retainage or produce AIA G702/G703 pay applications. It fits residential and light commercial work best today.',
        },
        {
          question: 'Do I have to give up my estimating software?',
          answer: BOOKS_SWITCH_ANSWER('Keep the tool you estimate in, and build the quote you send in Poof, or send the final number.'),
        },
        {
          question: 'How do deposits show up in the books?',
          answer:
            'A deposit is held as a liability when it’s paid and applied when the quote converts, so this month’s revenue isn’t inflated by work you haven’t done.',
        },
        { question: 'What does it cost?', answer: COST_ANSWER('quotes and deposits, draws and change orders, project P&L') },
        { question: 'Can someone just do the books for us?', answer: PERSON_ANSWER },
        {
          question: 'Who is this for?',
          answer:
            'General contractors, remodelers, restoration companies, solar installers, painters and flooring crews who quote a job, take a deposit and bill it in stages. For service-call shops (HVAC, plumbing, electrical) see Poof for shops.',
        },
      ]}
    />
  )
}
