export type TimelineKind = 'EDU' | 'WORK';

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  dateRange: string;
  startDate: string;
  endDate?: string;
  title: string;
  organization: string;
  badge?: string;
  highlight?: boolean;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'freelance-eng',
    kind: 'WORK',
    dateRange: 'Jul 2024 — Present',
    startDate: '2024-07',
    title: 'Freelance Software, IoT & Hardware Engineer',
    organization: 'Independent · Remote & Sri Lanka',
    badge: 'Active',
    highlight: true,
  },
  {
    id: 'sltc-btech',
    kind: 'EDU',
    dateRange: 'Feb 2025 — Jan 2029',
    startDate: '2025-02',
    endDate: '2029-01',
    title: 'Bachelor of Technology - BTech, Electronics',
    organization: 'SLTC',
    badge: 'In progress',
    highlight: true,
  },
  {
    id: 'orel-assoc',
    kind: 'WORK',
    dateRange: 'Dec 2023 — Jun 2024',
    startDate: '2023-12',
    endDate: '2024-06',
    title: 'Associate Software & IoT Developer',
    organization: 'OREL Corporation · Colombo District, Western Province, Sri Lanka',
    badge: '7 mos',
  },
  {
    id: 'orel-intern',
    kind: 'WORK',
    dateRange: 'May 2023 — Nov 2023',
    startDate: '2023-05',
    endDate: '2023-11',
    title: 'Intern - IoT Product Development',
    organization: 'OREL Corporation · Trace City, Maradana',
    badge: '7 mos',
  },
  {
    id: 'nibm-hnd',
    kind: 'EDU',
    dateRange: '2022 — 2023',
    startDate: '2022',
    endDate: '2023',
    title: 'Higher National Diploma, Software Engineering',
    organization: 'National Institute of Business Management (NIBM - Sri Lanka)',
  },
  {
    id: 'nibm-dip',
    kind: 'EDU',
    dateRange: '2021 — 2022',
    startDate: '2021',
    endDate: '2022',
    title: 'Diploma, Software Engineering',
    organization: 'National Institute of Business Management (NIBM - Sri Lanka)',
  },
];
