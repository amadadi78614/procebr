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
          type: 'hero', items: [
            { value: '91%', label: 'PR Create bot (in scope)', sub: 'FY26: 59% · +32 pp', tone: 'good' },
            { value: '89%', label: 'PO Create bot', sub: 'FY26: 84% · +5 pp', tone: 'good' },
            { value: '↓25%', label: 'Spot buy TAT (PR to PO)', sub: '89.9 → 67.4 business hours', tone: 'good' },
            { value: '↓46%', label: 'PO acknowledgement TAT', sub: '31.3 → 16.8 hours · 4 days to 2', tone: 'good' },
          ],
        },
        {
          type: 'chart', kind: 'bar', span: 4, rows: 3, title: 'Bot coverage', note: 'FY26 vs FY27 H1', suffix: '%', max: 100,
          labels: ['PR Create', 'PO Create'],
          datasets: [{ label: 'FY26', data: [59, 84], color: '#B8C2CC' }, { label: 'FY27 H1', data: [91, 89], color: 'accent' }],
        },
        {
          type: 'chart', kind: 'bar', span: 4, rows: 3, title: 'Turnaround time', note: 'Hours, lower is better', suffix: 'h',
          labels: ['Spot buy PR to PO', 'PO acknowledgement'],
          datasets: [{ label: 'FY26', data: [89.9, 31.3], color: '#B8C2CC' }, { label: 'FY27 H1', data: [67.4, 16.8], color: 'accent2' }],
        },
        {
          type: 'cards', span: 4, rows: 3, cols: 1, list: true, title: 'What drove it · click for detail',
          items: [
            { icon: 'Users', name: 'End-user engagement', line: 'Adoption and PR volumes up', status: 'live', statusText: 'PR bot',
              detail: { text: 'Sustained engagement with end users improved adoption and PR volumes; processes continuously reviewed to add scope and volume.' } },
            { icon: 'Layers', name: 'Wider PO bot scope', line: 'R1 PR lines and mobile POs', status: 'live', statusText: 'PO bot',
              detail: { text: 'Scope increased for R1 PR lines (CMAC and Intercompany), and the mobile PO type was included.' } },
            { icon: 'Timer', name: 'Faster approvals', line: 'Cost-centre owners approve sooner', status: 'live', statusText: 'Spot buy',
              detail: { text: 'Cycle efficiency improved through focused process optimisation, and cost-centre owner behaviour was driven to approve faster.' } },
            { icon: 'Handshake', name: 'Vendor education', line: 'Buyer-led; Apple POs included', status: 'live', statusText: 'PO ack',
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
export default CONFIG
