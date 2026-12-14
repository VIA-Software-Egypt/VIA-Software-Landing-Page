export const siteUrl = 'https://via-software-egypt.vercel.app/';
export const contactUrl = 'https://www.facebook.com/share/1FufxzgFVV/';

export const platforms = [
  { id: 'web', label: 'Web', caption: 'Browse products and place an order.' },
  { id: 'mobile', label: 'Mobile', caption: 'Follow the order as its status changes.' },
  { id: 'desktop', label: 'Desktop', caption: 'Manage orders and stock in one place.' },
] as const;

export type Platform = (typeof platforms)[number]['id'];

export const industries = [
  {
    id: 'retail', label: 'Retail', accent: '#a83d64', tint: '#f2d8e3', angle: '-8deg',
    title: 'Stock, sales and orders. In sync.',
    description: 'See what’s selling and what needs restocking across your store and online shop.',
    features: ['Point of sale & inventory', 'Online storefront', 'Sales & branch reporting'],
    workspace: 'Retail workspace', navigation: ['Overview', 'Orders', 'Stock'], action: 'New sale',
    rows: [
      ['New orders', 'Online and in store'], ['Inventory', 'Low-stock alerts'], ['Sales', 'Across branches'],
    ],
  },
  {
    id: 'restaurants', label: 'Restaurants', accent: '#8a472e', tint: '#fae2d6', angle: '8deg',
    title: 'One order, from table to kitchen.',
    description: 'Keep the floor, kitchen and delivery team working from the same order.',
    features: ['QR menus & table orders', 'Kitchen display & POS', 'Pickup & delivery tracking'],
    workspace: 'Restaurant workspace', navigation: ['Floor', 'Kitchen', 'Delivery'], action: 'New order',
    rows: [
      ['Table 04', 'Order received'], ['Kitchen', 'Preparing meals'], ['Pickup', 'Ready for collection'],
    ],
  },
  {
    id: 'schools', label: 'Schools', accent: '#4c6960', tint: '#dcece2', angle: '-6deg',
    title: 'Connect school and home.',
    description: 'Give staff a place to manage classes and parents a clear view of progress.',
    features: ['Attendance & parent alerts', 'Assignments & exams', 'Parent and student portals'],
    workspace: 'School workspace', navigation: ['Classes', 'Attendance', 'Results'], action: 'Take attendance',
    rows: [
      ['Class schedule', 'Today’s lessons'], ['Attendance', 'Ready to review'], ['Assignments', 'Due this week'],
    ],
  },
  {
    id: 'clinics', label: 'Clinics', accent: '#51477e', tint: '#e8e1f7', angle: '9deg',
    title: 'From booking to follow-up.',
    description: 'Bring appointments, patient requests and staff workflows together.',
    features: ['Appointment & service booking', 'Patient and staff apps', 'Request & results tracking'],
    workspace: 'Clinic workspace', navigation: ['Calendar', 'Requests', 'Patients'], action: 'Book a visit',
    rows: [
      ['Appointments', 'Today’s visits'], ['Service requests', 'Awaiting review'], ['Follow-ups', 'Ready to schedule'],
    ],
  },
  {
    id: 'other', label: 'Other business', accent: '#46667c', tint: '#ddeaf4', angle: '-5deg',
    title: 'Software around the way you work.',
    description: 'Start with the process that takes the most time. We’ll map the people, tasks and tools involved.',
    features: ['Workflow & approvals', 'Customer or staff portals', 'Reports & integrations'],
    workspace: 'Operations workspace', navigation: ['Overview', 'Tasks', 'Reports'], action: 'Create task',
    rows: [
      ['Task inbox', 'Assigned to your team'], ['Approvals', 'Waiting for review'], ['Reports', 'Activity by team'],
    ],
  },
] as const;

export const featured = {
  name: 'Medcare',
  category: 'Mobile · Healthcare',
  description: 'Medical service requests, bookings, results and care-team workflows in one connected experience.',
  url: siteUrl + '#medcare',
};

export const projects = [
  {
    id: 'paxi', name: 'Paxi Go', category: 'Mobile · Transport',
    description: 'Ride and delivery requests in one mobile app.',
    features: ['Book a ride', 'Send a parcel', 'Track request'],
    url: siteUrl + '#work', background: '#25203f', highlight: '#634ca6', tint: '#ede6fc', ink: '#55368f',
  },
  {
    id: 'adele', name: 'Adele', category: 'Web · Fashion',
    description: 'A responsive, bilingual fashion catalog.',
    features: ['New collection', 'Browse catalog', 'Shop by look'],
    url: siteUrl + '#work', background: '#593747', highlight: '#b47d85', tint: '#f8e8df', ink: '#8a4b60',
  },
  {
    id: 'quarto', name: 'Quarto', category: 'Desktop · Operations',
    description: 'Gaming sessions, café orders and billing in one workspace.',
    features: ['Active sessions', 'Orders', 'Billing'],
    url: siteUrl + 'news#quarto-note', background: '#201b22', highlight: '#66535f', tint: '#eee6ed', ink: '#683d60',
  },
];

export const services = [
  { channel: 'Browser', title: 'Web applications', description: 'Websites, storefronts, customer portals and dashboards.' },
  { channel: 'iOS / Android', title: 'Mobile applications', description: 'iOS and Android apps for customers, field teams and staff.' },
  { channel: 'Workstations', title: 'Desktop applications', description: 'Workstation tools for sales, operations and specialist teams.' },
  { channel: 'Systems / APIs', title: 'Custom systems', description: 'Management software, workflow automation and integrations.' },
];

export const strengths = [
  { title: 'Clear pricing', description: 'An agreed scope and quote, with room to phase the work around your budget.' },
  { title: 'Fast, visible progress', description: 'We agree on milestones and share working builds so you can give feedback early.' },
  { title: 'Easy to work with', description: 'Talk directly to the people designing and building your product.' },
  { title: 'Design support', description: 'Add posters, banners and graphics for your website and launch.' },
];

export const phases = [
  { title: 'Discover', description: 'Map your workflow and decide what needs to launch first.' },
  { title: 'Design', description: 'Review the screens, user journeys and visual direction.' },
  { title: 'Build & test', description: 'Develop the software and test it with realistic workflows.' },
  { title: 'Deploy & onboard', description: 'Publish the product and help your first users get started.' },
];
