// Mock data for Rebrandly clone

export interface Link {
  id: string;
  originalUrl: string;
  shortUrl: string;
  slug: string;
  domain: string;
  title: string;
  clicks: number;
  qrScans: number;
  createdAt: Date;
  lastClickedAt?: Date;
  tags?: string[];
  workspace?: string;
}

export interface AnalyticsData {
  totalClicks: number;
  totalLinks: number;
  qrScans: number;
  clicksToday: number;
  clicksThisWeek: number;
  clicksThisMonth: number;
  topLinks: Link[];
  clicksByDay: { date: string; clicks: number }[];
  clicksByCountry: { country: string; clicks: number; percentage: number }[];
  clicksByDevice: { device: string; clicks: number; percentage: number }[];
  clicksBySource: { source: string; clicks: number; percentage: number }[];
}

export interface Workspace {
  id: string;
  name: string;
  role: 'Owner' | 'Admin' | 'Member';
  teammates: number;
  links: number;
  domains: number;
}

export interface Teammate {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member';
  avatar: string;
  joinedAt: Date;
  lastActive: Date;
}

export interface Domain {
  id: string;
  name: string;
  status: 'Active' | 'Pending' | 'Inactive';
  linksCount: number;
  createdAt: Date;
  isDefault: boolean;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  category: 'Browser Extensions' | 'Productivity' | 'Communications' | 'Automation';
  icon: string;
  isConnected: boolean;
}

// Mock Links
export const mockLinks: Link[] = [
  {
    id: '1',
    originalUrl: 'https://www.example.com/products/summer-collection-2024',
    shortUrl: 'https://rebrand.ly/summer24',
    slug: 'summer24',
    domain: 'rebrand.ly',
    title: 'Summer Collection 2024',
    clicks: 1542,
    qrScans: 89,
    createdAt: new Date('2024-01-15'),
    lastClickedAt: new Date('2024-11-05'),
    tags: ['marketing', 'products'],
    workspace: 'Main Workspace',
  },
  {
    id: '2',
    originalUrl: 'https://www.company.com/blog/10-tips-for-better-productivity',
    shortUrl: 'https://rebrand.ly/prod-tips',
    slug: 'prod-tips',
    domain: 'rebrand.ly',
    title: '10 Productivity Tips',
    clicks: 2341,
    qrScans: 145,
    createdAt: new Date('2024-02-20'),
    lastClickedAt: new Date('2024-11-06'),
    tags: ['blog', 'productivity'],
    workspace: 'Main Workspace',
  },
  {
    id: '3',
    originalUrl: 'https://www.store.com/special-offers/black-friday-2024',
    shortUrl: 'https://rebrand.ly/bf2024',
    slug: 'bf2024',
    domain: 'rebrand.ly',
    title: 'Black Friday 2024 Deals',
    clicks: 5678,
    qrScans: 234,
    createdAt: new Date('2024-03-10'),
    lastClickedAt: new Date('2024-11-06'),
    tags: ['sales', 'promo'],
    workspace: 'Main Workspace',
  },
  {
    id: '4',
    originalUrl: 'https://www.website.com/webinar/digital-marketing-trends',
    shortUrl: 'https://rebrand.ly/dmtrends',
    slug: 'dmtrends',
    domain: 'rebrand.ly',
    title: 'Digital Marketing Trends Webinar',
    clicks: 892,
    qrScans: 56,
    createdAt: new Date('2024-04-05'),
    lastClickedAt: new Date('2024-11-04'),
    tags: ['webinar', 'marketing'],
    workspace: 'Main Workspace',
  },
  {
    id: '5',
    originalUrl: 'https://www.platform.com/case-studies/success-story-acme-corp',
    shortUrl: 'https://rebrand.ly/acme-story',
    slug: 'acme-story',
    domain: 'rebrand.ly',
    title: 'ACME Corp Success Story',
    clicks: 1234,
    qrScans: 78,
    createdAt: new Date('2024-05-12'),
    lastClickedAt: new Date('2024-11-05'),
    tags: ['case-study', 'sales'],
    workspace: 'Main Workspace',
  },
];

// Mock Analytics
export const mockAnalytics: AnalyticsData = {
  totalClicks: 11687,
  totalLinks: 5,
  qrScans: 602,
  clicksToday: 234,
  clicksThisWeek: 1543,
  clicksThisMonth: 6842,
  topLinks: mockLinks.slice(0, 3),
  clicksByDay: [
    { date: '2024-10-31', clicks: 1234 },
    { date: '2024-11-01', clicks: 1456 },
    { date: '2024-11-02', clicks: 1123 },
    { date: '2024-11-03', clicks: 1678 },
    { date: '2024-11-04', clicks: 1890 },
    { date: '2024-11-05', clicks: 2134 },
    { date: '2024-11-06', clicks: 2172 },
  ],
  clicksByCountry: [
    { country: 'United States', clicks: 4567, percentage: 39.1 },
    { country: 'United Kingdom', clicks: 2345, percentage: 20.1 },
    { country: 'Canada', clicks: 1234, percentage: 10.6 },
    { country: 'Germany', clicks: 1089, percentage: 9.3 },
    { country: 'France', clicks: 987, percentage: 8.4 },
    { country: 'Others', clicks: 1465, percentage: 12.5 },
  ],
  clicksByDevice: [
    { device: 'Desktop', clicks: 6789, percentage: 58.1 },
    { device: 'Mobile', clicks: 3987, percentage: 34.1 },
    { device: 'Tablet', clicks: 911, percentage: 7.8 },
  ],
  clicksBySource: [
    { source: 'Direct', clicks: 4567, percentage: 39.1 },
    { source: 'Social Media', clicks: 3456, percentage: 29.6 },
    { source: 'Email', clicks: 2134, percentage: 18.3 },
    { source: 'Referral', clicks: 1530, percentage: 13.1 },
  ],
};

// Mock Workspaces
export const mockWorkspaces: Workspace[] = [
  {
    id: '1',
    name: 'Main Workspace',
    role: 'Owner',
    teammates: 5,
    links: 45,
    domains: 2,
  },
  {
    id: '2',
    name: 'Marketing Team',
    role: 'Admin',
    teammates: 12,
    links: 128,
    domains: 3,
  },
  {
    id: '3',
    name: 'Sales Department',
    role: 'Member',
    teammates: 8,
    links: 67,
    domains: 1,
  },
];

// Mock Teammates
export const mockTeammates: Teammate[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@company.com',
    role: 'Owner',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
    joinedAt: new Date('2023-01-15'),
    lastActive: new Date('2024-11-06'),
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    role: 'Admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane',
    joinedAt: new Date('2023-03-20'),
    lastActive: new Date('2024-11-05'),
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@company.com',
    role: 'Member',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
    joinedAt: new Date('2023-06-10'),
    lastActive: new Date('2024-11-04'),
  },
  {
    id: '4',
    name: 'Sarah Williams',
    email: 'sarah.williams@company.com',
    role: 'Member',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    joinedAt: new Date('2023-08-05'),
    lastActive: new Date('2024-11-06'),
  },
  {
    id: '5',
    name: 'David Brown',
    email: 'david.brown@company.com',
    role: 'Member',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david',
    joinedAt: new Date('2023-10-12'),
    lastActive: new Date('2024-11-03'),
  },
];

// Mock Domains
export const mockDomains: Domain[] = [
  {
    id: '1',
    name: 'rebrand.ly',
    status: 'Active',
    linksCount: 145,
    createdAt: new Date('2023-01-01'),
    isDefault: true,
  },
  {
    id: '2',
    name: 'go.company.com',
    status: 'Active',
    linksCount: 78,
    createdAt: new Date('2023-06-15'),
    isDefault: false,
  },
];

// Mock Integrations
export const mockIntegrations: Integration[] = [
  {
    id: '1',
    name: 'Rebrandly for Chrome',
    description: 'Create and manage branded links directly from your browser',
    category: 'Browser Extensions',
    icon: 'Chrome',
    isConnected: true,
  },
  {
    id: '2',
    name: 'Rebrandly for Slack',
    description: 'Share and create links seamlessly in your Slack workspace',
    category: 'Communications',
    icon: 'MessageSquare',
    isConnected: true,
  },
  {
    id: '3',
    name: 'Rebrandly for Zapier',
    description: 'Connect Rebrandly to 1,000+ apps for powerful automation',
    category: 'Automation',
    icon: 'Zap',
    isConnected: false,
  },
  {
    id: '4',
    name: 'Google Analytics',
    description: 'Track link performance with advanced analytics',
    category: 'Productivity',
    icon: 'BarChart',
    isConnected: false,
  },
  {
    id: '5',
    name: 'HubSpot',
    description: 'Integrate branded links with your HubSpot campaigns',
    category: 'Productivity',
    icon: 'Target',
    isConnected: false,
  },
  {
    id: '6',
    name: 'Bitly Migration',
    description: 'Migrate your Bitly links to Rebrandly seamlessly',
    category: 'Productivity',
    icon: 'RefreshCw',
    isConnected: false,
  },
];
