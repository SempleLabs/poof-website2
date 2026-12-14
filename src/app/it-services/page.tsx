import type { Metadata } from 'next'
import IndustryPage, { COST_ANSWER, PERSON_ANSWER, BOOKS_SWITCH_ANSWER } from '@/components/IndustryPage'

export const metadata: Metadata = {
  title: 'Poof for IT services and MSPs: monthly contracts billed on time, every project’s margin in view | Poof',
  description:
    'Bookkeeping for managed service providers and IT firms: monthly and quarterly contracts billed from recurring invoices, reminders that stop when the client pays, projects quoted with deposits and draws, and hardware costed to the project. Poof is free; Poof Agent is $49/mo.',
  alternates: { canonical: 'https://www.poofai.com/it-services' },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof for IT services and MSPs',
    description: 'Monthly contracts billed on time, and every project’s margin in view. Poof is free; Poof Agent is $49 a month.',
    url: 'https://www.poofai.com/it-services',
    siteName: 'Poof',
    type: 'website',
  },
}

export default function ItServicesPage() {
  return (
    <IndustryPage
      slug="it-services"
      eyebrow="For IT services and MSPs"
      h1={<>Monthly contracts billed on time. Every project’s margin in view.</>}
      lede={
        <>
          Support contracts invoice themselves, reminders stop when the client pays, and{' '}
          <b className="text-ink font-semibold">each migration or install has its own P&amp;L</b>, hardware included.
          Poof is free; Poof Agent is $49 a month.
        </>
      }
      stepsEyebrow="One client, start to finish"
      stepsH2="A support contract and a server move. Both in the books."
      steps={[
        [
          'The contract bills itself',
          'Each client’s plan is a recurring invoice, weekly, monthly, quarterly or yearly. Each run makes a draft to review, or sends on its own if you choose.',
        ],
        [
          'Late invoices chase themselves',
          'Reminders at the due date and 3, 7, 14 and 30 days after, written from the client’s history and stopped the moment they pay by card or bank. A reply is read, and a hold stops every reminder.',
        ],
        [
          'The project is quoted and billed in stages',
          'Good, better and best on one quote, accepted online, with a deposit held until it is earned and draws billed on cards as the work starts and finishes.',
        ],
        [
          'The hardware lands on the project',
          'The distributor’s invoice, emailed to Poof, becomes a bill, split across projects to the cent if it covers several. The project shows quoted against actual, with a card when it runs over.',
        ],
      ]}
      builtForEyebrow="Built for recurring revenue and projects"
      builtForH2="The parts a PSA tool doesn’t put in the books."
      builtFor={[
        [
          'Plans earned as they are billed',
          'Monthly plans are earned as they are billed, and term ends, renewals and cancellations each arrive as a card a person decides.',
          '/features#memberships',
          'See plans',
        ],
        [
          'Who owes you, and how long they take',
          'Days to get paid and top clients are ready from the first day, with receivables aging and customer credits.',
          '/features#reports-you-build-by-talking',
          'See reports',
        ],
        [
          'Purchase orders and receiving',
          'Order hardware against the quote, receive it in parts, and match the distributor’s bill to the PO.',
          '/features#purchasing-and-truck-stock',
          'See purchasing',
        ],
        [
          'Commissions on what was sold',
          'Credit split between the people who sold it, a percentage of revenue or margin earned once the invoice is paid in full, and one card per pay period. Your payroll provider pays them.',
          '/features#sales-credit-and-commissions',
          'See commissions',
        ],
        [
          'Subcontractors’ 1099s',
          'Poof collects W-9s at the first payment, files with the IRS after you approve, and sends every contractor their copy.',
          '/1099s',
          'File your 1099s',
        ],
        [
          'The month closed on a checklist',
          'Each task ticked by the books’ own evidence, a written close narrative, and the period locked when you sign.',
          '/close',
          'See the close',
        ],
      ]}
      reportAsk="show me revenue by client this year, with what each one owes"
      reportFollowUp="Change it by asking (“only contracts over $1,000 a month”)."
      guides={[
        ['How to automate small-business bookkeeping', '/blog/how-to-automate-small-business-bookkeeping', 'What can run on its own, and what should always wait for a person.'],
        ['Close your books in five days', '/blog/close-your-books-in-five-days', 'A month-end routine that doesn’t eat the first week.'],
      ]}
      faqH2="What IT firms ask first."
      faqs={[
        {
          question: 'Can Poof bill my hours?',
          answer:
            'Put the hours on the invoice as a quantity of a service from your catalog, at your rate. Poof doesn’t turn tracked time into invoice lines yet.',
        },
        {
          question: 'Do I have to give up my PSA or RMM?',
          answer: BOOKS_SWITCH_ANSWER('Keep the tools you run tickets and devices in.'),
        },
        {
          question: 'Do clients pay online?',
          answer:
            'Yes. Each invoice has a pay link for card or bank through Stripe, and Stripe’s fees and payouts tie out to the deposits in your bank.',
        },
        { question: 'What does it cost?', answer: COST_ANSWER('recurring invoices, quotes and draws, project P&L') },
        { question: 'Can someone just do the books for us?', answer: PERSON_ANSWER },
        {
          question: 'Who is this for?',
          answer:
            'Managed service providers, IT support firms and web maintenance shops that bill monthly contracts and run projects on the side.',
        },
      ]}
    />
  )
}
