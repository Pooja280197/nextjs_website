/** Products mega-menu — SEO-friendly routes */
export const PRODUCT_NAV_ITEMS = [{
  id: 'rexo-erp',
  label: 'Rexo ERP',
  href: '/rexo-erp',
  description: 'Inventory, production, sales, finance & HR'
}, {
  id: 'cleanplan',
  label: 'CleanPlan',
  href: '/cleanplan',
  description: 'Cleaning operations & workforce management'
}, {
  id: 'erp-solutions-for-education',
  label: 'Education ERP',
  href: '/erp-solutions-for-education',
  description: 'Admissions, fees, academics & communication'
}, {
  id: 'showtimebro',
  label: 'ShowtimeBro',
  href: '/showtimebro',
  description: 'Coming soon'
}];

export function isProductsNavActive(pathname) {
  return PRODUCT_NAV_ITEMS.some(item => pathname === item.href || pathname.startsWith(`${item.href}/`));
}
