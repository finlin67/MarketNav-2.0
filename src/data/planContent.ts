import type { PlanType } from '../types/diagnostic'

export interface PlanAction {
  text: string
  detail: string
  steps?: string[]
  output?: string
}

export interface PlanPhase {
  daysLabel: string
  title: string
  actions: PlanAction[]
}

export interface PlanContent {
  objective: string
  whyItMatters: string
  phases: [PlanPhase, PlanPhase, PlanPhase]
  kpis: string[]
}

export const PLAN_CONTENT: Record<PlanType, PlanContent> = {

  'strategy-focus-plan': {
    objective:
      'Establish a clear growth strategy and align the team around a focused set of priorities for the next 90 days.',
    whyItMatters:
      'Without a defined strategy, marketing resources are spread across too many priorities. Execution becomes reactive, leadership visibility is low, and results are inconsistent. A focused strategy is what allows everything else—pipeline, execution, alignment—to compound.',
    phases: [
      {
        daysLabel: 'Days 1–30',
        title: 'Diagnose and Align',
        actions: [
          {
            text: 'Audit current campaigns against business goals',
            detail: 'Map active marketing activities to pipeline impact. Identify what is driving outcomes and what is not.',
            steps: [
              'Pull a list of every active campaign and initiative',
              'Map each to a specific pipeline metric or business goal',
              'Flag campaigns with no measurable connection to outcomes',
            ],
            output: 'Campaign audit with a traffic-light rating per initiative',
          },
          {
            text: 'Define or sharpen your ICP',
            detail: 'Document firmographics, pain points, buying triggers, and disqualifiers in a single shared format.',
            steps: [
              'Pull firmographic data from your top 20 closed-won accounts',
              'Identify 3–4 consistent patterns in size, industry, role, and pain point',
              'Draft a 1-page ICP with inclusion criteria and explicit disqualifiers',
            ],
            output: 'Documented ICP definition shared with sales and marketing',
          },
          {
            text: 'Run a leadership alignment session',
            detail: 'Agree on 2–3 growth priorities for the quarter. Document what the team will not pursue.',
            steps: [
              'Book a 90-minute working session with marketing and sales leadership',
              'Present current priorities and ask each leader to vote on top three',
              'Document agreed priorities and a formal "not-list"',
            ],
            output: 'Signed-off priority list with not-list documented and distributed',
          },
          {
            text: 'Identify what to pause to create focus',
            detail: 'List all active initiatives. Surface which ones to stop or defer to free capacity for strategic priorities.',
            steps: [
              'List every active campaign and initiative in one place',
              'Score each on pipeline contribution and alignment to agreed priorities',
              'Recommend 2–3 to pause or defer and get leadership sign-off',
            ],
            output: 'Pause list with rationale, reviewed and approved by leadership',
          },
          {
            text: 'Draft a one-page strategy brief',
            detail: 'Capture the ICP, growth motion, key priorities, and success metrics in a shareable document.',
            steps: [
              'Use the ICP and agreed priorities as the primary inputs',
              'Write in plain language with no more than 5 bullets per section',
              'Share with the marketing team and collect one round of edits',
            ],
            output: 'Published one-page strategy brief accessible to the full team',
          },
        ],
      },
      {
        daysLabel: 'Days 31–60',
        title: 'Define the Operating Model',
        actions: [
          {
            text: 'Build a segment-specific campaign plan',
            detail: 'Map campaigns to ICP segments and define the expected pipeline contribution for each.',
            steps: [
              'Define 2–3 ICP sub-segments based on firmographic or behavioral criteria',
              'Map at least one campaign or motion to each segment',
              'Assign a pipeline contribution target to each segment',
            ],
            output: 'Segment campaign plan with pipeline targets per segment',
          },
          {
            text: 'Translate strategy into a 90-day marketing roadmap',
            detail: 'Create a timeline of major activities with clear owners and milestones.',
            steps: [
              'Break the strategy brief into discrete campaigns, programs, and milestones',
              'Assign dates and owners to every milestone',
              'Load into a shared planning tool or calendar',
            ],
            output: '90-day marketing roadmap with owners and milestone dates',
          },
          {
            text: 'Align your messaging framework to the ICP',
            detail: 'Update positioning and key messages to reflect the defined growth motion and buyer priorities.',
            steps: [
              'Audit homepage, ads, and outbound copy against the ICP document',
              'Identify the top 3 messaging gaps or misalignments',
              'Update core copy for the primary ICP segment',
            ],
            output: 'Updated messaging framework covering value proposition, pain points, and differentiators',
          },
          {
            text: 'Brief the sales team on updated positioning',
            detail: 'Run a 30-minute enablement session to share the updated ICP, messaging, and campaign priorities.',
            steps: [
              'Prepare a 20-minute overview covering the new ICP and updated messaging',
              'Include example language for prospecting, demos, and objection handling',
              'Run the session and document all questions and objections raised',
            ],
            output: 'Sales team briefed; questions and objections documented for follow-up',
          },
        ],
      },
      {
        daysLabel: 'Days 61–90',
        title: 'Operate and Review',
        actions: [
          {
            text: 'Run the first full campaign cycle against the strategy',
            detail: 'Execute one campaign end-to-end using the defined ICP, messaging framework, and pipeline goal.',
            steps: [
              'Select the highest-priority ICP segment for the first campaign',
              'Execute using the brief template, messaging framework, and agreed pipeline goal',
              'Track pipeline contribution in real time throughout the run',
            ],
            output: 'First strategy-aligned campaign completed with pipeline data captured',
          },
          {
            text: 'Review performance against leading indicators',
            detail: 'Hold a weekly 30-minute review comparing actual pipeline and activity against plan targets.',
            steps: [
              'Pull weekly data on pipeline created, MQL volume, and conversion rates',
              'Compare each metric to the target set in the 90-day roadmap',
              'Flag any metric more than 20% below target for immediate action',
            ],
            output: 'Weekly performance snapshot with variance analysis',
          },
          {
            text: 'Collect and act on sales feedback',
            detail: 'Gather structured input from sales on lead quality and ICP fit. Update scoring and targeting based on findings.',
            steps: [
              'Survey AEs and SDRs on lead quality and ICP fit after 4 weeks of running the plan',
              'Summarize patterns and identify 2–3 actionable adjustments',
              'Update targeting or scoring criteria based on the input',
            ],
            output: 'Sales feedback summary with documented changes applied to targeting',
          },
          {
            text: 'Prepare a strategic review for leadership',
            detail: 'Document what was accomplished, what the data shows, and what the next 90-day priority should be.',
            steps: [
              'Compile KPI performance, campaign results, and pipeline contribution data',
              'Summarize what worked, what needs adjustment, and key learnings',
              'Propose the top 1–2 priorities for the next 90-day cycle',
            ],
            output: 'Leadership review deck with 90-day summary and next-cycle recommendation',
          },
        ],
      },
    ],
    kpis: [
      'ICP fit rate — % of new pipeline that meets documented ICP criteria',
      'Pipeline coverage ratio — marketing-sourced pipeline vs. quarterly target',
      'Campaign-to-opportunity conversion rate',
      'Leadership alignment score — team confidence in strategic priorities (survey)',
    ],
  },

  'pipeline-acceleration-plan': {
    objective:
      'Tighten the path from marketing activity to qualified pipeline and eliminate the conversion friction limiting momentum.',
    whyItMatters:
      'Pipeline drag means marketing is generating activity that does not reliably convert into sales opportunities. Each improvement in conversion compounds: a 10% lift in MQL-to-SQL rate can have a larger revenue impact than doubling top-of-funnel volume. Fixing conversion is the highest-leverage pipeline investment.',
    phases: [
      {
        daysLabel: 'Days 1–30',
        title: 'Audit and Diagnose',
        actions: [
          {
            text: 'Map the full funnel with current conversion rates',
            detail: 'Document MQL → SAL → SQL → Opportunity → Closed Won rates. Identify the two largest drop-offs.',
            steps: [
              'Pull funnel volume data for the last 90 days from CRM and marketing automation',
              'Calculate conversion rate at each stage transition',
              'Rank stages by absolute drop-off volume and identify the top two',
            ],
            output: 'Full funnel conversion map with the two largest drop-off stages highlighted',
          },
          {
            text: 'Review the lead scoring model against closed-won data',
            detail: 'Compare what currently scores highly with the profile of actual closed deals. Surface mismatches.',
            steps: [
              'Export the last 50 closed-won deals and their lead scores at the time of conversion',
              'Compare the scoring criteria against the actual firmographic and behavioral profile',
              'Identify 2–3 scoring attributes that are over- or under-weighted',
            ],
            output: 'Lead scoring audit with specific mismatch findings and recommended changes',
          },
          {
            text: 'Audit top-of-funnel volume by source',
            detail: 'Break down inbound volume by channel and compare quality outcomes. Identify which sources over- or under-deliver.',
            steps: [
              'Pull MQL volume and SQL conversion rate by channel for the last quarter',
              'Calculate cost per qualified opportunity by channel where data is available',
              'Rank channels by quality-adjusted output, not just volume',
            ],
            output: 'Channel quality audit with cost per opportunity and conversion rate by source',
          },
          {
            text: 'Align with sales on the definition of a sales-ready lead',
            detail: 'Run a structured conversation with AEs and SDRs to agree on exactly what makes a lead worth pursuing.',
            steps: [
              'Book a 60-minute structured session with 2–3 AEs and 1–2 SDRs',
              'Present the current MQL definition and ask for their friction points',
              'Document a revised definition with specific inclusion and rejection criteria',
            ],
            output: 'Written and agreed definition of a sales-ready lead, signed off by both teams',
          },
        ],
      },
      {
        daysLabel: 'Days 31–60',
        title: 'Optimize Handoffs and Routing',
        actions: [
          {
            text: 'Revise lead scoring criteria',
            detail: 'Update the scoring model based on the audit. Weight firmographic fit and behavioral intent signals more heavily.',
            steps: [
              'Apply audit findings to adjust the weighting on firmographic and behavioral signals',
              'Set a revised threshold for MQL promotion',
              'Run a backtest against last quarter\'s data to validate the new model',
            ],
            output: 'Updated scoring model deployed with documented changes and backtest results',
          },
          {
            text: 'Build or refine lead routing rules',
            detail: 'Ensure high-fit leads reach the right rep within a defined SLA window. Reduce manual routing decisions.',
            steps: [
              'Map current routing logic and identify gaps where leads fall through',
              'Define routing rules by ICP segment, territory, or product line',
              'Automate routing and set an SLA alert for leads not actioned within the window',
            ],
            output: 'Lead routing rules updated and automated, with SLA monitoring active',
          },
          {
            text: 'Create a marketing-to-sales SLA',
            detail: 'Document agreed response time, follow-up cadence, and lead disposition expectations for both teams.',
            steps: [
              'Draft response time, follow-up cadence, and lead disposition criteria',
              'Review with sales leadership and agree on specific numbers',
              'Publish the SLA to both teams and add it to the onboarding checklist',
            ],
            output: 'Signed marketing-to-sales SLA documented and published to both teams',
          },
          {
            text: 'Improve nurture content at key drop-off stages',
            detail: 'Identify the stage with the highest fall-off. Build or update content to move buyers through that friction point.',
            steps: [
              'Select the top drop-off stage identified in the funnel audit',
              'Map the buyer questions and objections at that stage',
              'Build or update 2–3 content assets to directly address those objections',
            ],
            output: 'Updated nurture content live at the highest-friction funnel stage',
          },
          {
            text: 'Test the primary conversion point',
            detail: 'Run a focused A/B test on the highest-traffic conversion point—landing page, offer, or call to action.',
            steps: [
              'Select the single highest-traffic conversion point in the funnel',
              'Define a specific hypothesis and one variable to test',
              'Run the test for at least 2 weeks with a defined success metric',
            ],
            output: 'A/B test running with documented hypothesis and success criteria',
          },
        ],
      },
      {
        daysLabel: 'Days 61–90',
        title: 'Scale What Works',
        actions: [
          {
            text: 'Shift spend toward highest-converting sources',
            detail: 'Reallocate budget based on cost-per-qualified-opportunity by channel. Cut underperformers.',
            steps: [
              'Pull 60-day cost per qualified opportunity by channel',
              'Identify the bottom two channels by quality-adjusted performance',
              'Reallocate at least 20% of their budget to top-performing channels',
            ],
            output: 'Budget reallocation executed with before-and-after channel spend documented',
          },
          {
            text: 'Implement a structured sales feedback loop',
            detail: 'Create a weekly or bi-weekly channel for sales to flag lead quality issues and surface pattern insights.',
            steps: [
              'Set up a simple structured form or Slack channel for sales to flag lead quality issues',
              'Assign a marketing owner to review and respond to feedback weekly',
              'Track patterns across feedback submissions and surface the top 3 themes monthly',
            ],
            output: 'Sales feedback loop live with defined review cadence and marketing owner assigned',
          },
          {
            text: 'Review and update the scoring model',
            detail: 'Apply 60 days of new data to refine scoring thresholds and ICP criteria.',
            steps: [
              'Pull conversion data under the updated scoring model for the last 60 days',
              'Identify any remaining scoring mismatches against closed-won profiles',
              'Apply refinements to thresholds and document changes made',
            ],
            output: 'Scoring model v2 deployed with 60-day performance review documented',
          },
          {
            text: 'Report on pipeline coverage improvement',
            detail: 'Present before-and-after conversion metrics to leadership. Quantify the impact of changes made.',
            steps: [
              'Compile before-and-after conversion rates at each funnel stage',
              'Calculate the incremental pipeline generated by the improvements',
              'Present findings in a structured 30-minute leadership session',
            ],
            output: 'Leadership report showing pipeline improvement with before-and-after metrics',
          },
        ],
      },
    ],
    kpis: [
      'MQL-to-SQL conversion rate',
      'Lead response time — average hours to first sales contact',
      'Marketing-sourced pipeline as % of total pipeline',
      'Cost per qualified opportunity by channel',
    ],
  },

  'execution-rhythm-plan': {
    objective:
      'Build a repeatable campaign operating rhythm with clear ownership, consistent quality, and predictable output.',
    whyItMatters:
      'Inconsistent execution means the team\'s effort does not compound. When every campaign starts from scratch, quality varies, timelines slip, and capacity is chronically underestimated. A reliable operating rhythm is what turns individual effort into a system that scales.',
    phases: [
      {
        daysLabel: 'Days 1–30',
        title: 'Build the Foundation',
        actions: [
          {
            text: 'Document a standard campaign brief template',
            detail: 'Define the minimum inputs required before any campaign begins: goal, audience, message, channel, timeline, owner.',
            steps: [
              'Interview 2–3 campaign owners to identify what information they need before starting',
              'Draft a template covering goal, audience, message, channel, timeline, budget, and owner',
              'Pilot the template on one active campaign and refine based on feedback',
            ],
            output: 'Campaign brief template finalized and adopted as the required starting point',
          },
          {
            text: 'Define roles and ownership for each stage of execution',
            detail: 'Create a RACI for campaign stages: strategy, brief, creation, review, launch, reporting.',
            steps: [
              'List all stages in the campaign lifecycle from brief to post-launch',
              'Assign Responsible, Accountable, Consulted, and Informed roles for each stage',
              'Review with the team and resolve any ownership ambiguities',
            ],
            output: 'RACI matrix for campaign execution published and agreed by the team',
          },
          {
            text: 'Create a marketing calendar',
            detail: 'Consolidate all active and planned campaigns into a single shared calendar with owners and launch dates.',
            steps: [
              'Collect all active and planned campaigns from each team member',
              'Load into a shared tool with campaign name, owner, channel, and launch date',
              'Establish a process for adding new campaigns before work begins',
            ],
            output: 'Shared marketing calendar live with all active and planned campaigns visible',
          },
          {
            text: 'Identify the top 3 recurring bottlenecks',
            detail: 'Interview the team to surface where campaigns consistently stall. Prioritize the most damaging friction point.',
            steps: [
              'Run a 30-minute retrospective with the team on the last 3 campaigns',
              'Ask where things stalled and what caused delays or rework',
              'Rank the 3 most common blockers by frequency and impact',
            ],
            output: 'Bottleneck list with the top friction point and a proposed fix',
          },
          {
            text: 'Establish a weekly team standup format',
            detail: 'Define a 30-minute standing agenda: what launched, what\'s in flight, what\'s blocked, and what\'s next.',
            steps: [
              'Define a fixed 30-minute agenda covering launched, in-flight, blocked, and upcoming',
              'Schedule a recurring time slot and confirm attendance from all campaign owners',
              'Run the first standup and collect feedback after week two',
            ],
            output: 'Weekly standup running with documented agenda and confirmed attendance',
          },
        ],
      },
      {
        daysLabel: 'Days 31–60',
        title: 'Standardize and Streamline',
        actions: [
          {
            text: 'Run the first campaign through the new process',
            detail: 'Use the brief template, assign owners, and track it through the full launch process. Document friction points.',
            steps: [
              'Select an upcoming campaign and require use of the brief template from the start',
              'Assign owners using the RACI and track progress against the marketing calendar',
              'Hold a 30-minute debrief after launch to capture what worked and what to fix',
            ],
            output: 'First campaign completed through the new process with debrief findings documented',
          },
          {
            text: 'Implement a content review and approval workflow',
            detail: 'Define review stages, approvers, turnaround expectations, and what constitutes a revision vs. an approval.',
            steps: [
              'Map the current review process and identify where content gets stuck',
              'Define review stages (copy, design, legal if needed) with named approvers and turnaround SLAs',
              'Pilot on the next major asset and measure cycle time',
            ],
            output: 'Content review workflow documented and adopted, with turnaround SLAs agreed',
          },
          {
            text: 'Build a reusable asset library',
            detail: 'Catalog approved copy, visuals, and templates. Reduce recreation of work that already exists.',
            steps: [
              'Audit the last 6 months of campaign assets and identify what is being recreated repeatedly',
              'Organize approved assets into a shared folder with clear naming conventions',
              'Add a step to the brief process requiring a check of the library before creating new assets',
            ],
            output: 'Asset library live with organized approved content accessible to the full team',
          },
          {
            text: 'Set capacity expectations',
            detail: 'Estimate team capacity in hours per sprint or month. Map active campaigns to available capacity.',
            steps: [
              'Ask each team member to estimate their available campaign hours per week',
              'Tally current campaign commitments and compare to available capacity',
              'Surface any campaigns that are under-resourced or at risk of delay',
            ],
            output: 'Capacity map showing available hours vs. campaign commitments by person',
          },
          {
            text: 'Create a post-launch campaign retrospective format',
            detail: 'Run a 30-minute review after each major campaign: what worked, what didn\'t, what to replicate.',
            steps: [
              'Define a 4-question format: what worked, what didn\'t, what we\'d repeat, what we\'d change',
              'Assign a facilitator and schedule the retro within 5 days of campaign completion',
              'Store findings in a shared document accessible to the full team',
            ],
            output: 'Retrospective format documented and run for the first time after campaign launch',
          },
        ],
      },
      {
        daysLabel: 'Days 61–90',
        title: 'Optimize and Codify',
        actions: [
          {
            text: 'Run a quarterly planning session',
            detail: 'Hold a structured session to prioritize the next quarter\'s campaigns against strategic goals and capacity.',
            steps: [
              'Book a 2-hour session 2 weeks before end of quarter with all campaign owners',
              'Review available capacity, strategic priorities, and last quarter\'s results',
              'Produce a prioritized campaign list for the next quarter with owners assigned',
            ],
            output: 'Next quarter\'s campaign plan prioritized, resourced, and added to the calendar',
          },
          {
            text: 'Review campaign output against quality standards',
            detail: 'Audit a sample of recent campaigns for brand, message, and conversion quality. Identify patterns.',
            steps: [
              'Select 3–5 campaigns launched in the last 60 days',
              'Score each on brand consistency, message clarity, and conversion performance',
              'Identify 2–3 recurring quality issues and add them to the brief checklist',
            ],
            output: 'Quality audit findings with specific checklist additions to prevent recurrence',
          },
          {
            text: 'Identify high-frequency work to batch or templatize',
            detail: 'Find the 3 most commonly repeated campaign types. Build reusable templates for each.',
            steps: [
              'Review the last 6 months and identify campaign types run more than twice',
              'Build a brief template, asset template, and launch checklist for each',
              'Add templates to the asset library and make them the default starting point',
            ],
            output: 'Three reusable campaign templates built and added to the asset library',
          },
          {
            text: 'Codify the execution playbook',
            detail: 'Document the full brief-to-launch process in a format usable for onboarding and team scaling.',
            steps: [
              'Write out each step from brief submission to post-launch reporting in plain language',
              'Include links to templates, RACI, calendar, and asset library',
              'Have one team member use only the playbook to run a campaign and refine based on feedback',
            ],
            output: 'Campaign execution playbook published and validated against a live campaign',
          },
        ],
      },
    ],
    kpis: [
      'Campaign launch time — average days from brief approval to campaign live',
      'On-time rate — % of campaigns launched on planned date',
      'Rework rate — % of assets requiring significant revision after initial review',
      'Campaign output volume per quarter vs. prior period',
    ],
  },

  'revenue-alignment-plan': {
    objective:
      'Build a shared revenue operating rhythm across marketing, sales, and leadership with aligned definitions, targets, and accountability.',
    whyItMatters:
      'When marketing and sales operate from different definitions and targets, revenue slows regardless of individual team quality. Alignment is not a soft goal—it is the structural lever that turns marketing output into predictable pipeline and makes both teams more credible to leadership.',
    phases: [
      {
        daysLabel: 'Days 1–30',
        title: 'Establish a Shared Foundation',
        actions: [
          {
            text: 'Align on lifecycle stage definitions',
            detail: 'Agree with sales on the exact criteria for MQL, SAL, SQL, and Opportunity. Document and publish to both teams.',
            steps: [
              'Run a 60-minute working session with marketing and sales operations',
              'Review current definitions and surface disagreements or ambiguities',
              'Document agreed definitions with specific entry criteria for each stage',
            ],
            output: 'Written lifecycle stage definitions agreed by both teams and published in CRM',
          },
          {
            text: 'Agree on the attribution model',
            detail: 'Define what counts as marketing-influenced and marketing-sourced pipeline. Resolve any existing disputes.',
            steps: [
              'Map the current attribution setup and identify where the definition differs between teams',
              'Agree on a working definition of marketing-sourced vs. marketing-influenced pipeline',
              'Document the agreed model and apply it retroactively to the last quarter to establish a baseline',
            ],
            output: 'Attribution model documented and agreed, with a Q-prior baseline calculated',
          },
          {
            text: 'Map the current handoff process',
            detail: 'Document step-by-step how a lead moves from marketing to sales. Identify where friction or fall-off occurs.',
            steps: [
              'Walk through the handoff process step-by-step with an SDR and a marketing ops owner',
              'Document each handoff touchpoint and the expected action at each step',
              'Identify the 2 points where leads most often fall through or stall',
            ],
            output: 'Handoff process map with friction points identified and prioritized',
          },
          {
            text: 'Schedule a recurring joint pipeline review',
            detail: 'Establish a bi-weekly 30-minute meeting between marketing and sales leadership to review pipeline together.',
            steps: [
              'Propose the meeting to sales leadership and agree on a bi-weekly cadence',
              'Define a standard agenda: pipeline by source, quality trends, shared forecast update',
              'Book the first three sessions and assign a facilitator',
            ],
            output: 'Joint pipeline review scheduled and confirmed with both marketing and sales leadership',
          },
          {
            text: 'Document the current marketing-to-sales SLA',
            detail: 'Capture agreed response times, follow-up expectations, and lead rejection criteria in writing.',
            steps: [
              'Interview sales leadership on expected lead response time and follow-up cadence',
              'Define the criteria for a legitimate lead rejection vs. a lead that must be worked',
              'Publish the SLA and add it to the onboarding materials for both teams',
            ],
            output: 'Marketing-to-sales SLA documented, agreed, and published to both teams',
          },
        ],
      },
      {
        daysLabel: 'Days 31–60',
        title: 'Build the Operating Rhythm',
        actions: [
          {
            text: 'Launch the first joint pipeline review',
            detail: 'Run the bi-weekly meeting with a standard agenda: pipeline by source, quality feedback, shared forecast.',
            steps: [
              'Prepare the first session with pipeline data pulled from the agreed source of truth',
              'Cover pipeline by source, lead quality trends, and any SLA compliance issues',
              'Assign action items from the meeting and confirm before the next session',
            ],
            output: 'First joint pipeline review completed with action items documented',
          },
          {
            text: 'Publish a shared pipeline dashboard',
            detail: 'Create a single view of marketing-sourced and influenced pipeline accessible to both marketing and sales leadership.',
            steps: [
              'Define the 5–7 metrics both teams need in a single view',
              'Build the dashboard in the agreed reporting tool with data from the authoritative source',
              'Share access with both teams and walk through the view in the next pipeline review',
            ],
            output: 'Shared pipeline dashboard live and accessible to both marketing and sales leadership',
          },
          {
            text: 'Implement a lead quality feedback loop',
            detail: 'Define a structured process for sales to communicate lead quality issues back to marketing weekly.',
            steps: [
              'Set up a structured form or Slack channel for SDRs and AEs to flag quality issues',
              'Assign a marketing ops owner to triage and respond to feedback weekly',
              'Surface patterns from feedback in the bi-weekly pipeline review',
            ],
            output: 'Lead quality feedback loop active with weekly triage and response process',
          },
          {
            text: 'Set shared pipeline targets by segment',
            detail: 'Agree on marketing pipeline contribution goals broken down by ICP segment or product line.',
            steps: [
              'Pull historical pipeline contribution by ICP segment or product line for the last two quarters',
              'Agree on contribution targets for the current quarter with sales leadership',
              'Add segment targets to the shared pipeline dashboard for weekly tracking',
            ],
            output: 'Shared pipeline targets by segment agreed and tracked in the dashboard',
          },
        ],
      },
      {
        daysLabel: 'Days 61–90',
        title: 'Institutionalize Alignment',
        actions: [
          {
            text: 'Conduct a 60-day retrospective',
            detail: 'Review the quality of handoffs, pipeline performance by source, and feedback loop effectiveness.',
            steps: [
              'Pull pipeline conversion data for the last 60 days and compare to the agreed targets',
              'Review feedback loop submissions and identify the top 3 recurring quality issues',
              'Document what improved, what remains broken, and recommended adjustments',
            ],
            output: '60-day alignment retrospective with performance summary and recommended changes',
          },
          {
            text: 'Present a joint marketing-sales performance report',
            detail: 'Deliver a shared briefing to leadership that shows pipeline contribution, conversion rates, and quality trends.',
            steps: [
              'Compile pipeline contribution, MQL-to-SQL rate, and lead quality trend data',
              'Frame the report as a joint marketing-sales output, not a marketing-only update',
              'Deliver to leadership in a 20-minute session and invite questions',
            ],
            output: 'Joint performance report delivered to leadership with pipeline contribution metrics',
          },
          {
            text: 'Update the SLA based on learnings',
            detail: 'Revise lead qualification criteria and handoff expectations based on the first two months of data.',
            steps: [
              'Review the SLA against the feedback loop data and pipeline review findings',
              'Identify 1–2 criteria to tighten or relax based on quality outcomes',
              'Republish the updated SLA and communicate changes to both teams',
            ],
            output: 'Revised SLA published with documented changes and rationale',
          },
          {
            text: 'Build a board-ready revenue narrative',
            detail: 'Connect marketing investment to pipeline and revenue outcomes in a format suitable for executive review.',
            steps: [
              'Pull marketing spend, pipeline sourced, pipeline influenced, and closed-won data',
              'Calculate a marketing efficiency ratio and highlight the top-performing channel or program',
              'Draft a 3–5 slide narrative connecting investment to outcomes',
            ],
            output: 'Board-ready revenue narrative connecting marketing investment to pipeline and revenue',
          },
        ],
      },
    ],
    kpis: [
      'MQL-to-SQL handoff acceptance rate',
      'Marketing-influenced pipeline as % of total forecast',
      'Joint pipeline review cadence — bi-weekly sessions held vs. planned',
      'Lead response time SLA compliance rate',
    ],
  },

  'systems-clarity-plan': {
    objective:
      'Simplify the marketing systems layer and rebuild trust in reporting, attribution, and data handoffs.',
    whyItMatters:
      'When teams cannot trust the data, every strategic decision defaults to intuition and every attribution conversation becomes a conflict. Systems friction drains time, undermines credibility, and hides the true performance of marketing. Fixing the foundation restores clarity at every level.',
    phases: [
      {
        daysLabel: 'Days 1–30',
        title: 'Audit and Simplify',
        actions: [
          {
            text: 'Inventory all active marketing tools and integrations',
            detail: 'Document every tool in use, its primary function, who owns it, and whether it is actively maintained.',
            steps: [
              'Ask each team member to list every tool they use in their regular workflow',
              'Add contract status, primary function, integration dependencies, and named owner to each',
              'Flag any tool with no active owner or no clear use case',
            ],
            output: 'Complete marketing tech stack inventory with owner, function, and maintenance status',
          },
          {
            text: 'Identify underused, duplicated, or conflicting tools',
            detail: 'Flag tools with low adoption, overlapping functionality, or data flows that create reporting inconsistencies.',
            steps: [
              'Check usage data or last login dates for each tool in the inventory',
              'Identify tools that serve the same function as another tool already in use',
              'Flag tools whose data outputs conflict with or cannot be reconciled against each other',
            ],
            output: 'Shortlist of tools to consolidate, deprecate, or replace with recommended actions',
          },
          {
            text: 'Map data flows from campaign activity to CRM',
            detail: 'Trace how a lead\'s source, behavior, and handoff data travels through your systems. Identify where data is lost.',
            steps: [
              'Follow a test lead from first touch through to CRM entry step-by-step',
              'Document every system the data touches and what fields are passed at each step',
              'Flag any point where data is dropped, overwritten, or not tracked',
            ],
            output: 'Data flow map from campaign source to CRM with identified gaps and breaks',
          },
          {
            text: 'Agree on a single source of truth for pipeline reporting',
            detail: 'Align marketing and sales on which system is authoritative for pipeline data. Resolve competing reports.',
            steps: [
              'Identify which system currently holds the most complete and trusted pipeline data',
              'Run a joint session with marketing and sales ops to compare reports and resolve discrepancies',
              'Agree on the authoritative system and retire competing reports',
            ],
            output: 'Single source of truth agreed, documented, and communicated to both teams',
          },
          {
            text: 'Document the current attribution model and its gaps',
            detail: 'Capture how credit is currently assigned to campaigns. Identify where attribution is missing or disputed.',
            steps: [
              'Pull the current attribution setup from the marketing automation and CRM',
              'Identify what percentage of pipeline has no attribution data',
              'Document the top 3 attribution gaps or disputes and their root cause',
            ],
            output: 'Attribution model documentation with identified gaps and coverage percentage',
          },
        ],
      },
      {
        daysLabel: 'Days 31–60',
        title: 'Fix Core Infrastructure',
        actions: [
          {
            text: 'Consolidate or remove redundant tools',
            detail: 'Execute on the simplification plan. Migrate data where needed and document any deprecation decisions.',
            steps: [
              'Prioritize the top 2–3 consolidations by impact and migration complexity',
              'Run a data migration or export before deprecating any tool',
              'Document the deprecation decision, timeline, and affected stakeholders',
            ],
            output: 'Redundant tools removed or consolidated with migration and deprecation documented',
          },
          {
            text: 'Repair the highest-priority data flow breaks',
            detail: 'Fix UTM tagging, lead source tracking, and CRM sync issues identified in the audit. Start with the most impactful.',
            steps: [
              'Rank the data flow breaks from the audit by volume of affected records',
              'Assign a technical owner to fix the top two breaks within two weeks',
              'Validate each fix by running a test lead through the repaired flow',
            ],
            output: 'Top two data flow breaks repaired and validated end-to-end',
          },
          {
            text: 'Implement UTM tagging standards across all channels',
            detail: 'Create a governance guide and a standard naming convention. Audit and update all active campaigns.',
            steps: [
              'Define a standard UTM structure covering source, medium, campaign, content, and term',
              'Build a UTM builder spreadsheet or tool and distribute to the team',
              'Audit all active campaigns and update non-compliant UTMs within the sprint',
            ],
            output: 'UTM governance guide published and all active campaigns updated to the standard',
          },
          {
            text: 'Create a shared marketing performance dashboard',
            detail: 'Build a weekly view covering pipeline by source, channel performance, and leading indicators for the marketing team.',
            steps: [
              'Define the 6–8 metrics the team needs to see weekly to manage performance',
              'Build the dashboard in the agreed reporting tool pulling from the single source of truth',
              'Present the dashboard to the team and collect one round of feedback',
            ],
            output: 'Marketing performance dashboard live with weekly data refreshed automatically',
          },
          {
            text: 'Define a minimal-viable attribution model',
            detail: 'Agree on the simplest attribution approach that both marketing and sales will trust and use for decisions.',
            steps: [
              'Evaluate first-touch, last-touch, and linear attribution models against your data coverage',
              'Choose the model that best matches the data you have and the decisions you need to make',
              'Document the model, apply it in the reporting tool, and communicate it to both teams',
            ],
            output: 'Attribution model selected, implemented in reporting, and agreed by both teams',
          },
        ],
      },
      {
        daysLabel: 'Days 61–90',
        title: 'Build Confidence and Governance',
        actions: [
          {
            text: 'Run an attribution audit against closed-won revenue',
            detail: 'Validate the attribution model against the past 90 days of closed deals. Surface gaps and calibrate.',
            steps: [
              'Pull all closed-won deals from the last 90 days and check attribution coverage',
              'Identify deals with no attributed source and investigate each manually',
              'Calculate the new attribution coverage rate and compare to baseline',
            ],
            output: 'Attribution audit results with coverage rate improvement vs. pre-fix baseline',
          },
          {
            text: 'Present updated reporting to sales and leadership',
            detail: 'Share the new dashboard in a structured session. Frame it as a credibility rebuild and invite questions.',
            steps: [
              'Prepare a 20-minute walkthrough of the new dashboard and attribution model',
              'Frame the session as a data quality improvement, not a marketing win',
              'Collect questions and document any remaining data gaps for the next sprint',
            ],
            output: 'Reporting presented to sales and leadership with questions documented and addressed',
          },
          {
            text: 'Document the tech stack decision framework',
            detail: 'Create criteria for evaluating future tool additions: purpose, integration requirements, ownership, and data impact.',
            steps: [
              'Define 5–6 evaluation criteria for adding a new tool to the stack',
              'Include integration requirements, data impact, ownership, and cost thresholds',
              'Publish the framework and add it to the onboarding documentation',
            ],
            output: 'Tech stack decision framework published and added to team onboarding materials',
          },
          {
            text: 'Establish a quarterly stack review process',
            detail: 'Schedule a standing quarterly review to assess tool usage, cost, integration health, and any changes needed.',
            steps: [
              'Book a recurring 60-minute session each quarter with marketing and marketing ops',
              'Define a standard review agenda: usage, cost, integration health, and deprecation candidates',
              'Run the first review using the tech stack inventory as the starting point',
            ],
            output: 'Quarterly stack review scheduled and first session completed',
          },
        ],
      },
    ],
    kpis: [
      'Data completeness rate — % of leads with full source tracking',
      'Attribution coverage — % of closed-won pipeline with confirmed source attribution',
      'Tool utilization rate — % of active tools with >50% consistent team adoption',
      'Reporting alignment score — marketing and sales agree on the same pipeline number',
    ],
  },
}
