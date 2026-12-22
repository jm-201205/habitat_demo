export type PublishStatus = "published" | "draft";

export interface ImpactStatistic {
  id: string;
  label: string;
  value: string;
  unit?: string;
  context: string;
  verificationNote: string;
  sourceLabel: string;
  updatedAt: string;
}

export interface Programme {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  impactIndicator: string;
  problemAddressed: string;
  objectives: string[];
  implementationApproach: string[];
  targetCommunities: string[];
  keyActivities: string[];
  resultsAndImpact: string[];
  gallery: { src: string; alt: string; caption: string }[];
  relatedNewsSlugs: string[];
  relatedResourceIds: string[];
  status: PublishStatus;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  province: string;
  district: string;
  community: string;
  programmeSlug: string;
  programmeCategory: string;
  status: "Ongoing" | "Completed" | "Planned";
  startDate: string;
  endDate: string;
  description: string;
  outcomes: string[];
  impactIndicators: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  isDemoRecord: boolean;
}

export interface ImpactStory {
  slug: string;
  title: string;
  personOrGroup: string;
  roleOrContext: string;
  location: string;
  programme: string;
  excerpt: string;
  content: string[];
  quote: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  isDemoContent: boolean;
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: "Latest News" | "Events" | "Community Stories" | "Press Releases";
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  image: string;
  imageAlt: string;
  status: PublishStatus;
  isDemoContent: boolean;
}

export interface ResourceDocument {
  id: string;
  title: string;
  category:
    | "Annual Reports"
    | "Strategic Plans"
    | "Policies"
    | "Financial Reports"
    | "Research Publications"
    | "Project Reports"
    | "Newsletters"
    | "Media Resources";
  publishedDate: string;
  description: string;
  fileType: "PDF" | "DOCX" | "ZIP";
  fileSize: string;
  downloadUrl: string;
  isOfficialReferenceOnly: boolean;
}

export interface DonationRecord {
  id: string;
  reference: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  currency: "ZMW" | "USD";
  frequency: "one-time" | "monthly";
  purpose: string;
  paymentMethod: string;
  status: "Simulated-Completed" | "Pending" | "Failed";
  createdAt: string;
}

export interface VolunteerEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  areasOfInterest: string[];
  availability: string;
  skills: string;
  message: string;
  status: "New" | "Reviewed" | "Contacted";
  submittedAt: string;
}

export interface PartnershipEnquiry {
  id: string;
  organisationName: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: string;
  proposedCollaboration: string;
  message: string;
  status: "New" | "In Review" | "Scheduled";
  submittedAt: string;
}
