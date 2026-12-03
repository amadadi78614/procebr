// Procurement EBR, FY27 H1 (November 2026)
// Sources: Procurement Executive Business Review FY27 H1 (operations PDF), Procurement EBR November 2026 (analytics and AI deck)
const CONFIG = {
  key: 'procurement',
  domain: 'Procurement',
  period: 'H1 FY27',
  accent: '#0070AD',
  accent2: '#009FE3',
  source: 'Procurement EBR · FY27 H1',
  tabs: [
    {
      id: 'operations', label: 'Operations', title: 'FY26 vs FY27 H1: faster, more automated purchasing',
      blocks: [
        {
          type: 'improve', span: 12, rows: 4, cols: 5, title: 'Every measure improved since the last EBR',
          footnote: 'PR Create is measured on the PRs in the bot\'s scope (mainly CMAC).',
          items: [
            { label: 'PR Create bot', from: 59, to: 91, fromText: '59%', toText: '91%', badge: '+32 pts', plain: 'The bot now handles 9 in 10 requests, up from about 6 in 10.' },
            { label: 'PO Create bot', from: 84, to: 89, fromText: '84%', toText: '89%', badge: '+5 pts', plain: 'About 9 in 10 orders created by the bot, up from just over 8 in 10.' },
            { label: 'PO Release bot', to: 95, toText: '>95%', fromText: 'Manual', badge: '96% same day', noBase: 'Manual at bot go-live (2023)', plain: 'Was a manual step; now 28,396 lines released by the bot in H1, 96% the same day.' },
            { label: 'Spot buy TAT', from: 89.9, to: 67.4, fromText: '90 hrs', toText: '67 hrs', badge: '25% faster', plain: 'Orders placed almost three working days sooner.' },
            { label: 'PO acknowledgement TAT', from: 31.3, to: 16.8, fromText: '31 hrs', toText: '17 hrs', badge: '46% faster', plain: 'Suppliers confirm in about 2 days instead of 4; the bot handles 99.6% of acknowledgements.' },
          ],
        },
        {
          type: 'cards', span: 12, rows: 2, cols: 5, list: true, title: 'What drove it · click for detail',
          items: [
            { icon: 'Users', name: 'User engagement', line: 'Adoption up',
              detail: { text: 'Sustained engagement with end users improved adoption and PR volumes; processes continuously reviewed to add scope and volume.' } },
            { icon: 'Layers', name: 'Wider bot scope', line: 'R1 lines, mobile POs',
              detail: { text: 'Scope increased for R1 PR lines (CMAC and Intercompany), and the mobile PO type was included.' } },
            { icon: 'Timer', name: 'Faster approvals', line: 'Quicker sign-off',
              detail: { text: 'Cycle efficiency improved through focused process optimisation, and cost-centre owner behaviour was driven to approve faster.' } },
            { icon: 'Handshake', name: 'Vendor education', line: 'Buyer-led',
              detail: { text: 'Vendor compliance strengthened through buyer-led vendor education; Apple POs included, reducing manual effort.' } },
            { icon: 'FileCheck2', name: 'e-Invoicing live', line: 'Live 22 August 2026',
              detail: { text: 'Instrumental in implementing the e-Invoicing solution; the SLA dashboard tracks TAT and volumes to drive outcome-based results.' } },
          ],
        },
      ],
    },
    {
      id: 'next', label: 'Way forward', title: 'Way forward: operational excellence, then the operational shift',
      blocks: [
        {
          type: 'waves', span: 12, rows: 3, title: 'Operational excellence initiatives',
          items: [
            { when: 'Initiative 1', name: 'Contract price book alignment', tone: 'next', items: ['Clean up material and services lines to match the contract price book', 'Close off Opex POs at financial year-end', 'Evaluate and identify gaps'] },
            { when: 'Initiative 2', name: 'PO management', tone: 'doing', items: ['Use dashboard analytics to unpack end-to-end operational components', 'Evaluate open POs before extension', 'Header value evaluations'] },
            { when: 'Initiative 3', name: 'e-Invoicing', tone: 'done', items: ['Onboard high-volume vendors (CMAC)', 'Roll out Phase 2: EDI', 'Report on user behaviour (TAT from invoice receipt to GRN)'] },
          ],
        },
        {
          type: 'cards', span: 12, rows: 2, cols: 2, list: true, title: 'The operational shift · art of the possible',
          items: [
            { icon: 'Bot', name: 'From gatekeeper manual RFx (Ariba) to agentic sourcing', line: 'An AI agent runs RFQs, searches vendors, evaluates pricing and negotiates payment terms', status: 'planned', statusText: 'Future' },
            { icon: 'ShieldCheck', name: 'From periodic vendor checks to continuous monitoring', line: 'Automated B-BBEE and VAT checks, emails and confirmations', status: 'planned', statusText: 'Future' },
          ],
        },
      ],
    },
  ],
}
export const OPS_HERO = {
          type: 'hero', items: [
            { value: '91%', label: 'PR Create bot (in scope)', sub: 'Up from 59% · +32 pts', tone: 'good' },
            { value: '89%', label: 'PO Create bot', sub: 'Up from 84% · +5 pts', tone: 'good' },
            { value: '↓25%', label: 'Spot buy TAT (PR to PO)', sub: '90 → 67 hours · orders ~3 days sooner', tone: 'good' },
            { value: '↓46%', label: 'PO acknowledgement TAT', sub: '31 → 17 hours · 4 days to 2', tone: 'good' },
          ],
        }
export default CONFIG
