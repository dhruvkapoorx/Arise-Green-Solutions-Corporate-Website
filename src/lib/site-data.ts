export const COMPANY = {
  name: "Arise Green Solutions",
  legalName: "ARISE GREEN SOLUTIONS",
  tagline: "Redefining Waste. Recovering Value. Restoring Tomorrow.",
  subheadline:
    "Transforming electronic waste into valuable resources through responsible collection, intelligent material recovery, recycling and electronics refurbishment.",
  positioning:
    "A sustainability-focused, technology-enabled enterprise working towards responsible electronic waste management, material recovery, metal recycling and electronics reuse.",
  mission:
    "To promote responsible electronic waste management, recover valuable resources and extend the lifecycle of electronic products through recycling and refurbishment.",
  vision:
    "To contribute towards a circular economy where discarded electronics and recyclable materials are transformed into valuable resources for future generations.",
  provisionalPrimaryEmail: "rsboxmanufacturing@outlook.com",
  provisionalSecondaryEmail: "malikdanish.8376@gmail.com",
  phonePlaceholder: "[ADD VERIFIED BUSINESS NUMBER]",
  whatsappPlaceholder: "[ADD VERIFIED WHATSAPP NUMBER]",
  addressPlaceholder: "[ADD VERIFIED REGISTERED / OFFICE ADDRESS]",
  socialPlaceholder: "[ADD LINKEDIN, INSTAGRAM, FACEBOOK LINKS]",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://arisegreensolutions.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Process", href: "/process" },
  { label: "Industries", href: "/industries" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Capabilities",
    links: [
      { label: "All Services", href: "/services" },
      { label: "E-Waste Collection & Procurement", href: "/services/e-waste-collection" },
      { label: "Metal Recovery & Recycling", href: "/services/metal-recovery" },
      { label: "Electronics Refurbishment", href: "/services/electronics-refurbishment" },
      { label: "Materials We Handle", href: "/materials" },
    ],
  },
  {
    title: "Enterprise",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Process", href: "/process" },
      { label: "Industries We Serve", href: "/industries" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Certifications & Compliance", href: "/certifications" },
    ],
  },
  {
    title: "Engagement",
    links: [
      { label: "Projects / Case Studies", href: "/projects" },
      { label: "Business Partnerships", href: "/partnerships" },
      { label: "Contact & Enquiry", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
] as const;

export interface LifecycleStage {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  summary: string;
  sources: string[];
  streams: string[];
  image: string;
  imageAlt: string;
  accentLabel: string;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: "collection",
    number: "01",
    shortTitle: "Collection",
    title: "Collection & Procurement",
    summary:
      "Structured intake of discarded electronics and recyclable industrial materials directly from corporate campuses, IT parks, manufacturers, and electronic markets.",
    sources: [
      "Corporate offices & MNC campuses",
      "IT companies & startups",
      "Local electronic markets",
      "Manufacturing facilities & warehouses",
    ],
    streams: ["Desktops & laptops", "Server racks", "Cables & industrial scrap", "Scheduled pickups"],
    image: "/images/hero-facility.jpg",
    imageAlt: "Modern electronics resource recovery facility receiving conveyor systems",
    accentLabel: "Inbound Logistics",
  },
  {
    id: "inspection",
    number: "02",
    shortTitle: "Inspection",
    title: "Receiving & Inspection",
    summary:
      "Every incoming consignment is weighed, catalogued, inspected and segregated into clear material and condition streams to ensure full operational accountability.",
    sources: [
      "Precision weighing & batch logging",
      "Visual & technical condition grading",
      "Category-level segregation",
      "Channel routing for reuse vs. recovery",
    ],
    streams: ["Batch manifests", "Condition grading", "Reuse screening", "Residue control"],
    image: "/images/stage-02-inspection.jpg",
    imageAlt: "Clean industrial receiving and inspection bay with weighing scales and engineers",
    accentLabel: "Triage & Sorting",
  },
  {
    id: "refurbishment",
    number: "03",
    shortTitle: "Refurbishment",
    title: "Data Sanitisation & Refurbishment",
    summary:
      "Reusable IT assets are prioritised for lifecycle extension — combining appropriate data sanitisation workflows with hardware diagnostics, repair and testing.",
    sources: [
      "Reusable asset identification",
      "Secure data sanitisation where applicable",
      "Component-level diagnostics & testing",
      "Repair & redeployment readiness",
    ],
    streams: ["Enterprise laptops", "Workstations", "Networking gear", "Second-life IT"],
    image: "/images/stage-03-refurbishment.jpg",
    imageAlt: "ESD-safe electronics testing and refurbishment laboratory with laptops and circuit boards",
    accentLabel: "Lifecycle Extension",
  },
  {
    id: "dismantling",
    number: "04",
    shortTitle: "Dismantling",
    title: "Dismantling & Material Recovery",
    summary:
      "Non-reusable equipment undergoes systematic dismantling so mixed electronics are cleanly transformed into distinct, high-purity recoverable material streams.",
    sources: [
      "Printed Circuit Boards (PCBs)",
      "Copper wires and cables",
      "Aluminium & brass assemblies",
      "Iron, steel & industrial plastics",
    ],
    streams: ["PCBs", "Copper", "Aluminium", "Brass", "Steel", "Plastics"],
    image: "/images/materials-ewaste.jpg",
    imageAlt: "Macro photograph of gold-plated enterprise circuit boards and metallic electronic components",
    accentLabel: "Material Separation",
  },
  {
    id: "recycling",
    number: "05",
    shortTitle: "Processing",
    title: "Recycling & Processing",
    summary:
      "Segregated streams move into responsible recycling and resource processing channels, while non-recyclable residues are routed through appropriate authorised pathways.",
    sources: [
      "Metal stream consolidation",
      "Industrial resource recovery",
      "Secondary raw material preparation",
      "Responsible residue handling",
    ],
    streams: ["Refined copper", "Aluminium stock", "Ferrous metals", "Authorised disposal"],
    image: "/images/hero-facility.jpg",
    imageAlt: "Automated precision sorting and metal recovery channels in a modern plant",
    accentLabel: "Resource Processing",
  },
  {
    id: "circular",
    number: "06",
    shortTitle: "Circular Return",
    title: "Circular Economy & Sustainable Future",
    summary:
      "Recovered materials re-enter manufacturing supply chains and refurbished electronics serve new users — closing the loop between enterprise procurement and resource renewal.",
    sources: [
      "Recovered metals back to industry",
      "Refurbished electronics in active use",
      "Reduced improper disposal",
      "Long-term corporate circular partnerships",
    ],
    streams: ["Secondary feedstock", "Extended device life", "Closed-loop value", "Shared stewardship"],
    image: "/images/stage-06-circular.jpg",
    imageAlt: "Recovered copper coils and aluminium ingots transitioning into minimalist electronics hardware",
    accentLabel: "Closed Loop",
  },
];

export interface ServiceItem {
  number: string;
  slug: string;
  href: string;
  title: string;
  shortDesc: string;
  description: string;
  serves: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "e-waste-collection",
    href: "/services/e-waste-collection",
    title: "E-Waste Collection & Procurement",
    shortDesc:
      "Structured pickup and commercial procurement of discarded electronics from offices, markets and manufacturing units.",
    description:
      "We coordinate scheduled and one-time collection of electronic waste and recyclable industrial equipment — from compact office lots to multi-pallet facility clearances — with clear handover documentation.",
    serves: "Multinational corporations, corporate offices, startups, electronic markets and industrial warehouses.",
    highlights: [
      "On-site pickup scheduling across corporate and commercial locations",
      "Transparent batch intake, weighing and material categorisation",
      "One-time clearance or recurring corporate procurement schedules",
      "Direct coordination with procurement and facilities teams",
    ],
    image: "/images/stage-02-inspection.jpg",
    imageAlt: "Organized electronic waste collection and receiving bay",
  },
  {
    number: "02",
    slug: "corporate-e-waste-management",
    href: "/services#corporate-e-waste",
    title: "Corporate E-Waste Management",
    shortDesc:
      "End-to-end e-waste stewardship programs tailored to corporate sustainability mandates and facilities teams.",
    description:
      "Built for organisations retiring electronics continuously across departments or regional offices, providing a single accountable channel from pickup planning to material recovery.",
    serves: "Enterprise procurement teams, sustainability managers, campuses and multi-site institutions.",
    highlights: [
      "Dedicated point of contact for recurring corporate collections",
      "Segregated handling for IT hardware, peripherals and electrical assets",
      "Alignment with corporate ESG and circular economy objectives",
      "Documentation support aligned with applicable operational scope",
    ],
    image: "/images/about-editorial.jpg",
    imageAlt: "Modern corporate sustainability headquarters atrium",
  },
  {
    number: "03",
    slug: "itad",
    href: "/services#itad",
    title: "IT Asset Disposal (ITAD)",
    shortDesc:
      "Responsible retirement of desktops, laptops, servers and networking gear with reuse-first triage.",
    description:
      "Structured decommissioning of end-of-life IT assets balancing data sensitivity considerations, hardware value recovery through refurbishment, and responsible downstream recycling.",
    serves: "IT & technology companies, SaaS startups, data centers and financial/corporate offices.",
    highlights: [
      "Asset-level inspection and serial/condition triage where required",
      "Secure data sanitisation workflows where applicable",
      "Refurbishment routing before dismantling",
      "Responsible material recovery for non-viable hardware",
    ],
    image: "/images/stage-03-refurbishment.jpg",
    imageAlt: "Engineers performing IT asset inspection and diagnostics",
  },
  {
    number: "04",
    slug: "electronics-recycling",
    href: "/services#electronics-recycling",
    title: "Electronics Recycling",
    shortDesc:
      "Responsible dismantling and downstream processing of non-reusable electronic assemblies and components.",
    description:
      "Electronic equipment that has reached the end of its functional life is dismantled and routed through structured recycling channels to maximise material recovery and avoid improper disposal.",
    serves: "Manufacturers, telecom operators, educational institutions and commercial enterprises.",
    highlights: [
      "Systematic separation of PCBs, wiring, plastics and metallic housings",
      "Reduction of informal or improper e-waste dumping",
      "Authorised downstream handling for non-recyclable fractions",
      "Scope subject to applicable operational permissions",
    ],
    image: "/images/hero-facility.jpg",
    imageAlt: "Automated electronics sorting and recycling facility interior",
  },
  {
    number: "05",
    slug: "metal-recovery",
    href: "/services/metal-recovery",
    title: "Metal Recovery & Recycling",
    shortDesc:
      "High-value recovery and segregation of copper, brass, aluminium, iron, steel and mixed metallic streams.",
    description:
      "We recover and organise ferrous and non-ferrous metals from dismantled electronics and industrial scrap, transforming mixed discarded material into clean feedstock for manufacturing supply chains.",
    serves: "Industrial manufacturing units, OEMs, electrical contractors and scrap suppliers.",
    highlights: [
      "Copper wire, cables and electrical windings",
      "Aluminium frames, heat sinks and industrial extrusions",
      "Brass fittings, connectors and electronic terminals",
      "Iron, steel and sorted mixed metal scrap streams",
    ],
    image: "/images/materials-ewaste.jpg",
    imageAlt: "Close-up of copper traces, gold pins and metallic components on circuit boards",
  },
  {
    number: "06",
    slug: "electronics-refurbishment",
    href: "/services/electronics-refurbishment",
    title: "Electronics Testing & Refurbishment",
    shortDesc:
      "Technical testing, repair and lifecycle extension for viable laptops, desktops and enterprise electronics.",
    description:
      "Before any asset is dismantled, we assess its potential for responsible reuse — performing inspection, component testing and refurbishment so functioning hardware serves another productive lifecycle.",
    serves: "Startups, SMEs, institutions and corporate IT refresh programs.",
    highlights: [
      "Multi-point technical inspection and diagnostic evaluation",
      "Repair, component replacement and functional testing",
      "Reduces upstream raw material demand through reuse",
      "Seamless handoff to recycling for unrepairable units",
    ],
    image: "/images/stage-03-refurbishment.jpg",
    imageAlt: "Pristine electronics testing and refurbishment workstation",
  },
  {
    number: "07",
    slug: "industrial-scrap-procurement",
    href: "/services#industrial-scrap",
    title: "Industrial Scrap Procurement",
    shortDesc:
      "B2B procurement of recyclable electronic, electrical and metallic scrap from industrial operations.",
    description:
      "We work with factories, assembly units and commercial facilities to procure surplus components, production rejects, wiring and recyclable metallic materials on flexible schedules.",
    serves: "Electronics manufacturers, fabrication plants, warehouses and industrial estates.",
    highlights: [
      "Commercial valuation grounded in material category and condition",
      "Mixed industrial scrap sorting and stream recovery",
      "Recurring procurement agreements for steady generation volumes",
      "Clean, reliable pickup coordination",
    ],
    image: "/images/stage-02-inspection.jpg",
    imageAlt: "Industrial material weighing and procurement bay",
  },
  {
    number: "08",
    slug: "material-segregation",
    href: "/services#material-segregation",
    title: "Material Segregation & Resource Recovery",
    shortDesc:
      "Precision sorting that converts mixed discarded electronics into clean, traceable secondary raw materials.",
    description:
      "Value in the circular economy depends on separation quality. Our segregation workflow isolates metallic, electronic, reusable and residual fractions so each stream moves into its highest-value pathway.",
    serves: "Electronic markets, aggregators, corporate campuses and institutional partners.",
    highlights: [
      "High-clarity separation across electronic and metal streams",
      "Improved material recovery efficiency compared to mixed disposal",
      "Dedicated screening for reusable sub-assemblies",
      "Circular feedstock alignment with manufacturing partners",
    ],
    image: "/images/stage-06-circular.jpg",
    imageAlt: "Segregated copper coils and aluminium ingots ready for circular reuse",
  },
];

export const INDUSTRIES = [
  {
    number: "01",
    title: "Multinational Corporations",
    desc: "Structured, documentation-friendly e-waste retirement and recurring sustainability partnerships aligned with corporate governance.",
    partnership: "Recurring multi-site pickup & procurement contracts.",
  },
  {
    number: "02",
    title: "IT & Technology Companies",
    desc: "Lifecycle management for laptops, servers, networking hardware and office peripherals across rapid hardware refresh cycles.",
    partnership: "ITAD triage, data sanitisation workflows & reuse recovery.",
  },
  {
    number: "03",
    title: "Startups & SMEs",
    desc: "Flexible, low-friction collection for growing teams retiring legacy equipment without enterprise overhead.",
    partnership: "On-demand clearances & refurbishment pathways.",
  },
  {
    number: "04",
    title: "Corporate Offices",
    desc: "Clean, discreet removal of desktops, monitors, printers, cabling and office electricals with minimal workplace disruption.",
    partnership: "Scheduled quarterly or annual office refresh pickups.",
  },
  {
    number: "05",
    title: "Electronics Manufacturers",
    desc: "Responsible procurement of assembly rejects, PCB offcuts, wiring, housings and recoverable metallic production scrap.",
    partnership: "Continuous industrial material recovery loops.",
  },
  {
    number: "06",
    title: "Electronic Retailers & Local Markets",
    desc: "Reliable aggregation and segregation partnerships for unsold stock, faulty units, components and market-generated e-waste.",
    partnership: "Regular commercial procurement & category sorting.",
  },
  {
    number: "07",
    title: "Educational Institutions",
    desc: "Responsible retirement of computer labs, projection gear and campus electronics with reuse evaluation where suitable.",
    partnership: "Academic year-end decommissioning drives.",
  },
  {
    number: "08",
    title: "Telecommunications Companies",
    desc: "Recovery of copper cabling, switching hardware, routers, rack modules and retired network infrastructure.",
    partnership: "Bulk infrastructure dismantling & metal recovery.",
  },
  {
    number: "09",
    title: "Industrial & Manufacturing Units",
    desc: "Handling of electrical panels, motors, control boards, ferrous and non-ferrous scrap from operational plants.",
    partnership: "Long-term scrap procurement & recovery agreements.",
  },
  {
    number: "10",
    title: "Government & Institutional Organisations",
    desc: "Transparent collection, inspection and material segregation aligned with verified applicable permissions and tender requirements.",
    partnership: "Structured institutional disposal programs.",
  },
] as const;

export interface MaterialItem {
  name: string;
  category: "ewaste" | "metals";
  code: string;
  description: string;
  recoveryNote: string;
}

export const MATERIALS: MaterialItem[] = [
  {
    name: "Computers & Desktops",
    category: "ewaste",
    code: "EW-01",
    description: "Complete tower units, mini PCs, workstations and office terminals.",
    recoveryNote: "Evaluated for component reuse, refurbishment or material dismantling.",
  },
  {
    name: "Laptops & Notebooks",
    category: "ewaste",
    code: "EW-02",
    description: "Enterprise fleets, damaged notebooks and end-of-cycle portable systems.",
    recoveryNote: "Prioritised for diagnostics, data sanitisation and second-life refurbishment.",
  },
  {
    name: "Servers & Networking Equipment",
    category: "ewaste",
    code: "EW-03",
    description: "Rack servers, switches, routers, firewalls and enterprise storage units.",
    recoveryNote: "High metal and component value; screened carefully before dismantling.",
  },
  {
    name: "Printers & Peripherals",
    category: "ewaste",
    code: "EW-04",
    description: "Office printers, scanners, keyboards, mice, docks and external drives.",
    recoveryNote: "Segregated into plastics, motors, boards and metallic sub-assemblies.",
  },
  {
    name: "Circuit Boards & PCBs",
    category: "ewaste",
    code: "EW-05",
    description: "Motherboards, server boards, telecom boards and mixed industrial PCBs.",
    recoveryNote: "Routed into specialised recovery channels for embedded material value.",
  },
  {
    name: "Electronic Components",
    category: "ewaste",
    code: "EW-06",
    description: "Connectors, power supplies, modules, heat sinks and surplus assembly parts.",
    recoveryNote: "Sorted by composition to preserve recoverable metallic fractions.",
  },
  {
    name: "Wires & Cables",
    category: "ewaste",
    code: "EW-07",
    description: "Power cords, data cables, telecom lines and insulated industrial harnesses.",
    recoveryNote: "Processed for clean conductor recovery and insulation segregation.",
  },
  {
    name: "Communication Equipment",
    category: "ewaste",
    code: "EW-08",
    description: "Base station modules, desk phones, modems and transmission hardware.",
    recoveryNote: "Dismantled into PCBs, enclosures and recoverable connectors.",
  },
  {
    name: "Copper",
    category: "metals",
    code: "MT-01",
    description: "Bare copper, insulated copper cable, windings, busbars and industrial offcuts.",
    recoveryNote: "High-priority non-ferrous stream returning to industrial feedstock.",
  },
  {
    name: "Brass",
    category: "metals",
    code: "MT-02",
    description: "Electrical terminals, connectors, valves, fittings and machined components.",
    recoveryNote: "Segregated cleanly to retain alloy integrity for downstream recycling.",
  },
  {
    name: "Aluminium",
    category: "metals",
    code: "MT-03",
    description: "Heat sinks, equipment chassis, extrusions, frames and industrial sheet scrap.",
    recoveryNote: "Lightweight, infinitely recyclable structural metal stream.",
  },
  {
    name: "Iron",
    category: "metals",
    code: "MT-04",
    description: "Ferrous frames, heavy equipment housings, transformers and structural parts.",
    recoveryNote: "Sorted for bulk ferrous recycling channels.",
  },
  {
    name: "Steel",
    category: "metals",
    code: "MT-05",
    description: "Server racks, cabinets, stainless enclosures and fabricated brackets.",
    recoveryNote: "Separated cleanly from non-ferrous and electronic fractions.",
  },
  {
    name: "Mixed Metal Scrap",
    category: "metals",
    code: "MT-06",
    description: "Combined ferrous and non-ferrous industrial or electronic metal lots.",
    recoveryNote: "Undergoes staged segregation to maximise recovered value.",
  },
];

export const COMPLIANCE_PLACEHOLDERS = [
  {
    title: "IEC Registration",
    authority: "Directorate General of Foreign Trade (Confirm issuing details)",
    reference: "[ADD VERIFIED IEC NUMBER]",
    issueDate: "[ISSUE DATE]",
    validity: "[VALIDITY / STATUS]",
    scope: "Confirm entity applicability and current active scope before public display.",
  },
  {
    title: "LMPC Registration",
    authority: "Legal Metrology Packaged Commodities (Confirm authority)",
    reference: "[ADD VERIFIED LMPC NUMBER]",
    issueDate: "[ISSUE DATE]",
    validity: "[VALIDITY / STATUS]",
    scope: "Confirm current validity and applicable operational entity before publication.",
  },
  {
    title: "EPR Credentials",
    authority: "Extended Producer Responsibility — CPCB Portal (Confirm scope)",
    reference: "[ADD VERIFIED EPR REGISTRATION]",
    issueDate: "[ISSUE DATE]",
    validity: "[VALIDITY / STATUS]",
    scope: "Attach verified scope covering applicable electronic waste categories only.",
  },
  {
    title: "CPCB / SPCB Permissions (CTE, CTO & Authorisation)",
    authority: "Central / State Pollution Control Board (Confirm issuing board)",
    reference: "[ADD VERIFIED AUTHORISATION NO.]",
    issueDate: "[ISSUE DATE]",
    validity: "[VALIDITY DATE]",
    scope: "Display exact verified CTE, CTO and e-waste authorisation documents once confirmed.",
  },
] as const;

export interface ProjectCaseStudy {
  slug: string;
  isSamplePlaceholder: boolean;
  title: string;
  industryCategory: string;
  summary: string;
  materialsHandled: string[];
  servicesProvided: string[];
  scope: string;
  outcomeNote: string;
  dateLabel: string;
  image: string;
}

export const PROJECTS_CMS: ProjectCaseStudy[] = [
  {
    slug: "sample-corporate-it-refresh",
    isSamplePlaceholder: true,
    title: "[Sample Slot] Enterprise Campus IT Refresh",
    industryCategory: "IT & Technology Companies",
    summary:
      "Editable CMS slot ready for a verified corporate IT asset retirement and refurbishment engagement once project documentation is approved for publication.",
    materialsHandled: ["Laptops", "Desktops", "Monitors", "Networking Gear"],
    servicesProvided: ["E-Waste Collection", "ITAD Triage", "Refurbishment Evaluation"],
    scope: "[Add verified scope of work — e.g. pickup locations, asset counts and handling protocol.]",
    outcomeNote: "[Add verified outcomes only — no unverified tonnage or emission figures.]",
    dateLabel: "Pending Verification",
    image: "/images/stage-02-inspection.jpg",
  },
  {
    slug: "sample-industrial-metal-recovery",
    isSamplePlaceholder: true,
    title: "[Sample Slot] Manufacturing Scrap Recovery Program",
    industryCategory: "Industrial & Manufacturing Units",
    summary:
      "Editable CMS slot designed for recurring procurement and segregation of metallic and electronic production offcuts from an industrial partner.",
    materialsHandled: ["Copper", "Aluminium", "Brass", "PCBs"],
    servicesProvided: ["Industrial Scrap Procurement", "Material Segregation", "Metal Recovery"],
    scope: "[Add verified facility schedule, material streams and downstream recovery channels.]",
    outcomeNote: "[Add verified client-approved results or case study summary.]",
    dateLabel: "Pending Verification",
    image: "/images/materials-ewaste.jpg",
  },
  {
    slug: "sample-electronics-market-aggregation",
    isSamplePlaceholder: true,
    title: "[Sample Slot] Commercial Electronics Stream Consolidation",
    industryCategory: "Electronic Retailers & Local Markets",
    summary:
      "Editable CMS slot for showcasing structured collection and responsible sorting across commercial electronic markets and distribution hubs.",
    materialsHandled: ["Circuit Boards", "Wires & Cables", "Mixed Metal Scrap"],
    servicesProvided: ["Collection & Procurement", "Segregation", "Electronics Recycling"],
    scope: "[Add verified collection frequency, geography and segregation criteria.]",
    outcomeNote: "[Add verified qualitative or quantitative outcomes once approved.]",
    dateLabel: "Pending Verification",
    image: "/images/stage-06-circular.jpg",
  },
];

export const MATERIAL_CATEGORIES = [
  "Computers & Desktops",
  "Laptops & Notebooks",
  "Servers & Networking Equipment",
  "Printers & Peripherals",
  "Circuit Boards & PCBs",
  "Electronic Components",
  "Wires & Cables",
  "Communication Equipment",
  "Copper",
  "Brass",
  "Aluminium",
  "Iron & Steel",
  "Mixed Metal Scrap",
  "Other Recoverable Materials",
] as const;

export const ENQUIRY_UNITS = ["KG", "MT", "Units"] as const;
export const ENQUIRY_CONDITIONS = ["Working", "Non-Working", "Damaged", "Mixed Scrap"] as const;
export const ENQUIRY_REQUIREMENTS = [
  "Collection",
  "Procurement",
  "Recycling",
  "Refurbishment",
  "Metal Recovery",
  "Other",
] as const;
export const ENQUIRY_FREQUENCIES = ["One-Time", "Recurring"] as const;
export const CONTACT_METHODS = ["Phone", "Email", "WhatsApp"] as const;
