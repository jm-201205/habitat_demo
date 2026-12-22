export interface CmsPageRecord {
  id: string;
  title: string;
  slug: string;
  status: "published" | "draft";
  lastEditedBy: string;
  updatedAt: string;
}

export interface CmsEventRecord {
  id: string;
  title: string;
  date: string;
  location: string;
  status: "published" | "draft";
}

export interface CmsAuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  target: string;
}

export interface CmsUserRecord {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Communications Editor" | "Programme M&E Officer" | "Finance Reviewer";
  status: "Active" | "Pending MFA";
}

export const INITIAL_CMS_PAGES: CmsPageRecord[] = [
  { id: "pg-1", title: "Home", slug: "/", status: "published", lastEditedBy: "Communications Lead (Demo)", updatedAt: "2026-02-18" },
  { id: "pg-2", title: "About Us", slug: "/about/", status: "published", lastEditedBy: "Governance Officer (Demo)", updatedAt: "2026-02-10" },
  { id: "pg-3", title: "Our Work", slug: "/our-work/", status: "published", lastEditedBy: "Programme Lead (Demo)", updatedAt: "2026-02-12" },
  { id: "pg-4", title: "Donate", slug: "/donate/", status: "published", lastEditedBy: "Resource Mobilisation (Demo)", updatedAt: "2026-02-14" },
  { id: "pg-5", title: "Safeguarding Commitment", slug: "/safeguarding/", status: "published", lastEditedBy: "Governance Officer (Demo)", updatedAt: "2026-01-20" },
];

export const INITIAL_CMS_EVENTS: CmsEventRecord[] = [
  { id: "ev-1", title: "World Habitat Day Commemoration Forum (Demo)", date: "2026-10-05", location: "Lusaka", status: "published" },
  { id: "ev-2", title: "Corporate Volunteer Build Day – Chilanga (Demo)", date: "2026-05-16", location: "Chilanga District", status: "published" },
  { id: "ev-3", title: "P4 Urban Housing Policy Roundtable (Demo)", date: "2026-06-11", location: "Kabulonga, Lusaka", status: "draft" },
];

export const INITIAL_CMS_USERS: CmsUserRecord[] = [
  { id: "usr-1", name: "National Communications Lead (Demo)", email: "comms.demo@habitatzam.org.zm", role: "Super Admin", status: "Active" },
  { id: "usr-2", name: "Digital Content Editor (Demo)", email: "editor.demo@habitatzam.org.zm", role: "Communications Editor", status: "Active" },
  { id: "usr-3", name: "M&E Officer (Demo)", email: "me.demo@habitatzam.org.zm", role: "Programme M&E Officer", status: "Active" },
  { id: "usr-4", name: "Finance & Grants Reviewer (Demo)", email: "finance.demo@habitatzam.org.zm", role: "Finance Reviewer", status: "Pending MFA" },
];

export const INITIAL_AUDIT_LOGS: CmsAuditLog[] = [
  { id: "log-1", timestamp: "2026-02-18 09:42", actor: "Communications Lead (Demo)", role: "Super Admin", action: "Published article", target: "Four Decades of Building Strength..." },
  { id: "log-2", timestamp: "2026-02-16 14:15", actor: "M&E Officer (Demo)", role: "Programme M&E Officer", action: "Flagged statistic for verification", target: "FY2025 Individuals Served (1,635)" },
  { id: "log-3", timestamp: "2026-02-14 11:05", actor: "Digital Content Editor (Demo)", role: "Communications Editor", action: "Updated SEO metadata", target: "/programmes/wash/" },
];

export const DEMO_VOLUNTEER_ENQUIRIES = [
  { id: "VOL-101", name: "Chisomo Phiri (Demo)", location: "Lusaka", interest: "Home Construction", availability: "Weekends", status: "New" },
  { id: "VOL-102", name: "Mwila Kaunda (Demo)", location: "Ndola", interest: "WASH & Water Kiosk Support", availability: "Corporate Build Day", status: "Reviewed" },
];

export const DEMO_PARTNERSHIP_ENQUIRIES = [
  { id: "PRT-201", org: "Zambia BuildCo Ltd (Demo)", contact: "B.Tembo", category: "CSR", collaboration: "Chilanga VGH Build", status: "In Review" },
  { id: "PRT-202", org: "CleanWater Initiative (Demo)", contact: "L. Zulu", category: "NGO Coalition", collaboration: "Solar Boreholes", status: "Scheduled" },
];

export const DEMO_DONATIONS = [
  { id: "DON-301", ref: "DEMO-HFHZ-2026-481201", donor: "Sample Supporter A", amount: "ZMW 1,500", purpose: "Vulnerable Group Housing", status: "Simulated-Completed" },
  { id: "DON-302", ref: "DEMO-HFHZ-2026-481299", donor: "Sample Supporter B", amount: "USD 150", purpose: "WASH", status: "Simulated-Completed" },
];

export const DEMO_SUBSCRIBERS = [
  { id: "SUB-1", email: "supporter1.demo@example.org", date: "2026-02-10", consent: "Verified (Demo)" },
  { id: "SUB-2", email: "partner.demo@example.org", date: "2026-02-14", consent: "Verified (Demo)" },
];
