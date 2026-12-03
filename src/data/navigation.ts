export interface NavLinkItem {
  label: string;
  to: string;
}

export interface NavColumn {
  title: string;
  titleTo: string;
  links: NavLinkItem[];
}

export const SERVICE_LINES_NAV: NavLinkItem[] = [
  { label: 'EDI Services', to: '/services/edi-services/' },
  { label: 'Strategy & Development', to: '/services/strategy-development/' },
  { label: 'Dedicated Teams / Staff Augmentation', to: '/services/dedicated-teams/' },
  { label: 'AI & Data Science', to: '/services/ai-data-science/' },
  { label: 'Legacy Migration & Modernization', to: '/services/legacy-migration/' },
  { label: 'Supply Chain Sustainability', to: '/services/supply-chain-sustainability/' },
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
