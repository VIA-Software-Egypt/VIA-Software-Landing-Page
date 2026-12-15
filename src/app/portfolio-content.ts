import type { Platform } from './landing-content';
import type { Text } from './locale';

interface ProjectLink {
  label: Text;
  url: string;
}

interface ProjectImage {
  source: string;
  caption: Text;
}

export interface Project {
  id: string; name: string; platform: Platform; sector: Text; description: Text;
  features: readonly Text[];
  links?: readonly ProjectLink[];
  images: readonly [ProjectImage, ...ProjectImage[]];
  colors: readonly [background: string, highlight: string];
}

const appStore: Text = ['App Store', 'App Store'];
const googlePlay: Text = ['Google Play', 'Google Play'];

export const latestProject: Project = {
  id: 'medcare', name: 'Medcare', platform: 'mobile', sector: ['رعاية صحية', 'Healthcare'],
  description: ['منصة تجمع طلب الخدمات الطبية والحجوزات والنتائج ومتابعة الفريق الطبي.', 'Medical service requests, bookings, results and care-team workflows in one connected experience.'],
  features: [['زيارات منزلية', 'Home visits'], ['تحاليل ونتائج', 'Lab services & results'], ['متابعة الطلبات', 'Request tracking']],
  links: [
    { label: googlePlay, url: 'https://play.google.com/store/apps/details?id=com.ahmed.medcare&hl=ar&gl=EG' },
    { label: appStore, url: 'https://apps.apple.com/eg/app/medcare-egypt/id6832610931' },
  ],
  images: [
    { source: 'brand/projects/medcare-home.png', caption: ['واجهة تطبيق Medcare', 'Medcare home screen'] },
    { source: 'brand/projects/medcare-lab.png', caption: ['اختيار التحاليل الطبية', 'Lab test selection'] },
    { source: 'brand/projects/medcare-staff.png', caption: ['طلبات الفريق الطبي', 'Medical staff requests'] },
  ],
  colors: ['#0c2231', '#286369'],
};

export const projects: readonly [Project, ...Project[]] = [
  {
    id: 'martech', name: 'MARtech', platform: 'web', sector: ['المنازل الذكية', 'Smart homes'],
    description: ['موقع باللغتين العربية والإنجليزية لحلول المنازل الذكية. يتضمّن جولة تفاعلية بين مشاهد الصباح والمساء والمغادرة، وعرضًا ثلاثي الأبعاد يوضّح علاقة المنزل بالمخطط الهندسي، ونموذجًا لطلب استشارة.',
      'A bilingual website for smart-home solutions, with interactive home scenes, an animated 3D engineering plan, and a consultation form.'],
    features: [['جولة منزلية تفاعلية', 'Interactive home tour'], ['مخطط هندسي ثلاثي الأبعاد', '3D engineering plan'],
      ['صفحات KNX وZigbee', 'KNX and Zigbee pages'], ['طلب استشارة', 'Consultation request']],
    images: [
      { source: 'brand/martech/smart-living-room-800.webp', caption: ['غرفة المعيشة الذكية', 'Smart living room'] },
      { source: 'brand/martech/night.webp', caption: ['المشهد المسائي', 'Evening scene'] },
      { source: 'brand/martech/engineering-plan.webp', caption: ['المخطط الهندسي', 'Engineering plan'] },
    ],
    links: [{ label: ['زيارة الموقع', 'Visit website'], url: 'https://www.martecheg.com/' }],
    colors: ['#211a25', '#664653'],
  },
  latestProject,
  {
    id: 'paxi-go', name: 'Paxi Go', platform: 'mobile', sector: ['نقل وتوصيل', 'Transport'],
    description: ['تطبيق يجمع حجز الرحلات وطلب خدمات التوصيل.', 'Ride and delivery requests in one mobile app.'],
    features: [['حجز رحلة', 'Book a ride'], ['إرسال طلب توصيل', 'Send a parcel'], ['متابعة الطلب', 'Track request']],
    links: [
      { label: googlePlay, url: 'https://play.google.com/store/apps/details?id=com.newulm.paxi' },
      { label: appStore, url: 'https://apps.apple.com/eg/app/paxi-go/id6758083168' },
    ],
    images: [
      { source: 'brand/projects/paxi-go.webp', caption: ['واجهة تطبيق Paxi Go', 'Paxi Go app interface'] },
    ],
    colors: ['#25203f', '#634ca6'],
  },
  {
    id: 'adele', name: 'Adele', platform: 'web', sector: ['أزياء', 'Fashion'],
    description: ['دليل أزياء تفاعلي بلغتين يعرض تشكيلات العلامة التجارية.', 'A responsive, bilingual fashion catalog.'],
    features: [['أحدث التشكيلات', 'New collection'], ['تصفّح الدليل', 'Browse catalog'], ['عرض التنسيقات', 'Shop by look']],
    images: [
      { source: 'brand/projects/adele.webp', caption: ['كتالوج Adele على الويب', 'Adele web catalog'] },
    ],
    colors: ['#593747', '#b47d85'],
  },
  {
    id: 'quarto', name: 'Quarto', platform: 'desktop', sector: ['إدارة وتشغيل', 'Operations'],
    description: ['إدارة جلسات اللعب وطلبات المقهى والفواتير من شاشة تشغيل واحدة.', 'Gaming sessions, café orders and billing in one workspace.'],
    features: [['جلسات اللعب', 'Active sessions'], ['الطلبات', 'Orders'], ['الفواتير', 'Billing']],
    images: [
      { source: 'brand/projects/quarto.webp', caption: ['واجهة إدارة الجلسات في Quarto', 'Quarto operations interface'] },
    ],
    colors: ['#201b22', '#66535f'],
  },
  {
    id: 'nagah', name: 'Nagah', platform: 'mobile', sector: ['مجتمع وخرائط', 'Community'],
    description: ['تطبيق للإبلاغ عن حوادث الطرق، وعرض البلاغات على الخريطة ومتابعة بيانات المجتمع.', 'Road incident reporting, maps and community insights.'],
    features: [['بلاغات الطرق', 'Incident reporting'], ['خرائط', 'Maps'], ['بيانات المجتمع', 'Community insights']],
    images: [
      { source: 'brand/projects/nagah.webp', caption: ['واجهة البلاغات والخرائط في Nagah', 'Nagah incident reporting interface'] },
    ],
    colors: ['#1e344e', '#476b95'],
  },
  {
    id: 'ulm-care', name: 'ULM Care', platform: 'mobile', sector: ['رعاية صحية', 'Healthcare'],
    description: ['طلب الخدمات الطبية وحجز الزيارات المنزلية من تطبيق واحد.', 'Medical services and home-visit bookings in one place.'],
    features: [['خدمات طبية', 'Medical services'], ['زيارات منزلية', 'Home visits']],
    links: [
      { label: googlePlay, url: 'https://play.google.com/store/apps/details?id=com.newulm.ulmcare' },
      { label: appStore, url: 'https://apps.apple.com/eg/app/ulm-care/id6741508500' },
    ],
    images: [
      { source: 'brand/projects/ulm-care.webp', caption: ['واجهة تطبيق ULM Care', 'ULM Care app interface'] },
    ],
    colors: ['#1b3c37', '#4d8e78'],
  },
  {
    id: 'skinalyze', name: 'Skinalyze', platform: 'mobile', sector: ['تكامل الذكاء الاصطناعي', 'AI integration'],
    description: ['تطبيق يساعد في تحليل صور البشرة باستخدام الذكاء الاصطناعي، مع خطوات واضحة لرفع الصور.', 'An AI-assisted skin-image app with a clear upload journey.'],
    features: [['رفع الصور', 'Image upload'], ['تحليل مدعوم بالذكاء الاصطناعي', 'AI-assisted analysis']],
    images: [
      { source: 'brand/projects/skinalyze.webp', caption: ['واجهة تطبيق Skinalyze', 'Skinalyze app interface'] },
    ],
    colors: ['#492a54', '#8c6094'],
  },
  {
    id: 'ava', name: 'Ava', platform: 'mobile', sector: ['إتاحة رقمية', 'Accessibility'],
    description: ['تطبيق يسهّل التواصل بين الكلام ولغة الإشارة العربية.', 'Speech and Arabic Sign Language in an accessible mobile experience.'],
    features: [['الكلام', 'Speech'], ['لغة الإشارة العربية', 'Arabic Sign Language']],
    images: [
      { source: 'brand/projects/ava.webp', caption: ['واجهة تطبيق Ava', 'Ava app interface'] },
    ],
    colors: ['#33284d', '#6669a9'],
  },
  {
    id: 'alopr', name: 'Alopr', platform: 'mobile', sector: ['رعاية صحية', 'Healthcare'],
    description: ['منصة رقمية تربط المرضى والمتابعين والأطباء.', 'A digital space connecting patients, followers and doctors.'],
    features: [['المرضى', 'Patients'], ['الأطباء', 'Doctors'], ['المتابعون', 'Followers']],
    images: [
      { source: 'brand/projects/alopr.webp', caption: ['واجهة تطبيق Alopr', 'Alopr app interface'] },
    ],
    colors: ['#313044', '#477b86'],
  },
];

export const platformNames: Record<Platform, Text> = {
  mobile: ['الهاتف', 'Mobile'], web: ['الويب', 'Web'], desktop: ['سطح المكتب', 'Desktop'],
};
