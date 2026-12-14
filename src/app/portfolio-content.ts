import type { Platform } from './landing-content';
import type { Text } from './locale';

export interface Project {
  id: string; name: string; platform: Platform; sector: Text; description: Text;
  features: readonly Text[]; colors: readonly [background: string, highlight: string, tint: string, ink: string];
}

export const projects: readonly [Project, ...Project[]] = [
  {
    id: 'medcare', name: 'Medcare', platform: 'mobile', sector: ['رعاية صحية', 'Healthcare'],
    description: ['تجربة بتجمع طلب الخدمات الطبية والحجوزات والنتائج ومتابعة الفريق الطبي.', 'Medical service requests, bookings, results and care-team workflows in one connected experience.'],
    features: [['زيارات منزلية', 'Home visits'], ['تحاليل ونتائج', 'Lab services & results'], ['متابعة الطلبات', 'Request tracking']],
    colors: ['#0c2231', '#286369', '#e6f5f3', '#22776f'],
  },
  {
    id: 'paxi-go', name: 'Paxi Go', platform: 'mobile', sector: ['نقل وتوصيل', 'Transport'],
    description: ['تطبيق واحد لطلب المشاوير وخدمات التوصيل.', 'Ride and delivery requests in one mobile app.'],
    features: [['حجز مشوار', 'Book a ride'], ['إرسال طلب توصيل', 'Send a parcel'], ['متابعة الطلب', 'Track request']],
    colors: ['#25203f', '#634ca6', '#ede6fc', '#55368f'],
  },
  {
    id: 'adele', name: 'Adele', platform: 'web', sector: ['أزياء', 'Fashion'],
    description: ['كتالوج أزياء متجاوب بلغتين يعرض تشكيلات البراند.', 'A responsive, bilingual fashion catalog.'],
    features: [['أحدث التشكيلات', 'New collection'], ['تصفّح الكتالوج', 'Browse catalog'], ['عرض التنسيقات', 'Shop by look']],
    colors: ['#593747', '#b47d85', '#f8e8df', '#8a4b60'],
  },
  {
    id: 'quarto', name: 'Quarto', platform: 'desktop', sector: ['إدارة وتشغيل', 'Operations'],
    description: ['إدارة جلسات اللعب وطلبات الكافيه والفواتير من شاشة تشغيل واحدة.', 'Gaming sessions, café orders and billing in one workspace.'],
    features: [['جلسات اللعب', 'Active sessions'], ['الطلبات', 'Orders'], ['الفواتير', 'Billing']],
    colors: ['#201b22', '#66535f', '#eee6ed', '#683d60'],
  },
  {
    id: 'nagah', name: 'Nagah', platform: 'mobile', sector: ['مجتمع وخرائط', 'Community'],
    description: ['تطبيق للإبلاغ عن حوادث الطرق، وعرض البلاغات على الخريطة ومتابعة بيانات المجتمع.', 'Road incident reporting, maps and community insights.'],
    features: [['بلاغات الطرق', 'Incident reporting'], ['خرائط', 'Maps'], ['بيانات المجتمع', 'Community insights']],
    colors: ['#1e344e', '#476b95', '#e6effa', '#315a85'],
  },
  {
    id: 'ulm-care', name: 'ULM Care', platform: 'mobile', sector: ['رعاية صحية', 'Healthcare'],
    description: ['طلب الخدمات الطبية وحجز الزيارات المنزلية من تطبيق واحد.', 'Medical services and home-visit bookings in one place.'],
    features: [['خدمات طبية', 'Medical services'], ['زيارات منزلية', 'Home visits']],
    colors: ['#1b3c37', '#4d8e78', '#e4f4ec', '#236452'],
  },
  {
    id: 'skinalyze', name: 'Skinalyze', platform: 'mobile', sector: ['تكامل الذكاء الاصطناعي', 'AI integration'],
    description: ['تطبيق يساعد في تحليل صور البشرة باستخدام الذكاء الاصطناعي، مع خطوات واضحة لرفع الصور.', 'An AI-assisted skin-image app with a clear upload journey.'],
    features: [['رفع الصور', 'Image upload'], ['تحليل مدعوم بالذكاء الاصطناعي', 'AI-assisted analysis']],
    colors: ['#492a54', '#8c6094', '#f2e7f5', '#6a426f'],
  },
  {
    id: 'ava', name: 'Ava', platform: 'mobile', sector: ['إتاحة رقمية', 'Accessibility'],
    description: ['تطبيق يسهّل التواصل بين الكلام ولغة الإشارة العربية.', 'Speech and Arabic Sign Language in an accessible mobile experience.'],
    features: [['الكلام', 'Speech'], ['لغة الإشارة العربية', 'Arabic Sign Language']],
    colors: ['#33284d', '#6669a9', '#e9eafb', '#4c5091'],
  },
  {
    id: 'alopr', name: 'Alopr', platform: 'mobile', sector: ['رعاية صحية', 'Healthcare'],
    description: ['مساحة رقمية بتربط المرضى والمتابعين والأطباء.', 'A digital space connecting patients, followers and doctors.'],
    features: [['المرضى', 'Patients'], ['الأطباء', 'Doctors'], ['المتابعون', 'Followers']],
    colors: ['#313044', '#477b86', '#e6f2f3', '#33636c'],
  },
];

export const platformNames: Record<Platform, Text> = {
  mobile: ['موبايل', 'Mobile'], web: ['ويب', 'Web'], desktop: ['سطح المكتب', 'Desktop'],
};
