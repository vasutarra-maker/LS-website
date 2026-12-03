import { asset } from '../utils/asset';

export interface ServiceSubItem {
  code: string;
  label: string;
}

export type ServiceGroupId = 'ai-automation' | 'engineering-integration';

export interface ServiceLine {
  slug: string;
  title: string;
  group: ServiceGroupId;
  groupLabel: string;
  inOneLine: string;
  bestFit: string;
  whatItIs: string;
  whoItsFor: string;
  howWeDeliverIt: string;
  whyItMatters: string;
  subItems?: ServiceSubItem[];
  highlights: string[];
  techStack?: string[];
  image: string;
  accentColor: string;
}

export interface EdiArea {
  number: string;
  slug: string;
  title: string;
  shortDesc: string;
  whatItIs: string;
  whoItsFor: string;
  howWeDeliverIt: string;
  bullets?: string[];
  note?: string;
  whyItMatters: string;
}

export interface EdiPlatform {
  slug: string;
  name: string;
  whatWeDo: string;
  capabilities: string[];
  badge: string;
}

export interface EdiDocument {
  code: string;
  name: string;
}

export interface EdiStandardGroup {
  id: string;
  area: string;
  summary: string;
  documents: EdiDocument[];
}

export interface EngagementModel {
  id: string;
  model: string;
  howItWorks: string;
  goodFor: string;
}

export interface DeliveryStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyPoint {
  id: string;
  title: string;
  description: string;
}

export const HERO_STATS = [
  { value: 14, suffix: ' years', label: 'building technology for one industry only: logistics' },
  { value: 400, suffix: '+', label: 'engineers who know load tenders, ASNs, and freight invoices' },
  { value: 8, suffix: '', label: 'AI, automation & logistics engineering service pillars' },
  { value: 33, suffix: '+', label: 'EDI X12 document standards across road, ocean, rail & WMS' },
];

export const SERVICE_LINES: ServiceLine[] = [
  {
    slug: 'freight-operations',
    title: 'Freight Operations',
    group: 'ai-automation',
    groupLabel: '01 · AI & Automation Solutions',
    inOneLine: 'Loads, orders, rates and shipment visibility, handled by agents.',
    bestFit: 'Freight brokerages, 3PLs, carriers & dispatch teams',
    whatItIs:
      'Autonomous AI agents across loadboards, order entry, pricing engines, and live shipment exception tracking.',
    whoItsFor:
      'Freight operations teams looking to eliminate repetitive loadboard refreshing, email-to-order re-keying, manual quoting, and reactive check calls.',
    howWeDeliverIt:
      'We deploy domain-trained agents directly into your TMS, email inboxes, loadboards, and carrier feeds: (1) Loadboard Management Agent, (2) Email-to-Order Agent, (3) Intelligent Pricing Engine, and (5) Tracking & Exception Management.',
    whyItMatters:
      'Quotes go out faster, tender-to-order turnaround drops from minutes to seconds, and dispatchers focus only on real exceptions.',
    subItems: [
      { code: '1', label: 'Loadboard Management Agent' },
      { code: '2', label: 'Email-to-Order Agent' },
      { code: '3', label: 'Intelligent Pricing Engine' },
      { code: '5', label: 'Tracking & Exception Management' },
    ],
    highlights: [
      '1 · Loadboard Management Agent for continuous capacity & rate matching',
      '2 · Email-to-Order Agent turning unstructured shipper emails into TMS orders',
      '3 · Intelligent Pricing Engine built on lane, margin & spot telemetry',
      '5 · Tracking & Exception Management for proactive milestone alerts',
    ],
    techStack: ['Agentic Workflows', 'TMS APIs', 'Email / EDI Parsing', 'ML Rate Modeling'],
    image: asset('/images/ai-freight.jpg'),
    accentColor: '#f2652f',
  },
  {
    slug: 'finance-back-office',
    title: 'Finance & Back Office',
    group: 'ai-automation',
    groupLabel: '01 · AI & Automation Solutions',
    inOneLine: 'Invoices and shipping documents, processed without re-keying.',
    bestFit: 'Logistics billing, AP/AR, audit & back-office document teams',
    whatItIs:
      'Automated document extraction, validation, and reconciliation for freight invoices, BOLs, and PODs.',
    whoItsFor:
      'Accounting and back-office logistics teams burdened by manual rate matching, accessorial checks, and handwritten or PDF shipping paperwork.',
    howWeDeliverIt:
      'We connect (4A) Invoice Processing Agent and (4B) BOL, POD & Document Agent directly to your TMS, ERP, and EDI 210 billing streams — flagging discrepancies and routing clean documents straight through.',
    whyItMatters:
      'DSO shrinks, billing disputes drop, and finance teams scale shipment volume without adding headcount.',
    subItems: [
      { code: '4A', label: 'Invoice Processing Agent' },
      { code: '4B', label: 'BOL, POD & Document Agent' },
    ],
    highlights: [
      '4A · Invoice Processing Agent with line-item audit & rate verification',
      '4B · BOL, POD & Document Agent extracting structured data from scans & PDFs',
      'Zero manual re-keying between paperwork, ERP & TMS billing',
    ],
    techStack: ['Document AI', 'OCR & Vision Models', 'EDI 210 / ERP Sync', 'Exception Rules'],
    image: asset('/images/edi-flow.jpg'),
    accentColor: '#002ca0',
  },
  {
    slug: 'conversation-insight',
    title: 'Conversation & Insight',
    group: 'ai-automation',
    groupLabel: '01 · AI & Automation Solutions',
    inOneLine: 'Instant answers, analytics and calls for teams and customers.',
    bestFit: 'Customer support, carrier sales, dispatch & leadership teams',
    whatItIs:
      'Conversational chatbots, instant on-demand operational analytics, and automated freight voice agents.',
    whoItsFor:
      'Logistics organizations handling high call and chat volume for shipment status, carrier check-calls, dock scheduling, and instant reporting queries.',
    howWeDeliverIt:
      'We implement (6) Chat Bot connected to live shipment/order state, (7) Analytics on the Fly turning plain-English questions into lane/margin insights, and (8) Voice Agents automating routine carrier and customer phone calls.',
    whyItMatters:
      'Customers and internal teams get real-time answers in seconds while reps spend their time on high-value relationships and negotiations.',
    subItems: [
      { code: '6', label: 'Chat Bot' },
      { code: '7', label: 'Analytics on the Fly' },
      { code: '8', label: 'Voice Agents' },
    ],
    highlights: [
      '6 · Chat Bot grounded in live order, load & warehouse telemetry',
      '7 · Analytics on the Fly for instant natural-language operational BI',
      '8 · Voice Agents for automated check calls & status confirmation',
    ],
    techStack: ['Conversational AI', 'Voice AI Telephony', 'Natural Language SQL', 'TMS / WMS Data'],
    image: asset('/images/hero-logistics.jpg'),
    accentColor: '#081c54',
  },
  {
    slug: 'build-automate',
    title: 'Build & Automate',
    group: 'ai-automation',
    groupLabel: '01 · AI & Automation Solutions',
    inOneLine: 'Workflow automation, custom AI models and agentic AI.',
    bestFit: 'Logistics enterprises building proprietary automation & AI pipelines',
    whatItIs:
      'End-to-end RPA, workflow orchestration, custom model training, document pipelines, and multi-agent systems tailored to logistics workflows.',
    whoItsFor:
      'Operations and technology leaders ready to replace manual multi-system processes with bespoke automation and domain-tuned AI models.',
    howWeDeliverIt:
      'Our AI engineers build (9) RPA & Workflow Automation, (10) Model Training & Document Processing pipelines trained on your historical freight records, and (11) Agentic AI Solutions that reason across systems with human-in-the-loop guardrails.',
    whyItMatters:
      'Instead of brittle point scripts or generic SaaS bots, you own production-grade automation tailored cleanly to your exact business rules.',
    subItems: [
      { code: '9', label: 'RPA & Workflow Automation' },
      { code: '10', label: 'Model Training & Document Processing' },
      { code: '11', label: 'Agentic AI Solutions' },
    ],
    highlights: [
      '9 · RPA & Workflow Automation connecting legacy portals & modern APIs',
      '10 · Model Training & Document Processing on your freight datasets',
      '11 · Agentic AI Solutions built with auditability & operational guardrails',
    ],
    techStack: ['Agentic Orchestration', 'Python & ML', 'RPA Workflows', 'Custom Document Pipelines'],
    image: asset('/images/warehouse-ops.jpg'),
    accentColor: '#0284c7',
  },
  {
    slug: 'enterprise-solutions',
    title: 'Enterprise Solutions',
    group: 'engineering-integration',
    groupLabel: '02 · Engineering & Integration Services',
    inOneLine: 'TMS modules, APIs, web apps, documents',
    bestFit: '3PLs, freight forwarders & logistics enterprises scaling core software',
    whatItIs:
      'Custom logistics platform engineering across TMS modules, partner/customer web portals, enterprise APIs, and automated document generation.',
    whoItsFor:
      'Logistics companies building new TMS capabilities, shipper portals, carrier dashboards, or replacing rigid spreadsheets and disconnected tools.',
    howWeDeliverIt:
      'Our logistics-native architects and full-stack squads design and build scalable TMS modules, high-throughput REST/GraphQL APIs, modern React web apps, and automated document engines around your existing systems.',
    whyItMatters:
      'Software built around how loads, ratings, orders, and settlements actually work reduces operational friction and scales cleanly with volume.',
    highlights: [
      'Custom TMS modules tailored to brokerage, 3PL & fleet workflows',
      'High-reliability APIs & customer/carrier self-service web apps',
      'Automated freight document generation & lifecycle management',
    ],
    techStack: ['TMS Modules', 'REST / GraphQL APIs', 'React Web Apps', 'Cloud Architecture'],
    image: asset('/images/hero-logistics.jpg'),
    accentColor: '#002ca0',
  },
  {
    slug: 'integration-edi',
    title: 'Integration & EDI',
    group: 'engineering-integration',
    groupLabel: '02 · Engineering & Integration Services',
    inOneLine: 'EDI, TMS and API connectivity',
    bestFit: '3PLs, warehouses & carriers connecting partners, ERPs and TMS/WMS',
    whatItIs:
      'End-to-end EDI lifecycle delivery paired with seamless TMS, WMS, ERP, and modern API connectivity.',
    whoItsFor:
      'Operations teams onboarding trading partners cleanly, bridging X12/EDIFACT with JSON APIs, and running mission-critical BizTalk, Cleo, Sterling, or CData environments.',
    howWeDeliverIt:
      'We handle partner onboarding, mapping, AS2/SFTP/VAN connectivity, 997/999 compliance testing, direct TMS/ERP/WMS integration, and side-by-side platform modernization without disrupting live freight.',
    whyItMatters:
      'Every tender, ASN, status update, and freight invoice moves reliably across trading partners and core systems with zero manual re-entry.',
    highlights: [
      'Full EDI lifecycle across BizTalk, Cleo, IBM Sterling & CData',
      'X12 / EDIFACT to REST API, TMS & WMS connectivity bridges',
      'Trading partner onboarding, compliance testing & side-by-side migrations',
    ],
    techStack: ['BizTalk Server', 'Cleo', 'IBM Sterling', 'CData', 'X12 & API Bridges'],
    image: asset('/images/edi-flow.jpg'),
    accentColor: '#1368f6',
  },
  {
    slug: 'mobile-development',
    title: 'Mobile Development',
    group: 'engineering-integration',
    groupLabel: '02 · Engineering & Integration Services',
    inOneLine: 'Android, iOS and cross-platform apps',
    bestFit: 'Fleets, last-mile carriers, drivers & warehouse floor teams',
    whatItIs:
      'Native Android, iOS, and cross-platform mobile applications engineered for drivers, dispatchers, and warehouse operations.',
    whoItsFor:
      'Carriers, 3PLs, and warehouse operators equipping drivers and floor staff with fast load acceptance, GPS tracking, ePOD capture, and barcode scanning.',
    howWeDeliverIt:
      'We build offline-capable mobile apps synced directly with your TMS, WMS, and dispatch systems — covering driver companion apps, real-time document capture, push alerts, and yard/warehouse mobility.',
    whyItMatters:
      'Drivers and warehouse crews get reliable mobile workflows in low-signal yards and highways while dispatch receives instant status and POD updates.',
    highlights: [
      'Native Android, iOS & cross-platform logistics mobile apps',
      'Driver workflow, GPS breadcrumbs & instant ePOD photo capture',
      'Offline-resilient sync with TMS, WMS & carrier portals',
    ],
    techStack: ['Android', 'iOS', 'Cross-Platform Mobile', 'Offline Sync & Geolocation'],
    image: asset('/images/warehouse-ops.jpg'),
    accentColor: '#f2652f',
  },
  {
    slug: 'technology-support',
    title: 'Technology & Support',
    group: 'engineering-integration',
    groupLabel: '02 · Engineering & Integration Services',
    inOneLine: 'Production support and AI tooling',
    bestFit: 'Logistics enterprises needing 24/7 operational reliability & smart tooling',
    whatItIs:
      'Dedicated production support, live system & EDI monitoring, incident response, and internal AI tooling built around your environment.',
    whoItsFor:
      'Logistics IT and ops teams that need dependable SLA-backed production coverage alongside modern AI monitoring, triage, and productivity tooling.',
    howWeDeliverIt:
      'Our support engineers combine round-the-clock production monitoring and root-cause remediation with custom AI tooling for automated ticket triage, log diagnostics, and operational runbooks.',
    whyItMatters:
      'Mission-critical freight and EDI pipelines stay healthy 24/7 while AI-assisted diagnostics slash mean time to resolution.',
    highlights: [
      'Proactive production monitoring, alerting & SLA-backed incident response',
      'AI-assisted exception triage, log diagnostics & internal ops tooling',
      'Continuous hardening across EDI, APIs, TMS & database workloads',
    ],
    techStack: ['24/7 Production Support', 'AI Triage Tooling', 'Observability', 'EDI & API SRE'],
    image: asset('/images/platforms-migration.jpg'),
    accentColor: '#081c54',
  },
];

export const EDI_AREAS: EdiArea[] = [
  {
    number: '01',
    slug: 'strategy-assessment',
    title: 'EDI Strategy & Assessment',
    shortDesc: 'A review of how your EDI works today, and a plan for where it should go.',
    whatItIs: 'A review of how your EDI works today, and a plan for where it should go.',
    whoItsFor:
      'Companies whose EDI has grown one partner at a time and now feels fragile, expensive or hard to change. Also companies about to choose or replace a platform.',
    howWeDeliverIt:
      'We list every trading partner, document type, map and connection you run. We look at error rates, manual workarounds, VAN charges and platform licences. You get a written assessment covering what to keep, what to fix first, and whether a platform change or VAN reduction makes sense.',
    whyItMatters:
      'Most EDI problems are hidden until a big customer goes live or a key engineer leaves. An assessment shows you the risk and the cost before either of those happens.',
  },
  {
    number: '02',
    slug: 'trading-partner-onboarding',
    title: 'Trading Partner Onboarding',
    shortDesc: 'Connecting a new trading partner, from first contact through testing, certification and go live.',
    whatItIs:
      'Connecting a new trading partner, from first contact through testing, certification and go live.',
    whoItsFor:
      'Companies adding carriers, shippers, vendors, retailers or other 3PLs who need the connection working without disturbing the partners already live.',
    howWeDeliverIt:
      'We execute a disciplined 6-step onboarding sequence so every new partner goes live smoothly without disturbing existing production traffic.',
    bullets: [
      'Collect the partner’s implementation guide and agree on documents, versions and timing.',
      'Set up the partner profile, IDs and qualifiers on your platform.',
      'Set up the connection (AS2, SFTP, VAN or API) and exchange certificates or keys.',
      'Build or adapt the maps for each document.',
      'Run test cycles with real world sample data until the partner signs off.',
      'Go live with close watch on the first days of production traffic.',
    ],
    whyItMatters:
      'A slow onboarding delays revenue from a new customer. A rushed one creates chargebacks and rework from day one. A repeatable process gets partners live correctly the first time.',
  },
  {
    number: '03',
    slug: 'mapping-translation',
    title: 'EDI Mapping & Translation',
    shortDesc: 'Building and maintaining the maps that turn partner EDI into data your systems understand.',
    whatItIs:
      'Building and maintaining the maps that turn a partner’s EDI into data your systems understand, and the other way round.',
    whoItsFor:
      'Companies that need new maps, changes to existing maps when a partner updates its spec, or a cleanup of maps that nobody has touched in years.',
    howWeDeliverIt:
      'Our engineers write and test maps every day in BizTalk Server, Cleo, IBM Sterling B2B Integrator and CData. We work across X12 and other formats. Every map is tested against the partner’s guide, including edge cases like split shipments, partial receipts and multi stop loads. We document each map so your team isn’t dependent on one person’s memory.',
    whyItMatters:
      'EDI is strict about format, sequence and acknowledgment. A map that is almost right still gets rejected. Maps built by people who know both EDI and logistics hold up under real volumes and partner audits.',
  },
  {
    number: '04',
    slug: 'erp-wms-tms-integration',
    title: 'EDI Integration with ERP, WMS and TMS',
    shortDesc: 'Connecting EDI to the systems that run your operation, so documents flow with no re-keying.',
    whatItIs:
      'Connecting EDI to the systems that actually run your operation, so documents flow in and out with no re keying.',
    whoItsFor:
      'Companies where an ASN or load tender still arrives as EDI but gets typed into the WMS or TMS by hand. Also companies changing their ERP, WMS or TMS.',
    howWeDeliverIt:
      'We build the integration layer between your EDI platform and your business systems. That includes database and file integrations, message queues and APIs. We also build API to EDI bridges, so a partner that only offers REST or JSON can still trade with an EDI based process, and the other way round.',
    whyItMatters:
      'EDI only saves money if the data lands in the right system automatically. Manual entry brings back the delays and errors EDI was meant to remove.',
  },
  {
    number: '05',
    slug: 'communication-connectivity',
    title: 'Communication & Connectivity',
    shortDesc: 'Setting up and running secure AS2, SFTP, VAN, HTTPS/API, and MFT connections.',
    whatItIs: 'Setting up and running the secure connections EDI travels over.',
    whoItsFor: 'Any company exchanging EDI with partners that each insist on a different connection method.',
    howWeDeliverIt: 'We set up, secure and maintain every transport layer your trading network requires:',
    bullets: [
      'AS2, with certificate management and MDN receipts',
      'SFTP and FTPS, with key management and folder conventions per partner',
      'VAN connections, including mailbox setup and moving partners off a VAN where a direct link is cheaper',
      'APIs and HTTPS web services for partners that have moved beyond traditional EDI',
      'Managed file transfer through platforms such as Cleo',
    ],
    whyItMatters:
      'A certificate that expires on a Friday night can stop every shipment to a major customer. Connectivity is the part of EDI everyone forgets until it fails, so we track expiry dates and renewals for you.',
  },
  {
    number: '06',
    slug: 'testing-certification-compliance',
    title: 'Testing, Certification & Compliance',
    shortDesc: 'Proving every document meets partner rules before production and keeping it compliant.',
    whatItIs:
      'Proving that every document meets the partner’s rules before it reaches production, and keeping it compliant afterwards.',
    whoItsFor:
      'Companies facing partner certification, retailer compliance programmes, or chargebacks for late or wrong ASNs and invoices.',
    howWeDeliverIt:
      'We check syntax and structure against the partner’s implementation guide. We manage acknowledgments (997, 999 and TA1) so nothing is assumed to have arrived. We run end to end tests with realistic data, including the awkward cases, and we keep test scripts so re certification after a partner change is quick.',
    whyItMatters:
      'Compliance failures cost money directly through chargebacks and fines. They also cost goodwill with partners who expect EDI to just work.',
  },
  {
    number: '07',
    slug: 'support-monitoring',
    title: 'EDI Support & Monitoring',
    shortDesc: 'Day-to-day live EDI monitoring, exception handling, and rapid root cause resolution.',
    whatItIs: 'Day to day support for live EDI: watching transactions, catching failures and fixing them.',
    whoItsFor:
      'Companies running live EDI that need someone keeping documents moving and solving problems before customers notice.',
    howWeDeliverIt: 'Proactive live operations monitoring with flexible SLA tiers tailored to your volume:',
    bullets: [
      'Transaction monitoring with alerts for failed, stuck or missing documents',
      'Error and exception handling, including reprocessing and resubmission',
      'Root cause analysis, so the same error doesn’t keep coming back',
      'Missing acknowledgment tracking and follow up with partners',
      'Small map and partner profile changes as part of ongoing support',
      'Regular reports on volumes, error rates and partner performance',
    ],
    note: 'Available with tailored support hours, response time SLAs, and optional 24/7 production coverage.',
    whyItMatters:
      'A failed EDI document is never just an IT problem. It stops orders, delays invoices and strains partner relationships. Fast support from people who know the platform keeps the business running.',
  },
  {
    number: '08',
    slug: 'managed-edi-services',
    title: 'Managed EDI Services',
    shortDesc: 'We run your entire EDI operation as an outsourced service under one agreement.',
    whatItIs: 'We run your entire EDI operation as an outsourced service.',
    whoItsFor:
      'Companies that want EDI to work reliably but don’t want to hire, train and keep a specialist in house team.',
    howWeDeliverIt:
      'We take ownership of onboarding, mapping, connectivity, monitoring and support under one agreement, with a named team that knows your partners. You keep full visibility through regular reporting and a single point of contact.',
    note: 'Flexible commercial models available: fixed monthly fee, per partner, or per transaction volume.',
    whyItMatters:
      'EDI skills are hard to hire and harder to keep. A managed service removes the single person risk and turns an unpredictable cost into a planned one.',
  },
  {
    number: '09',
    slug: 'migration-modernization',
    title: 'EDI Migration & Modernization',
    shortDesc: 'Moving EDI off ageing platforms, VANs, or scripts to modern setups without breaking trading.',
    whatItIs:
      'Moving EDI from old platforms, ageing VAN arrangements or home grown scripts to a modern setup, without breaking live trading.',
    whoItsFor:
      'Companies on older BizTalk Server versions, legacy Cleo or Sterling installs, or in house EDI code that only one person understands.',
    howWeDeliverIt:
      'We list what exists, rebuild maps and partner profiles on the target platform, run old and new side by side, and move partners across in planned waves. That can mean a platform upgrade, a move to the cloud, replacing a VAN with direct AS2 or SFTP, or adding APIs alongside EDI.',
    whyItMatters:
      'Legacy EDI is often the riskiest system a logistics company runs, because everything depends on it and few people still understand it. A phased migration lowers that risk without a big bang cutover.',
  },
];

export const EDI_PLATFORMS: EdiPlatform[] = [
  {
    slug: 'biztalk-server',
    name: 'BizTalk Server',
    whatWeDo:
      'Integration and orchestration, including older BizTalk environments that many logistics companies still run',
    capabilities: [
      'Pipeline, schema & map maintenance across legacy and current BizTalk versions',
      'Orchestration troubleshooting & message box tuning',
      'Side-by-side phased migrations off ageing BizTalk installations',
    ],
    badge: 'Microsoft Ecosystem',
  },
  {
    slug: 'cleo',
    name: 'Cleo',
    whatWeDo: 'B2B and EDI integration, managed file transfer',
    capabilities: [
      'Cleo Integration Cloud & Harmony/VLTrader MFT administration',
      'AS2, SFTP, API & VAN partner onboarding workflows',
      'End-to-end map authoring, testing & automated retry rules',
    ],
    badge: 'B2B & MFT',
  },
  {
    slug: 'ibm-sterling',
    name: 'IBM Sterling B2B Integrator',
    whatWeDo: 'High volume B2B and EDI processing, trading partner management',
    capabilities: [
      'Business Process (BPML) orchestration & high-throughput tuning',
      'Complex X12 translation maps & trading partner envelope management',
      'Certificate lifecycle automation & 997/999 reconciliation',
    ],
    badge: 'Enterprise Volume',
  },
  {
    slug: 'cdata',
    name: 'CData',
    whatWeDo: 'Connectivity and data integration across systems and formats',
    capabilities: [
      'CData Arc & Sync automated flows between EDI, SQL, and REST APIs',
      'ERP, WMS, and TMS connector orchestration',
      'Lightweight modern EDI pipelines & API-to-EDI bridges',
    ],
    badge: 'Modern Connectivity',
  },
];

export const EDI_STANDARDS: EdiStandardGroup[] = [
  {
    id: 'truckload-ltl',
    area: 'Truckload and LTL',
    summary: 'Core motor carrier load tenders, shipment tracking, freight billing, and bills of lading.',
    documents: [
      { code: '204', name: 'Load Tender' },
      { code: '990', name: 'Response to Load Tender' },
      { code: '214', name: 'Shipment Status' },
      { code: '210', name: 'Freight Invoice' },
      { code: '211', name: 'Bill of Lading' },
    ],
  },
  {
    id: 'ocean-intermodal',
    area: 'Ocean and intermodal',
    summary: 'Container booking, carrier confirmations, shipping instructions, and terminal gate events.',
    documents: [
      { code: '300', name: 'Booking Request' },
      { code: '301', name: 'Booking Confirmation' },
      { code: '304', name: 'Shipping Instructions' },
      { code: '310', name: 'Freight Receipt and Invoice' },
      { code: '315', name: 'Container Status' },
      { code: '322', name: 'Terminal Operations' },
    ],
  },
  {
    id: 'rail-customs',
    area: 'Rail and customs',
    summary: 'Rail carrier waybills and cross-border customs manifest submissions.',
    documents: [
      { code: '404', name: 'Rail Shipment Information' },
      { code: '309', name: 'Customs Manifest' },
    ],
  },
  {
    id: 'warehousing',
    area: 'Warehousing',
    summary: '3PL fulfillment orders, ship confirmations, stock transfers, inventory adjustments, and receipts.',
    documents: [
      { code: '940', name: 'Warehouse Shipping Order' },
      { code: '945', name: 'Warehouse Shipping Advice' },
      { code: '943', name: 'Stock Transfer Shipment Advice' },
      { code: '944', name: 'Stock Transfer Receipt Advice' },
      { code: '947', name: 'Inventory Adjustment' },
      { code: '846', name: 'Inventory Advice' },
      { code: '861', name: 'Receiving Advice' },
    ],
  },
  {
    id: 'orders-retail',
    area: 'Orders and retail',
    summary: 'Retailer purchase orders, PO changes, advance ship notices (ASNs), and sell-through schedules.',
    documents: [
      { code: '850', name: 'Purchase Order' },
      { code: '855', name: 'PO Acknowledgment' },
      { code: '860', name: 'PO Change' },
      { code: '856', name: 'Advance Ship Notice' },
      { code: '830', name: 'Planning Schedule' },
      { code: '852', name: 'Product Activity' },
    ],
  },
  {
    id: 'finance',
    area: 'Finance',
    summary: 'Commercial invoicing, debit/credit adjustments, and automated remittance reconciliation.',
    documents: [
      { code: '810', name: 'Invoice' },
      { code: '812', name: 'Credit/Debit Adjustment' },
      { code: '820', name: 'Payment and Remittance Advice' },
    ],
  },
  {
    id: 'acknowledgments',
    area: 'Acknowledgments',
    summary: 'Automated syntax, implementation, and interchange verification ensuring zero silent drops.',
    documents: [
      { code: '997', name: 'Functional Acknowledgment' },
      { code: '999', name: 'Implementation Acknowledgment' },
      { code: 'TA1', name: 'Interchange Acknowledgment' },
    ],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'project',
    model: 'Project',
    howItWorks: 'Fixed scope and timeline, delivered by our team',
    goodFor: 'A platform migration, a batch of partner onboardings, a new integration',
  },
  {
    id: 'dedicated-team',
    model: 'Dedicated team',
    howItWorks: 'A team assigned to you, working to your priorities',
    goodFor: 'Ongoing development and long term product work',
  },
  {
    id: 'managed-service',
    model: 'Managed service',
    howItWorks: 'We own the outcome under an ongoing agreement',
    goodFor: 'EDI support and monitoring, or fully managed EDI',
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'We learn your operation, partners, systems and pain points.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'We agree scope, priorities, timeline and how success will be measured.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'We deliver in short cycles, so you see progress early.',
  },
  {
    number: '04',
    title: 'Test and go live',
    description: 'We test with your partners and real data, then go live with close support.',
  },
  {
    number: '05',
    title: 'Support and improve',
    description: 'We stay on to monitor, fix and improve, either as a managed service or alongside your team.',
  },
];

export const WHY_LOGISTICS_STUDIO: WhyPoint[] = [
  {
    id: 'logistics-only',
    title: 'Logistics only, for 14 years.',
    description:
      'We don’t split our attention across banking, retail and healthcare. Everything we’ve learned has come from logistics.',
  },
  {
    id: 'domain-engineers',
    title: '400 engineers who know the domain.',
    description:
      'Our people understand freight, warehousing and EDI as well as they understand code.',
  },
  {
    id: 'whole-lifecycle',
    title: 'The whole EDI lifecycle under one roof.',
    description:
      'Strategy, onboarding, mapping, integration, connectivity, testing, support, managed service and migration, all from one partner.',
  },
  {
    id: 'real-platforms',
    title: 'Experience on the platforms you actually run.',
    description:
      'That includes BizTalk Server, Cleo, IBM Sterling B2B Integrator and CData, older versions included.',
  },
  {
    id: 'old-and-new',
    title: 'Old and new together.',
    description:
      'We keep legacy systems running and build what replaces them, so you never have to choose between stability and progress.',
  },
];

export const LOGISTICS_FAQS = [
  {
    id: 'which-companies',
    question: 'Which logistics companies do you work with?',
    answer:
      'For 14 years, LogisticsStudio has built technology exclusively for logistics: 3PLs, freight forwarders, warehouse operators, and last-mile carriers. Our 400 engineers understand load tenders, ASNs, and freight invoices as deeply as code.',
  },
  {
    id: 'edi-platforms',
    question: 'Which EDI platforms do you support in production?',
    answer:
      'We have deep production experience on BizTalk Server (including older versions), Cleo, IBM Sterling B2B Integrator, and CData — and many of our clients run two or three of these side by side.',
  },
  {
    id: 'partner-onboarding-time',
    question: 'How do you handle new trading partner onboarding without disrupting live traffic?',
    answer:
      'We follow a repeatable 6-step process: collecting implementation guides, configuring profiles/qualifiers, establishing AS2/SFTP/VAN/API certificates, building and documenting maps, running realistic edge-case tests, and monitoring early production traffic.',
  },
  {
    id: 'legacy-migration',
    question: 'Can you migrate off ageing BizTalk, Cleo, or custom in-house EDI without downtime?',
    answer:
      'Yes. We inventory existing maps and profiles, rebuild them on the target platform, run old and new side by side, and cut over trading partners in planned waves — never a risky big-bang switchover.',
  },
  {
    id: 'engagement-models',
    question: 'How can we engage LogisticsStudio?',
    answer:
      'You can work with us under three flexible models — Fixed-Scope Project, Dedicated Team / Staff Augmentation, or Managed EDI Service — and switch between them as your needs evolve.',
  },
  {
    id: 'edi-standards',
    question: 'Which EDI X12 standards and documents do you handle?',
    answer:
      'We cover Truckload & LTL (204, 990, 214, 210, 211), Ocean & Intermodal (300, 301, 304, 310, 315, 322), Rail & Customs (404, 309), Warehousing (940, 945, 943, 944, 947, 846, 861), Orders & Retail (850, 855, 860, 856, 830, 852), Finance (810, 812, 820), and Acknowledgments (997, 999, TA1).',
  },
];
