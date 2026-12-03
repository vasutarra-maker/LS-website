export interface NavLinkItem {
  label: string;
  to: string;
}

export interface NavColumn {
  title: string;
  titleTo: string;
  links: NavLinkItem[];
}

export const AI_SOLUTIONS_NAV: NavLinkItem[] = [
  { label: 'Freight Operations', to: '/services/freight-operations/' },
  { label: 'Finance & Back Office', to: '/services/finance-back-office/' },
  { label: 'Conversation & Insight', to: '/services/conversation-insight/' },
  { label: 'Build & Automate', to: '/services/build-automate/' },
];

export const ENGINEERING_SERVICES_NAV: NavLinkItem[] = [
  { label: 'Enterprise Solutions', to: '/services/enterprise-solutions/' },
  { label: 'Integration & EDI', to: '/services/integration-edi/' },
  { label: 'Mobile Development', to: '/services/mobile-development/' },
  { label: 'Technology & Support', to: '/services/technology-support/' },
];

export const SERVICE_LINES_NAV: NavLinkItem[] = [
  ...AI_SOLUTIONS_NAV,
  ...ENGINEERING_SERVICES_NAV,
];

export const EDI_CAPABILITIES_NAV: NavLinkItem[] = [
  { label: '01. EDI Strategy & Assessment', to: '/edi/strategy-assessment/' },
  { label: '02. Trading Partner Onboarding', to: '/edi/trading-partner-onboarding/' },
  { label: '03. EDI Mapping & Translation', to: '/edi/mapping-translation/' },
  { label: '04. ERP, WMS & TMS Integration', to: '/edi/erp-wms-tms-integration/' },
  { label: '05. Communication & Connectivity', to: '/edi/communication-connectivity/' },
  { label: '06. Testing, Certification & Compliance', to: '/edi/testing-certification-compliance/' },
  { label: '07. EDI Support & Monitoring', to: '/edi/support-monitoring/' },
  { label: '08. Managed EDI Services', to: '/edi/managed-edi-services/' },
  { label: '09. EDI Migration & Modernization', to: '/edi/migration-modernization/' },
];

export const PLATFORMS_NAV: NavLinkItem[] = [
  { label: 'BizTalk Server', to: '/platforms/#biztalk-server' },
  { label: 'Cleo', to: '/platforms/#cleo' },
  { label: 'IBM Sterling B2B Integrator', to: '/platforms/#ibm-sterling' },
  { label: 'CData', to: '/platforms/#cdata' },
];

export const STANDARDS_NAV: NavLinkItem[] = [
  { label: 'Truckload & LTL (204, 214, 210)', to: '/edi-standards/#truckload-ltl' },
  { label: 'Ocean & Intermodal (300–322)', to: '/edi-standards/#ocean-intermodal' },
  { label: 'Rail & Customs (404, 309)', to: '/edi-standards/#rail-customs' },
  { label: 'Warehousing (940, 945, 846)', to: '/edi-standards/#warehousing' },
  { label: 'Orders & Retail (850, 856)', to: '/edi-standards/#orders-retail' },
  { label: 'Finance & Acknowledgments', to: '/edi-standards/#finance' },
];

export const COMPANY_NAV: NavLinkItem[] = [
  { label: 'How We Work', to: '/how-we-work/' },
  { label: 'Engagement Models', to: '/how-we-work/#models' },
  { label: '5-Step Delivery Process', to: '/how-we-work/#steps' },
  { label: 'Why LogisticsStudio', to: '/why-logistics-studio/' },
  { label: 'Contact Us', to: '/contact/' },
];
