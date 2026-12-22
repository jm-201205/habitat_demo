export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://jm-201205.github.io/habitat_demo";

const demoBaseUrl = (() => {
  try {
    const parsed = new URL(rawSiteUrl);
    return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
  } catch {
    return rawSiteUrl.replace(/\/+$/, "");
  }
})();

export const SITE_CONFIG = {
  name: "Habitat for Humanity Zambia",
  shortName: "HFHZ",
  tagline: "Building Strength, Stability and Hope Through Shelter.",
  officialUrl: "https://habitatforhumanityzambia.org",
  demoBaseUrl,
  vision: "A world where everyone has a decent place to live.",
  mission:
    "Seeking to put God’s love into action, Habitat for Humanity brings people together to build homes, communities and hope.",
  establishedYear: 1984,
  contact: {
    physicalAddress: "488a Twin Palms Road, Kabulonga, Lusaka, Zambia",
    mailingAddress: "P.O. Box 34987, Lusaka, Zambia",
    phone: "(+260) 211 251087",
    email: "hfhzam@habitatzam.org.zm",
    officeHours: "Monday – Friday, 08:00 – 17:00 CAT",
  },
  consultant: {
    name: "John Mfula",
    portfolioUrl: "https://johnmfula.com/",
    attributionText: "Independent Website Redevelopment Demonstration | Concept by John Mfula",
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/HabitatZambia/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/habitat-for-humanity-zambia/" },
    { label: "X (Twitter)", href: "https://twitter.com/HabitatZambia" },
    { label: "YouTube", href: "https://www.youtube.com/@habitatforhumanity" },
  ],
};

export const MAIN_NAVIGATION: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about/",
    children: [
      { label: "Who We Are", href: "/about/#who-we-are", description: "Our identity and presence in Zambia since 1984." },
      { label: "Mission & Vision", href: "/about/#mission-vision", description: "Our guiding purpose and strategic direction." },
      { label: "Our History", href: "/about/#history", description: "Four decades of shelter and community impact." },
      { label: "Leadership & Structure", href: "/about/#leadership", description: "Organisational structure and governance framework." },
      { label: "Governance & Accountability", href: "/about/#governance", description: "Safeguarding, transparency, and stewardship." },
    ],
  },
  {
    label: "Our Work",
    href: "/our-work/",
    children: [
      { label: "All Programmes", href: "/our-work/", description: "Overview of HFHZ's holistic shelter solutions." },
      { label: "Vulnerable Group Housing", href: "/programmes/vulnerable-group-housing/", description: "Safe, decent homes for vulnerable households." },
      { label: "Housing & Slum Upgrading", href: "/programmes/housing-and-slum-upgrading/", description: "Participatory urban settlement improvements." },
      { label: "Water, Sanitation & Hygiene (WASH)", href: "/programmes/wash/", description: "Solar boreholes, kiosks, and sanitation." },
      { label: "Land Rights & Security", href: "/programmes/land-rights-and-security/", description: "Advocacy and tenure security for families." },
      { label: "Savings & Financial Literacy", href: "/programmes/savings-and-financial-literacy/", description: "Community savings groups and financial skills." },
      { label: "Advocacy & Policy Engagement", href: "/programmes/advocacy-and-policy/", description: "Systemic policy reform for affordable housing." },
      { label: "Disaster Response & Preparedness", href: "/programmes/disaster-response/", description: "Climate-resilient shelter and risk reduction." },
    ],
  },
  {
    label: "Our Impact",
    href: "/impact/",
    children: [
      { label: "Impact at a Glance", href: "/impact/", description: "Verified indicators and national housing context." },
      { label: "Projects & Communities", href: "/projects/", description: "Searchable directory of community projects." },
      { label: "Success Stories", href: "/stories/", description: "Human impact stories from families and volunteers." },
      { label: "Reports & Publications", href: "/resources/", description: "Annual reports, policies, and research." },
    ],
  },
  {
    label: "Get Involved",
    href: "/get-involved/",
    children: [
      { label: "Become a Volunteer", href: "/get-involved/#volunteer", description: "Join local and corporate build days." },
      { label: "Corporate Partnerships", href: "/get-involved/#partnerships", description: "Align CSR with measurable community impact." },
      { label: "Individual Partnerships", href: "/donate/", description: "Support a family through giving." },
      { label: "Community Engagement", href: "/get-involved/#community", description: "Collaborate with local savings and build groups." },
    ],
  },
  {
    label: "News & Stories",
    href: "/news/",
    children: [
      { label: "Latest News", href: "/news/", description: "Updates from across Zambia." },
      { label: "Events", href: "/news/?category=Events", description: "Upcoming builds, forums, and observances." },
      { label: "Community Stories", href: "/stories/", description: "Voices from the communities we serve." },
      { label: "Press Releases", href: "/news/?category=Press+Releases", description: "Official statements and announcements." },
    ],
  },
  {
    label: "Resources",
    href: "/resources/",
    children: [
      { label: "Annual Reports", href: "/resources/?category=Annual+Reports", description: "Published annual impact summaries." },
      { label: "Policies & Documents", href: "/resources/?category=Policies", description: "Safeguarding, privacy, and governance." },
      { label: "Publications", href: "/resources/?category=Research+Publications", description: "Housing research and policy briefs." },
      { label: "Media Gallery", href: "/resources/#gallery", description: "Authentic field photography." },
      { label: "FAQ", href: "/resources/#faq", description: "Frequently asked questions." },
    ],
  },
  { label: "Contact Us", href: "/contact/" },
];
