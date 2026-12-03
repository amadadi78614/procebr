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
      id: 'agenda', label: 'Agenda', title: 'Procurement · Executive Business Review',
      blocks: [{
        type: 'agenda', span: 12, rows: 6, items: [
          { label: 'Operations', icon: 'BarChart3', tab: 'operations', line: 'FY26 vs FY27 H1: PR and PO bots, spot buy and acknowledgement turnaround' },
          { label: 'Way forward', icon: 'Route', tab: 'next', line: 'Operational excellence initiatives and the operational shift' },
          { label: 'Service levels', icon: 'ShieldCheck', tab: 'sla', line: "August '26 performance across 19 critical SLAs" },
        ],
      }],
    },
    {
      id: 'operations', label: 'Operations', title: 'FY26 vs FY27 H1: faster, more automated purchasing',
      blocks: [
        {
          type: 'improve', span: 12, rows: 4, cols: 5, title: 'Every measure improved since the last EBR',
          footnote: 'PR Create is measured on the PRs in the bot\'s scope (mainly CMAC).',
          items: [
            { label: 'PR Create bot', from: 59, to: 91, fromText: '59%', toText: '91%', badge: '+32 pts', plain: 'The bot now handles 9 in 10 requests, up from about 6 in 10.' },
            { label: 'PO Create bot', from: 84, to: 89, fromText: '84%', toText: '89%', badge: '+5 pts', plain: 'About 9 in 10 orders created by the bot, up from just over 8 in 10.' },
            { label: 'PO Release bot', to: 95, toText: '>95%', badge: '96% same day', noBase: 'Not measured the same way', plain: '28,396 PO lines released by the bot in H1, 96% on the same day, including mobile POs.' },
            { label: 'Spot buy TAT', from: 89.9, to: 67.4, fromText: '90 hrs', toText: '67 hrs', badge: '25% faster', plain: 'Orders placed almost three working days sooner.' },
            { label: 'PO acknowledgement TAT', from: 31.3, to: 16.8, fromText: '31 hrs', toText: '17 hrs', badge: '46% faster', plain: 'Suppliers confirm in about 2 days instead of 4; the bot handles 99.6% of acknowledgements.' },
          ],
        },
        {
          type: 'cards', span: 12, rows: 2, cols: 5, list: true, title: 'What drove it · click for detail',
          items: [
            { icon: 'Users', name: 'User engagement', line: 'Adoption up', status: 'live', statusText: 'PR bot',
              detail: { text: 'Sustained engagement with end users improved adoption and PR volumes; processes continuously reviewed to add scope and volume.' } },
            { icon: 'Layers', name: 'Wider bot scope', line: 'R1 lines, mobile POs', status: 'live', statusText: 'PO bot',
              detail: { text: 'Scope increased for R1 PR lines (CMAC and Intercompany), and the mobile PO type was included.' } },
            { icon: 'Timer', name: 'Faster approvals', line: 'Quicker sign-off', status: 'live', statusText: 'Spot buy',
              detail: { text: 'Cycle efficiency improved through focused process optimisation, and cost-centre owner behaviour was driven to approve faster.' } },
            { icon: 'Handshake', name: 'Vendor education', line: 'Buyer-led', status: 'live', statusText: 'PO ack',
              detail: { text: 'Vendor compliance strengthened through buyer-led vendor education; Apple POs included, reducing manual effort.' } },
            { icon: 'FileCheck2', name: 'e-Invoicing live', line: 'Live 22 August 2026', status: 'live', statusText: 'Live',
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
            { when: 'Initiative 1', name: 'Contract operationalisation', tone: 'next', items: ['Clean up material and services lines to match the contract price book', 'Close off Opex POs at financial year-end', 'Evaluate and identify gaps'] },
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
    {
      id: 'sla', label: 'Service levels', title: "Service levels: August '26 performance",
      blocks: [
        {
          type: 'hero', items: [
            { value: '19', label: 'Critical SLAs', sub: 'Purchasing, supplier, master data, P-Card, sourcing, governance' },
            { value: '17 of 18', label: 'Measured SLAs at 100% (Capgemini)', sub: 'Open order management the exception', tone: 'good' },
            { value: '4,818', label: 'PRs converted to POs', sub: '100% Capgemini · 97% overall' },
            { value: '1,499', label: 'PO acknowledgements', sub: '100% within SLA', tone: 'good' },
          ],
        },
        {
          type: 'tiles', span: 12, rows: 1, cols: 4, title: 'Where Telkom overall performance is below standard · click for detail',
          items: [
            { label: 'Open order management (std 95%)', value: '0%', tone: 'red', detail: { text: '2,294 open orders against 12 actioned; Capgemini 1%. Linked to the PO management initiative.' } },
            { label: '(Prospective) supplier onboarding, single (std 95%)', value: '66%', tone: 'red', detail: { text: '9 of 9 within Capgemini SLA; overall 66%.' } },
            { label: 'Spot buy: PR to quote finalisation (std 98%)', value: '85%', tone: 'amber', detail: { text: '328 of 329 within Capgemini SLA; overall 85%.' } },
            { label: '(Transactional) supplier onboarding, single (std 95%)', value: '90%', tone: 'amber', detail: { text: '30 of 30 within Capgemini SLA; overall 90%.' } },
          ],
        },
        {
          type: 'tiles', span: 12, rows: 1, cols: 4, title: 'Selected SLAs at 100% (Capgemini) · volumes in August',
          items: [
            { label: 'PR to PO conversion', value: '4,818', tone: 'green' },
            { label: 'PO acknowledgements', value: '1,499', tone: 'green' },
            { label: 'PO amendments', value: '920', tone: 'green' },
            { label: 'Contracts', value: '258', tone: 'green' },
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
