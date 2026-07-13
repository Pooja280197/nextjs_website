import { BarChart3, Blocks, Bot, Cloud, Code2, Layout, Lightbulb, Megaphone, Palette, Search, ShoppingCart, Smartphone } from 'lucide-react';
const SERVICE_ITEMS_BASE = [{
  id: 'brand-strategy',
  label: 'Brand Strategy',
  description: 'Positioning & identity systems',
  icon: Palette,
  iconBg: '#ede9fe',
  iconColor: '#7c3aed'
}, {
  id: 'custom-software',
  label: 'Custom Software',
  description: 'Tailored platforms & business tools',
  icon: Blocks,
  iconBg: '#dbeafe',
  iconColor: '#2563eb'
}, {
  id: 'web-development',
  label: 'Web Development',
  description: 'Fast, scalable web products',
  icon: Code2,
  iconBg: '#fce7f3',
  iconColor: '#db2777'
}, {
  id: 'digital-marketing',
  label: 'Digital Marketing',
  description: 'Campaigns that convert',
  icon: Megaphone,
  iconBg: '#dbeafe',
  iconColor: '#2563eb'
}, {
  id: 'ui-ux-design',
  label: 'UI/UX Design',
  description: 'Human-centered interfaces',
  icon: Layout,
  iconBg: '#ffedd5',
  iconColor: '#ea580c'
}, {
  id: 'analytics',
  label: 'Analytics & Reporting',
  description: 'Data-driven decisions',
  icon: BarChart3,
  iconBg: '#dcfce7',
  iconColor: '#16a34a'
}, {
  id: 'mobile-apps',
  label: 'Mobile App Development',
  description: 'iOS & Android experiences',
  icon: Smartphone,
  iconBg: '#e0e7ff',
  iconColor: '#4f46e5'
}, {
  id: 'ai-solutions',
  label: 'AI Solutions',
  description: 'Smart automation & ML',
  icon: Bot,
  iconBg: '#f3e8ff',
  iconColor: '#9333ea'
}, {
  id: 'cloud-services',
  label: 'Cloud Services',
  description: 'Secure cloud infrastructure',
  icon: Cloud,
  iconBg: '#cffafe',
  iconColor: '#0891b2'
}, {
  id: 'ecommerce',
  label: 'E-commerce Solutions',
  description: 'Online stores that scale',
  icon: ShoppingCart,
  iconBg: '#fef3c7',
  iconColor: '#d97706'
}, {
  id: 'seo',
  label: 'SEO Optimization',
  description: 'Organic growth & visibility',
  icon: Search,
  iconBg: '#fee2e2',
  iconColor: '#dc2626'
}, {
  id: 'consulting',
  label: 'IT Consulting',
  description: 'Strategy & tech advisory',
  icon: Lightbulb,
  iconBg: '#f1f5f9',
  iconColor: '#475569'
}];
export const SERVICE_ITEMS = SERVICE_ITEMS_BASE.map(item => ({
  ...item,
  href: `/services/${item.id}`
}));
export const SERVICE_MEGA_COLUMNS = [{
  id: 'product-engineering',
  title: 'Product Engineering',
  href: '/product-engineering',
  items: [{
    id: 'custom-software-development',
    label: 'Custom Software Development',
    href: '/custom-software-development'
  }, {
    id: 'web-development-and-design',
    label: 'Web Development & Design',
    href: '/web-development-and-design'
  }, {
    id: 'mobile-app-development',
    label: 'Mobile App Development',
    href: '/mobile-app-development'
  }, {
    id: 'ui-ux-design',
    label: 'UI/UX Design',
    href: '/ui-ux-design'
  }]
}, {
  id: 'ai-data',
  title: 'AI & Data',
  href: '/ai-data',
  items: [{
    id: 'ai-ml-development-services',
    label: 'AI/ML Development',
    href: '/ai-ml-development-services'
  }, {
    id: 'data-science-and-analytics',
    label: 'Data Science & Analytics',
    href: '/data-science-and-analytics'
  }, {
    id: 'iot-solutions',
    label: 'IoT Solutions',
    href: '/iot-solutions'
  }]
}, {
  id: 'cloud-devops',
  title: 'Cloud & DevOps',
  href: '/cloud-devops',
  items: [{
    id: 'cloud-solutions',
    label: 'Cloud Solutions',
    href: '/cloud-solutions'
  }, {
    id: 'devops-development',
    label: 'DevOps',
    href: '/devops-development'
  }, {
    id: 'software-maintenance-support',
    label: 'Maintenance & Support',
    href: '/software-maintenance-support'
  }, {
    id: 'salesforce-development',
    label: 'Salesforce Development',
    href: '/salesforce-development'
  }]
}, {
  id: 'staff-augmentation',
  title: 'Staff Augmentation',
  href: '/staff-augmentation',
  items: []
}];

/** Flat list of every href in the What We Do mega menu, for active-state matching */
export const SERVICE_MEGA_HREFS = SERVICE_MEGA_COLUMNS.flatMap(col => [col.href, ...col.items.map(item => item.href)]);

/** @deprecated Use SERVICE_MEGA_COLUMNS */
export const SERVICE_COL_LEFT = SERVICE_ITEMS.slice(0, 6);
/** @deprecated Use SERVICE_MEGA_COLUMNS */
export const SERVICE_COL_RIGHT = SERVICE_ITEMS.slice(6);