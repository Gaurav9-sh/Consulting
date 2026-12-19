import type {
  BlogDTO,
  ClientDTO,
  ProjectDTO,
  ServiceDTO,
  SiteSettingsDTO,
  TestimonialDTO,
} from "@/types";

export const DEFAULT_SITE_SETTINGS: SiteSettingsDTO = {
  companyName: "Solis Hospitality",
  tagline: "Building, Scaling & Sustaining Profitable Food Brands",
  logo: "",
  favicon: "",
  phone: "+91 98200 45120",
  email: "hello@solishospitality.com",
  address:
    "Level 6, Peninsula Business Park, Lower Parel, Mumbai, Maharashtra 400013",
  socialLinks: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
    twitter: "https://x.com",
  },
  heroContent: {
    badge: "India & Global F&B Advisory",
    headline: "We Build, Scale & Sustain",
    highlightedText: "High-Margin Food Brands.",
    subheadline:
      "From concept validation, culinary R&D, and commercial kitchen engineering to multi-city franchise expansion—we architect hospitality businesses that run on systems, not daily stress.",
    primaryCtaLabel: "Explore Our Services",
    secondaryCtaLabel: "Let's Talk",
    heroImage:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85",
  },
  expertiseContent: {
    headline: "We Build Brands That Scale on Systems, Not Stress.",
    description:
      "Great food alone does not build a multi-outlet brand. Sustainable hospitality enterprises require airtight unit economics, standardized recipes, lean kitchen workflows, and repeatable franchise playbooks.",
    yearsLabel: "15+ Years of Hospitality Mastery",
    summary:
      "Our multidisciplinary team of culinary innovators, kitchen architects, financial analysts, and expansion strategists partner with founders from day zero through national and international rollout.",
  },
  clientCountLabel: "550+ Brands",
  statistics: [
    { label: "Projects Completed", value: 550, suffix: "+" },
    { label: "Years of Experience", value: 15, suffix: "+" },
    { label: "Client Success Ratio", value: 94, suffix: "%" },
    { label: "Countries Served", value: 12, suffix: "+" },
  ],
  footerContent: {
    description:
      "Full-stack hospitality and restaurant consulting partner helping QSR startups, cafes, fine diners, and international food brands build, scale, and sustain profitable outlets.",
    copyrightText:
      "© 2026 Solis Hospitality Consulting Pvt. Ltd. All rights reserved.",
  },
  seoDefaults: {
    metaTitle: "Solis Hospitality | Restaurant & F&B Consulting Agency",
    metaDescription:
      "End-to-end restaurant consulting, menu engineering, kitchen planning, SOP development, and franchise expansion across India and global markets.",
    ogImage:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
  },
};

export const DEFAULT_SERVICES: Omit<ServiceDTO, "_id">[] = [
  // BUILD (9 services)
  {
    title: "Business Modeling",
    slug: "business-modeling",
    category: "Build",
    shortDescription:
      "Validate your restaurant concept with structured revenue projections, format selection, CAPEX planning, and break-even analysis.",
    fullDescription:
      "Before leasing real estate or buying kitchen equipment, your hospitality concept needs a stress-tested commercial blueprint. Our Business Modeling practice transforms creative food ideas into bankable, investor-ready operational models tailored to your target city, format, and price-point.",
    features: [
      "Concept-to-market feasibility & catchment profiling",
      "CAPEX & OPEX capital allocation roadmap",
      "Format selection (QSR, Kiosk, Cloud Kitchen, Dine-in)",
      "36-month P&L, cash flow, and payback modeling",
    ],
    problemsSolved: [
      "Over-investing in prime real estate without unit-level ROI clarity",
      "Underestimating working capital and pre-opening burn",
      "Mismatch between menu pricing and neighborhood spending power",
    ],
    methodology: [
      {
        step: "01",
        title: "Market & Format Audit",
        description:
          "Evaluate target demographics, delivery density, competitive white space, and ideal store footprint.",
      },
      {
        step: "02",
        title: "Financial Architecture",
        description:
          "Build granular cost-of-goods, labor, rent-to-revenue, and break-even sensitivity models.",
      },
      {
        step: "03",
        title: "Launch Blueprint",
        description:
          "Deliver a phased investment schedule and milestone tracker for founding teams and investors.",
      },
    ],
    benefits: [
      "De-risk capital deployment before signing leases",
      "Clear break-even timelines and margin targets",
      "Investor-grade deck and financial model",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    icon: "Briefcase",
    displayOrder: 1,
    status: "Published",
    seo: {
      metaTitle: "Restaurant Business Modeling | Solis Hospitality",
      metaDescription:
        "Feasibility studies, CAPEX planning, and P&L architecture for new food & beverage startups.",
    },
  },
  {
    title: "Menu Engineering",
    slug: "menu-engineering",
    category: "Build",
    shortDescription:
      "Design high-margin, operationally lean menus using food cost psychology, SKU rationalization, and hero-dish positioning.",
    fullDescription:
      "Your menu is both your primary sales engine and your biggest operational cost driver. We engineer menus that delight guests while keeping food costs tightly controlled, minimizing prep complexity, and spotlighting high-contribution hero items.",
    features: [
      "Contribution margin & popularity matrix analysis",
      "Cross-utilization of core ingredients to slash wastage",
      "Dine-in & aggregator pricing architecture",
      "Visual menu hierarchy & upsell combo engineering",
    ],
    problemsSolved: [
      "Bloated menus causing slow ticket times and high inventory spoilage",
      "Best-selling dishes delivering razor-thin margins",
      "Low average order value (AOV) across delivery platforms",
    ],
    methodology: [
      {
        step: "01",
        title: "SKU & Margin Mapping",
        description:
          "Analyze every dish for raw food cost, prep minutes, and contribution margin.",
      },
      {
        step: "02",
        title: "Combo & Pricing Architecture",
        description:
          "Structure anchor items, add-ons, and high-margin pairings to lift ticket size.",
      },
      {
        step: "03",
        title: "Commercial Menu Testing",
        description:
          "Validate portion weights, packaging stability, and speed of service during live trials.",
      },
    ],
    benefits: [
      "Reduce raw food cost by 4%–8% without compromising quality",
      "Faster kitchen ticket times during peak hours",
      "Higher average order value in dine-in and delivery",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    icon: "UtensilsCrossed",
    displayOrder: 2,
    status: "Published",
  },
  {
    title: "Business Processes and SOPs",
    slug: "business-processes-and-sops",
    category: "Build",
    shortDescription:
      "Eliminate founder dependency with documented kitchen, service, hygiene, inventory, and cash-control SOP manuals.",
    fullDescription:
      "A restaurant cannot scale if critical knowledge lives only in the founder's or head chef's head. We author visual, role-specific Standard Operating Procedures that make every shift predictable, auditable, and repeatable across outlets.",
    features: [
      "Opening, shift-change, and closing checklists",
      "Food safety, FSSAI/HACCP hygiene & cold-chain logs",
      "Inventory par-level, FIFO, and variance audit SOPs",
      "POS billing, cash reconciliation, and guest recovery playbooks",
    ],
    problemsSolved: [
      "Inconsistent food taste across morning and evening shifts",
      "Pilferage, inventory shrinkage, and unrecorded wastage",
      "High dependency on irreplaceable senior kitchen staff",
    ],
    methodology: [
      {
        step: "01",
        title: "Workflow Shadowing",
        description:
          "Map every touchpoint from vendor receiving to final plate pass and billing.",
      },
      {
        step: "02",
        title: "Visual SOP Authoring",
        description:
          "Create step-by-step illustrated station guides, portion charts, and audit sheets.",
      },
      {
        step: "03",
        title: "Floor Rollout & Audits",
        description:
          "Implement daily digital or printed checklists with supervisor sign-off routines.",
      },
    ],
    benefits: [
      "Consistent guest experience regardless of shift staff",
      "Faster onboarding of new team members",
      "Audit-ready compliance and tighter pilferage control",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    icon: "ClipboardCheck",
    displayOrder: 3,
    status: "Published",
  },
  {
    title: "Recipe Research and Development",
    slug: "recipe-research-and-development",
    category: "Build",
    shortDescription:
      "Culinary innovation, standardized gram-accurate recipes, shelf-life engineering, and chef-independent base sauces.",
    fullDescription:
      "Our culinary R&D studio develops signature recipes engineered for both memorable flavor and commercial scalability. Every recipe is calibrated to gram-level weights, batch yields, reheating tolerances, and delivery packaging durability.",
    features: [
      "Custom signature dish & beverage creation",
      "Gram-accurate standardized recipe cards with yield %",
      "Base gravy, premix, and commissary-friendly R&D",
      "Packaging & 45-minute delivery retention trials",
    ],
    problemsSolved: [
      "Recipes that taste great once but fail under rush-hour volume",
      "Soggy or temperature-compromised delivery orders",
      "Flavor drift when expanding to a second or third kitchen",
    ],
    methodology: [
      {
        step: "01",
        title: "Flavor & Format Brief",
        description:
          "Align culinary direction with brand story, equipment footprint, and target COGS.",
      },
      {
        step: "02",
        title: "Bench Trials & Sensory Tasting",
        description:
          "Iterate flavor profiles, textures, and plating across multiple tasting rounds.",
      },
      {
        step: "03",
        title: "Standardization Dossier",
        description:
          "Lock ingredient specs, exact weights, holding times, and visual assembly guides.",
      },
    ],
    benefits: [
      "Distinctive hero dishes that drive word-of-mouth",
      "Chef-independent consistency across shifts",
      "Predictable food cost per plate",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    icon: "ChefHat",
    displayOrder: 4,
    status: "Published",
  },
  {
    title: "Procurement and Supply Chain",
    slug: "procurement-and-supply-chain",
    category: "Build",
    shortDescription:
      "Establish reliable vendor networks, rate contracts, central kitchen logistics, and automated inventory reorder frameworks.",
    fullDescription:
      "Supply chain volatility can quietly erode restaurant margins. We build resilient multi-vendor procurement networks, negotiate rate cards, and design central-kitchen-to-outlet dispatch systems that protect quality and cost.",
    features: [
      "Verified vendor discovery & backup supplier onboarding",
      "Quality specification sheets for raw & packaging items",
      "Central commissary & hub-and-spoke distribution design",
      "Par-level, reorder point, and food-cost variance tracking",
    ],
    problemsSolved: [
      "Sudden raw material price spikes and stockouts",
      "Inconsistent ingredient grades between deliveries",
      "Manual, error-prone purchasing across outlets",
    ],
    methodology: [
      {
        step: "01",
        title: "BOM Consolidation",
        description:
          "Aggregate Bill of Materials across all menu items to identify bulk leverage.",
      },
      {
        step: "02",
        title: "Vendor Qualification",
        description:
          "Audit suppliers for FSSAI compliance, cold-chain reliability, and credit terms.",
      },
      {
        step: "03",
        title: "Procurement Playbook",
        description:
          "Deploy ordering schedules, receiving checklists, and rate-lock contracts.",
      },
    ],
    benefits: [
      "Lower landed ingredient costs via consolidated buying",
      "Zero stockouts on signature menu items",
      "Seamless supply readiness for new outlet openings",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    icon: "PackageCheck",
    displayOrder: 5,
    status: "Published",
  },
  {
    title: "Team Training",
    slug: "team-training",
    category: "Build",
    shortDescription:
      "Structured pre-opening culinary bootcamps, FOH hospitality training, and shift-leader certification programs.",
    fullDescription:
      "Even the sharpest SOPs fail without a confident, well-trained crew. We conduct hands-on culinary, service, hygiene, and POS training prior to launch so your team opens with opening-day precision.",
    features: [
      "Hands-on kitchen line & batch-prep bootcamps",
      "Front-of-house hospitality & suggestive selling scripts",
      "POS, KDS, and aggregator dispatch training",
      "Store manager & shift-lead certification assessments",
    ],
    problemsSolved: [
      "Chaotic opening weeks and negative early guest reviews",
      "Slow ticket assembly and communication gaps between FOH and BOH",
      "High staff attrition due to unclear expectations",
    ],
    methodology: [
      {
        step: "01",
        title: "Role Competency Matrix",
        description:
          "Define exact station skills required for cooks, baristas, servers, and managers.",
      },
      {
        step: "02",
        title: "Live Kitchen & Floor Drills",
        description:
          "Run simulated peak-hour rushes and dry runs before public launch.",
      },
      {
        step: "03",
        title: "Sign-off & Handover",
        description:
          "Certify team readiness with practical evaluations and training video libraries.",
      },
    ],
    benefits: [
      "Smooth, confident grand opening from day one",
      "Higher staff retention and morale",
      "Consistent hospitality standards across every shift",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80",
    icon: "Users",
    displayOrder: 6,
    status: "Published",
  },
  {
    title: "Kitchen Planning",
    slug: "kitchen-planning",
    category: "Build",
    shortDescription:
      "Ergonomic CAD commercial kitchen layouts, MEP engineering coordination, equipment BOQs, and throughput optimization.",
    fullDescription:
      "Commercial kitchens are high-pressure production floors. We engineer smart, compact kitchen layouts that maximize throughput per square foot, eliminate cross-traffic bottlenecks, and optimize equipment CAPEX.",
    features: [
      "2D/CAD ergonomic zoning (Receiving, Prep, Hot Line, Pass, Dish)",
      "Equipment sizing & itemized commercial BOQ",
      "MEP coordination (Exhaust, Fresh Air, Gas, Drainage, Electrical)",
      "Food-safety compliant workflow separation",
    ],
    problemsSolved: [
      "Expensive over-sized kitchens burning unnecessary rent",
      "Staff collisions, heat buildup, and exhaust failures",
      "Buying mismatched or oversized commercial appliances",
    ],
    methodology: [
      {
        step: "01",
        title: "Menu-to-Equipment Mapping",
        description:
          "Translate peak-hour cover forecasts into exact cooking line capacity.",
      },
      {
        step: "02",
        title: "CAD Zoning & MEP Drawings",
        description:
          "Design space-efficient layouts with full utility load specifications.",
      },
      {
        step: "03",
        title: "Vendor Coordination & Commissioning",
        description:
          "Supervise fabrication, installation, and equipment testing on site.",
      },
    ],
    benefits: [
      "Up to 25% space optimization in compact QSR and cloud kitchens",
      "Lower utility and equipment maintenance costs",
      "Faster order dispatch under peak load",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    icon: "Compass",
    displayOrder: 7,
    status: "Published",
  },
  {
    title: "Branding and Design",
    slug: "branding-and-design",
    category: "Build",
    shortDescription:
      "Memorable F&B brand positioning, visual identity, delivery packaging systems, and spatial brand storytelling.",
    fullDescription:
      "In a crowded dining and delivery marketplace, customers eat with their eyes first. We craft cohesive hospitality identities—from naming and logo systems to unboxing-worthy takeaway packaging and spatial signage.",
    features: [
      "Brand positioning, tone of voice & story architecture",
      "Logo suite, color system, typography & brand book",
      "Structural & graphic takeaway packaging design",
      "In-store environmental graphics, uniforms & menu design",
    ],
    problemsSolved: [
      "Generic brand presence lost among hundreds of aggregator listings",
      "Disjointed look between physical outlet and online storefront",
      "Uninspiring packaging that hurts repeat recall",
    ],
    methodology: [
      {
        step: "01",
        title: "Brand Discovery",
        description:
          "Define target persona, cultural cues, and visual differentiation.",
      },
      {
        step: "02",
        title: "Identity & Packaging Creation",
        description:
          "Design flagship visual assets, menu collateral, and eco-smart packaging.",
      },
      {
        step: "03",
        title: "Production Guidelines",
        description:
          "Deliver print-ready files and store rollout brand guidelines.",
      },
    ],
    benefits: [
      "Instant brand recall on streets and delivery apps",
      "Higher perceived value supporting premium pricing",
      "Ready-to-replicate brand assets for future franchisees",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    icon: "Palette",
    displayOrder: 8,
    status: "Published",
  },
  {
    title: "Marketing and Strategy",
    slug: "marketing-and-strategy",
    category: "Build",
    shortDescription:
      "Omnichannel launch playbooks, aggregator growth optimization, local store marketing, and retention engines.",
    fullDescription:
      "Opening your doors is only half the battle—filling seats and winning repeat delivery orders requires disciplined hospitality marketing. We build practical pre-launch buzz, influencer seeding, and high-ROAS aggregator funnels.",
    features: [
      "90-day pre-launch & grand opening campaign calendar",
      "Zomato / Swiggy / Uber Eats listing & conversion optimization",
      "Creator tastings, hyperlocal activations & PR outreach",
      "CRM, loyalty & repeat-order WhatsApp/email retention loops",
    ],
    problemsSolved: [
      "Quiet opening months with low footfall",
      "Burning ad budgets on aggregators without profitable ROAS",
      "Low repeat customer rates after first trial",
    ],
    methodology: [
      {
        step: "01",
        title: "Audience & Funnel Audit",
        description:
          "Identify high-intent local customer pockets and hero dish hooks.",
      },
      {
        step: "02",
        title: "Launch Activation",
        description:
          "Execute creator previews, neighborhood sampling, and digital visibility sprints.",
      },
      {
        step: "03",
        title: "Retention Optimization",
        description:
          "Track CAC, repeat ratio, and ticket size weekly to compound organic demand.",
      },
    ],
    benefits: [
      "Strong opening-month revenue momentum",
      "Higher conversion rates on food delivery platforms",
      "Sustainable repeat customer base",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    icon: "Megaphone",
    displayOrder: 9,
    status: "Published",
  },

  // SCALE (6 services)
  {
    title: "Go-To-Market Strategy",
    slug: "go-to-market-strategy",
    category: "Scale",
    shortDescription:
      "City-by-city expansion sequencing, cluster mapping, and territory launch playbooks for multi-outlet brands.",
    fullDescription:
      "Expanding into new cities requires calculated market entry rather than guesswork. Our Go-To-Market Strategy maps high-potential neighborhoods, central kitchen radiuses, and localized pricing so your brand lands strong in every new market.",
    features: [
      "City prioritization & catchment demand scoring",
      "Hub-and-spoke store rollout sequencing",
      "Regional menu & pricing localization matrix",
      "Launch marketing & local supply readiness checklist",
    ],
    problemsSolved: [
      "Opening isolated outlets too far from supply hubs",
      "Misreading regional taste preferences and price elasticity",
      "Diluted marketing impact across scattered locations",
    ],
    methodology: [
      {
        step: "01",
        title: "Territory Intelligence",
        description:
          "Score target cities on rental benchmarks, aggregator volume, and brand fit.",
      },
      {
        step: "02",
        title: "Cluster Architecture",
        description:
          "Plan dense flagship + satellite QSR clusters to optimize logistics and marketing.",
      },
      {
        step: "03",
        title: "90-Day City Entry Playbook",
        description:
          "Coordinate site selection, vendor onboarding, hiring, and city launch campaigns.",
      },
    ],
    benefits: [
      "Faster ramp-up to target daily covers in new cities",
      "Shared logistics and marketing efficiencies",
      "Disciplined capital allocation across territories",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    icon: "Target",
    displayOrder: 10,
    status: "Published",
  },
  {
    title: "Financial Modeling",
    slug: "financial-modeling",
    category: "Scale",
    shortDescription:
      "Multi-unit financial forecasting, franchisor-franchisee P&L splits, and institutional investor data-room models.",
    fullDescription:
      "Scaling from two outlets to twenty changes your cost structure entirely—corporate overheads, commissary investments, and royalty streams come into play. We build dynamic multi-unit financial models built for boardrooms and investors.",
    features: [
      "Multi-outlet consolidated P&L, balance sheet & cash flow",
      "COCO vs. FOFO vs. FOCO scenario modeling",
      "Corporate overhead & central kitchen leverage projections",
      "Investor pitch financial appendices & valuation sensitivity",
    ],
    problemsSolved: [
      "Scaling top-line revenue while corporate EBITDA shrinks",
      "Unclear franchise fee and royalty structures",
      "Lack of financial rigor during seed or Series-A fundraising",
    ],
    methodology: [
      {
        step: "01",
        title: "Historical Data Audit",
        description:
          "Benchmark existing flagship stores across COGS, labor, rent, and utilities.",
      },
      {
        step: "02",
        title: "Dynamic Scenario Engine",
        description:
          "Model store rollout pacing, royalty income, and working capital requirements.",
      },
      {
        step: "03",
        title: "Board & Investor Readiness",
        description:
          "Package clean executive dashboards and unit-cohort sensitivity tables.",
      },
    ],
    benefits: [
      "Crystal-clear visibility into cash burn and runway",
      "Balanced economics that protect both brand and franchisee",
      "Stronger credibility with institutional and angel investors",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    icon: "LineChart",
    displayOrder: 11,
    status: "Published",
  },
  {
    title: "Unit Economics",
    slug: "unit-economics",
    category: "Scale",
    shortDescription:
      "Optimize store-level contribution margins, rent-to-revenue ratios, payback periods, and channel profitability.",
    fullDescription:
      "You cannot scale broken unit economics. Before replicating your outlet across cities, we dissect every rupee of store-level revenue and expense to ensure healthy EBITDA, fast payback, and resilience against aggregator commissions.",
    features: [
      "Channel-wise profitability (Dine-in vs. Takeaway vs. Aggregators)",
      "Food cost, labor %, and rent-to-sales benchmarking",
      "Store payback period & IRR optimization",
      "Minimum viable daily sales (MVDS) threshold mapping",
    ],
    problemsSolved: [
      "High order volume masking negative delivery margins",
      "Slow payback periods discouraging franchise partners",
      "Uncontrolled discounting eroding store EBITDA",
    ],
    methodology: [
      {
        step: "01",
        title: "Store P&L Teardown",
        description:
          "Audit POS exports, aggregator payouts, and vendor bills at SKU level.",
      },
      {
        step: "02",
        title: "Margin Engineering",
        description:
          "Restructure combos, shift staffing rosters, and direct-ordering incentives.",
      },
      {
        step: "03",
        title: "Target Unit Scorecard",
        description:
          "Lock a repeatable 18%–24% store EBITDA benchmark before rapid expansion.",
      },
    ],
    benefits: [
      "Healthy store-level payback under 18–24 months",
      "Protected margins across both dine-in and delivery",
      "Compelling ROI story for prospective franchisees",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=1200&q=80",
    icon: "Calculator",
    displayOrder: 12,
    status: "Published",
  },
  {
    title: "Franchise Modeling",
    slug: "franchise-modeling",
    category: "Scale",
    shortDescription:
      "Structure win-win FOFO, FOCO, and Master Franchise frameworks with balanced fee, royalty, and supply economics.",
    fullDescription:
      "Franchising fails when only the franchisor wins—or when the brand gives away too much control. We design transparent, legally aligned franchise business models that attract serious investors while safeguarding brand standards.",
    features: [
      "FOFO, FOCO, and Area/Master Franchise model structuring",
      "Franchise fee, royalty %, and marketing fund calibration",
      "Investor prospectus, ROI calculator & territory rules",
      "Commercial alignment for central supply & proprietary premixes",
    ],
    problemsSolved: [
      "Franchisees struggling to break even due to heavy royalties",
      "No recurring revenue discipline for the parent brand",
      "Territory disputes and inconsistent store formats",
    ],
    methodology: [
      {
        step: "01",
        title: "Model Selection",
        description:
          "Determine optimal franchise format based on operational complexity and brand stage.",
      },
      {
        step: "02",
        title: "Commercial Structuring",
        description:
          "Balance upfront fees, royalties, supply margins, and partner payback targets.",
      },
      {
        step: "03",
        title: "Franchise Kit Creation",
        description:
          "Produce the Franchise Information Memorandum (FIM) and partner onboarding SOPs.",
      },
    ],
    benefits: [
      "Attractive, defensible ROI for franchise partners",
      "Predictable asset-light revenue for the parent brand",
      "Standardized governance from outlet #1 to #100",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    icon: "Network",
    displayOrder: 13,
    status: "Published",
  },
  {
    title: "Franchise Development",
    slug: "franchise-development",
    category: "Scale",
    shortDescription:
      "Build your franchise ecosystem—partner qualification criteria, onboarding workflows, audit systems, and launch teams.",
    fullDescription:
      "Turning a successful restaurant into a franchise organization requires building internal capability to vet partners, approve sites, train store teams, and enforce brand quality. We architect your complete Franchise Development Engine.",
    features: [
      "Franchisee qualification & financial vetting scorecards",
      "Site selection & landlord evaluation rubric",
      "45-day franchise store launch & handholding calendar",
      "Mystery audits & brand compliance scoring systems",
    ],
    problemsSolved: [
      "Onboarding under-capitalized or misaligned franchise partners",
      "Delayed store launches and inconsistent interiors",
      "Quality dilution across partner-operated outlets",
    ],
    methodology: [
      {
        step: "01",
        title: "Ecosystem Blueprint",
        description:
          "Design the end-to-end journey from lead inquiry to grand opening.",
      },
      {
        step: "02",
        title: "Governance & Audit Tooling",
        description:
          "Create franchise operations manuals, store checklists, and compliance KPIs.",
      },
      {
        step: "03",
        title: "Launch Team Training",
        description:
          "Equip your corporate franchise managers to support multiple concurrent openings.",
      },
    ],
    benefits: [
      "Consistent 45–60 day store launch turnaround",
      "Higher partner satisfaction and multi-unit renewals",
      "Protected brand equity across every territory",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    icon: "Building2",
    displayOrder: 14,
    status: "Published",
  },
  {
    title: "Franchise Expansion",
    slug: "franchise-expansion",
    category: "Scale",
    shortDescription:
      "Accelerate domestic and international outlet rollouts through strategic partner acquisition and territory growth.",
    fullDescription:
      "Once your franchise model and development systems are locked, we help you scale footprint across tier-1, tier-2, and international markets through targeted investor outreach, partner qualification, and expansion pipeline management.",
    features: [
      "Domestic & international master-franchise partner outreach",
      "Franchise discovery pitch decks & investor roadshows",
      "Pipeline qualification & territory allocation strategy",
      "Cross-border adaptation & localization advisory",
    ],
    problemsSolved: [
      "Stalled franchise inquiries that never convert to signed agreements",
      "Entering international markets without local supply or compliance clarity",
      "Unstructured expansion straining corporate bandwidth",
    ],
    methodology: [
      {
        step: "01",
        title: "Growth Pipeline Setup",
        description:
          "Position the franchise proposition for regional multi-unit operators.",
      },
      {
        step: "02",
        title: "Investor Discovery & Vetting",
        description:
          "Qualify prospective partners on capital, real estate access, and operational pedigree.",
      },
      {
        step: "03",
        title: "Territory Rollout Execution",
        description:
          "Support agreement milestones and flagship market launch execution.",
      },
    ],
    benefits: [
      "Faster, higher-quality franchise partner conversions",
      "Structured entry into high-growth Indian & global corridors",
      "Sustainable multi-unit expansion velocity",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
    icon: "Globe",
    displayOrder: 15,
    status: "Published",
  },

  // SUSTAIN (5 services)
  {
    title: "Performance and Business Analysis",
    slug: "performance-and-business-analysis",
    category: "Sustain",
    shortDescription:
      "Deep-dive P&L diagnostics, leakage detection, POS analytics, and turnaround roadmaps for existing outlets.",
    fullDescription:
      "When sales plateau or margins quietly shrink, surface-level fixes rarely work. Our Performance & Business Analysis service conducts a forensic audit of your P&L, food cost variance, labor productivity, and guest feedback to restore profitability.",
    features: [
      "Forensic food cost & theoretical-vs-actual variance audit",
      "Day-part, channel & SKU sales velocity diagnostics",
      "Labor productivity & shift-scheduling optimization",
      "90-day profitability turnaround action plan",
    ],
    problemsSolved: [
      "Busy outlets generating strong revenue but poor net profit",
      "Unexplained gaps between POS sales and inventory consumption",
      "Declining dine-in retention or aggregator ratings",
    ],
    methodology: [
      {
        step: "01",
        title: "30-Day Data Diagnostic",
        description:
          "Analyze POS logs, purchase registers, P&L statements, and guest reviews.",
      },
      {
        step: "02",
        title: "On-Site Operational Audit",
        description:
          "Observe peak shifts, portion discipline, wastage, and service bottlenecks.",
      },
      {
        step: "03",
        title: "Corrective Execution Plan",
        description:
          "Implement targeted cost controls and margin-recovery initiatives with KPI tracking.",
      },
    ],
    benefits: [
      "Identify 3%–7% hidden margin leakage within weeks",
      "Clear weekly management dashboard and accountability",
      "Restored store cash flow and owner peace of mind",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    icon: "BarChart3",
    displayOrder: 16,
    status: "Published",
  },
  {
    title: "Menu Optimization",
    slug: "menu-optimization",
    category: "Sustain",
    shortDescription:
      "Refresh aging menus by pruning deadweight SKUs, updating seasonal heroes, and recalibrating margins against inflation.",
    fullDescription:
      "Consumer palates and ingredient prices evolve every quarter. We conduct periodic Menu Optimization cycles to eliminate low-margin clutter, counter raw-material inflation, and introduce high-converting seasonal additions.",
    features: [
      "Menu matrix Quadrant analysis (Stars, Plowhorses, Puzzles, Dogs)",
      "Inflation-proof recipe & portion recalibration",
      "Seasonal LTO (Limited Time Offer) innovation",
      "Delivery packaging & rating-recovery menu tweaks",
    ],
    problemsSolved: [
      "Slow-moving SKUs tying up fridge space and cash",
      "Rising dairy, oil, or protein costs squeezing gross margins",
      "Menu fatigue among loyal repeat customers",
    ],
    methodology: [
      {
        step: "01",
        title: "Sales & Cost Matrix",
        description:
          "Rank every menu item by unit volume and true gross margin contribution.",
      },
      {
        step: "02",
        title: "Pruning & Re-pricing",
        description:
          "Retire underperformers and adjust pricing or plating on core dishes.",
      },
      {
        step: "03",
        title: "Seasonal Refresh Rollout",
        description:
          "Launch high-margin LTOs supported by updated staff upsell prompts.",
      },
    ],
    benefits: [
      "Immediate gross margin lift across top-selling categories",
      "Leaner kitchen prep and lower spoilage",
      "Renewed guest excitement and social buzz",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    icon: "Sparkles",
    displayOrder: 17,
    status: "Published",
  },
  {
    title: "Monthly Staff Handholding",
    slug: "monthly-staff-handholding",
    category: "Sustain",
    shortDescription:
      "Ongoing monthly culinary and operational mentorship, mystery audits, and KPI reviews to keep opening-day standards intact.",
    fullDescription:
      "Standards naturally drift over months as teams change and shortcuts creep in. Our Monthly Staff Handholding retainer acts as your fractional operations & culinary excellence partner, keeping every outlet audit-ready year-round.",
    features: [
      "Scheduled monthly on-site kitchen & floor audits",
      "Mystery dining & delivery-order quality checks",
      "Monthly food cost, wastage & rating review calls",
      "Real-time corrective coaching for store managers",
    ],
    problemsSolved: [
      "Gradual quality drop 6 months after grand opening",
      "Founders dragged back into daily firefighting",
      "Inconsistent compliance across growing outlet networks",
    ],
    methodology: [
      {
        step: "01",
        title: "Monthly Audit Scoring",
        description:
          "Grade hygiene, recipe adherence, speed of service, and guest hospitality.",
      },
      {
        step: "02",
        title: "On-Floor Coaching",
        description:
          "Correct live shift execution gaps alongside kitchen and service leads.",
      },
      {
        step: "03",
        title: "Executive Health Report",
        description:
          "Deliver trend scorecards and action priorities to brand leadership.",
      },
    ],
    benefits: [
      "Sustained 4.4★+ customer ratings across platforms",
      "Proactive detection of operational drift before revenue drops",
      "Freed-up founder time for strategic brand growth",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80",
    icon: "ShieldCheck",
    displayOrder: 18,
    status: "Published",
  },
  {
    title: "Staff Retraining",
    slug: "staff-retraining",
    category: "Sustain",
    shortDescription:
      "Targeted refresher bootcamps for existing teams to fix taste drift, elevate hospitality, and onboard replacement hires.",
    fullDescription:
      "Hospitality turnover is a reality—new hires trained informally by peers quickly dilute original recipes and service warmth. Our Staff Retraining sprints recalibrate your kitchen and service teams back to gold-standard execution.",
    features: [
      "Culinary calibration & portion-discipline workshops",
      "FOH service speed, table turn & upsell refreshers",
      "Hygiene, safety & equipment-care recertification",
      "Structured buddy-training toolkit for store managers",
    ],
    problemsSolved: [
      "New staff unaware of original recipe weights and plating standards",
      "Declining average check due to passive order-taking",
      "Equipment breakdowns caused by improper cleaning routines",
    ],
    methodology: [
      {
        step: "01",
        title: "Skill-Gap Assessment",
        description:
          "Benchmark current team execution against original brand SOPs.",
      },
      {
        step: "02",
        title: "Intensive Station Retraining",
        description:
          "Deliver practical hands-on coaching during off-peak operational windows.",
      },
      {
        step: "03",
        title: "Practical Certification",
        description:
          "Verify retention through live blind tastings and service role-plays.",
      },
    ],
    benefits: [
      "Restored opening-day food consistency",
      "Higher upsell conversion and warmer guest reviews",
      "Lower equipment repair costs and kitchen waste",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=1200&q=80",
    icon: "RefreshCw",
    displayOrder: 19,
    status: "Published",
  },
  {
    title: "Operational Improvements",
    slug: "operational-improvements",
    category: "Sustain",
    shortDescription:
      "Streamline kitchen throughput, KDS workflows, energy efficiency, and prep-to-pass cycle times for peak profitability.",
    fullDescription:
      "Small operational frictions compound into lost covers and burnt-out teams. We re-engineer kitchen workflows, prep schedules, tech integrations, and dispatch stations to unlock faster service and leaner operating costs.",
    features: [
      "Prep-to-pass time-and-motion studies",
      "KDS, POS, and inventory software workflow optimization",
      "Utility, packaging & waste-reduction engineering",
      "Peak-hour line balancing & dispatch staging redesign",
    ],
    problemsSolved: [
      "25+ minute ticket times during weekend dinner peaks",
      "Delivery rider congestion delaying hot food dispatch",
      "Bloated utility and packaging expenses per order",
    ],
    methodology: [
      {
        step: "01",
        title: "Time & Motion Audit",
        description:
          "Measure prep steps, station reach, and bottlenecks during live peak service.",
      },
      {
        step: "02",
        title: "Workflow Re-engineering",
        description:
          "Rebalance station duties, batch prep timing, and digital order routing.",
      },
      {
        step: "03",
        title: "Throughput Verification",
        description:
          "Track ticket-time compression and peak-hour revenue capacity gains.",
      },
    ],
    benefits: [
      "20%–35% faster peak-hour order turnaround",
      "Higher weekend revenue capacity without extra space",
      "Calmer, more productive kitchen teams",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=1200&q=80",
    icon: "Sliders",
    displayOrder: 20,
    status: "Published",
  },
];

export const DEFAULT_PROJECTS: Omit<ProjectDTO, "_id">[] = [
  {
    brandName: "Podikka",
    slug: "podikka",
    description:
      "Reimagining heritage South Indian flavours into a scalable, high-throughput QSR and packaged condiment format.",
    location: "Bengaluru, India",
    category: "Modern QSR",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "Podikka approached us to translate authentic South Indian podi-infused classics into a crisp, zero-chef-dependency QSR experience capable of fast urban expansion.",
    challenges: [
      "Traditional South Indian preparation relied heavily on master cooks and slow morning batching.",
      "High food cost volatility across specialty spices and cold-pressed oils.",
      "Need for compact 250 sq. ft. kiosk kitchen footprint with rapid peak dispatch.",
    ],
    solutions: [
      "Engineered standardized dry-spice premixes and central-prep batter SOPs.",
      "Designed a modular 250 sq. ft. linear hot-line kitchen layout.",
      "Built high-margin combo pricing and retail podi jar cross-sell architecture.",
    ],
    results: [
      { metric: "90 sec", label: "Average Ticket Time" },
      { metric: "29%", label: "Target Food Cost Achieved" },
      { metric: "4x", label: "Format Replication Readiness" },
    ],
    resultsSummary:
      "Launched with consistent taste across every shift and a franchise-ready unit economics model.",
    featured: true,
    status: "Published",
  },
  {
    brandName: "Bluolive",
    slug: "bluolive",
    description:
      "Crafting a Mediterranean-inspired all-day cafe & kitchen with balanced dine-in ambiance and delivery margins.",
    location: "Mumbai, India",
    category: "Cafe & Bistro",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "Bluolive required end-to-end menu engineering, kitchen planning, and operational SOPs to bridge artisanal Mediterranean dining with brisk urban cafe service.",
    challenges: [
      "Imported Mediterranean ingredients threatened gross margins.",
      "Separate breakfast, lunch, and evening menus created prep overload.",
    ],
    solutions: [
      "Cross-utilized house-made dips, sourdough bases, and herb oils across 70% of SKUs.",
      "Trained FOH teams on beverage pairing and dessert upsells.",
    ],
    results: [
      { metric: "22%", label: "Higher Average Order Value" },
      { metric: "-6.5%", label: "Reduction in Food Waste" },
      { metric: "4.7★", label: "Guest Rating Sustained" },
    ],
    featured: true,
    status: "Published",
  },
  {
    brandName: "Yewale Amruttulya",
    slug: "yewale-amruttulya",
    description:
      "Standardizing an iconic heritage tea brand into a disciplined, multi-hundred-outlet franchise powerhouse.",
    location: "Pune & Pan-India",
    category: "Beverage & QSR Chain",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "Scaling a beloved regional tea icon required airtight recipe standardization, proprietary premix logistics, and rapid franchisee onboarding playbooks.",
    challenges: [
      "Maintaining identical aroma, sweetness, and brew strength across hundreds of outlets.",
      "High-volume morning rush queues demanding rapid cup-per-minute throughput.",
    ],
    solutions: [
      "Standardized brew calibration, temperature controls, and central spice supply.",
      "Created turnkey franchise development & launch audit frameworks.",
    ],
    results: [
      { metric: "500+", label: "Outlet Network Scale" },
      { metric: "14 mo", label: "Benchmark Payback Cycle" },
      { metric: "100%", label: "Chef-Free Store Operation" },
    ],
    featured: true,
    status: "Published",
  },
  {
    brandName: "Harley's Fine Baking",
    slug: "harleys-fine-baking",
    description:
      "Central commissary engineering and luxury patisserie expansion model built for multi-city retail growth.",
    location: "Hyderabad, India",
    category: "Bakery & Patisserie",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "To scale delicate European-style cakes and patisserie without losing artisanal finish, we partnered on central production optimization and retail unit economics.",
    challenges: [
      "Short shelf-life of premium cream pastries limited store expansion.",
      "High packaging and cold-chain logistics costs.",
    ],
    solutions: [
      "Designed hub-and-spoke cold dispatch and blast-chilling SOPs.",
      "Engineered signature celebration gifting boxes to boost ticket values.",
    ],
    results: [
      { metric: "35%", label: "Commissary Capacity Lift" },
      { metric: "18%", label: "Gifting Revenue Growth" },
      { metric: "12+", label: "Multi-City Outlets Supported" },
    ],
    featured: true,
    status: "Published",
  },
  {
    brandName: "Fofitos",
    slug: "fofitos",
    description:
      "Youth-centric fast-casual snack & dessert QSR engineered for viral appeal and rapid mall kiosk deployment.",
    location: "Ahmedabad, India",
    category: "QSR & Dessert",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "Built from concept to launch, Fofitos combines photogenic menu engineering with compact kiosk ergonomics for high-footfall malls and high streets.",
    challenges: [
      "Needed fast prep in tight 180 sq. ft. mall footprints.",
      "Balancing visually rich toppings with clean food cost targets.",
    ],
    solutions: [
      "Developed portion-controlled dispenser workflows and signature sauces.",
      "Crafted vibrant brand identity and social-first packaging.",
    ],
    results: [
      { metric: "24%", label: "Net Store Margin" },
      { metric: "2 min", label: "Order Assembly Speed" },
      { metric: "3x", label: "Repeat Weekend Footfall" },
    ],
    featured: false,
    status: "Published",
  },
  {
    brandName: "The Croffle Guys",
    slug: "the-croffle-guys",
    description:
      "Specialty croissant-waffle and specialty coffee brand built for high-margin impulse QSR and delivery success.",
    location: "Mumbai & Pune",
    category: "Specialty Cafe & QSR",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "We engineered The Croffle Guys' frozen-to-press dough SOPs, specialty coffee pairing menu, and crisp takeaway box architecture so small crews deliver gourmet texture every time.",
    challenges: [
      "Maintaining crisp caramelized exterior during 30-minute delivery windows.",
      "Minimizing skilled pastry chef dependency at store level.",
    ],
    solutions: [
      "Created vented packaging and glaze-stabilization R&D.",
      "Standardized proofing and waffle-iron timing protocols.",
    ],
    results: [
      { metric: "68%", label: "Gross Margin Average" },
      { metric: "4.6★", label: "Aggregator Rating" },
      { metric: "2 Staff", label: "Peak Shift Lean Crew" },
    ],
    featured: false,
    status: "Published",
  },
  {
    brandName: "99 Pancakes",
    slug: "99-pancakes",
    description:
      "Scaling a leading pancake & dessert QSR chain into a national and international franchise brand.",
    location: "Pan-India & UAE",
    category: "Dessert QSR Chain",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "With standardized batter premixes, streamlined station layouts, and structured franchise development manuals, 99 Pancakes expanded rapidly across tier-1 and tier-2 cities.",
    challenges: [
      "Ensuring uniform mini-pancake texture across 80+ franchise locations.",
      "Expanding average check beyond single-dessert orders.",
    ],
    solutions: [
      "Engineered proprietary premix supply chain and calibrated griddles.",
      "Added shakes, waffles, and shareable boxes to lift AOV.",
    ],
    results: [
      { metric: "100+", label: "Outlets Scaled" },
      { metric: "32%", label: "AOV Growth via Combos" },
      { metric: "35 Days", label: "Store Launch Turnaround" },
    ],
    featured: true,
    status: "Published",
  },
  {
    brandName: "KOGO",
    slug: "kogo",
    description:
      "High-speed Korean grab-and-go street food concept tailored for urban commuters and Gen-Z campuses.",
    location: "Delhi NCR, India",
    category: "Asian QSR",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "KOGO blended Korean flavors with ultra-fast QSR assembly, supported by custom sauce R&D, ergonomic fryer lines, and bold yellow-accented street-facing branding.",
    challenges: [
      "Complex authentic marinades slowed down live kitchen service.",
      "Managing crispness on fried SKUs for delivery aggregators.",
    ],
    solutions: [
      "Consolidated 14 sauces into 4 versatile base glazes.",
      "Designed two-stage par-fry SOPs for 90-second dispatch.",
    ],
    results: [
      { metric: "42%", label: "Faster Dispatch Time" },
      { metric: "26%", label: "Food Cost Benchmark" },
      { metric: "3x", label: "Weekend Order Velocity" },
    ],
    featured: false,
    status: "Published",
  },
  {
    brandName: "Leafy Boi",
    slug: "leafy-boi",
    description:
      "Health-forward gourmet salad, grain bowl, and cold-pressed nutrition brand engineered for cloud and high-street scale.",
    location: "Mumbai, India",
    category: "Healthy Cloud Kitchen",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "Leafy Boi needed cold-chain integrity, high-protein macro transparency, and zero-spoilage prep workflows to make fresh salads profitable.",
    challenges: [
      "Perishable greens historically caused 12%+ wastage in healthy kitchens.",
      "Custom build-your-own bowls slowed assembly accuracy.",
    ],
    solutions: [
      "Implemented vacuum-portioning prep and FIFO chill-line SOPs.",
      "Created curated signature bowls accounting for 80% of volume.",
    ],
    results: [
      { metric: "<3.5%", label: "Fresh Produce Wastage" },
      { metric: "4.8★", label: "Delivery Platform Score" },
      { metric: "48%", label: "30-Day Repeat Customer Rate" },
    ],
    featured: false,
    status: "Published",
  },
  {
    brandName: "The Chickster",
    slug: "the-chickster",
    description:
      "Crispy gourmet chicken tenders, burgers, and signature sauces engineered for multi-unit QSR franchising.",
    location: "Pune & Surat",
    category: "Modern QSR",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "We partnered with The Chickster from recipe R&D through franchise modeling, crafting proprietary spice brines, automated fryer SOPs, and bold packaging.",
    challenges: [
      "Oil absorption and breading inconsistency across shifts.",
      "High competition in the fried chicken QSR category.",
    ],
    solutions: [
      "Standardized 12-hour central brine specs and digital fryer timers.",
      "Built signature dipping flights that lifted average ticket size.",
    ],
    results: [
      { metric: "21%", label: "Store EBITDA Margin" },
      { metric: "28%", label: "Higher Combo Attachment" },
      { metric: "6+", label: "Franchise Pipeline Commitments" },
    ],
    featured: false,
    status: "Published",
  },
  {
    brandName: "Kulcha Patola",
    slug: "kulcha-patola",
    description:
      "Elevating North Indian stuffed kulchas into a clean, modern, system-driven casual dining and delivery format.",
    location: "Chandigarh & NCR",
    category: "Regional Indian QSR",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "Kulcha Patola wanted to break regional Indian food free from chaotic tandoor-master dependency while preserving smoky, crisp authenticity.",
    challenges: [
      "Heavy reliance on senior tandoor chefs created scaling bottlenecks.",
      "Kulchas lost crispness in standard foil delivery wrapping.",
    ],
    solutions: [
      "Tested electric/gas hybrid conveyor & tandoor workflows with standardized dough balls.",
      "Engineered breathable kraft-parchment packaging.",
    ],
    results: [
      { metric: "35%", label: "Lower Skilled Labor Cost" },
      { metric: "4.6★", label: "Packaging & Taste Rating" },
      { metric: "16 mo", label: "Projected Outlet Payback" },
    ],
    featured: false,
    status: "Published",
  },
  {
    brandName: "Cafe Isobel",
    slug: "cafe-isobel",
    description:
      "Boutique specialty coffee house and European viennoiserie lounge designed for high dwell-time and premium check averages.",
    location: "Dubai, UAE",
    category: "International Cafe",
    logo: "",
    coverImage:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80",
    ],
    overview:
      "For Cafe Isobel's international flagship, we delivered bar ergonomics, specialty beverage R&D, all-day brunch menu engineering, and FOH hospitality training.",
    challenges: [
      "High Dubai mall rentals required maximized revenue per square foot across morning and evening day-parts.",
      "Multi-cultural service team needed unified luxury-casual hospitality standards.",
    ],
    solutions: [
      "Engineered morning grab-and-go coffee windows alongside evening dessert platters.",
      "Conducted intensive barista calibration and table-service bootcamps.",
    ],
    results: [
      { metric: "40%", label: "Evening Revenue Uplift" },
      { metric: "24%", label: "Specialty Beverage Gross Share" },
      { metric: "96%", label: "Mystery Audit Compliance" },
    ],
    featured: true,
    status: "Published",
  },
];

export const DEFAULT_CLIENTS: Omit<ClientDTO, "_id">[] = [
  { name: "99 Pancakes", logo: "", category: "Dessert QSR", displayOrder: 1, status: "Active" },
  { name: "Yewale Amruttulya", logo: "", category: "Beverage Chain", displayOrder: 2, status: "Active" },
  { name: "Harley's Fine Baking", logo: "", category: "Patisserie", displayOrder: 3, status: "Active" },
  { name: "Podikka", logo: "", category: "Modern QSR", displayOrder: 4, status: "Active" },
  { name: "Bluolive", logo: "", category: "Cafe & Bistro", displayOrder: 5, status: "Active" },
  { name: "Fofitos", logo: "", category: "Dessert QSR", displayOrder: 6, status: "Active" },
  { name: "The Croffle Guys", logo: "", category: "Specialty Cafe", displayOrder: 7, status: "Active" },
  { name: "KOGO", logo: "", category: "Asian QSR", displayOrder: 8, status: "Active" },
  { name: "Leafy Boi", logo: "", category: "Cloud Kitchen", displayOrder: 9, status: "Active" },
  { name: "The Chickster", logo: " ", category: "Modern QSR", displayOrder: 10, status: "Active" },
  { name: "Kulcha Patola", logo: "", category: "Regional QSR", displayOrder: 11, status: "Active" },
  { name: "Cafe Isobel", logo: "", category: "International Cafe", displayOrder: 12, status: "Active" },
];

export const DEFAULT_TESTIMONIALS: Omit<TestimonialDTO, "_id">[] = [
  {
    clientName: "Rohan Deshmukh",
    designation: "Co-Founder",
    companyName: "Podikka Kitchens",
    location: "Bengaluru, India",
    profileImage:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    testimonial:
      "Solis Hospitality transformed our family spice recipes into a 90-second QSR system. Their kitchen CAD drawings and premix SOPs cut our chef dependency to zero and helped us hit profitability in month four.",
    rating: 5,
    status: "Published",
    displayOrder: 1,
  },
  {
    clientName: "Ananya Kapoor",
    designation: "Founder & Creative Director",
    companyName: "Bluolive Bistro",
    location: "Mumbai, India",
    profileImage:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    testimonial:
      "Before working with the team, our food cost hovered around 39% and prep took hours. Their menu engineering matrix shaved 6.5% off raw costs while elevating our best-selling plates.",
    rating: 5,
    status: "Published",
    displayOrder: 2,
  },
  {
    clientName: "Vikramaditya Mehta",
    designation: "Managing Director",
    companyName: "99 Pancakes & Dessert Co.",
    location: "Mumbai & UAE",
    profileImage:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    testimonial:
      "Scaling across cities requires ruthless systems. Their franchise modeling, partner audit checklists, and unit-economics discipline gave us the backbone to grow confidently across India and the Middle East.",
    rating: 5,
    status: "Published",
    displayOrder: 3,
  },
  {
    clientName: "Nadia Al-Mansoor",
    designation: "Founder",
    companyName: "Cafe Isobel",
    location: "Dubai, UAE",
    profileImage:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    testimonial:
      "From espresso bar flow to staff training and evening menu expansion, their hospitality advisors understood both luxury guest expectations and commercial P&L realities.",
    rating: 5,
    status: "Published",
    displayOrder: 4,
  },
];

export const DEFAULT_BLOGS: Omit<BlogDTO, "_id">[] = [
  {
    title: "How to Engineer a Restaurant Menu That Cuts Food Cost by 6% Without Shrinking Portions",
    slug: "engineer-restaurant-menu-cuts-food-cost",
    excerpt:
      "Learn the exact menu matrix framework top QSR and casual-dining brands use to spotlight Stars, fix Plowhorses, and eliminate hidden kitchen drag.",
    content: `## Why Most Restaurant Menus Quietly Bleed Margin

Most founders design menus around culinary inspiration rather than unit economics. The result is an oversized 65-item menu where low-margin dishes dominate prep time, slow down kitchen ticket speeds, and drive ingredient spoilage.

### 1. Plot Every Dish on the Margin-Popularity Matrix
Classify every SKU across four quadrants based on 60 days of POS velocity and true recipe cost:
- **Stars (High Popularity, High Margin):** Protect quality, highlight visually, and feature in staff upsells.
- **Plowhorses (High Popularity, Low Margin):** Re-engineer portion garnish, pair with high-margin beverages, or adjust pricing subtly.
- **Puzzles (Low Popularity, High Margin):** Rename, improve plating photography, or bundle into value combos.
- **Dogs (Low Popularity, Low Margin):** Remove ruthlessly to reclaim cold storage and prep bandwidth.

### 2. Cross-Utilize Core Prep Components
Every raw ingredient sitting in your chiller for a single dish is trapped working capital. High-performing QSR brands ensure at least 75% of sauces, proteins, and bread bases serve three or more menu items.

### 3. Design Separately for Dine-In and Delivery
Aggregator menus behave differently from table menus. Trim fragile dishes that lose texture after 25 minutes in transit, build high-margin combo meals to absorb commission structures, and photograph hero items with natural lighting.`,
    coverImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    category: "Menu Engineering",
    author: {
      name: "Arjun Kulkarni",
      role: "Principal F&B Strategist",
    },
    tags: ["Menu Engineering", "Food Cost", "Unit Economics", "QSR"],
    readingTime: 5,
    featured: true,
    status: "Published",
    publishedAt: "2026-11-12T09:00:00.000Z",
    seo: {
      metaTitle: "How to Engineer a High-Margin Restaurant Menu | Solis Hospitality",
      metaDescription:
        "Practical menu engineering strategies to lower food cost, speed up kitchen throughput, and increase average order value.",
    },
  },
  {
    title: "The Franchise Readiness Checklist: 7 Systems You Must Lock Before Selling Outlet #2",
    slug: "franchise-readiness-checklist-before-outlet-two",
    excerpt:
      "Franchising a broken or founder-dependent outlet multiplies chaos. Here are the seven non-negotiable operational and financial pillars required before expansion.",
    content: `## Passion Launches Store #1. Systems Scale Store #20.

Many promising food brands rush into franchising after six busy months at their flagship location. Without standardized systems, the second and third outlets quickly suffer taste drift, partner disputes, and eroding brand equity.

### The 7 Non-Negotiable Pillars
1. **Chef-Independent Recipe Dossiers:** Every sauce, marinade, and portion must be measured in grams with visual assembly guides.
2. **Validated Unit Economics:** At least 6 months of clean P&L proof showing 18%+ store EBITDA after realistic rent and royalties.
3. **Central Supply & Premix Backbone:** Proprietary spice blends or base gravies dispatched consistently to protect taste IP.
4. **Compact Modular Kitchen CAD:** Pre-engineered layouts adaptable to 250–1,200 sq. ft. footprints.
5. **Pre-Opening Training Academy:** A structured 14-day certification track for franchisee kitchen and service crews.
6. **Transparent FOFO / FOCO Agreement Structure:** Balanced royalty and marketing fund economics where franchisees achieve payback under 24 months.
7. **Monthly Mystery & SOP Audits:** Ongoing quality governance so every city reflects flagship standards.`,
    coverImage:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    category: "Franchise Scaling",
    author: {
      name: "Meera Nair",
      role: "Head of Franchise Architecture",
    },
    tags: ["Franchise Modeling", "Expansion", "SOPs"],
    readingTime: 6,
    featured: true,
    status: "Published",
    publishedAt: "2026-10-28T09:00:00.000Z",
  },
  {
    title: "Commercial Kitchen Ergonomics: Designing High-Throughput QSR Lines in Under 300 Sq. Ft.",
    slug: "commercial-kitchen-ergonomics-compact-qsr",
    excerpt:
      "Real estate is your largest fixed cost. Discover how smart zoning, linear flow, and equipment sizing unlock massive output from compact urban footprints.",
    content: `## Every Wasted Step Costs Ticket Time

In dense metro real estate, renting 600 sq. ft. when smart CAD ergonomics can run the same cover volume in 280 sq. ft. directly determines whether an outlet survives.

### Principles of Compact Kitchen Design
- **Zone Separation:** Keep receiving, cold prep, hot cookline, plating pass, and dishwash on distinct linear paths with zero cross-traffic.
- **Reach-In Ergonomics:** Position high-velocity garnishes and under-counter chillers within an arm's reach of the primary grill or fryer station.
- **Dual-Purpose Equipment:** Favor combi-ovens, high-recovery fryers, and modular induction ranges sized to peak 15-minute order bursts rather than vanity capacity.
- **Aggregator Staging Zone:** Dedicate a separate external pass window so delivery riders never bottleneck dine-in service.`,
    coverImage:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    category: "Kitchen Architecture",
    author: {
      name: "Siddharth Rao",
      role: "Lead Kitchen Planner",
    },
    tags: ["Kitchen Planning", "QSR", "Operations", "CAPEX"],
    readingTime: 4,
    featured: false,
    status: "Published",
    publishedAt: "2026-10-05T09:00:00.000Z",
  },
  {
    title: "Turning Around Underperforming Cafes: Fixing Leakage, Labor Ratios & Slow Day-Parts",
    slug: "turning-around-underperforming-cafes",
    excerpt:
      "Busy weekend footfall shouldn't leave an empty bank account on Monday. A diagnostic framework to recover 5%–8% EBITDA in existing hospitality venues.",
    content: `## Revenue Is Vanity. Store-Level Cash Flow Is Sanity.

Many independent cafes and casual diners enjoy packed Saturday evenings yet struggle to pay vendors on time. Almost always, the culprits hide in three places:

### 1. Theoretical vs. Actual Food Cost Gaps
If your recipes calculate a 28% food cost but your accounting shows 36%, you have an operational leak—over-portioning, unrecorded staff meals, spoilage, or supplier short-weights.

### 2. Flat Staffing Across Uneven Day-Parts
Schedule full-strength crews only across verified peak hours and cross-train baristas and kitchen prep teams for quieter afternoon windows.

### 3. Activating Off-Peak Revenue
Launch curated corporate lunch boxes, afternoon coffee-and-pastry combos, or high-margin evening small plates to monetize fixed rent hours that currently sit idle.`,
    coverImage:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
    category: "Operations & Turnaround",
    author: {
      name: "Arjun Kulkarni",
      role: "Principal F&B Strategist",
    },
    tags: ["Sustain", "Cafes", "Profitability", "P&L Audit"],
    readingTime: 5,
    featured: false,
    status: "Published",
    publishedAt: "2026-09-18T09:00:00.000Z",
  },
];
