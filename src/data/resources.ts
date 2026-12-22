import { ResourceDocument } from "@/types";

/**
 * Resource library metadata.
 * Note: Official HFHZ documents are not fabricated or bundled without authorisation;
 * entries link to the official Habitat for Humanity Zambia website or clearly marked demo templates.
 */
export const RESOURCES: ResourceDocument[] = [
  {
    id: "res-annual-report-ref",
    title: "Habitat for Humanity Zambia Annual Reports Portal",
    category: "Annual Reports",
    publishedDate: "2025-10-01",
    description:
      "Official published annual reports and impact summaries are hosted on the official Habitat for Humanity Zambia website. In production, verified PDFs would be served from the CMS media library.",
    fileType: "PDF",
    fileSize: "External Official Link",
    downloadUrl: "https://habitatforhumanityzambia.org/",
    isOfficialReferenceOnly: true,
  },
  {
    id: "res-safeguarding-policy-ref",
    title: "Safeguarding, Child Protection & Code of Conduct Framework",
    category: "Policies",
    publishedDate: "2025-06-15",
    description:
      "Overview of Habitat for Humanity's zero-tolerance commitment to safeguarding children, vulnerable adults, beneficiaries, and volunteers. Full signed policy PDF to be uploaded by HFHZ Governance.",
    fileType: "PDF",
    fileSize: "Demo Summary / Official Portal",
    downloadUrl: "/safeguarding/",
    isOfficialReferenceOnly: false,
  },
  {
    id: "res-wash-impact-summary",
    title: "WASH Programme & Solar Water Kiosk Technical Overview (Demo Brief)",
    category: "Project Reports",
    publishedDate: "2025-09-10",
    description:
      "Structured demonstration brief illustrating how HFHZ can publish water quality, borehole commissioning, and Water User Committee governance reports.",
    fileType: "PDF",
    fileSize: "Demo Document",
    downloadUrl: "/programmes/wash/",
    isOfficialReferenceOnly: false,
  },
  {
    id: "res-urban-upgrading-brief",
    title: "Urban Slum Upgrading & P4 Partnership Policy Brief (Demo Brief)",
    category: "Research Publications",
    publishedDate: "2025-08-20",
    description:
      "Demonstrates publication formatting for national housing policy briefs, urban settlement profiling, and People-Public-Private Partnerships.",
    fileType: "PDF",
    fileSize: "Demo Document",
    downloadUrl: "/programmes/housing-and-slum-upgrading/",
    isOfficialReferenceOnly: false,
  },
  {
    id: "res-land-tenure-policy-brief",
    title: "Land Tenure Security & Women's Property Rights Guide (Demo Brief)",
    category: "Research Publications",
    publishedDate: "2025-07-05",
    description:
      "Sample legal literacy and Solid Ground advocacy brief ready for verified HFHZ policy uploads.",
    fileType: "PDF",
    fileSize: "Demo Document",
    downloadUrl: "/programmes/land-rights-and-security/",
    isOfficialReferenceOnly: false,
  },
  {
    id: "res-financial-literacy-guide",
    title: "Community Savings & Financial Literacy Facilitator Outline (Demo)",
    category: "Newsletters",
    publishedDate: "2025-05-12",
    description:
      "Demonstration resource entry showing how training manuals and community newsletters are indexed with search and category filters.",
    fileType: "DOCX",
    fileSize: "Demo Document",
    downloadUrl: "/programmes/savings-and-financial-literacy/",
    isOfficialReferenceOnly: false,
  },
];
