import type { Text } from './locale';

export const contactUrl = 'https://www.facebook.com/share/1FufxzgFVV/';
export const whatsappContacts = [
  { number: '010 9810 3777', url: 'https://wa.me/201098103777' },
  { number: '010 6903 3838', url: 'https://wa.me/201069033838' },
] as const;

export const platforms = [
  { id: 'mobile', label: ['الهاتف', 'Mobile'], caption: ['تابع حالة طلبك خطوة بخطوة.', 'Follow the order as its status changes.'] },
  { id: 'web', label: ['الويب', 'Web'], caption: ['تصفّح المنتجات واطلبها عبر الإنترنت.', 'Browse products and place an order.'] },
  { id: 'desktop', label: ['سطح المكتب', 'Desktop'], caption: ['أدر الطلبات والمخزون من مكان واحد.', 'Manage orders and stock in one place.'] },
] as const;

export type Platform = (typeof platforms)[number]['id'];

interface Industry {
  id: string; label: Text; accent: string; tint: string; angle: string;
  title: Text; description: Text; features: readonly Text[];
  workspace: Text; action: Text;
}

export const industries: readonly Industry[] = [
  {
    id: 'retail', label: ['المتاجر', 'Retail'], accent: '#a83d64', tint: '#f2d8e3', angle: '-8deg',
    title: ['المخزون والمبيعات والطلبات في مكان واحد', 'Stock, sales and orders. In sync.'],
    description: ['تعرّف على المنتجات الأكثر مبيعًا وتلك التي تحتاج إلى إعادة التزويد في الفروع والمتجر الإلكتروني.', 'See what’s selling and what needs restocking across your store and online shop.'],
    features: [['نقاط البيع والمخزون', 'Point of sale & inventory'], ['متجر إلكتروني', 'Online storefront'], ['تقارير المبيعات والفروع', 'Sales & branch reporting']],
    workspace: ['نقاط البيع', 'Point of sale'], action: ['بيع جديد', 'New sale'],
  },
  {
    id: 'restaurants', label: ['المطاعم', 'Restaurants'], accent: '#8a472e', tint: '#fae2d6', angle: '8deg',
    title: ['من تسجيل طلب الطاولة إلى المطبخ', 'One order, from table to kitchen.'],
    description: ['أتح لطاقم الصالة والمطبخ وفريق التوصيل متابعة الطلب نفسه لحظة بلحظة.', 'Keep the floor, kitchen and delivery team working from the same order.'],
    features: [['قوائم طعام برمز QR وطلبات الطاولات', 'QR menus & table orders'], ['شاشة المطبخ ونقاط البيع', 'Kitchen display & POS'], ['تتبّع الاستلام والتوصيل', 'Pickup & delivery tracking']],
    workspace: ['شاشة المطبخ', 'Kitchen display'], action: ['طلب جديد', 'New order'],
  },
  {
    id: 'schools', label: ['المدارس', 'Schools'], accent: '#4c6960', tint: '#dcece2', angle: '-6deg',
    title: ['تواصل مستمر بين المدرسة والأسرة', 'Connect school and home.'],
    description: ['يدير المعلّم فصوله، ويتابع وليّ الأمر حضور الطالب ونتائجه من مكان واحد.', 'Give staff a place to manage classes and parents a clear view of progress.'],
    features: [['الحضور وتنبيهات أولياء الأمور', 'Attendance & parent alerts'], ['الواجبات والامتحانات', 'Assignments & exams'], ['بوابات للطلاب وأولياء الأمور', 'Parent and student portals']],
    workspace: ['جدول الحصص', 'Class schedule'], action: ['تسجيل الحضور', 'Attendance'],
  },
  {
    id: 'clinics', label: ['العيادات', 'Clinics'], accent: '#51477e', tint: '#e8e1f7', angle: '9deg',
    title: ['من الحجز إلى المتابعة', 'From booking to follow-up.'],
    description: ['اجمع المواعيد وطلبات المرضى ومهام فريق العيادة في نظام واحد.', 'Bring appointments, patient requests and staff workflows together.'],
    features: [['حجز المواعيد والخدمات', 'Appointment & service booking'], ['تطبيقات للمرضى والفريق', 'Patient and staff apps'], ['متابعة الطلبات والنتائج', 'Request & results tracking']],
    workspace: ['تطبيق الرعاية الصحية', 'Healthcare app'], action: ['حجز زيارة', 'Book a visit'],
  },
  {
    id: 'other', label: ['أنشطة أخرى', 'Other business'], accent: '#46667c', tint: '#ddeaf4', angle: '-5deg',
    title: ['نظام يلائم آلية عملك', 'Software around the way you work.'],
    description: ['ابدأ بالعملية التي تستغرق معظم وقت فريقك. نحدّد معك الأدوار والمهام والأدوات اللازمة.', 'Start with the process that takes the most time. We’ll map the people, tasks and tools involved.'],
    features: [['سير العمل والموافقات', 'Workflow & approvals'], ['بوابات للعملاء أو الموظفين', 'Customer or staff portals'], ['تقارير وربط الأنظمة', 'Reports & integrations']],
    workspace: ['لوحة إدارة العمليات', 'Operations workspace'], action: ['مهمة جديدة', 'Create task'],
  },
];

interface Service { channel: Text; title: Text; description: Text; }
interface Point { title: Text; description: Text; }

export const services: readonly Service[] = [
  { channel: ['المتصفح', 'Browser'], title: ['تطبيقات الويب', 'Web applications'], description: ['مواقع ومتاجر إلكترونية وبوابات عملاء ولوحات إدارة.', 'Websites, storefronts, customer portals and dashboards.'] },
  { channel: ['آيفون وأندرويد', 'iOS / Android'], title: ['تطبيقات الهاتف', 'Mobile applications'], description: ['تطبيقات للعملاء والموظفين والفرق الميدانية.', 'iOS and Android apps for customers, field teams and staff.'] },
  { channel: ['أجهزة العمل', 'Workstations'], title: ['تطبيقات سطح المكتب', 'Desktop applications'], description: ['برامج للمبيعات والتشغيل والفرق المتخصصة.', 'Workstation tools for sales, operations and specialist teams.'] },
  { channel: ['الأنظمة والتكامل', 'Systems / APIs'], title: ['أنظمة مخصصة', 'Custom systems'], description: ['أنظمة إدارة تؤتمت العمليات وتربط الأدوات التي تستخدمها.', 'Management software, workflow automation and integrations.'] },
];

export const strengths: readonly Point[] = [
  { title: ['تسعير واضح', 'Clear pricing'], description: ['نتّفق على نطاق العمل وتكلفته، ويمكننا تقسيم التنفيذ إلى مراحل تناسب ميزانيتك.', 'An agreed scope and quote, with room to phase the work around your budget.'] },
  { title: ['تقدّم ملموس', 'Fast, visible progress'], description: ['نشاركك نسخًا قابلة للاستخدام في كل مرحلة لتتمكّن من إبداء ملاحظاتك مبكرًا.', 'We agree on milestones and share working builds so you can give feedback early.'] },
  { title: ['تواصل مباشر', 'Easy to work with'], description: ['تتواصل مباشرةً مع الفريق الذي يصمّم منتجك ويطوّره.', 'Talk directly to the people designing and building your product.'] },
  { title: ['دعم في التصميم', 'Design support'], description: ['نصمّم اللافتات والملصقات والعناصر البصرية التي يحتاج إليها موقعك عند الإطلاق.', 'Add posters, banners and graphics for your website and launch.'] },
];

export const phases: readonly Point[] = [
  { title: ['فهم احتياجاتك', 'Discover'], description: ['نحدّد خطوات العمل وأولويات الإطلاق.', 'Map your workflow and decide what needs to launch first.'] },
  { title: ['التصميم', 'Design'], description: ['تراجع الشاشات وتجربة الاستخدام والهوية البصرية قبل التنفيذ.', 'Review the screens, user journeys and visual direction.'] },
  { title: ['التطوير والاختبار', 'Build & test'], description: ['نطوّر النظام ونختبره وفق سيناريوهات تحاكي طريقة عملك.', 'Develop the software and test it with realistic workflows.'] },
  { title: ['الإطلاق والتشغيل', 'Deploy & onboard'], description: ['ننشر المنتج ونساعد المستخدمين الأوائل على البدء في استخدامه.', 'Publish the product and help your first users get started.'] },
];
