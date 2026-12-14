import type { Text } from './locale';

export const contactUrl = 'https://www.facebook.com/share/1FufxzgFVV/';

export const platforms = [
  { id: 'mobile', label: ['موبايل', 'Mobile'], caption: ['تابع حالة طلبك خطوة بخطوة.', 'Follow the order as its status changes.'] },
  { id: 'web', label: ['ويب', 'Web'], caption: ['تصفّح المنتجات واطلب أونلاين.', 'Browse products and place an order.'] },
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
    description: ['اعرف أكتر المنتجات مبيعًا وإيه اللي محتاج يتوفّر تاني، في الفروع وعلى المتجر الإلكتروني.', 'See what’s selling and what needs restocking across your store and online shop.'],
    features: [['نقاط البيع والمخزون', 'Point of sale & inventory'], ['متجر إلكتروني', 'Online storefront'], ['تقارير المبيعات والفروع', 'Sales & branch reporting']],
    workspace: ['لوحة إدارة المتجر', 'Retail workspace'], navigation: [['نظرة عامة', 'Overview'], ['الطلبات', 'Orders'], ['المخزون', 'Stock']], action: ['بيع جديد', 'New sale'],
    rows: [[['الطلبات الجديدة', 'New orders'], ['أونلاين وفي الفروع', 'Online and in store']], [['المخزون', 'Inventory'], ['تنبيهات قرب نفاد المخزون', 'Low-stock alerts']], [['المبيعات', 'Sales'], ['كل الفروع', 'Across branches']]],
  },
  {
    id: 'restaurants', label: ['المطاعم', 'Restaurants'], accent: '#8a472e', tint: '#fae2d6', angle: '8deg',
    title: ['من طلب الترابيزة لحد المطبخ', 'One order, from table to kitchen.'],
    description: ['خلّي الصالة والمطبخ وفريق التوصيل يتابعوا نفس الطلب لحظة بلحظة.', 'Keep the floor, kitchen and delivery team working from the same order.'],
    features: [['منيو QR وطلبات الترابيزات', 'QR menus & table orders'], ['شاشة المطبخ ونقاط البيع', 'Kitchen display & POS'], ['تتبّع الاستلام والتوصيل', 'Pickup & delivery tracking']],
    workspace: ['لوحة إدارة المطعم', 'Restaurant workspace'], navigation: [['الصالة', 'Floor'], ['المطبخ', 'Kitchen'], ['التوصيل', 'Delivery']], action: ['طلب جديد', 'New order'],
    rows: [[['ترابيزة ٤', 'Table 04'], ['الطلب وصل', 'Order received']], [['المطبخ', 'Kitchen'], ['جاري تحضير الوجبات', 'Preparing meals']], [['الاستلام', 'Pickup'], ['جاهز للاستلام', 'Ready for collection']]],
  },
  {
    id: 'schools', label: ['المدارس', 'Schools'], accent: '#4c6960', tint: '#dcece2', angle: '-6deg',
    title: ['المدرسة والبيت على تواصل', 'Connect school and home.'],
    description: ['المدرس يدير فصوله، وولي الأمر يتابع حضور ابنه ونتائجه من مكان واحد.', 'Give staff a place to manage classes and parents a clear view of progress.'],
    features: [['الحضور وتنبيهات أولياء الأمور', 'Attendance & parent alerts'], ['الواجبات والامتحانات', 'Assignments & exams'], ['بوابات للطلاب وأولياء الأمور', 'Parent and student portals']],
    workspace: ['لوحة إدارة المدرسة', 'School workspace'], navigation: [['الفصول', 'Classes'], ['الحضور', 'Attendance'], ['النتائج', 'Results']], action: ['تسجيل الحضور', 'Take attendance'],
    rows: [[['جدول الفصول', 'Class schedule'], ['حصص النهارده', 'Today’s lessons']], [['الحضور', 'Attendance'], ['جاهز للمراجعة', 'Ready to review']], [['الواجبات', 'Assignments'], ['المطلوب الأسبوع ده', 'Due this week']]],
  },
  {
    id: 'clinics', label: ['العيادات', 'Clinics'], accent: '#51477e', tint: '#e8e1f7', angle: '9deg',
    title: ['من الحجز لحد المتابعة', 'From booking to follow-up.'],
    description: ['اجمع المواعيد وطلبات المرضى ومهام فريق العيادة في نظام واحد.', 'Bring appointments, patient requests and staff workflows together.'],
    features: [['حجز المواعيد والخدمات', 'Appointment & service booking'], ['تطبيقات للمرضى والفريق', 'Patient and staff apps'], ['متابعة الطلبات والنتائج', 'Request & results tracking']],
    workspace: ['لوحة إدارة العيادة', 'Clinic workspace'], navigation: [['المواعيد', 'Calendar'], ['الطلبات', 'Requests'], ['المرضى', 'Patients']], action: ['حجز زيارة', 'Book a visit'],
    rows: [[['المواعيد', 'Appointments'], ['زيارات النهارده', 'Today’s visits']], [['طلبات الخدمات', 'Service requests'], ['في انتظار المراجعة', 'Awaiting review']], [['المتابعات', 'Follow-ups'], ['جاهزة للجدولة', 'Ready to schedule']]],
  },
  {
    id: 'other', label: ['أنشطة أخرى', 'Other business'], accent: '#46667c', tint: '#ddeaf4', angle: '-5deg',
    title: ['نظام مناسب لطريقة شغلك', 'Software around the way you work.'],
    description: ['ابدأ بالعملية اللي بتاخد أكبر وقت من فريقك. هنحدّد مين بيعمل إيه والأدوات اللي بتحتاجها.', 'Start with the process that takes the most time. We’ll map the people, tasks and tools involved.'],
    features: [['سير العمل والموافقات', 'Workflow & approvals'], ['بوابات للعملاء أو الموظفين', 'Customer or staff portals'], ['تقارير وربط الأنظمة', 'Reports & integrations']],
    workspace: ['لوحة إدارة العمليات', 'Operations workspace'], navigation: [['نظرة عامة', 'Overview'], ['المهام', 'Tasks'], ['التقارير', 'Reports']], action: ['مهمة جديدة', 'Create task'],
    rows: [[['المهام الواردة', 'Task inbox'], ['مهام فريقك', 'Assigned to your team']], [['الموافقات', 'Approvals'], ['في انتظار المراجعة', 'Waiting for review']], [['التقارير', 'Reports'], ['نشاط كل فريق', 'Activity by team']]],
  },
];

interface Service { channel: Text; title: Text; description: Text; }
interface Point { title: Text; description: Text; }

export const services: readonly Service[] = [
  { channel: ['المتصفح', 'Browser'], title: ['تطبيقات الويب', 'Web applications'], description: ['مواقع ومتاجر إلكترونية وبوابات عملاء ولوحات إدارة.', 'Websites, storefronts, customer portals and dashboards.'] },
  { channel: ['آيفون وأندرويد', 'iOS / Android'], title: ['تطبيقات الموبايل', 'Mobile applications'], description: ['تطبيقات للعملاء والموظفين والفرق الميدانية.', 'iOS and Android apps for customers, field teams and staff.'] },
  { channel: ['أجهزة العمل', 'Workstations'], title: ['تطبيقات سطح المكتب', 'Desktop applications'], description: ['برامج للمبيعات والتشغيل والفرق المتخصصة.', 'Workstation tools for sales, operations and specialist teams.'] },
  { channel: ['الأنظمة والتكامل', 'Systems / APIs'], title: ['أنظمة مخصصة', 'Custom systems'], description: ['أنظمة إدارة وأتمتة العمليات وربط الأدوات اللي بتستخدمها.', 'Management software, workflow automation and integrations.'] },
];

export const strengths: readonly Point[] = [
  { title: ['تسعير واضح', 'Clear pricing'], description: ['بنتفق على المطلوب والتكلفة، ونقدر نقسّم التنفيذ على مراحل تناسب ميزانيتك.', 'An agreed scope and quote, with room to phase the work around your budget.'] },
  { title: ['تقدّم تقدر تشوفه', 'Fast, visible progress'], description: ['بنشاركك نسخ شغّالة في كل مرحلة عشان ملاحظاتك تدخل بدري.', 'We agree on milestones and share working builds so you can give feedback early.'] },
  { title: ['تواصل مباشر', 'Easy to work with'], description: ['بتتكلم مع الفريق اللي هيصمّم وينفّذ منتجك بنفسه.', 'Talk directly to the people designing and building your product.'] },
  { title: ['دعم في التصميم', 'Design support'], description: ['نقدر نجهّز البانرات والبوسترات والجرافيك اللي محتاجها لموقعك وإطلاقه.', 'Add posters, banners and graphics for your website and launch.'] },
];

export const phases: readonly Point[] = [
  { title: ['نفهم الشغل', 'Discover'], description: ['بنرسم خطوات الشغل ونحدّد إيه اللي لازم يبدأ الأول.', 'Map your workflow and decide what needs to launch first.'] },
  { title: ['نصمّم', 'Design'], description: ['بتراجع الشاشات وتجربة الاستخدام والاتجاه البصري قبل التنفيذ.', 'Review the screens, user journeys and visual direction.'] },
  { title: ['نبني ونختبر', 'Build & test'], description: ['بننفّذ النظام ونختبره بسيناريوهات قريبة من شغلك.', 'Develop the software and test it with realistic workflows.'] },
  { title: ['ننشر ونشغّل', 'Deploy & onboard'], description: ['بننشر المنتج ونساعد أول مستخدمين يبدأوا عليه.', 'Publish the product and help your first users get started.'] },
];
