import type { Platform } from './landing-content';
import type { Text } from './locale';

interface ProjectLink {
  label: Text;
  url: string;
}

interface ProjectImage {
  source: string;
  width: number;
  height: number;
  caption: Text;
}

interface ProjectCoverCrop {
  image: number;
  area: readonly [x: number, y: number, width: number, height: number];
}

interface ProjectCover {
  layout: 'window' | 'phone' | 'website';
  accent: string;
  crops: readonly [ProjectCoverCrop, ...ProjectCoverCrop[]];
}

export interface Project {
  id: string; name: string; platform: Platform; sector: Text; description: Text;
  features: readonly Text[];
  links?: readonly ProjectLink[];
  images: readonly [ProjectImage, ...ProjectImage[]];
  cover?: ProjectCover;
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
    { source: 'brand/projects/medcare-home.webp', width: 402, height: 1250, caption: ['واجهة تطبيق Medcare', 'Medcare home screen'] },
    { source: 'brand/projects/medcare-lab.webp', width: 402, height: 874, caption: ['اختيار التحاليل الطبية', 'Lab test selection'] },
    { source: 'brand/projects/medcare-staff.webp', width: 402, height: 1250, caption: ['طلبات الفريق الطبي', 'Medical staff requests'] },
  ],
  cover: {
    layout: 'phone', accent: '#68e8d9',
    crops: [
      { image: 0, area: [4, 24, 394, 770] },
      { image: 1, area: [4, 30, 394, 765] },
      { image: 2, area: [4, 40, 394, 770] },
    ],
  },
  colors: ['#0a2937', '#128278'],
};

export const projects: readonly [Project, ...Project[]] = [
  latestProject,
  {
    id: 'martech', name: 'MARtech', platform: 'web', sector: ['المنازل الذكية', 'Smart homes'],
    description: ['موقع باللغتين العربية والإنجليزية لحلول المنازل الذكية. يتضمّن جولة تفاعلية بين مشاهد الصباح والمساء والمغادرة، وعرضًا ثلاثي الأبعاد يوضّح علاقة المنزل بالمخطط الهندسي، ونموذجًا لطلب استشارة.',
      'A bilingual website for smart-home solutions, with interactive home scenes, an animated 3D engineering plan, and a consultation form.'],
    features: [['جولة منزلية تفاعلية', 'Interactive home tour'], ['مخطط هندسي ثلاثي الأبعاد', '3D engineering plan'],
      ['صفحات KNX وZigbee', 'KNX and Zigbee pages'], ['طلب استشارة', 'Consultation request']],
    images: [
      { source: 'brand/martech/website-home.webp', width: 1440, height: 900, caption: ['الصفحة الرئيسية لموقع MARtech', 'MARtech website homepage'] },
      { source: 'brand/martech/smart-living-room-800.webp', width: 800, height: 739, caption: ['غرفة المعيشة الذكية', 'Smart living room'] },
      { source: 'brand/martech/night.webp', width: 1080, height: 710, caption: ['المشهد المسائي', 'Evening scene'] },
      { source: 'brand/martech/engineering-plan.webp', width: 1080, height: 760, caption: ['المخطط الهندسي', 'Engineering plan'] },
    ],
    cover: {
      layout: 'website', accent: '#d5ad72',
      crops: [{ image: 0, area: [0, 0, 1440, 838] }],
    },
    links: [{ label: ['زيارة الموقع', 'Visit website'], url: 'https://www.martecheg.com/' }],
    colors: ['#191e26', '#6e5739'],
  },
  {
    id: 'paxi-go', name: 'Paxi Go', platform: 'mobile', sector: ['نقل وتوصيل', 'Transport'],
    description: ['تطبيق يجمع حجز الرحلات وطلب خدمات التوصيل.', 'Ride and delivery requests in one mobile app.'],
    features: [['حجز رحلة', 'Book a ride'], ['إرسال طلب توصيل', 'Send a parcel'], ['متابعة الطلب', 'Track request']],
    links: [
      { label: googlePlay, url: 'https://play.google.com/store/apps/details?id=com.newulm.paxi' },
      { label: appStore, url: 'https://apps.apple.com/eg/app/paxi-go/id6758083168' },
    ],
    images: [
      { source: 'brand/projects/paxi-go.webp', width: 300, height: 650, caption: ['واجهة تطبيق Paxi Go', 'Paxi Go app interface'] },
      { source: 'brand/projects/paxi-go-delivery.webp', width: 230, height: 499, caption: ['طلب توصيل طرد', 'Parcel delivery request'] },
    ],
    cover: {
      layout: 'phone', accent: '#91ebae',
      crops: [
        { image: 0, area: [47, 294, 204, 328] },
        { image: 1, area: [31, 25, 167, 285] },
      ],
    },
    colors: ['#092a20', '#197854'],
  },
  {
    id: 'adele', name: 'Adele', platform: 'web', sector: ['أزياء', 'Fashion'],
    description: ['دليل أزياء تفاعلي بلغتين يعرض تشكيلات العلامة التجارية.', 'A responsive, bilingual fashion catalog.'],
    features: [['أحدث التشكيلات', 'New collection'], ['تصفّح الدليل', 'Browse catalog'], ['عرض التنسيقات', 'Shop by look']],
    images: [
      { source: 'brand/projects/adele.webp', width: 1265, height: 712, caption: ['كتالوج Adele على الويب', 'Adele web catalog'] },
      { source: 'brand/projects/adele-products.webp', width: 1265, height: 712, caption: ['المنتجات والتشكيلات', 'Products and collections'] },
    ],
    cover: {
      layout: 'window', accent: '#d9bca5',
      crops: [
        { image: 0, area: [625, 127, 621, 570] },
        { image: 1, area: [65, 268, 1100, 360] },
      ],
    },
    colors: ['#593747', '#b47d85'],
  },
  {
    id: 'quarto', name: 'Quarto', platform: 'desktop', sector: ['إدارة وتشغيل', 'Operations'],
    description: ['إدارة جلسات اللعب وطلبات المقهى والفواتير من شاشة تشغيل واحدة.', 'Gaming sessions, café orders and billing in one workspace.'],
    features: [['جلسات اللعب', 'Active sessions'], ['الطلبات', 'Orders'], ['الفواتير', 'Billing']],
    images: [
      { source: 'brand/projects/quarto.webp', width: 1800, height: 1250, caption: ['واجهة إدارة الجلسات في Quarto', 'Quarto operations interface'] },
    ],
    cover: {
      layout: 'window', accent: '#899dff',
      crops: [
        { image: 0, area: [43, 25, 1714, 1120] },
        { image: 0, area: [64, 344, 1660, 332] },
      ],
    },
    colors: ['#1b2038', '#52547c'],
  },
  {
    id: 'nagah', name: 'Nagah', platform: 'mobile', sector: ['مجتمع وخرائط', 'Community'],
    description: ['تطبيق للإبلاغ عن حوادث الطرق، وعرض البلاغات على الخريطة ومتابعة بيانات المجتمع.', 'Road incident reporting, maps and community insights.'],
    features: [['بلاغات الطرق', 'Incident reporting'], ['خرائط', 'Maps'], ['بيانات المجتمع', 'Community insights']],
    images: [
      { source: 'brand/projects/nagah.webp', width: 1536, height: 1024, caption: ['واجهة البلاغات والخرائط في Nagah', 'Nagah incident reporting interface'] },
      { source: 'brand/projects/nagah-reports.webp', width: 1536, height: 1024, caption: ['متابعة البلاغات ومراجعتها', 'Report history and review'] },
    ],
    cover: {
      layout: 'phone', accent: '#ff9a5f',
      crops: [
        { image: 0, area: [605, 183, 342, 625] },
        { image: 1, area: [132, 173, 321, 610] },
        { image: 0, area: [1092, 183, 342, 625] },
      ],
    },
    colors: ['#172d42', '#4b668a'],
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
      { source: 'brand/projects/ulm-care.webp', width: 460, height: 995, caption: ['واجهة تطبيق ULM Care', 'ULM Care app interface'] },
      { source: 'brand/projects/ulm-care-labs.webp', width: 230, height: 498, caption: ['التحاليل الطبية', 'Lab services'] },
      { source: 'brand/projects/ulm-care-home-care.webp', width: 230, height: 498, caption: ['حجز مرافق صحي', 'Book a medical companion'] },
    ],
    cover: {
      layout: 'phone', accent: '#79d9ff',
      crops: [
        { image: 1, area: [42, 130, 151, 292] },
        { image: 2, area: [39, 46, 154, 290] },
      ],
    },
    colors: ['#0c304f', '#147ab5'],
  },
  {
    id: 'skinalyze', name: 'Skinalyze', platform: 'mobile', sector: ['تكامل الذكاء الاصطناعي', 'AI integration'],
    description: ['تطبيق يساعد في تحليل صور البشرة باستخدام الذكاء الاصطناعي، مع خطوات واضحة لرفع الصور.', 'An AI-assisted skin-image app with a clear upload journey.'],
    features: [['رفع الصور', 'Image upload'], ['تحليل مدعوم بالذكاء الاصطناعي', 'AI-assisted analysis']],
    images: [
      { source: 'brand/projects/skinalyze.webp', width: 1536, height: 1024, caption: ['واجهة تطبيق Skinalyze', 'Skinalyze app interface'] },
    ],
    cover: {
      layout: 'phone', accent: '#cedda0',
      crops: [
        { image: 0, area: [596, 222, 332, 640] },
        { image: 0, area: [133, 222, 332, 640] },
        { image: 0, area: [1061, 222, 332, 640] },
      ],
    },
    colors: ['#283b30', '#739166'],
  },
  {
    id: 'ava', name: 'Ava', platform: 'mobile', sector: ['إتاحة رقمية', 'Accessibility'],
    description: ['تطبيق يسهّل التواصل بين الكلام ولغة الإشارة العربية.', 'Speech and Arabic Sign Language in an accessible mobile experience.'],
    features: [['الكلام', 'Speech'], ['لغة الإشارة العربية', 'Arabic Sign Language']],
    images: [
      { source: 'brand/projects/ava.webp', width: 1536, height: 1024, caption: ['واجهة تطبيق Ava', 'Ava app interface'] },
    ],
    cover: {
      layout: 'phone', accent: '#9dcfff',
      crops: [
        { image: 0, area: [597, 202, 345, 650] },
        { image: 0, area: [163, 202, 345, 650] },
        { image: 0, area: [1027, 202, 345, 650] },
      ],
    },
    colors: ['#132c53', '#386ccc'],
  },
  {
    id: 'alopr', name: 'Alopr', platform: 'mobile', sector: ['رعاية صحية', 'Healthcare'],
    description: ['منصة رقمية تربط المرضى والمتابعين والأطباء.', 'A digital space connecting patients, followers and doctors.'],
    features: [['المرضى', 'Patients'], ['الأطباء', 'Doctors'], ['المتابعون', 'Followers']],
    images: [
      { source: 'brand/projects/alopr.webp', width: 1445, height: 1031, caption: ['واجهة تطبيق Alopr', 'Alopr app interface'] },
    ],
    cover: {
      layout: 'phone', accent: '#a7d9fb',
      crops: [
        { image: 0, area: [125, 166, 360, 700] },
        { image: 0, area: [540, 166, 360, 700] },
        { image: 0, area: [955, 167, 360, 700] },
      ],
    },
    colors: ['#243749', '#607e9a'],
  },
];

export const platformNames: Record<Platform, Text> = {
  mobile: ['الهاتف', 'Mobile'], web: ['الويب', 'Web'], desktop: ['سطح المكتب', 'Desktop'],
};
