import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | Poof',
  description: 'How Poof (Semple Labs LLC) collects, uses, shares, and protects your information, and the choices and rights you have.',
  alternates: {
    canonical: 'https://www.poofai.com/privacy',
  },
}

const UPDATED = 'December 6, 2026'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold font-display text-slate-900 mb-3">{title}</h2>
      <div className="space-y-3 text-slate-700 leading-relaxed">{children}</div>
    </section>
  )
}

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <h1 className="text-4xl sm:text-5xl font-bold font-display text-slate-900 mb-3">Privacy Policy</h1>
        <p className="text-slate-500">Last updated: {UPDATED}</p>

        <p className="mt-6 text-slate-700 leading-relaxed">
          This Privacy Policy explains how Poof, a product of Semple Labs LLC (&ldquo;Poof,&rdquo; &ldquo;we,&rdquo;
          &ldquo;us&rdquo;), collects, uses, shares, and protects information when you visit{' '}
          <span className="font-medium">poofai.com</span>, use our website tools, or sign up for our product.
        </p>

        <Section title="Information we collect">
          <ul className="list-disc pl-6 space-y-2">
            <li><span className="font-medium">Information you provide:</span> your name, email address, business details, and any message you submit through our contact, demo, newsletter, or analysis-request forms.</li>
            <li><span className="font-medium">Account &amp; product data:</span> if you create a Poof account, the financial data you connect or import in order to use the bookkeeping product.</li>
            <li><span className="font-medium">Usage &amp; device data:</span> pages viewed, referring URLs, IP address, browser and device information, and similar analytics data collected through cookies and similar technologies (only where permitted by your consent — see &ldquo;Cookies &amp; tracking&rdquo;).</li>
          </ul>
        </Section>

        <Section title="How we use your information">
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide, operate, and improve our website, tools, and product.</li>
            <li>To respond to your requests and send what you asked for, such as a Job Margin Check write-up.</li>
            <li>To communicate with you about your account, support, and — where you have opted in — product updates and marketing.</li>
            <li>To measure website performance and, with your consent, advertising effectiveness.</li>
            <li>To protect against fraud and abuse and to comply with legal obligations.</li>
          </ul>
        </Section>

        <Section title="Service providers &amp; sharing">
          <p>We do not sell your personal information. We share data only with service providers (processors) that help us operate, and only as needed:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><span className="font-medium">OpenAI</span> — powers AI features in the product. It is not used to train their models via our API usage.</li>
            <li><span className="font-medium">Supabase</span> — stores form submissions and account data.</li>
            <li><span className="font-medium">Resend</span> — sends transactional and (where opted in) marketing email.</li>
            <li><span className="font-medium">Formspree</span> — receives messages sent through our contact form.</li>
            <li><span className="font-medium">Cal.com</span> — schedules demo calls you book through our demo page.</li>
            <li><span className="font-medium">Plaid</span> — securely connects bank accounts in the product with read-only access; we never receive your banking credentials.</li>
            <li><span className="font-medium">Google Analytics</span> and <span className="font-medium">X (Twitter) Ads</span> — measure traffic and ad performance, loaded only after you grant consent.</li>
          </ul>
          <p>We may also disclose information if required by law or to protect our rights, and in connection with a merger, acquisition, or sale of assets.</p>
          <p className="font-medium">
            No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.
            All of the above categories exclude text messaging originator opt-in data and consent; this information will
            not be shared with any third parties.
          </p>
        </Section>

        <Section title="Text messages">
          <p>
            If you agree to receive text messages from Poof (for example, by adding your mobile number in Poof to get job
            assignments, clock-in links, or alerts about your business), we use that number only to send the messages you
            agreed to. Message frequency varies. Message and data rates may apply. Reply <span className="font-bold">STOP</span> to
            opt out or <span className="font-bold">HELP</span> for help.
          </p>
          <p>
            <span className="font-medium">
              Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.
              Text messaging originator opt-in data and consent will not be shared with any third parties.
            </span>
          </p>
        </Section>

        <Section title="Connecting Poof to an AI assistant (Claude, ChatGPT, Grok)">
          <p>
            You can connect Poof to an AI assistant you use, such as Claude, ChatGPT or Grok, so it can answer questions
            about your books. Nothing is shared until you sign in to Poof and choose <span className="font-medium">Allow</span> for
            a specific company.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <span className="font-medium">What is shared:</span> only the answers to the questions your assistant asks, such as
              profit and loss, receivables and payables, open invoices and bills, job profitability, the cash plan, the month-end
              close status, fixed assets and loans, your saved and standard reports, and approval cards waiting for you. It is limited to what your role in that
              company can see. Customer and vendor names are replaced with codes, and personal details such as email addresses,
              phone numbers, street addresses and tax IDs are removed before anything leaves Poof.
            </li>
            <li>
              <span className="font-medium">Who receives it:</span> the AI assistant you connected, which handles it under its own
              terms and privacy policy. The assistant cannot change your books on its own, move money or approve anything. It can
              ask Poof to draft something for your approval, such as a bill or an invoice; nothing posts until a person in your
              company approves it in Poof.
            </li>
            <li>
              <span className="font-medium">What we keep:</span> a record of each request (which tool, when, how long it took and
              how many items were redacted), not the content of your conversation. To answer, your assistant sends Poof the details
              of its request, such as a date range or a search word. We use them to answer and don&rsquo;t keep them with that
              record. A draft your assistant asks for is kept in Poof as an approval card, like any other. Sign-in tokens are stored only in a hashed form; access tokens last one hour and refresh tokens 60 days.
            </li>
            <li>
              <span className="font-medium">Your controls:</span> disconnect any time in Poof under Settings → Chat apps → AI
              assistants, or from the assistant itself. Access also ends if you are removed from the company.
            </li>
          </ul>
        </Section>

        <Section title="Connecting QuickBooks Online">
          <p>
            You can connect a QuickBooks Online company to Poof to bring your books over. Nothing is read until someone in
            your Poof company who keeps the books chooses <span className="font-medium">Connect QuickBooks</span>, signs in to
            Intuit and picks the QuickBooks company. Intuit handles that sign-in; Poof never sees your Intuit password.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <span className="font-medium">What Poof reads:</span> the company&rsquo;s name and settings (its fiscal year and
              currency), the chart of accounts, customers, vendors, products and services, the trial balance, and the open
              invoices and unpaid bills reports. It can also read this year&rsquo;s journal entries, a choice you make when you
              bring the books over. If you choose to keep Poof in step until you switch, it reads the journal and trial
              balance again each night.
            </li>
            <li>
              <span className="font-medium">Poof only reads.</span> It never creates, changes or deletes anything in your
              QuickBooks. What it reads waits on an approval card in Poof, and nothing goes into your books in Poof until a
              person in your company approves it, or a standing rule your company set up does.
            </li>
            <li>
              <span className="font-medium">How it&rsquo;s used:</span> only to set up and keep your company&rsquo;s books in
              Poof. It is not sold, and it is not shared with other Poof customers. Poof reads QuickBooks directly, not through
              an AI model. If you ask Poof&rsquo;s assistant to bring the books over, the assistant sees a summary of the
              approval card: the company&rsquo;s name, what each line brings, and the totals. Once you approve the books,
              they are part of your Poof account, and Poof&rsquo;s AI features work with them like the rest of your books
              (see OpenAI above).
            </li>
            <li>
              <span className="font-medium">What we keep:</span> the books you approve, kept like the rest of your account
              data, and what was read for each approval card, kept with that import as with a file import. The keys that let
              Poof read QuickBooks are encrypted, and they are erased when you disconnect. We keep a record that the
              connection existed: which QuickBooks company, who connected it, and when it started and ended.
            </li>
            <li>
              <span className="font-medium">Your controls:</span> disconnect any time in Poof under Settings &rarr; Import
              books, or from the apps list in QuickBooks. After that, Poof can&rsquo;t read your QuickBooks. The books you
              already brought over stay in Poof, and nothing in QuickBooks changes.
            </li>
          </ul>
          <p>QuickBooks and Intuit are trademarks of Intuit Inc. Poof is not made or endorsed by Intuit.</p>
        </Section>

        <Section title="Cookies &amp; tracking">
          <p>
            Essential cookies are required for the site to function. Analytics and advertising technologies (Google
            Analytics and the X/Twitter pixel) are loaded <span className="font-medium">only after you accept</span> via
            our consent banner, and we apply Google Consent Mode defaults that deny tracking storage until then. You can
            change your choice at any time by clearing the <span className="font-mono text-sm">poof-consent</span> setting
            in your browser storage.
          </p>
        </Section>

        <Section title="Data retention">
          <p>
            If you provide your email to receive a write-up or result from one of our free tools, we retain that email.
            Account and form data is retained for as long
            as needed to provide the service and meet legal obligations, after which it is deleted or anonymized.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            Depending on where you live (e.g., the EEA/UK under GDPR or California under the CCPA/CPRA), you may have the
            right to access, correct, delete, or port your personal information, to object to or restrict certain
            processing, and to opt out of targeted advertising or &ldquo;sharing.&rdquo; To exercise these rights, contact
            us using the details below. We will not discriminate against you for exercising them.
          </p>
        </Section>

        <Section title="Security">
          <p>
            We use industry-standard safeguards, including encryption in transit (HTTPS/TLS) and access controls, to
            protect your information. No method of transmission or storage is completely secure, so we cannot guarantee
            absolute security.
          </p>
        </Section>

        <Section title="Children&apos;s privacy">
          <p>Our services are not directed to children under 16, and we do not knowingly collect their personal information.</p>
        </Section>

        <Section title="Changes to this policy">
          <p>We may update this policy from time to time. We will post the updated version here and revise the &ldquo;Last updated&rdquo; date above.</p>
        </Section>

        <Section title="Contact us">
          <p>
            Questions about this policy or your data? Email{' '}
            <a href="mailto:semplelabs@gmail.com" className="text-ledger-600 underline hover:text-ledger-700">semplelabs@gmail.com</a>{' '}
            or reach us through our <Link href="/contact" className="text-ledger-600 underline hover:text-ledger-700">contact page</Link>.
            Poof is operated by Semple Labs LLC.
          </p>
        </Section>
      </article>
      <Footer />
    </main>
  )
}
