import React from 'react'
import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CtaSection from '@/components/CtaSection'
import Link from 'next/link'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Poof vs QuickBooks — AI Bookkeeping Comparison | Poof',
  description: 'Compare Poof and QuickBooks side by side. Poof is free, and Poof Agent is $49/mo vs $140/mo for QuickBooks Plus — and every AI change waits for your approval, unlike a QuickBooks bank rule that keeps auto-posting until somebody notices it is wrong.',
  keywords: 'Poof vs QuickBooks, QuickBooks alternative, AI bookkeeping comparison, small business bookkeeping, AI budgeting, cash flow forecasting',
  alternates: {
    canonical: 'https://www.poofai.com/poof-vs-quickbooks',
  },
  openGraph: {
    images: ['/og-image-v2.png'],
    title: 'Poof vs QuickBooks — AI Bookkeeping Comparison',
    description:
      'Compare Poof and QuickBooks side by side: Poof free and Poof Agent $49/mo vs $140/mo QuickBooks Plus, with AI budgeting, cash flow forecasting, job costing, and auto-reconciliation.',
    url: 'https://www.poofai.com/poof-vs-quickbooks',
    siteName: 'Poof',
    type: 'website',
  },
}

const comparisonData = [
  { category: 'Approvals & AI Autonomy', features: [
    { name: 'Every AI Write Staged for Approval Before It Posts', poof: true, quickbooks: false },
    { name: 'The Evidence Shown on the Card (What It Looked Up, Not Just What It Decided)', poof: true, quickbooks: false },
    { name: 'Approve Part of a Batch, Leave the Rest Waiting', poof: true, quickbooks: false },
    { name: 'Rejection Reason Recorded and Fed Back Into the Rules', poof: true, quickbooks: false },
    { name: 'Automated Rules (Bank Rules)', poof: true, quickbooks: true },
    { name: 'Rules Derived From Work You Just Reviewed, Not a Blank Form', poof: true, quickbooks: false },
    { name: 'Mandatory Dollar Ceiling on Any Rule That Writes to the Ledger', poof: true, quickbooks: false },
    { name: 'Daily Cap, With the Overflow Sent to Review Rather Than Dropped', poof: true, quickbooks: false },
    { name: 'A Rule That Pauses Itself the First Time You Correct It', poof: true, quickbooks: false },
    { name: 'Rules Offered From Your Own Approvals, Granted Only When You Say Yes', poof: true, quickbooks: false },
    { name: 'Everything Your Rules Did, Grouped by Rule, With Undo on Each Change', poof: true, quickbooks: false },
    { name: '\u201cWhat AI Changed This Month, and Who Allowed It\u201d on One Page', poof: true, quickbooks: false },
  ]},
  { category: 'AI & Automation', features: [
    { name: 'AI Transaction Categorization', poof: true, quickbooks: true },
    { name: 'Built-in AI Assistant', poof: true, quickbooks: true },
    { name: 'Chart of Accounts Set Up for Your Business', poof: true, quickbooks: true },
    { name: 'AI Recurring Charge Detection', poof: true, quickbooks: false },
    { name: 'Receipt Scanning & OCR', poof: true, quickbooks: true },
    { name: 'Smart Transaction Matching', poof: true, quickbooks: true },
    { name: 'AI Budget & Forecast Generation', poof: true, quickbooks: false },
    { name: 'AI Depreciation & Recurring Entry Setup', poof: true, quickbooks: false },
  ]},
  { category: 'Budgeting & Forecasting', features: [
    { name: 'AI-Powered Budget Creation', poof: true, quickbooks: false },
    { name: 'Budget Lifecycle (Draft, Active, Locked, Archived)', poof: true, quickbooks: false },
    { name: 'Budget vs Actual', poof: true, quickbooks: true },
    { name: 'AI Cash Flow Forecasting (12-month)', poof: true, quickbooks: false },
    { name: 'Budget Alerts', poof: true, quickbooks: false },
  ]},
  { category: 'Core Bookkeeping', features: [
    { name: 'Invoicing & Credit Notes', poof: true, quickbooks: true },
    { name: 'Estimates with One-Click Invoice Conversion', poof: true, quickbooks: true },
    { name: 'Recurring Invoices with Auto-Send', poof: true, quickbooks: true },
    { name: 'Automatic Invoice Reminders', poof: true, quickbooks: true },
    { name: 'Expense Tracking & Receipt Uploads', poof: true, quickbooks: true },
    { name: 'Bill & Vendor Management', poof: true, quickbooks: true },
    { name: 'Double-Entry Accounting', poof: true, quickbooks: true },
    { name: 'Bank Reconciliation', poof: true, quickbooks: true },
    { name: 'Scheduled Auto-Reconciliation That Signs Only When It Ties to the Penny', poof: true, quickbooks: false },
    { name: 'Accrual & Cash Basis Toggle', poof: true, quickbooks: true },
    { name: 'Recurring Journal Entries', poof: true, quickbooks: true },
  ]},
  { category: 'Banking & Reports', features: [
    { name: 'Bank Connection (Plaid)', poof: true, quickbooks: true },
    { name: 'Bank Statement Import (CSV)', poof: true, quickbooks: true },
    { name: 'Bank Statement PDF Import via AI Chat', poof: true, quickbooks: false },
    { name: '13 Financial Reports', poof: true, quickbooks: true },
    { name: 'Report Drill-Down', poof: true, quickbooks: true },
    { name: 'Shareable Report URLs', poof: true, quickbooks: false },
    { name: 'Scheduled Report Emails', poof: true, quickbooks: true },
    { name: 'Reconciliation Carries Outstanding Items Forward (a July check clears in August)', poof: true, quickbooks: true },
    { name: 'Uncertain Auto-Matches Become Approval Cards', poof: true, quickbooks: false },
  ]},
  { category: 'Security & Team', features: [
    { name: 'Custom Roles With 46 Granular Permissions (Advanced-only at QuickBooks)', poof: true, quickbooks: false },
    { name: 'Audit Log', poof: true, quickbooks: true },
    { name: 'PII Masked in the Audit Log and in Every AI Call', poof: true, quickbooks: false },
    { name: 'Two-Factor Auth (TOTP)', poof: true, quickbooks: true },
  ]},
  { category: 'Productivity & UX', features: [
    { name: 'Personalized Dashboard with AI Daily Briefing', poof: true, quickbooks: false },
    { name: 'Command Bar (Cmd+K)', poof: true, quickbooks: false },
    { name: 'AI Chat Folders & Multi-Session Conversations', poof: true, quickbooks: false },
    { name: 'A Free Plan With Every Report and Your Accountant Invited', poof: true, quickbooks: false },
  ]},
  { category: 'Job Costing & Close', features: [
    { name: 'Job Costing & Per-Job Profitability', poof: true, quickbooks: true },
    { name: 'Per-Job Labor Allocation', poof: true, quickbooks: false },
    { name: 'Financing Gross-Up (Dealer Fees Costed to the Job)', poof: true, quickbooks: false },
    { name: 'Peer Benchmarks on the Per-Job P&L', poof: true, quickbooks: false },
    { name: 'Period Close & Locking with Tie-Out Checks', poof: true, quickbooks: false },
    { name: 'Close Checklist With Due Dates, Ticked by the Books', poof: true, quickbooks: false },
    { name: 'The Close as a Record (who, when, what it took)', poof: true, quickbooks: false },
    { name: 'Late Close Tasks Nudge You (Telegram, SMS, Slack, Email)', poof: true, quickbooks: false },
    { name: 'AI Close Narrative', poof: true, quickbooks: false },
    { name: 'Customer Deposits Held as a Liability, Released to the Job on Completion', poof: true, quickbooks: false },
    { name: 'Prepaid Maintenance Plans Earned Per Completed Visit', poof: true, quickbooks: false },
    { name: 'AI Phone Receptionist + Dispatch', poof: true, quickbooks: false },
  ]},
  { category: 'Payroll, Tax & Assets', features: [
    { name: '1099s Prepared From the Year\u2019s Payments', poof: true, quickbooks: true },
    { name: 'Fixed-Asset Register With Monthly Depreciation', poof: true, quickbooks: false },
    { name: 'Vehicle Loans Split Into Principal and Interest, Trade-Ins in One Entry', poof: true, quickbooks: false },
    { name: 'Pay Runs From Your Payroll Provider Tied to the 941s, W-2s and State Returns', poof: true, quickbooks: false },
    { name: 'Sales Tax Rates by Location', poof: true, quickbooks: true },
    { name: 'Exemption Certificates on File With Expiry Dates', poof: true, quickbooks: false },
    { name: 'Truck Stock by Van, Counted From a Phone', poof: true, quickbooks: false },
    { name: 'Income Tax, Estimate and Filing Calendar by Entity, With Who Files Each Deadline', poof: true, quickbooks: false },
    { name: 'Tax Reserve: Tax Owed So Far Against What Is Set Aside', poof: true, quickbooks: false },
    { name: 'Year-End Package for Your CPA, Their Questions Answered From the Books', poof: true, quickbooks: false },
    { name: 'Texas Franchise Tax and Business Property Checks', poof: true, quickbooks: false },
  ]},
  { category: 'Field Service & Job Handoff', features: [
    { name: 'Technician Field Link (no account, no app install)', poof: true, quickbooks: false },
    { name: 'Arrival Tracking (on-my-way, arrived, completed)', poof: true, quickbooks: false },
    { name: 'Field Report & Equipment on File (per address)', poof: true, quickbooks: false },
    { name: 'Jobsite Photos, Opted In Per Photo', poof: true, quickbooks: false },
    { name: 'Parts & Labor Logged in the Field', poof: true, quickbooks: false },
    { name: 'Invoice Drafted From the Completed Visit', poof: true, quickbooks: false },
    { name: 'Trade-Format Invoice (diagnosis, work performed, warranty)', poof: true, quickbooks: false },
    { name: 'A Completed Service Call Becomes a Job', poof: true, quickbooks: false },
    { name: 'Office Review of the Field Report Before Send', poof: true, quickbooks: false },
    { name: 'Even Work Distribution Across Technicians', poof: true, quickbooks: false },
    { name: 'Unassigned-Job Escalation Before Start Time', poof: true, quickbooks: false },
  ]},
]

const PoofCheck = () => (
  <svg className="w-5 h-5 text-ledger-400" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
)

const QBCheck = () => (
  <svg className="w-5 h-5 text-slate-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
)

const Cross = () => (
  <svg className="w-5 h-5 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
)

export default function PoofVsQuickbooksPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Header />

      <PageHero
        title={<><span className="text-ledger-600">Poof</span> vs QuickBooks</>}
        subtitle="Both platforms handle core bookkeeping. QuickBooks Free stops at 2 invoices a month and one bank account; Poof is free with every report, and Poof Agent is $49/mo — 65% less than the $140/mo QuickBooks Plus tier that carries job costing and budgets — and every change its AI proposes waits for your approval, with the evidence on the card."
      />

      {/* Pricing Comparison */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <AnimateOnScroll animation="fade-up" delay={0}>
              <div className="bg-slate-900 border border-ledger-500/30 rounded-xl p-8 h-full">
                <h3 className="text-2xl font-bold font-display text-white mb-2">Poof</h3>
                <div className="mb-1">
                  <span className="text-4xl font-bold text-ledger-400">Free</span>
                  <span className="text-lg text-slate-400"> · Poof Agent $49/mo</span>
                </div>
                <p className="text-slate-400 mb-6">Free for good. Poof Agent, the AI that does the work, is $49/mo, and free for your first 30 days.</p>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-center gap-2"><PoofCheck /> The books, invoices &amp; every report, free</li>
                  <li className="flex items-center gap-2"><PoofCheck /> Overnight AI categorization with Poof Agent</li>
                  <li className="flex items-center gap-2"><PoofCheck /> Ask Poof: 10 questions free, no limit with Poof Agent</li>
                  <li className="flex items-center gap-2"><PoofCheck /> Poof Agent free for 30 days, no card</li>
                </ul>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-up" delay={150}>
              <div className="bg-white border border-slate-200 rounded-xl p-8 h-full shadow-sm">
                <h3 className="text-2xl font-bold font-display text-slate-900 mb-2">QuickBooks Plus</h3>
                <div className="text-4xl font-bold text-slate-700 mb-1">$140<span className="text-lg text-slate-500">/mo</span></div>
                <p className="text-slate-600 mb-6">The tier that carries job costing and budgets. Up 22% on August 1, 2026 &mdash; from $115.</p>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex items-center gap-2"><QBCheck /> Core bookkeeping, budgets, and project tracking</li>
                  <li className="flex items-center gap-2"><QBCheck /> Intuit Assist AI agents</li>
                  <li className="flex items-center gap-2"><Cross /> Fixed-asset depreciation needs Advanced ($340/mo)</li>
                  <li className="flex items-center gap-2"><Cross /> Custom roles and permissions need Advanced ($340/mo)</li>
                </ul>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Bank rules: the difference that isn't about price */}
          <AnimateOnScroll animation="fade-up">
            <div className="mb-16 rounded-xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-bold font-display text-slate-900 mb-3">
                The difference isn&apos;t that Poof has rules. It&apos;s what happens when one is wrong.
              </h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                QuickBooks has bank rules, and they auto-post. That is the whole design: you write a rule from a
                blank form, guess at the conditions, and QuickBooks applies it from then on.{' '}
                <strong className="text-slate-900">
                  A QuickBooks bank rule that is wrong keeps being wrong until somebody notices
                </strong>{' '}
                &mdash; often at year-end, in a category that has been quietly collecting the wrong transactions
                for eight months.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                Poof works the other way round. Nothing an AI proposes reaches your books until a person approves
                it, and each proposal shows the evidence behind it &mdash; the merchant, the prior transactions,
                whether they were all categorized the same way. A standing rule is then{' '}
                <strong className="text-slate-900">derived from work you just reviewed</strong>, not authored from
                scratch, and shown to you in plain sentences with your own 30-day record before you grant it. Four
                things then apply that no bank rule has:
              </p>
              <ul className="space-y-2 text-slate-700 text-sm mb-4">
                <li className="flex items-start gap-2">
                  <span className="text-ledger-600 font-bold">&bull;</span>
                  <span><strong>A dollar ceiling, separate from the match.</strong> A rule that writes to the ledger
                  must carry a limit. One without does not run.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ledger-600 font-bold">&bull;</span>
                  <span><strong>A daily cap</strong> &mdash; and the overflow goes to your inbox for review rather
                  than being silently dropped.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ledger-600 font-bold">&bull;</span>
                  <span><strong>A requirement that prior human decisions agreed.</strong> A rule cannot be granted
                  over work your own history contradicts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ledger-600 font-bold">&bull;</span>
                  <span><strong>It stops itself.</strong> Correct anything the rule is about &mdash; not only the
                  rows it happened to touch &mdash; and it pauses, tells you which correction stopped it, and waits
                  for you to resume or revoke it.</span>
                </li>
              </ul>
              <p className="text-slate-600 leading-relaxed">
                Autonomy is off until you grant it, one rule at a time &mdash; there is no global switch, and no
                ledger rule can ever send anything to a customer. Invoices and credit notes stay a human&apos;s decision
                whatever a rule says. And &ldquo;what did AI change this month, and who allowed it&rdquo; is a
                single page, which is the question your accountant will ask.
              </p>
            </div>
          </AnimateOnScroll>

          {/* Why Plus, not Simple Start */}
          <AnimateOnScroll animation="fade-up">
            <div className="mb-16 rounded-xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-xl font-bold font-display text-slate-900 mb-3">
                Why we compare against Plus, not Simple Start
              </h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                QuickBooks Simple Start is $38/mo, and it is the number every comparison page reaches for. But it is
                single-user, with no team roles, no budgets, and a fraction of the reporting &mdash; a business that
                needs what Poof does can&apos;t run on it. Plus, at $140/mo, is the tier that actually matches this
                feature set. That is the honest comparison, and it is the one where the numbers favor Poof:
              </p>
              <ul className="space-y-2 text-slate-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-ledger-600 font-bold">&bull;</span>
                  <span><strong>Free, and $49 vs $140 for the AI.</strong> QuickBooks Free stops at 2 invoices a month; Poof is free with every report, and Poof Agent is 65% less than Plus &mdash; and Poof adds the approvals inbox, a 12-month cash forecast with
                  confidence bands, per-job labor allocation, and the tax calendar, reserve, and CPA package.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ledger-600 font-bold">&bull;</span>
                  <span><strong>Roles and audit logging are Advanced-tier at QuickBooks.</strong> Poof&apos;s 6 roles,
                  46 granular permissions, and an audit log with personal details masked are included &mdash; QuickBooks puts
                  that class of capability on its $340/mo plan.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ledger-600 font-bold">&bull;</span>
                  <span><strong>Intuit raised prices on August 1, 2026.</strong> Plus went from $115 to $140 (+22%) and
                  Advanced from $275 to $340 (+24%), with no new capability attached. Poof is free, and Poof Agent is
                  $49.</span>
                </li>
              </ul>
            </div>
          </AnimateOnScroll>

          {/* Detailed Comparison Table */}
          <AnimateOnScroll animation="fade-up">
            <h2 className="text-3xl font-bold font-display text-slate-900 mb-8 text-center">Feature-by-Feature Comparison</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={200}>
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left px-6 py-5 text-sm font-semibold text-slate-600 w-1/2">Feature</th>
                    <th className="px-4 py-5 text-center bg-ledger-500/10">
                      <div className="text-sm font-bold text-ledger-600">Poof</div>
                    </th>
                    <th className="px-4 py-5 text-center">
                      <div className="text-sm font-bold text-slate-700">QuickBooks</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((section, sectionIndex) => (
                    <React.Fragment key={sectionIndex}>
                      <tr className="bg-slate-50">
                        <td colSpan={3} className="px-6 py-3 text-sm font-bold text-slate-900">
                          {section.category}
                        </td>
                      </tr>
                      {section.features.map((feature, featureIndex) => (
                        <tr key={`${sectionIndex}-${featureIndex}`} className="border-b border-slate-200">
                          <td className="px-6 py-4 text-sm text-slate-700">{feature.name}</td>
                          <td className="px-4 py-4 text-center bg-ledger-500/5">
                            <div className="flex justify-center">{feature.poof ? <PoofCheck /> : <Cross />}</div>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <div className="flex justify-center">{feature.quickbooks ? <QBCheck /> : <Cross />}</div>
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimateOnScroll>

          <p className="text-sm text-slate-500 text-center mt-6">
            Compared against QuickBooks Online Plus at $140/mo &mdash; the plan that matches Poof&apos;s capability set. QuickBooks list prices as of August 2026, following Intuit&apos;s August 1, 2026 increase: Simple Start $38, Essentials $85, Plus $140, Advanced $340. Features and pricing may vary; re-check before relying on these figures. A cross in the QuickBooks column means the capability is not built in: deposit release and per-visit plan revenue, for example, are manual journal entries there, and a QuickBooks bank rule has no dollar ceiling, no daily cap, and no way to pause itself when it gets something wrong.
          </p>
        </div>
      </section>

      {/* CTA */}
      <CtaSection />

      <Footer />
    </main>
  )
}
