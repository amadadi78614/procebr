// Procurement EBR, laid out like the F&A and HR EBRs: Procurement first, then Transformation, Analytics and AI.
import PROC, { OPS_HERO } from './data.js'

const DANI = { name: 'Dani Viljoen', role: 'Capgemini Analytics' }
const MO = { name: 'Mohamed Nomani', role: 'Capgemini Transformation' }

const TRANSFORMATION = {
  id: 'automation', label: 'Automation', owner: MO, title: 'RPA at scale: the bots now carry purchasing',
  blocks: [
    {
      type: 'hero', items: [
        { value: '91%', label: 'PR Create bot', sub: 'Up from 59% at last EBR · in scope', tone: 'good' },
        { value: '89%', label: 'PO Create bot', sub: 'Up from 84% · incl. R1 CMAC, mobile', tone: 'good' },
        { value: '>95%', label: 'PO Release', sub: 'Incl. mobile POs', tone: 'good' },
        { value: '>90%', label: 'PO Acknowledgement', sub: 'Incl. Apple POs', tone: 'good' },
      ],
    },
    {
      type: 'cards', span: 6, rows: 3, cols: 1, list: true, title: 'Delivered',
      items: [
        { icon: 'ListPlus', name: 'R1 services in PRs', line: 'More PR lines handled by the bot', status: 'live', statusText: 'Delivered' },
        { icon: 'Apple', name: 'Apple acknowledgement', line: 'Apple POs acknowledged automatically', status: 'live', statusText: 'Delivered' },
        { icon: 'FileBarChart', name: 'Automated reporting', line: 'Recurring reports produced without keying', status: 'live', statusText: 'Delivered' },
        { icon: 'Archive', name: 'ITR closed and decommissioned', line: 'Legacy tool retired', status: 'live', statusText: 'Delivered' },
      ],
    },
    {
      type: 'cards', span: 6, rows: 3, cols: 1, list: true, title: 'In flight and next',
      items: [
        { icon: 'FileX', name: 'Deletion letter review', line: 'Automated review of deletion letters', status: 'progress', statusText: 'In flight' },
        { icon: 'CreditCard', name: 'Virtual Pay solution (ABSA VCN)', line: 'Purchasing card virtual pay', status: 'progress', statusText: 'In flight' },
        { icon: 'Database', name: 'SAP e-Sourcing archive', line: 'RPA extracts for contracts and RFx events', status: 'progress', statusText: 'In flight' },
        { icon: 'TrendingUp', name: 'Non-CMAC PRs', line: 'Next scope for the PR bot', status: 'planned', statusText: 'Next' },
      ],
    },
  ],
}

const SPLIT = {
  id: 'split', label: 'Automated vs manual', owner: MO, title: 'How much is automated, and how much is still manual',
  blocks: [
    {
      type: 'hero', items: [
        { value: '9 in 10', label: 'Automated in the bot\'s scope', sub: 'About 1 in 10 still manual', tone: 'good' },
        { value: '7 in 10', label: 'Automated across all transactions', sub: '133,891 of 192,675 · Apr–Oct 2026', tone: 'good' },
        { value: '3 in 10', label: 'Still manual overall', sub: '58,784 transactions', tone: 'warn' },
        { value: '73%', label: 'Of manual work is PR creation', sub: 'Mostly non-CMAC PRs · next bot scope' },
      ],
    },
    {
      type: 'split', span: 12, rows: 4, title: 'Bot, SAP and manual by process · April to October 2026',
      footnote: 'PO Release and acknowledgement: April to September. PR Create includes non-CMAC PRs, which are outside the bot\'s current scope.',
      keys: [
        { id: 'bot', label: 'Bot', color: '#0070AD', auto: true },
        { id: 'sap', label: 'SAP auto, Ariba, SRM', color: '#009FE3', auto: true },
        { id: 'man', label: 'Manual', color: '#C9D1DA' },
      ],
      rows: [
        { label: 'PR Create', bot: 44109, man: 43140 },
        { label: 'PO Create', bot: 12644, sap: 20275, man: 4321 },
        { label: 'PO Amend', bot: 21140, man: 9444 },
        { label: 'PO Release', bot: 9767, sap: 600, man: 1781 },
        { label: 'PO Acknowledgement', bot: 25356, man: 98 },
        { label: 'All transactions', bot: 113016, sap: 20875, man: 58784, total: true },
      ],
    },
  ],
}

const ANALYTICS = {
  id: 'analytics', label: '6 months in review', owner: DANI, title: '6 months in review: a trusted procurement data foundation',
  blocks: [
    {
      type: 'cards', span: 8, rows: 1, cols: 2, list: true, title: 'Completed · click for detail',
      items: [
        { icon: 'FileSignature', name: 'Contract management: Ariba and SAP', line: 'Contract control and workload reduction', status: 'live', statusText: 'Completed',
          detail: { text: 'Contract visibility refined across Ariba and SAP, with open-order views added and less manual effort in contract and order oversight.' } },
        { icon: 'Database', name: 'P2P data foundation', line: 'Trusted operational data foundation', status: 'live', statusText: 'Completed',
          detail: { text: 'The P2P data layer underpins MANCO views, SLA reporting and frequent operational queries, with R1-service tracking and itemisation views added.' } },
        { icon: 'Copy', name: 'Duplicate payments', line: 'Cash leakage prevention', status: 'live', statusText: 'Completed',
          detail: { text: 'Ongoing monitoring identifies and prevents duplicate-payment risk; more potential duplicates were intercepted during the period.' } },
        { icon: 'Building2', name: 'BCX integration', line: 'Cross-entity procurement visibility', status: 'live', statusText: 'Completed',
          detail: { text: 'Repeatable updates for spend, open orders and B-BBEE views, aligned to the existing procurement reporting model.' } },
        { icon: 'LayoutGrid', name: 'Power BI org app', line: 'Scalable reporting governance', status: 'live', statusText: 'Completed',
          detail: { text: 'Reporting consolidated into one organisational app with central maintenance, BU-specific access and dynamic row-level security.' } },
        { icon: 'Gauge', name: 'SLA reporting', line: 'Service performance automation', status: 'live', statusText: 'Completed',
          detail: { text: 'Less manual monthly SLA reporting and better in-month visibility, for faster trend analysis and performance discussions.' } },
      ],
    },
    {
      type: 'cards', span: 4, rows: 1, cols: 1, list: true, title: 'In progress · click for detail',
      items: [
        { icon: 'ScanText', name: 'OCR / Avvaneo views', line: 'Process readiness and exceptions', status: 'progress',
          detail: { text: 'Avvaneo data refreshes stabilised, supplier-onboarding monitoring and early issue detection enabled, critical interim reporting maintained.' } },
        { icon: 'Globe', name: 'Huawei forex orders', line: 'Treasury alignment, forex risk insight', status: 'progress',
          detail: { text: 'Initial view of order-value and delivery-date changes over time, linking GRNs to orders to assess hedging accuracy and unused forex exposure.' } },
        { icon: 'Split', name: 'Segmentation and deviations', line: 'Move to live apps and current data', status: 'progress',
          detail: { text: 'Supported the move to live apps and more current data, with interim manual views and reconciliation between legacy and new datasets.' } },
      ],
    },
  ],
}

const MATURITY = {
  id: 'maturity', label: 'Data maturity', owner: DANI, title: 'What we are focusing on next: the next frontier of data analytics',
  blocks: [
    {
      type: 'maturity', span: 12, title: 'Progressing the data maturity curve within Telkom, as a trusted implementation partner', split: 3, bands: ['Data', 'Data + Artificial Intelligence'],
      items: [
        { name: 'Descriptive', q: 'What happened?', pct: 100, text: 'Data provides hindsight', tools: ['Reports', 'Dashboards'] },
        { name: 'Diagnostic', q: 'Why did it happen?', pct: 100, text: 'Analysis provides insight', tools: ['Reports', 'Dashboards'] },
        { name: 'Predictive', q: 'What will happen?', pct: 100, text: 'Models provide foresight', tools: ['Reports', 'Dashboards', 'AI / ML'] },
        { name: 'Prescriptive', q: 'What should we do about it?', pct: 20, text: 'Intelligence framework provides rapid insight, recommendations and decisions', tools: ['Reports', 'Dashboards', 'AI / ML', 'Scenario tools', 'Agentic framework'] },
        { name: 'Cognitive', q: 'Controlled execution', pct: 5, text: 'Intelligence framework provides controlled execution autonomy through agentic layers', tools: ['Agentic framework'] },
      ],
    },
  ],
}

const AI_LEARNED = {
  id: 'learned', label: 'What we learned', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'What we learned: enterprise value comes from shared AI, not individual helpers',
  blocks: [
    { type: 'image', span: 8, title: 'Two ways AI shows up at work', src: '/ai-two-ways.png', alt: 'Individual AI assistant compared with a shared AI agent in an AI harness' },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'What we learned since June',
      items: [
        { icon: 'KeyRound', name: 'Enterprise AI needs the right tools', line: 'Telkom AI licences not yet broadly provisioned', status: 'confirm', statusText: 'Ask',
          detail: { text: 'Delivery teams cannot reach advanced capabilities, which limits experimentation and workflow integration at scale.', rows: [['Ask', 'Microsoft enterprise AI access for Shared Services']] } },
        { icon: 'Workflow', name: 'Value comes from the workflow', line: 'Personal productivity does not scale on its own', status: 'live', statusText: 'Learned',
          detail: { text: 'About 80% report better individual productivity, but only 7% scale AI across the enterprise (McKinsey, Deloitte). Value comes from embedding intelligence in real, governed workflows.' } },
        { icon: 'Scale', name: 'Invest per use case', line: 'Defined case, measurable value, then infrastructure', status: 'planned', statusText: 'Proposed',
          detail: { text: 'Tie investment to defined business use cases and evidence of value. Where a case needs more than the standard AI framework, evaluate contained AI infrastructure.' } },
      ],
    },
  ],
}

const AI_POC = {
  id: 'capability', label: 'AI capability', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'Our AI capability, and what it takes to enable it across Shared Services',
  blocks: [
    {
      type: 'arch', span: 8, rows: 7, title: 'From business problem to embedded intelligence, on Microsoft enterprise AI · click an outcome',
      sources: [
        { icon: 'Database', name: 'Enterprise data', sub: 'Data, knowledge' },
        { icon: 'Workflow', name: 'Processes', sub: 'Existing workflows' },
        { icon: 'ShieldCheck', name: 'Business rules', sub: 'Controls' },
      ],
      core: { kicker: 'Microsoft enterprise AI', name: 'Enterprise AI capability', icon: 'BrainCircuit', sub: 'Built by Capgemini on Microsoft · governed · integrated', status: 'progress', statusText: 'With Microsoft' },
      outputs: [
        { icon: 'Sparkles', name: 'Intelligent outputs', metric: 'Context-specific', detail: { text: 'Results grounded in enterprise information and business rules, not generic answers.' } },
        { icon: 'Repeat', name: 'Workflow enablement', metric: 'Repeatable tasks', detail: { text: 'AI embedded in existing workflows to carry out specific, repeatable business tasks.' } },
        { icon: 'UserCheck', name: 'Decision support', metric: 'Human oversight', detail: { text: 'People stay in control: AI prepares and recommends, people review and act.' } },
      ],
    },
    {
      type: 'cards', span: 4, rows: 7, cols: 1, list: true, title: 'Where we are',
      items: [
        { icon: 'CheckCircle2', name: 'What we can do', line: 'Apply enterprise information and business logic to repeatable tasks', status: 'live', statusText: 'Capability',
          detail: { text: 'Capgemini can build AI that applies enterprise information and business logic to specific, repeatable business tasks, moving beyond conventional personal AI productivity.' } },
        { icon: 'Lightbulb', name: 'What we have learned', line: 'Adoption is paced by people, data and governance', status: 'complete', statusText: 'Learned',
          detail: { text: 'AI capability is advancing rapidly, but meaningful enterprise adoption is paced by stakeholder involvement, information dependencies, governance and workflow integration.' } },
        { icon: 'KeyRound', name: 'The hurdle we are clearing', line: 'Licences, approved environments, infrastructure', status: 'confirm', statusText: 'Hurdle',
          detail: { text: 'Securing appropriate enterprise AI licensing, approved environments and fit-for-purpose infrastructure to move our AI capability towards operational deployment.', rows: [['Under way', 'Licence motivations · working directly with Microsoft · other routes to the right architecture']] } },
        { icon: 'Building2', name: 'Working directly with Microsoft', line: 'Enterprise AI access and an approved environment', status: 'progress', statusText: 'In progress',
          detail: { text: 'One of several angles we are pursuing to put the right architecture in place for the practical AI projects across Shared Services, alongside licence motivations.', rows: [['With Microsoft', 'Enterprise AI tools and licences · an approved environment to prove capability safely'], ['Other routes', 'Hybrid or enterprise-contained where a use case needs it']] } },
      ],
    },
    {
      type: 'tiles', span: 12, rows: 2, cols: 4, title: 'The value this capability can bring',
      items: [
        { label: 'Less time on manual, repeatable work', value: 'Reduced manual effort', tone: 'grey' },
        { label: 'The same rules applied every time', value: 'Consistent execution', tone: 'grey' },
        { label: 'Intelligence inside the existing workflow', value: 'Workflow intelligence', tone: 'grey' },
        { label: 'A shared capability, not one person\'s helper', value: 'Scalable team productivity', tone: 'grey' },
      ],
    },
  ],
}

const AI_PATH = {
  id: 'path', label: 'Path to value', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'The path towards unlocking value within Shared Services',
  blocks: [
    { type: 'image', span: 8, title: 'How we propose to progress · executive sponsorship requested', src: '/ai-path.png', alt: 'Path from business problem to measured outcome, with the two sponsorship asks' },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'Procurement AI propositions',
      items: [
        { icon: 'PiggyBank', name: 'Spend optimisation', line: 'Decision intelligence', status: 'planned', statusText: 'Use case',
          detail: { text: 'Spend patterns, price variance and savings opportunities surfaced for buyers and category managers.' } },
        { icon: 'AlertTriangle', name: 'Supplier risk', line: 'Decision intelligence', status: 'planned', statusText: 'Use case',
          detail: { text: 'Early warning on supplier risk from compliance, delivery and payment signals.' } },
        { icon: 'MessageSquare', name: 'Negotiation assistant', line: 'Decision intelligence', status: 'planned', statusText: 'Use case',
          detail: { text: 'Prepares negotiation positions from price history, market data and contract terms.' } },
        { icon: 'BookOpen', name: 'Procurement CoE knowledge agent', line: 'Process intelligence', status: 'planned', statusText: 'Use case',
          detail: { text: 'Answers policy and process questions from Procurement CoE knowledge, with sources.' } },
        { icon: 'Workflow', name: 'Guided sourcing and contract workflow', line: 'Autonomous operations', status: 'planned', statusText: 'Later',
          detail: { text: 'Guided sourcing and contract steps, with people approving each decision.' } },
      ],
    },
  ],
}

const area = (key, domain, tabs) => ({ key, domain, period: 'H1 FY27', accent: '#0070AD', accent2: '#009FE3', source: 'Capgemini ' + domain + ' · H1 FY27', tabs })

const OVERVIEW = area('overview', 'Overview', [{
  id: 'agenda', label: 'Overview', title: 'Procurement · H1 FY27 Executive Business Review',
  blocks: [
    OPS_HERO,
    {
      type: 'agenda', span: 12, rows: 5, items: [
        { label: 'Operations', icon: 'ShoppingCart', tab: 'procurement/operations', line: 'Operations FY26 vs FY27 H1 and way forward' },
        { label: 'Transformation', icon: 'Sparkles', tab: 'transformation/automation', line: 'RPA at scale: PR, PO, release and acknowledgement bots' },
        { label: 'Analytics', icon: 'BarChart3', tab: 'analytics/analytics', line: '6 months in review and the data maturity curve' },
        { label: 'AI', icon: 'BrainCircuit', tab: 'ai/learned', line: 'What we learned, our AI capability and the path to value' },
      ],
    },
  ],
}])

export const DOMAINS = [
  OVERVIEW,
  PROC,
  area('transformation', 'Transformation', [TRANSFORMATION, SPLIT]),
  area('analytics', 'Analytics', [ANALYTICS, MATURITY]),
  area('ai', 'AI', [AI_LEARNED, AI_POC, AI_PATH]),
]
