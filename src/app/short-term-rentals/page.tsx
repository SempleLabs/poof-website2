import type { Metadata } from 'next'
import IndustryPage, { COST_ANSWER, PERSON_ANSWER, BOOKS_SWITCH_ANSWER } from '@/components/IndustryPage'

export const metadata: Metadata = {
  title: 'Poof for short-term rentals: every property on its own P&L | Poof',
  description:
    'Bookkeeping for cabin, vacation-rental and Airbnb hosts: payouts and management statements split property by property, cleaning and repair bills on the property they belong to, and a P&L by property every month. Poof is free; Poof Agent is $49/mo.',
  alternates: { canonical: 'https://www.poofai.com/short-term-rentals' },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof for short-term rentals',
    description: 'Every property on its own P&L, from the payout to the cleaning bill. Poof is free.',
    url: 'https://www.poofai.com/short-term-rentals',
    siteName: 'Poof',
    type: 'website',
  },
}

export default function ShortTermRentalsPage() {
  return (
    <IndustryPage
      slug="short-term-rentals"
      eyebrow="For short-term rentals"
      h1={<>Every property on its own P&amp;L.</>}
      lede={
        <>
          Payouts and management statements split property by property, cleaning and repairs on the property they belong
          to, and <b className="text-ink font-semibold">a P&amp;L by property every month</b>. Poof is free; Poof Agent is
          $49 a month.
        </>
      }
      stepsEyebrow="One month, start to finish"
      stepsH2="Three cabins, one bank account. Three P&Ls."
      steps={[
        [
          'Each property is set up once',
          'In Poof each cabin, house or unit is its own job, so anything can be put on it and every report can be split by it.',
        ],
        [
          'One deposit, split by property',
          'Each line of a bank deposit carries its own account and property, so a manager’s statement (rent less fees, cabin by cabin) lands on each property’s P&L.',
        ],
        [
          'Costs land where they belong',
          'The cleaner’s invoice or the hardware-store receipt, emailed or photographed, goes on its property. One bill covering several is split across them to the cent.',
        ],
        [
          'The month reads by property',
          'Each property by month, net per property and expenses per property are ready reports, and the columns add up to the income statement.',
        ],
      ]}
      builtForEyebrow="Built for a few properties"
      builtForH2="The parts a spreadsheet gets wrong at tax time."
      builtFor={[
        [
          'Furniture and improvements depreciated',
          'An asset register with monthly depreciation as one card, disposals, and the schedule your CPA already keeps imported.',
          '/features#fixed-assets-and-loans',
          'See fixed assets',
        ],
        [
          'Cleaners and handymen paid on 1099s',
          'Poof collects W-9s at the first payment, files the 1099s after you approve, and sends every contractor their copy.',
          '/1099s',
          'File your 1099s',
        ],
        [
          'Ask by property',
          'Type “P&L by property this year” and Ask Poof answers with the same numbers as the report.',
          '/features#reports-you-build-by-talking',
          'See reports',
        ],
        [
          'A bookkeeper when you’re behind',
          'A year of statements in a folder? A bookkeeper who works in Poof can catch the books up, then keep them, and every job is quoted.',
          '/bookkeeper',
          'Ask for a bookkeeper',
        ],
      ]}
      reportAsk="show me net income per property this year, by month"
      reportFollowUp="Change it by asking (“just the two lake cabins”)."
      guides={[
        ['What your CPA needs at year end', '/blog/what-your-cpa-needs-at-year-end', 'The list, and how to hand it over in one go.'],
        ['How to set up bookkeeping for a new LLC', '/blog/how-to-set-up-bookkeeping-new-llc', 'Accounts, the bank, and the first month.'],
      ]}
      faqH2="What hosts ask first."
      faqs={[
        {
          question: 'Does Poof connect to Airbnb or VRBO?',
          answer:
            'No. Payouts arrive through your bank feed and are sorted like any other deposit; a payout or statement that covers several properties is split line by line.',
        },
        {
          question: 'Does it map to Schedule E?',
          answer:
            'Not yet. Poof maps the year to Schedule C and Form 1120-S today. For rentals reported on Schedule E, your CPA works from the P&L by property.',
        },
        {
          question: 'Can it handle long-term tenants?',
          answer:
            'The books, yes. Poof doesn’t keep leases, a rent roll or tenants’ security deposits, so a property manager handling those for owners needs a property-management tool beside it.',
        },
        {
          question: 'I already keep books somewhere else.',
          answer: BOOKS_SWITCH_ANSWER('Bring them with you.'),
        },
        { question: 'What does it cost?', answer: COST_ANSWER('the P&L by property, every report, the 1099s you prepare') },
        { question: 'Can someone just do the books for me?', answer: PERSON_ANSWER },
      ]}
    />
  )
}
