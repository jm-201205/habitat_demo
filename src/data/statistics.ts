import { ImpactStatistic } from "@/types";

/**
 * Initial published figures sourced from Habitat for Humanity Zambia and Habitat for Humanity International pages.
 * Marked for organisational verification prior to production launch; discrepant or period-specific figures are
 * preserved with their source context rather than silently reconciled.
 */
export const INITIAL_STATISTICS: ImpactStatistic[] = [
  {
    id: "stat-years",
    label: "Years Serving Zambia",
    value: "40+",
    unit: "Since 1984",
    context: "Continuous community-led housing and shelter advocacy across Zambia since 1984.",
    verificationNote: "Pending HFHZ verification",
    sourceLabel: "HFHZ / Habitat.org Profile",
    updatedAt: "2026-01-15",
  },
  {
    id: "stat-homes",
    label: "Families Supported with Housing",
    value: "4,000+",
    unit: "Homes & Shelter",
    context: "Over 4,000 families assisted through new home construction and shelter interventions since 1984.",
    verificationNote: "Pending HFHZ verification",
    sourceLabel: "Published HFHZ Historical Summary",
    updatedAt: "2026-01-15",
  },
  {
    id: "stat-wash",
    label: "Individuals Reached via WASH",
    value: "105,000+",
    unit: "Clean Water & Sanitation",
    context: "Over 95 water points/stations and sanitation facilities delivered across Lusaka, Chilanga, Chongwe, Kabwe, and Ndola.",
    verificationNote: "Pending HFHZ verification",
    sourceLabel: "Published WASH Programme Overview",
    updatedAt: "2026-01-15",
  },
  {
    id: "stat-fy25",
    label: "FY2025 Individuals Served",
    value: "1,635",
    unit: "Annual Snapshot",
    context: "Reported FY2025 reach: 35 new construction, 462 incremental building, and 723 professional services.",
    verificationNote: "FY2025 snapshot — verify latest fiscal year",
    sourceLabel: "Habitat.org Zambia FY2025 Summary",
    updatedAt: "2026-01-15",
  },
  {
    id: "stat-volunteers",
    label: "Volunteers Engaged (FY2025)",
    value: "415",
    unit: "Annual Snapshot",
    context: "Local and international volunteers contributing labour and skills alongside partner families.",
    verificationNote: "FY2025 snapshot — verify latest fiscal year",
    sourceLabel: "Habitat.org Zambia FY2025 Summary",
    updatedAt: "2026-01-15",
  },
  {
    id: "stat-deficit",
    label: "National Housing Deficit Context",
    value: "1.5M+",
    unit: "Units Needed",
    context: "Zambia faces an estimated housing deficit exceeding 1.5 million units, with ~70% of urban residents in informal settlements.",
    verificationNote: "National sector context — verify latest census citation",
    sourceLabel: "Habitat.org Zambia Country Context",
    updatedAt: "2026-01-15",
  },
];
