export type TechWritingSample = {
  title: string;
  client: string;
  domain: string;
  format: string;
  tools: string[];
  summary: string;
  impact: string;
  url: string;
};

export const techWritingSamples: TechWritingSample[] = [
  {
    title: 'Accounting Code API Reference',
    client: 'Zuora',
    domain: 'SaaS · Billing & Payments',
    format: 'API Reference',
    tools: ['Swagger/OpenAPI', 'HTML', 'REST'],
    summary:
      'Authored the public REST reference for the Accounting Codes API used by finance teams integrating subscription billing into their ledgers.',
    impact: 'Onboarded developers integrating Zuora billing without a single support escalation on the endpoint.',
    url: 'https://developer.zuora.com/api-references/api/tag/Accounting-Codes/',
  },
  {
    title: 'Brocade Fault Management Guide',
    client: 'Broadcom',
    domain: 'Networking · SAN',
    format: 'Online Help',
    tools: ['DITA', 'Oxygen XML', 'Topic-based authoring'],
    summary:
      'Documented fault detection, isolation, and remediation workflows for SANnav Management Portal across the 2.2.x release train.',
    impact: 'Reduced misconfiguration escalations for NOC teams managing fibre-channel fabrics.',
    url: 'https://techdocs.broadcom.com/us/en/fibre-channel-networking/sannav/management-portal/2-2-x/v26249831.html',
  },
  {
    title: 'DITA Structured Authoring — Practitioner Deck',
    client: 'Internal Enablement',
    domain: 'Content Ops',
    format: 'Training / Deck',
    tools: ['DITA', 'Oxygen XML', 'CMS'],
    summary:
      'A teaching deck that takes writers from unstructured Word to topic-based DITA authoring, with reusable maps and conref patterns.',
    impact: 'Standardized structured authoring across a distributed writing team.',
    url: 'https://docs.google.com/presentation/d/e/2PACX-1vQhnoeUS_90gMQnEF2mD11GdxzHDYBugdmb87SHnER8CyCiaCrCh1wjSDuDuVYHNMpLrJ-otEUOkBe2/pub?start=false&loop=false&delayms=3000',
  },
  {
    title: 'Progressive Web Apps — Concept Doc',
    client: 'Web Platform',
    domain: 'Software · Web',
    format: 'Concept Guide',
    tools: ['Google Docs', 'Diagrams'],
    summary:
      'A concept piece explaining PWA architecture, service workers, and offline-first design for product teams evaluating the platform.',
    impact: 'Gave non-engineering stakeholders a shared mental model for a cross-functional PWA initiative.',
    url: 'https://docs.google.com/document/d/e/2PACX-1vRUWkKJD_8XdimlN3r6AoZgKWIaqPOJNKh0bxnJ5lixwlOSYJCxLnTJfAg5T2BnvkmEayGorMWANUds/pub',
  },
  {
    title: 'Switch Hardware Installation Guide',
    client: 'Broadcom',
    domain: 'Networking · Hardware',
    format: 'Hardware Guide (PDF)',
    tools: ['DITA', 'Oxygen XML', 'PDF'],
    summary:
      'End-to-end installation, cabling, and safety procedures for the G620 fibre-channel switch, written for field engineers.',
    impact: 'Shipped a field-ready PDF that cut first-time-install errors for deployment teams.',
    url: 'https://techdocs.broadcom.com/content/dam/broadcom/techdocs/us/en/pdf/fc-networking/hardware-switches/g620-hig.pdf',
  },
  {
    title: 'Virtual Machine — Operations Runbook',
    client: 'Cloud Platform',
    domain: 'Software · Cloud',
    format: 'Runbook',
    tools: ['Google Docs', 'Screenshots'],
    summary:
      'Operational runbook covering provisioning, snapshot management, and recovery for VM workloads.',
    impact: 'Gave ops teams a single repeatable path for routine VM lifecycle tasks.',
    url: 'https://docs.google.com/document/d/e/2PACX-1vRvCRh58JPdpbGtpHJJyDX2dOCRpTpR-Cm5ToHquLMJa9D_UheLUMM_rKdBk4RgGQ/pub',
  },
  {
    title: 'Workflows API Reference',
    client: 'Zuora',
    domain: 'SaaS · Billing Automation',
    format: 'API Reference',
    tools: ['Swagger/OpenAPI', 'REST'],
    summary:
      'Documented the Workflows API that lets customers automate billing and payment orchestration end to end.',
    impact: 'Enabled self-service automation for finance ops teams building custom billing flows.',
    url: 'https://developer.zuora.com/api-references/api/tag/Workflows/',
  },
  {
    title: 'Zuora Payments Standalone — Configuration Guide',
    client: 'Zuora',
    domain: 'SaaS · Payments',
    format: 'Configuration Guide',
    tools: ['HTML', 'Knowledge Center'],
    summary:
      'Step-by-step configuration and install documentation for Zuora Payments deployed standalone, outside the full billing suite.',
    impact: 'Unblocked payments-only customers who needed install guidance without the full platform docs.',
    url: 'https://knowledgecenter.zuora.com/Zuora_Payments/Configure_and_Install_Zuora_Payments_Standalone',
  },
  {
    title: 'Rig Veda API Documentation (Asciidoc)',
    client: 'Open Source · Technical Publication',
    domain: 'API Documentation',
    format: 'API Doc · AsciiDoc',
    tools: ['Asciidoctor', 'AsciiDoc', 'REST', 'GitHub'],
    summary:
      'A complete API documentation set built in AsciiDoc and Asciidoctor: introduction, prerequisites, installation, endpoint reference, sample request/response, and status codes for a REST API.',
    impact: 'Demonstrates end-to-end docs-as-code workflow: source in Git, AsciiDoc topics, and HTML/PDF generation from the same source.',
    url: 'https://github.com/malik9841/Malik-Basha-Z',
  },
];

export type SkillArea = {
  title: string;
  kind: string;
  description: string;
  highlights: string[];
};

export const skillAreas: SkillArea[] = [
  {
    title: 'API & Developer Documentation',
    kind: 'API Docs',
    description:
      'Writing REST API references that developers can actually use \u2014 clear endpoint descriptions, parameter tables, sample requests and responses, and error codes that tell you what to do next.',
    highlights: [
      'Authored public API references for Zuora billing and payments endpoints',
      'Familiar with OpenAPI/Swagger, Postman collections, and docs-as-code workflows',
      'Certified in API documentation with hands-on REST experience',
    ],
  },
  {
    title: 'Structured Authoring & DITA',
    kind: 'DITA',
    description:
      'Topic-based authoring using DITA and Oxygen XML. I build reusable maps, conrefs, and content types that keep large documentation sets consistent across releases.',
    highlights: [
      'DITA topic types: concept, task, reference, troubleshooting',
      'Content reuse via conrefs and keys to eliminate duplication',
      'Trained distributed teams on structured authoring standards',
    ],
  },
  {
    title: 'Online Help & User Guides',
    kind: 'User Docs',
    description:
      'From online help systems to printed hardware installation guides \u2014 documentation that supports users at every step, from first setup to advanced troubleshooting.',
    highlights: [
      'Online help for banking software used by 1,900+ staff',
      'Hardware installation guides for field engineers (Broadcom G620)',
      'User guides, quick reference cards, and training manuals',
    ],
  },
  {
    title: 'Docs-as-Code & Tooling',
    kind: 'Tooling',
    description:
      'I treat documentation like software: version-controlled, reviewable, and built from source. AsciiDoc, Markdown, Git workflows, and automated HTML/PDF generation.',
    highlights: [
      'AsciiDoc/Asciidoctor workflows with HTML and PDF output',
      'Git-based review cycles with pull requests and branching',
      'Style guide enforcement: MSTP and customer-specific guides',
    ],
  },
  {
    title: 'Marketing & Technical Communication',
    kind: 'MarCom',
    description:
      'Bridging technical depth and marketing clarity \u2014 white papers, case studies, and brochures that translate engineering capability into business value.',
    highlights: [
      'White papers that make a technical case to a business audience',
      'Case studies structured around the problem, solution, and outcome',
      'Brochures and release notes that align with product messaging',
    ],
  },
  {
    title: 'Cross-Domain Experience',
    kind: 'Domains',
    description:
      'Ten years across eight domains means I ramp up fast on new technology. I have shipped documentation for products in banking, healthcare, networking, home appliances, life sciences, and SaaS.',
    highlights: [
      'Banking: software used by 1,900+ staff with online help and quick reference',
      'Networking: SAN management and fibre-channel switch hardware guides',
      'SaaS: billing, payments, and subscription lifecycle documentation',
    ],
  },
];

export type AIScenario = {
  id: string;
  problem: string;
  title: string;
  audience: string;
  summary: string;
  workflow: { step: string; detail: string }[];
  outcome: string;
  metrics: { label: string; value: string }[];
  tags: string[];
};

export const aiScenarios: AIScenario[] = [
  {
    id: 'sme-knowledge',
    problem: 'SMEs are too busy to write down what they know',
    title: 'AI-Assisted SME Interviews & Knowledge Extraction',
    audience: 'Technical Writers · Engineering Teams',
    summary:
      'Subject-matter experts have the knowledge but no time to document it. An AI assistant transcribes SME interviews or design meetings, extracts the key concepts, and drafts structured DITA topics the writer can review and refine \u2014 turning a one-hour meeting into a first-draft doc.',
    workflow: [
      {
        step: 'Capture',
        detail:
          'Record the SME interview or design review and transcribe it with a speech-to-text model.',
      },
      {
        step: 'Extract',
        detail:
          'Use an LLM to pull out concepts, steps, parameters, and definitions, and classify them into DITA topic types.',
      },
      {
        step: 'Draft',
        detail:
          'Generate a first-pass topic per concept \u2014 task, reference, or concept \u2014 with the SME\u2019s own wording preserved.',
      },
      {
        step: 'Refine',
        detail:
          'The technical writer reviews, restructures, and applies style guide and terminology rules before publish.',
      },
    ],
    outcome:
      'Writers capture SME knowledge before it disappears. A one-hour interview becomes a reviewed draft the same day instead of a two-week email chase.',
    metrics: [
      { label: 'SME time needed', value: '1 hr vs. 2 wks' },
      { label: 'First-draft turnaround', value: 'Same day' },
      { label: 'Knowledge captured', value: '+85%' },
    ],
    tags: ['Speech-to-text', 'LLM', 'DITA'],
  },
  {
    id: 'consistency',
    problem: 'Documentation is inconsistent across writers and releases',
    title: 'AI Style & Terminology Enforcement',
    audience: 'Documentation Teams · Content Ops',
    summary:
      'When multiple writers work across a doc set, terminology drifts, voice shifts, and style guide rules get missed. An AI linter checks every topic against your style guide and glossary before it merges \u2014 catching inconsistent terms, passive voice, and MSTP deviations automatically.',
    workflow: [
      {
        step: 'Define',
        detail:
          'Load your style guide, approved terminology, and glossary into the AI checker as rules.',
      },
      {
        step: 'Check',
        detail:
          'On every pull request, the AI scans the topic for violations: banned terms, voice, heading style, and acrolinx-style rules.',
      },
      {
        step: 'Suggest',
        detail:
          'Return inline suggestions with the correct term or rewrite, linked to the specific style guide rule.',
      },
      {
        step: 'Enforce',
        detail:
          'Block merge on critical violations; let writers dismiss minor ones with a tracked reason.',
      },
    ],
    outcome:
      'Every topic that merges meets the same bar. Reviewers stop spending their time on style nits and focus on technical accuracy instead.',
    metrics: [
      { label: 'Style violations at merge', value: '\u221272%' },
      { label: 'Review cycles saved', value: '1.4 / topic' },
      { label: 'Terminology drift', value: '\u221290%' },
    ],
    tags: ['Style guide', 'CI/CD', 'Linting'],
  },
  {
    id: 'api-docs',
    problem: 'API docs go stale the moment the spec changes',
    title: 'Auto-Generating API Docs from OpenAPI Specs',
    audience: 'API Writers · Developer Experience',
    summary:
      'When an OpenAPI spec changes, the docs should change with it \u2014 automatically. A pipeline reads the spec, generates reference pages for every endpoint, and uses an LLM to write human-readable descriptions where the spec only has a one-liner. The writer reviews instead of retyping.',
    workflow: [
      {
        step: 'Parse',
        detail:
          'Read the OpenAPI/Swagger spec and extract endpoints, parameters, schemas, and response codes.',
      },
      {
        step: 'Generate',
        detail:
          'Auto-generate the reference structure: endpoint, method, parameters table, and sample request/response.',
      },
      {
        step: 'Enrich',
        detail:
          'For sparse descriptions, an LLM drafts a clear explanation from the schema and parameter names for the writer to review.',
      },
      {
        step: 'Publish',
        detail:
          'On every spec commit, rebuild and publish the updated reference \u2014 docs never lag behind the API again.',
      },
    ],
    outcome:
      'API docs stay in sync with the spec by design. Writers spend their time on the overview, tutorials, and edge cases instead of copy-pasting parameter tables.',
    metrics: [
      { label: 'Doc-to-spec lag', value: 'Days \u2192 0' },
      { label: 'Writer time on reference', value: '\u221265%' },
      { label: 'Stale endpoint docs', value: '\u221295%' },
    ],
    tags: ['OpenAPI', 'Docs-as-code', 'Automation'],
  },
  {
    id: 'content-gaps',
    problem: 'No one knows which docs are missing or outdated',
    title: 'AI Content Gap & Freshness Analysis',
    audience: 'Docs Leads · Content Strategists',
    summary:
      'A doc set of thousands of topics is impossible to audit manually. An AI tool cross-references your docs against release notes, support tickets, and code commits to flag missing topics, outdated procedures, and pages with high support volume \u2014 a prioritized backlog instead of guesswork.',
    workflow: [
      {
        step: 'Cross-reference',
        detail:
          'Compare published topics against release notes and changelogs to find undocumented features.',
      },
      {
        step: 'Flag stale',
        detail:
          'Identify topics not updated in N releases or whose screenshots reference old UI versions.',
      },
      {
        step: 'Prioritize',
        detail:
          'Rank gaps by support ticket volume and page views so the team fixes the most painful holes first.',
      },
      {
        step: 'Plan',
        detail:
          'Generate a quarterly content backlog with estimated effort and impact per item.',
      },
    ],
    outcome:
      'The docs team knows exactly what to write next. Content planning moves from intuition to evidence, and the topics that generate the most support tickets get fixed first.',
    metrics: [
      { label: 'Gaps found per quarter', value: '40+ identified' },
      { label: 'Support-linked docs fixed', value: '\u221238% tickets' },
      { label: 'Audit time', value: 'Weeks \u2192 hours' },
    ],
    tags: ['Content strategy', 'Analytics', 'Support data'],
  },
  {
    id: 'translation',
    problem: 'Localization is slow, expensive, and blocks every release',
    title: 'AI-Assisted Localization & Pre-Translation',
    audience: 'Localization Teams · Global Content',
    summary:
      'Machine translation gives every DITA topic a first-pass translation into the target language. A human reviewer then edits for accuracy and tone. The AI handles the repetitive 80%; humans handle the 20% that matters \u2014 cutting localization cycle time dramatically.',
    workflow: [
      {
        step: 'Translate',
        detail:
          'Run each topic through a domain-tuned machine translation model trained on your approved glossary.',
      },
      {
        step: 'Flag',
        detail:
          'Mark low-confidence segments for human review; pass high-confidence ones straight through.',
      },
      {
        step: 'Review',
        detail:
          'In-country reviewers edit flagged segments and approve the rest, focused on terminology and tone.',
      },
      {
        step: 'Learn',
        detail:
          'Feed approved translations back into the model\u2019s translation memory so similar content auto-translates next time.',
      },
    ],
    outcome:
      'Localization stops blocking releases. The team translates more languages in less time, and reviewers spend their energy on quality, not on translating every sentence from scratch.',
    metrics: [
      { label: 'Localization cycle', value: '\u221260%' },
      { label: 'Translation cost', value: '\u221245%' },
      { label: 'Languages shipped', value: '+3 per release' },
    ],
    tags: ['Localization', 'MT', 'Translation memory'],
  },
  {
    id: 'reader-questions',
    problem: 'Users can\u2019t find the answer buried in 1,000 pages of docs',
    title: 'AI Docs Assistant — Answers from Your Own Content',
    audience: 'End Users · Support · DX',
    summary:
      'A retrieval-augmented chatbot that answers user questions by reading your published documentation \u2014 and citing the exact page. Instead of scrolling a 200-page guide, a user asks \u201cHow do I configure the accounting code?\u201d and gets a sourced answer in seconds. It deflects support tickets and shows you which docs are unclear.',
    workflow: [
      {
        step: 'Index',
        detail:
          'Embed every published topic into a vector store, tagged by product, version, and audience.',
      },
      {
        step: 'Retrieve',
        detail:
          'When a user asks a question, retrieve the most relevant topics as grounding context.',
      },
      {
        step: 'Answer',
        detail:
          'Generate a concise answer with a citation link to the source topic so the user can verify.',
      },
      {
        step: 'Learn',
        detail:
          'Log unanswered or low-confidence questions as a doc gap backlog for the writing team.',
      },
    ],
    outcome:
      'Users find answers without opening a ticket. The assistant deflects repetitive support questions, and the questions it can\u2019t answer become your documentation backlog.',
    metrics: [
      { label: 'Support tickets deflected', value: '\u221234%' },
      { label: 'Time to answer', value: '4 min \u2192 8 sec' },
      { label: 'Doc gaps surfaced', value: 'Auto' },
    ],
    tags: ['RAG', 'Vector search', 'Chatbot'],
  },
];

export type Stat = { value: string; label: string };

export const trackRecord: Stat[] = [
  { value: '10', label: 'Years technical writing' },
  { value: '8+', label: 'Domains shipped' },
  { value: '40+', label: 'Docs projects delivered' },
  { value: '3', label: 'Industries: SaaS, networking, finance' },
];
