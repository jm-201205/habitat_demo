import { Programme } from "@/types";

export const PROGRAMMES: Programme[] = [
  {
    slug: "vulnerable-group-housing",
    title: "Vulnerable Group Housing (VGH)",
    shortTitle: "Vulnerable Group Housing",
    category: "Core Shelter",
    summary:
      "Constructing safe, durable, and dignified homes for orphans and vulnerable children (OVCs), widows, the elderly, and persons with disabilities.",
    heroImage: "/images/hero-housing.jpg",
    heroAlt: "Local masons and community members constructing a brick house in Zambia",
    impactIndicator: "4,000+ families assisted since 1984 (verify latest figure)",
    problemAddressed:
      "Thousands of vulnerable households—particularly elderly caregivers, widows, and families caring for orphaned children—live in structurally unsafe mud or makeshift structures that leak during rains and lack basic security.",
    objectives: [
      "Provide structurally sound, weather-resistant brick homes with durable roofing and lockable doors.",
      "Complement physical shelter with training in basic home maintenance, malaria prevention, and estate planning.",
      "Foster community solidarity through sweat equity and local artisan participation.",
    ],
    implementationApproach: [
      "Community-led beneficiary identification through local leadership and vulnerability committees.",
      "Use of locally sourced fired/stabilised soil blocks and trained Zambian artisans.",
      "Household training on will writing, inheritance protection, and home upkeep.",
    ],
    targetCommunities: ["Lusaka", "Chilanga", "Chongwe", "Kabwe", "Ndola", "Kitwe"],
    keyActivities: [
      "House construction with local masons and volunteers",
      "Beneficiary orientation on home maintenance and sanitation",
      "Estate planning and legal awareness workshops",
      "Handover ceremonies with community stakeholders",
    ],
    resultsAndImpact: [
      "Improved health outcomes and reduced exposure to seasonal flooding and malaria.",
      "Greater dignity, safety, and educational stability for children in recipient households.",
      "Local economic stimulus through employment of community builders and material suppliers.",
    ],
    gallery: [
      {
        src: "/images/hero-housing.jpg",
        alt: "Bricklaying and wall construction in a Zambian community",
        caption: "Local builders and community members laying brick walls.",
      },
      {
        src: "/images/construction-workers.jpg",
        alt: "Construction team preparing foundation and blocks in Zambia",
        caption: "Coordinated site preparation and blockwork.",
      },
    ],
    relatedNewsSlugs: ["hfhz-community-housing-milestone-overview"],
    relatedResourceIds: ["res-annual-report-ref"],
    status: "published",
  },
  {
    slug: "housing-and-slum-upgrading",
    title: "Housing & Slum Upgrading",
    shortTitle: "Slum Upgrading",
    category: "Urban Resilience",
    summary:
      "Partnering with peri-urban residents and municipalities to transform unplanned settlements into safer, healthier, and more resilient neighbourhoods.",
    heroImage: "/images/construction-workers.jpg",
    heroAlt: "Construction workers and community members building homes in a Zambian settlement",
    impactIndicator: "~70% of urban Zambians live in informal settlements (context)",
    problemAddressed:
      "Rapid urbanisation has left an estimated 70% of urban residents in informal settlements characterised by overcrowding, poor drainage, insecure tenure, and limited municipal services.",
    objectives: [
      "Support incremental home improvements and safer building standards.",
      "Catalyse community-driven neighbourhood infrastructure upgrades.",
      "Strengthen collaboration between settlement residents and local councils.",
    ],
    implementationApproach: [
      "Participatory Settlement Profiling and community action planning.",
      "Technical construction guidance for incremental, affordable home retrofits.",
      "People-Public-Private Partnerships (P4) to unlock shared resources.",
    ],
    targetCommunities: ["Kanyama (Lusaka)", "Chazanga (Lusaka)", "Makululu (Kabwe)", "Chipulukusu (Ndola)"],
    keyActivities: [
      "Participatory neighbourhood mapping and needs assessments",
      "Technical training for local masons on resilient construction",
      "Incremental home improvement support",
      "Municipal stakeholder dialogues",
    ],
    resultsAndImpact: [
      "Increased community capacity to plan and advocate for settlement upgrades.",
      "Safer, better-ventilated, and more flood-resilient family dwellings.",
    ],
    gallery: [
      {
        src: "/images/construction-workers.jpg",
        alt: "Peri-urban housing construction site in Zambia",
        caption: "Building durable housing units in peri-urban settlements.",
      },
      {
        src: "/images/block-making.jpg",
        alt: "Concrete block production for community housing",
        caption: "Local block production supporting affordable construction.",
      },
    ],
    relatedNewsSlugs: ["urban-slum-upgrading-dialogue-lusaka"],
    relatedResourceIds: ["res-urban-upgrading-brief"],
    status: "published",
  },
  {
    slug: "wash",
    title: "Water, Sanitation & Hygiene (WASH)",
    shortTitle: "WASH",
    category: "Public Health & Infrastructure",
    summary:
      "Delivering solar-powered boreholes, communal water kiosks, and improved sanitation facilities so families have clean water close to home.",
    heroImage: "/images/wash-water.jpg",
    heroAlt: "Community members testing a newly installed clean water hand pump in Zambia",
    impactIndicator: "105,000+ individuals reached across 95+ water points (verify)",
    problemAddressed:
      "In many peri-urban and rural settlements, families rely on shallow, contaminated wells, leading to recurring waterborne diseases such as cholera and placing a heavy daily burden on women and girls.",
    objectives: [
      "Expand reliable access to safe drinking water through solar-powered boreholes and kiosks.",
      "Construct dignified, hygienic sanitation facilities at household and community levels.",
      "Promote sustainable community-managed water governance and hygiene practices.",
    ],
    implementationApproach: [
      "Partnership with commercial water utilities, corporate sponsors, and local Water User Committees.",
      "Integration of solar pumping technology for low operating costs and climate resilience.",
      "Community-Led Total Sanitation (CLTS) and hygiene behaviour-change campaigns.",
    ],
    targetCommunities: ["Lusaka", "Chilanga", "Chongwe", "Kabwe", "Ndola"],
    keyActivities: [
      "Hydrogeological siting, borehole drilling, and pump installation",
      "Construction of solar-powered water kiosks",
      "Improved pit latrine and sanitation block construction",
      "Training local Water User Committees on maintenance and tariffs",
    ],
    resultsAndImpact: [
      "Reduced time spent fetching water, freeing hours for schooling and livelihoods.",
      "Lowered incidence of waterborne illnesses in target compounds.",
    ],
    gallery: [
      {
        src: "/images/wash-water.jpg",
        alt: "Community borehole and water pump commissioning in Zambia",
        caption: "Safe water access delivered through community-managed infrastructure.",
      },
    ],
    relatedNewsSlugs: ["solar-wash-kiosk-expansion-overview"],
    relatedResourceIds: ["res-wash-impact-summary"],
    status: "published",
  },
  {
    slug: "land-rights-and-security",
    title: "Land Rights & Security of Tenure",
    shortTitle: "Land Rights",
    category: "Advocacy & Legal Empowerment",
    summary:
      "Advocating for equitable land governance and supporting families—especially women and vulnerable households—to secure recognised land documentation.",
    heroImage: "/images/hero-housing.jpg",
    heroAlt: "Community members collaborating on secure housing development",
    impactIndicator: "Solid Ground advocacy & tenure documentation support",
    problemAddressed:
      "Without secure land tenure, families face constant risk of eviction and cannot invest confidently in permanent home improvements or access formal housing finance.",
    objectives: [
      "Promote inclusive land administration policies and streamlined occupancy licensing.",
      "Empower women and vulnerable groups with knowledge of property and inheritance rights.",
      "Reduce land-related disputes through community sensitisation.",
    ],
    implementationApproach: [
      "Policy engagement with the Ministry of Lands, local councils, and civil society coalitions.",
      "Community legal literacy clinics and will-writing support.",
      "Alignment with Habitat's global Solid Ground campaign.",
    ],
    targetCommunities: ["Lusaka Province", "Central Province", "Copperbelt Province"],
    keyActivities: [
      "Community workshops on land tenure and inheritance rights",
      "Technical assistance for occupancy licence applications",
      "Multi-stakeholder policy roundtables",
    ],
    resultsAndImpact: [
      "Increased awareness and documentation of land rights among women-headed households.",
      "Stronger institutional dialogue on pro-poor urban land reform.",
    ],
    gallery: [
      {
        src: "/images/hero-housing.jpg",
        alt: "Zambian community building permanent shelter on secure land",
        caption: "Secure tenure enables families to invest in permanent brick homes.",
      },
    ],
    relatedNewsSlugs: ["land-tenure-security-women-zambia"],
    relatedResourceIds: ["res-land-tenure-policy-brief"],
    status: "published",
  },
  {
    slug: "savings-and-financial-literacy",
    title: "Savings & Financial Literacy",
    shortTitle: "Savings & Finance",
    category: "Economic Empowerment",
    summary:
      "Mobilising low-income households into community savings groups and building financial capability to fund incremental home improvements.",
    heroImage: "/images/block-making.jpg",
    heroAlt: "Local block-making enterprise supporting affordable housing in Zambia",
    impactIndicator: "Community savings groups & digital financial inclusion",
    problemAddressed:
      "Low-income families are often excluded from formal mortgage markets due to irregular incomes and lack of collateral, leaving them unable to finance home repairs or expansion.",
    objectives: [
      "Establish and mentor self-managed community savings and loan groups.",
      "Provide practical financial literacy, budgeting, and housing micro-savings training.",
      "Support digitalisation of savings records for transparency and credit history.",
    ],
    implementationApproach: [
      "Group formation and governance training led by community facilitators.",
      "Structured savings cycles tailored to household cash flows.",
      "Linkages to microfinance and construction technical assistance.",
    ],
    targetCommunities: ["Lusaka", "Kabwe", "Ndola", "Chongwe"],
    keyActivities: [
      "Weekly savings group meetings and ledger training",
      "Financial literacy and household budgeting workshops",
      "Digital savings record-keeping pilot support",
    ],
    resultsAndImpact: [
      "Families build financial safety nets for roof repairs, flooring, and sanitation upgrades.",
      "Women gain leadership experience and economic agency within their communities.",
    ],
    gallery: [
      {
        src: "/images/block-making.jpg",
        alt: "Local construction material production in Zambia",
        caption: "Community savings enable families to purchase blocks and roofing materials.",
      },
    ],
    relatedNewsSlugs: ["community-savings-groups-housing-upgrades"],
    relatedResourceIds: ["res-financial-literacy-guide"],
    status: "published",
  },
  {
    slug: "advocacy-and-policy",
    title: "Advocacy & Policy Engagement",
    shortTitle: "Advocacy & Policy",
    category: "Systems Change",
    summary:
      "Championing national housing policies, building codes, and People-Public-Private Partnerships (P4) that make decent housing achievable at scale.",
    heroImage: "/images/construction-workers.jpg",
    heroAlt: "Housing sector collaboration in Zambia",
    impactIndicator: "Multi-sector P4 coalitions & national policy dialogue",
    problemAddressed:
      "Addressing Zambia's 1.5M+ housing deficit requires systemic policy reforms in land, housing finance, municipal planning, and building material standards.",
    objectives: [
      "Influence national and municipal housing policies to prioritise low-income families.",
      "Convene government, private sector, academia, and civil society around affordable housing.",
      "Promote sustainable, climate-smart building standards.",
    ],
    implementationApproach: [
      "Evidence-based policy briefs grounded in field experience.",
      "Active participation in national urban forums and World Habitat Day commemorations.",
      "People-Public-Private Partnerships (P4) framework.",
    ],
    targetCommunities: ["National Policy Level", "Lusaka", "Provincial Capitals"],
    keyActivities: [
      "Policy roundtables and parliamentary engagement",
      "Research publication and housing sector convenings",
      "Coalition building with NGOs and private developers",
    ],
    resultsAndImpact: [
      "Elevated visibility of pro-poor housing solutions in national development dialogues.",
    ],
    gallery: [
      {
        src: "/images/construction-workers.jpg",
        alt: "Collaborative housing construction in Zambia",
        caption: "Aligning policy, private sector, and community action.",
      },
    ],
    relatedNewsSlugs: ["urban-slum-upgrading-dialogue-lusaka"],
    relatedResourceIds: ["res-urban-upgrading-brief"],
    status: "published",
  },
  {
    slug: "disaster-response",
    title: "Disaster Response & Preparedness",
    shortTitle: "Disaster Response",
    category: "Climate Resilience",
    summary:
      "Equipping vulnerable settlements to withstand seasonal flooding, extreme weather, and climate shocks through resilient shelter design.",
    heroImage: "/images/hero-housing.jpg",
    heroAlt: "Resilient brick home construction in Zambia",
    impactIndicator: "Climate-resilient shelter & drainage preparedness",
    problemAddressed:
      "Heavy seasonal rains and urban flooding disproportionately damage poorly built structures in informal settlements, displacing families and destroying household assets.",
    objectives: [
      "Incorporate flood-resilient foundations, raised plinths, and reinforced roofing into housing designs.",
      "Support community disaster risk reduction (DRR) awareness and preparedness.",
      "Coordinate rapid shelter recovery assistance following severe weather events.",
    ],
    implementationApproach: [
      "Participatory hazard mapping in flood-prone compounds.",
      "Training local builders in climate-resilient construction techniques.",
      "Coordination with Disaster Management and Mitigation Unit (DMMU) frameworks.",
    ],
    targetCommunities: ["Flood-prone Lusaka settlements", "Chilanga", "Kabwe"],
    keyActivities: [
      "Community hazard and vulnerability assessments",
      "Resilient construction training for artisans",
      "Emergency shelter repair kits and technical guidance",
    ],
    resultsAndImpact: [
      "Reduced structural damage during heavy rainy seasons.",
      "Faster community recovery after extreme weather events.",
    ],
    gallery: [
      {
        src: "/images/hero-housing.jpg",
        alt: "Durable brick masonry for climate-resilient housing",
        caption: "Raised foundations and quality masonry protect families from seasonal rains.",
      },
    ],
    relatedNewsSlugs: ["hfhz-community-housing-milestone-overview"],
    relatedResourceIds: ["res-annual-report-ref"],
    status: "published",
  },
];
