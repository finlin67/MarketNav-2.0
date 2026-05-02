export type Domain = 'strategy' | 'pipeline' | 'execution' | 'alignment' | 'systems'
export type OptionLabel = 'A' | 'B' | 'C' | 'D' | 'E'
export type OptionValue = 20 | 40 | 60 | 80 | 100

export interface DiagnosticOption {
  label: OptionLabel
  text: string
  value: OptionValue
}

export interface DiagnosticQuestion {
  id: string
  domain: Domain
  question: string
  description: string
  options: [DiagnosticOption, DiagnosticOption, DiagnosticOption, DiagnosticOption, DiagnosticOption]
}

export const diagnosticQuestions: DiagnosticQuestion[] = [
  // ─── STRATEGY ────────────────────────────────────────────────────────────────
  {
    id: 'q1',
    domain: 'strategy',
    question: 'How does your marketing team set its annual go-to-market strategy?',
    description: 'Consider who owns strategy, how it gets made, and how it guides day-to-day decisions.',
    options: [
      { label: 'A', value: 20, text: 'No formal strategy exists; direction is set informally or based on what worked before.' },
      { label: 'B', value: 40, text: 'Strategy is documented once per year but is rarely referenced during execution.' },
      { label: 'C', value: 60, text: 'Strategy defines target segments, key messages, and measurable goals for each half.' },
      { label: 'D', value: 80, text: 'Strategy is reviewed quarterly and updated based on pipeline trends and revenue data.' },
      { label: 'E', value: 100, text: 'Strategy functions as a living operating model tied directly to board-level growth targets.' },
    ],
  },
  {
    id: 'q2',
    domain: 'strategy',
    question: 'How precisely does your team define and apply its ideal customer profile?',
    description: 'Reflect on how well your ICP guides targeting, campaign decisions, and sales qualification.',
    options: [
      { label: 'A', value: 20, text: 'ICP is vague and based primarily on intuition or historical deal patterns.' },
      { label: 'B', value: 40, text: 'A general ICP is documented but rarely used to filter campaigns or pipeline.' },
      { label: 'C', value: 60, text: 'ICP is defined, documented, and actively used to guide targeting and content.' },
      { label: 'D', value: 80, text: 'ICP is segmented by tier and regularly validated against closed-won data.' },
      { label: 'E', value: 100, text: 'ICP is a continuously refined model shared and applied across marketing, sales, and product.' },
    ],
  },
  {
    id: 'q3',
    domain: 'strategy',
    question: 'How does your team develop and maintain its differentiated market positioning?',
    description: 'Assess how well your messaging explains why buyers choose you over alternatives.',
    options: [
      { label: 'A', value: 20, text: 'Positioning is vague and inconsistent across teams, channels, and materials.' },
      { label: 'B', value: 40, text: 'Core messaging exists but is rarely updated or tested against the market.' },
      { label: 'C', value: 60, text: 'A messaging framework is documented and used across campaigns and sales enablement.' },
      { label: 'D', value: 80, text: 'Messaging is regularly tested and updated based on win/loss analysis and conversion data.' },
      { label: 'E', value: 100, text: 'Positioning is actively managed at the segment level and tied to measurable pipeline performance.' },
    ],
  },

  // ─── PIPELINE ────────────────────────────────────────────────────────────────
  {
    id: 'q4',
    domain: 'pipeline',
    question: 'How consistently does your team generate and sustain top-of-funnel demand?',
    description: 'Consider how predictably your team fills the top of the funnel relative to pipeline targets.',
    options: [
      { label: 'A', value: 20, text: 'Demand generation is reactive—campaigns launch when pipeline runs dry.' },
      { label: 'B', value: 40, text: 'Campaigns run on a rough schedule but are not tied to pipeline coverage goals.' },
      { label: 'C', value: 60, text: 'Demand gen is planned quarterly and aligned to pipeline targets by segment.' },
      { label: 'D', value: 80, text: 'Demand generation is forecasted and adjusted based on funnel velocity and capacity.' },
      { label: 'E', value: 100, text: 'Demand generation operates as a predictable system with modeled coverage and continuous calibration.' },
    ],
  },
  {
    id: 'q5',
    domain: 'pipeline',
    question: 'How does your team qualify and prioritize inbound leads?',
    description: 'Reflect on how accurately your team separates high-fit, high-intent leads from low-value volume.',
    options: [
      { label: 'A', value: 20, text: 'All inbound leads are treated equally or triaged manually without a defined process.' },
      { label: 'B', value: 40, text: 'Lead scoring exists but is inconsistently applied and largely distrusted by sales.' },
      { label: 'C', value: 60, text: 'Leads are scored and routed based on firmographic criteria and behavioral signals.' },
      { label: 'D', value: 80, text: 'Lead qualification is tied to ICP fit, intent data, and regular calibration with sales.' },
      { label: 'E', value: 100, text: 'Lead prioritization is automated, continuously refined, and integrated with CRM and outbound sequences.' },
    ],
  },
  {
    id: 'q6',
    domain: 'pipeline',
    question: 'How visible and accountable is marketing\'s contribution to pipeline?',
    description: 'Assess how clearly your organization can see and measure marketing-sourced and influenced pipeline.',
    options: [
      { label: 'A', value: 20, text: 'Marketing\'s contribution to pipeline is not tracked or formally reported.' },
      { label: 'B', value: 40, text: 'MQL volume is reported, but the connection to pipeline and revenue remains unclear.' },
      { label: 'C', value: 60, text: 'Marketing-sourced and influenced pipeline is tracked and included in monthly reporting.' },
      { label: 'D', value: 80, text: 'Marketing pipeline targets are agreed with sales and reviewed on a weekly cadence.' },
      { label: 'E', value: 100, text: 'Marketing owns a defined pipeline number with attribution models used in revenue forecasting.' },
    ],
  },

  // ─── EXECUTION ───────────────────────────────────────────────────────────────
  {
    id: 'q7',
    domain: 'execution',
    question: 'How consistently does your team plan and execute marketing campaigns?',
    description: 'Consider how reliably your team moves from strategy to live campaign without losing quality or timeline.',
    options: [
      { label: 'A', value: 20, text: 'Campaign execution is ad hoc and depends heavily on individual contributors.' },
      { label: 'B', value: 40, text: 'Campaigns are planned but frequently delayed, descoped, or launched without review.' },
      { label: 'C', value: 60, text: 'A repeatable brief-to-launch process exists with defined owners and review steps.' },
      { label: 'D', value: 80, text: 'Campaign execution is tracked against a calendar with milestones, reviews, and accountability.' },
      { label: 'E', value: 100, text: 'Campaigns run as a production system with capacity planning, quality gates, and performance reviews.' },
    ],
  },
  {
    id: 'q8',
    domain: 'execution',
    question: 'How does your team maintain brand and message quality across all outputs?',
    description: 'Reflect on how well your team enforces standards as volume and complexity increase.',
    options: [
      { label: 'A', value: 20, text: 'Quality is entirely subjective and depends on individual judgment with no review process.' },
      { label: 'B', value: 40, text: 'Some review steps exist but standards are informal and inconsistently applied.' },
      { label: 'C', value: 60, text: 'A content brief and approval process governs major campaigns and key assets.' },
      { label: 'D', value: 80, text: 'Brand and messaging standards are documented and enforced consistently across channels.' },
      { label: 'E', value: 100, text: 'Quality is governed by a systematic framework with clear criteria tied to brand and performance standards.' },
    ],
  },
  {
    id: 'q9',
    domain: 'execution',
    question: 'How does your team manage priorities and capacity across the marketing workload?',
    description: 'Consider how clearly your team decides what to work on, in what order, and with what resources.',
    options: [
      { label: 'A', value: 20, text: 'Requests arrive from multiple directions; the team responds reactively with no prioritization system.' },
      { label: 'B', value: 40, text: 'Priorities are set informally and frequently overridden by stakeholder pressure.' },
      { label: 'C', value: 60, text: 'Priorities are reviewed monthly against goals, with a defined process for evaluating new requests.' },
      { label: 'D', value: 80, text: 'Work is tracked in a formal system with clear owners, visible capacity, and defined tradeoffs.' },
      { label: 'E', value: 100, text: 'Marketing operates a product-style planning model with roadmaps, sprint reviews, and structured intake.' },
    ],
  },

  // ─── ALIGNMENT ───────────────────────────────────────────────────────────────
  {
    id: 'q10',
    domain: 'alignment',
    question: 'How aligned are marketing and sales on pipeline definitions and shared targets?',
    description: 'Assess whether marketing and sales operate from a shared set of goals, metrics, and definitions.',
    options: [
      { label: 'A', value: 20, text: 'Marketing and sales operate independently with separate targets and little shared accountability.' },
      { label: 'B', value: 40, text: 'Alignment conversations happen occasionally, but definitions and targets remain inconsistent.' },
      { label: 'C', value: 60, text: 'Marketing and sales share a pipeline goal reviewed in regular joint meetings.' },
      { label: 'D', value: 80, text: 'Formal SLAs define lead quality standards and handoff expectations for both teams.' },
      { label: 'E', value: 100, text: 'Marketing and sales operate as a unified revenue team with shared metrics, rituals, and accountability.' },
    ],
  },
  {
    id: 'q11',
    domain: 'alignment',
    question: 'How does your team communicate marketing\'s value to leadership and the board?',
    description: 'Reflect on how credibly and consistently your team makes its contribution to the business visible.',
    options: [
      { label: 'A', value: 20, text: 'Marketing rarely reports metrics to leadership; contribution is assumed rather than demonstrated.' },
      { label: 'B', value: 40, text: 'Monthly reports exist but focus primarily on activity and output rather than business outcomes.' },
      { label: 'C', value: 60, text: 'Marketing presents pipeline and revenue metrics to leadership on a consistent cadence.' },
      { label: 'D', value: 80, text: 'A clear narrative connects marketing activity to revenue growth in every leadership review.' },
      { label: 'E', value: 100, text: 'Marketing operates a board-ready scorecard linking strategy, investment, and business outcomes.' },
    ],
  },
  {
    id: 'q12',
    domain: 'alignment',
    question: 'How early and deeply is marketing involved in product launches and growth initiatives?',
    description: 'Consider how much influence marketing has over go-to-market timing, positioning, and execution.',
    options: [
      { label: 'A', value: 20, text: 'Marketing is brought in after key launch decisions have already been made.' },
      { label: 'B', value: 40, text: 'Marketing is consulted on launches but rarely shapes strategy or timeline.' },
      { label: 'C', value: 60, text: 'Marketing is part of launch planning from early stages with a defined role and deliverables.' },
      { label: 'D', value: 80, text: 'Marketing co-owns launch planning and influences positioning, timing, and success criteria.' },
      { label: 'E', value: 100, text: 'Marketing leads go-to-market planning for major launches with documented playbooks and post-launch reviews.' },
    ],
  },

  // ─── SYSTEMS ─────────────────────────────────────────────────────────────────
  {
    id: 'q13',
    domain: 'systems',
    question: 'How well does your marketing tech stack support your current go-to-market motion?',
    description: 'Assess how fit-for-purpose your tools are for the team\'s actual operating needs and scale.',
    options: [
      { label: 'A', value: 20, text: 'Tools are disconnected and were adopted without a clear underlying strategy.' },
      { label: 'B', value: 40, text: 'Core tools are in place but not fully adopted or integrated with each other.' },
      { label: 'C', value: 60, text: 'Key systems are connected and adequately support the main marketing workflows.' },
      { label: 'D', value: 80, text: 'The stack is audited regularly and optimized for workflow, data needs, and scale.' },
      { label: 'E', value: 100, text: 'The stack is architected around a coherent data strategy and reviewed against business outcomes.' },
    ],
  },
  {
    id: 'q14',
    domain: 'systems',
    question: 'How does your team use data to make marketing decisions?',
    description: 'Reflect on how consistently data informs prioritization, investment, and strategic direction.',
    options: [
      { label: 'A', value: 20, text: 'Decisions are based largely on opinion or convention; data is rarely consulted.' },
      { label: 'B', value: 40, text: 'Data exists in dashboards and reports but is not consistently used to drive decisions.' },
      { label: 'C', value: 60, text: 'Key decisions are informed by regular performance reviews and defined KPI dashboards.' },
      { label: 'D', value: 80, text: 'Data is used proactively to identify opportunities, diagnose issues, and course-correct in real time.' },
      { label: 'E', value: 100, text: 'Marketing runs a closed-loop system where data continuously informs strategy, execution, and investment.' },
    ],
  },
  {
    id: 'q15',
    domain: 'systems',
    question: 'How completely does your team track, attribute, and report on marketing performance?',
    description: 'Consider how accurately your team measures the full impact of its work on pipeline and revenue.',
    options: [
      { label: 'A', value: 20, text: 'Performance tracking is limited to engagement metrics like clicks, opens, and impressions.' },
      { label: 'B', value: 40, text: 'Some pipeline metrics are tracked but attribution is inconsistent, incomplete, or disputed.' },
      { label: 'C', value: 60, text: 'Core marketing performance metrics are tracked and reviewed in a regular reporting cadence.' },
      { label: 'D', value: 80, text: 'Multi-touch attribution is in place and used to optimize spend allocation and channel mix.' },
      { label: 'E', value: 100, text: 'Marketing performance is fully attributed to revenue, integrated into forecasting, and reported at the board level.' },
    ],
  },
]
