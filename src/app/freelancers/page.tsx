import type { Metadata } from 'next'
import IndustryPage, { COST_ANSWER, PERSON_ANSWER, BOOKS_SWITCH_ANSWER } from '@/components/IndustryPage'

export const metadata: Metadata = {
  title: 'Poof for freelancers and solo businesses: the books, the tax set-aside and the CPA’s package | Poof',
  description:
    'Bookkeeping for freelancers, consultants and agents: bank and card feeds sorted by AI, receipts by photo or email, invoices that follow up on their own, a tax reserve and quarterly estimates, and a year mapped to Schedule C for your CPA. Free; Poof Agent is $49/mo.',
  alternates: { canonical: 'https://www.poofai.com/freelancers' },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof for freelancers and solo businesses',
    description: 'The books, the tax set-aside and the CPA’s package, without giving up a weekend. Poof is free.',
    url: 'https://www.poofai.com/freelancers',
    siteName: 'Poof',
    type: 'website',
  },
}

export default function FreelancersPage() {
  return (
    <IndustryPage
      slug="freelancers"
      eyebrow="For freelancers and solo businesses"
      h1={<>Know what you made, and what you owe in tax.</>}
      lede={
        <>
          Your bank and cards sorted for you, receipts captured from your phone, invoices that chase themselves, and{' '}
          <b className="text-ink font-semibold">the tax this year’s profit has built up</b>, next to what you’ve set aside.
          Poof is free; Poof Agent is $49 a month.
        </>
      }
      stepsEyebrow="One month, start to finish"
      stepsH2="A month of client work. Books done by the 3rd."
      steps={[
        [
          'The bank and cards come in sorted',
          'Connect them through Plaid and each transaction arrives with a suggested category. Approve it, or say why not, and make the answers you keep giving into rules.',
        ],
        [
          'Receipts are captured where they happen',
          'Snap a photo, or forward the email to your Poof address. The vendor, amount and category are read for you, and duplicates are caught.',
        ],
        [
          'Invoices go out and follow up',
          'A recurring invoice for a retainer client runs weekly, monthly, quarterly or yearly. Reminders go at the due date and 3, 7, 14 and 30 days after, and stop when the client pays by card or bank.',
        ],
        [
          'The tax is set aside before it’s due',
          'Poof shows the tax this year’s profit has built up next to the account you set aside in, and the safe-harbor quarterly estimates on their real due dates. You move the money.',
        ],
      ]}
      builtForEyebrow="Built for a business of one"
      builtForH2="The parts a spreadsheet gets wrong by April."
      builtFor={[
        [
          'Your year on Schedule C’s lines',
          'Every account mapped to Schedule C once and carried forward, tied to the books’ net income, and downloadable for your CPA.',
          '/taxes',
          'See taxes',
        ],
        [
          'The year-end package for your CPA',
          'One PDF in January: the mapped year, the questions your CPA will ask (meals, vehicles, owner draws, 1099s) answered with the books’ figures, and the balance sheet.',
          '/taxes',
          'See the package',
        ],
        [
          'Mileage and receipts',
          'Business miles at a rate on the expense, and receipts read from a photo or a forwarded email.',
          '/features#expense-and-bill-management',
          'See expenses',
        ],
        [
          'Reports by asking',
          'P&L by month, cash runway, days to get paid, top clients and owner draws, ready from the first day, or built by asking.',
          '/features#reports-you-build-by-talking',
          'See reports',
        ],
        [
          'The 1099s you owe others',
          'Paid a designer or a developer more than the threshold? Poof collects their W-9 and files the 1099. The first 3 forms a year are free.',
          '/1099s',
          'File your 1099s',
        ],
        [
          'Free, and it stays free',
          'Each month, Free includes 2 bank feeds, AI sorting of up to 500 transactions as suggestions you approve, 25 receipt reads and 10 Ask Poof questions.',
          '/pricing',
          'See pricing',
        ],
      ]}
      reportAsk="show me what I made each month this year, and what I spent it on"
      reportFollowUp="Change it by asking (“just software and subscriptions”)."
      guides={[
        ['Bookkeeping for solopreneurs', '/blog/bookkeeping-for-solopreneurs', 'What to track, how often, and what to leave alone.'],
        ['How much to set aside for taxes', '/blog/how-much-to-set-aside-for-taxes', 'A rule of thumb, and when it fails.'],
        ['Quarterly estimated taxes', '/blog/quarterly-estimated-taxes', 'Safe harbor, the four due dates, and what happens if you miss one.'],
        ['Tax set-aside calculator', '/tax-set-aside-calculator', 'Put in your profit so far and see what to set aside.'],
      ]}
      faqH2="What freelancers ask first."
      faqs={[
        {
          question: 'Does Poof file my tax return?',
          answer:
            'No. Poof keeps the books, maps them to Schedule C, works out the federal estimates and hands your CPA the package. Your CPA prepares the return, and you or your CPA file it. State estimates aren’t calculated yet; Texas is the one state Poof covers today.',
        },
        {
          question: 'I’m paid through platforms and brokerages. Does that work?',
          answer:
            'Yes. Their payments arrive in the bank feed and are sorted like any other deposit. Poof doesn’t connect to the platforms themselves.',
        },
        {
          question: 'I already have books somewhere else.',
          answer: BOOKS_SWITCH_ANSWER('Bring them with you.'),
        },
        { question: 'What does it cost?', answer: COST_ANSWER('the ledger, invoices, every report, the tax reserve') },
        { question: 'Can someone just do the books for me?', answer: PERSON_ANSWER },
        {
          question: 'Who is this for?',
          answer:
            'Freelancers, consultants who bill a fixed fee or a retainer, real estate and insurance agents, and anyone else who files a Schedule C. If you bill by the hour, you can put the hours on the invoice as a quantity; Poof doesn’t turn tracked time into invoices yet.',
        },
      ]}
    />
  )
}
