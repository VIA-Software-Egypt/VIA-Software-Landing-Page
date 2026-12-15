import type { Text } from './locale';

export const contactUrl = 'https://www.facebook.com/share/1FufxzgFVV/';

export const platforms = [
  { id: 'mobile', label: ['الهاتف', 'Mobile'], caption: ['تابع حالة طلبك خطوة بخطوة.', 'Follow the order as its status changes.'] },
  { id: 'web', label: ['الويب', 'Web'], caption: ['تصفّح المنتجات واطلبها عبر الإنترنت.', 'Browse products and place an order.'] },
  { id: 'desktop', label: ['سطح المكتب', 'Desktop'], caption: ['أدر الطلبات والمخزون من مكان واحد.', 'Manage orders and stock in one place.'] },
] as const;

export type Platform = (typeof platforms)[number]['id'];

interface Industry {
  id: string; label: Text; accent: string; tint: string; angle: string;
  title: Text; description: Text; features: readonly Text[];
  workspace: Text; navigation: readonly [Text, ...Text[]]; action: Text;
  rows: readonly (readonly [title: Text, detail: Text])[];
}

export const industries: readonly Industry[] = [
  {
    id: 'retail', label: ['المتاجر', 'Retail'], accent: '#a83d64', tint: '#f2d8e3', angle: '-8deg',
    title: ['المخزون والمبيعات والطلبات في مكان واحد', 'Stock, sales and orders. In sync.'],
    description: ['تعرّف على المنتجات الأكثر مبيعًا وتلك التي تحتاج إلى إعادة التزويد في الفروع والمتجر الإلكتروني.', 'See what’s selling and what needs restocking across your store and online shop.'],
    features: [['نقاط البيع والمخزون', 'Point of sale & inventory'], ['متجر إلكتروني', 'Online storefront'], ['تقارير المبيعات والفروع', 'Sales & branch reporting']],
    workspace: ['لوحة إدارة المتجر', 'Retail workspace'], navigation: [['نظرة عامة', 'Overview'], ['الطلبات', 'Orders'], ['المخزون', 'Stock']], action: ['بيع جديد', 'New sale'],
    rows: [[['الطلبات الجديدة', 'New orders'], ['عبر الإنترنت وفي الفروع', 'Online and in store']], [['المخزون', 'Inventory'], ['تنبيهات قرب نفاد المخزون', 'Low-stock alerts']], [['المبيعات', 'Sales'], ['كل الفروع', 'Across branches']]],
  },
  {
    id: 'restaurants', label: ['المطاعم', 'Restaurants'], accent: '#8a472e', tint: '#fae2d6', angle: '8deg',
    title: ['من تسجيل طلب الطاولة إلى المطبخ', 'One order, from table to kitchen.'],
    description: ['أتح لطاقم الصالة والمطبخ وفريق التوصيل متابعة الطلب نفسه لحظة بلحظة.', 'Keep the floor, kitchen and delivery team working from the same order.'],
    features: [['قوائم طعام برمز QR وطلبات الطاولات', 'QR menus & table orders'], ['شاشة المطبخ ونقاط البيع', 'Kitchen display & POS'], ['تتبّع الاستلام والتوصيل', 'Pickup & delivery tracking']],
    workspace: ['لوحة إدارة المطعم', 'Restaurant workspace'], navigation: [['الصالة', 'Floor'], ['المطبخ', 'Kitchen'], ['التوصيل', 'Delivery']], action: ['طلب جديد', 'New order'],
    rows: [[['الطاولة ٤', 'Table 04'], ['تم استلام الطلب', 'Order received']], [['المطبخ', 'Kitchen'], ['يجري تحضير الوجبات', 'Preparing meals']], [['الاستلام', 'Pickup'], ['جاهز للاستلام', 'Ready for collection']]],
  },
  {
    id: 'schools', label: ['المدارس', 'Schools'], accent: '#4c6960', tint: '#dcece2', angle: '-6deg',
    title: ['تواصل مستمر بين المدرسة والأسرة', 'Connect school and home.'],
    description: ['يدير المعلّم فصوله، ويتابع وليّ الأمر حضور الطالب ونتائجه من مكان واحد.', 'Give staff a place to manage classes and parents a clear view of progress.'],
    features: [['الحضور وتنبيهات أولياء الأمور', 'Attendance & parent alerts'], ['الواجبات والامتحانات', 'Assignments & exams'], ['بوابات للطلاب وأولياء الأمور', 'Parent and student portals']],
    workspace: ['لوحة إدارة المدرسة', 'School workspace'], navigation: [['الفصول', 'Classes'], ['الحضور', 'Attendance'], ['النتائج', 'Results']], action: ['تسجيل الحضور', 'Take attendance'],
    rows: [[['جدول الفصول', 'Class schedule'], ['حصص اليوم', 'Today’s lessons']], [['الحضور', 'Attendance'], ['جاهز للمراجعة', 'Ready to review']], [['الواجبات', 'Assignments'], ['واجبات هذا الأسبوع', 'Due this week']]],
  },
  {
    id: 'clinics', label: ['العيادات', 'Clinics'], accent: '#51477e', tint: '#e8e1f7', angle: '9deg',
    title: ['من الحجز إلى المتابعة', 'From booking to follow-up.'],
    description: ['اجمع المواعيد وطلبات المرضى ومهام فريق العيادة في نظام واحد.', 'Bring appointments, patient requests and staff workflows together.'],
    features: [['حجز المواعيد والخدمات', 'Appointment & service booking'], ['تطبيقات للمرضى والفريق', 'Patient and staff apps'], ['متابعة الطلبات والنتائج', 'Request & results tracking']],
    workspace: ['لوحة إدارة العيادة', 'Clinic workspace'], navigation: [['المواعيد', 'Calendar'], ['الطلبات', 'Requests'], ['المرضى', 'Patients']], action: ['حجز زيارة', 'Book a visit'],
    rows: [[['المواعيد', 'Appointments'], ['زيارات اليوم', 'Today’s visits']], [['طلبات الخدمات', 'Service requests'], ['في انتظار المراجعة', 'Awaiting review']], [['المتابعات', 'Follow-ups'], ['جاهزة للجدولة', 'Ready to schedule']]],
  },
  {
    id: 'other', label: ['أنشطة أخرى', 'Other business'], accent: '#46667c', tint: '#ddeaf4', angle: '-5deg',
    title: ['نظام يلائم آلية عملك', 'Software around the way you work.'],
    description: ['ابدأ بالعملية التي تستغرق معظم وقت فريقك. نحدّد معك الأدوار والمهام والأدوات اللازمة.', 'Start with the process that takes the most time. We’ll map the people, tasks and tools involved.'],
    features: [['سير العمل والموافقات', 'Workflow & approvals'], ['بوابات للعملاء أو الموظفين', 'Customer or staff portals'], ['تقارير وربط الأنظمة', 'Reports & integrations']],
    workspace: ['لوحة إدارة العمليات', 'Operations workspace'], navigation: [['نظرة عامة', 'Overview'], ['المهام', 'Tasks'], ['التقارير', 'Reports']], action: ['مهمة جديدة', 'Create task'],
    rows: [[['المهام الواردة', 'Task inbox'], ['مهام فريقك', 'Assigned to your team']], [['الموافقات', 'Approvals'], ['في انتظار المراجعة', 'Waiting for review']], [['التقارير', 'Reports'], ['نشاط كل فريق', 'Activity by team']]],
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
