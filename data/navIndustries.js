/** Industries mega-menu */
export const INDUSTRY_NAV_ITEMS = [{
  id: 'healthcare',
  label: 'Healthcare',
  href: '/industries/healthcare-software-development',
  description: 'HIPAA-ready platforms & clinical workflow software'
}, {
  id: 'manufacturing',
  label: 'Manufacturing',
  href: '/industries/manufacturing-software-solutions',
  description: 'IoT telemetry & plant-floor dashboards'
}, {
  id: 'fintech',
  label: 'Fintech',
  href: '/industries/fintech-software-development',
  description: 'Secure, auditable payments & lending systems'
}, {
  id: 'ecommerce',
  label: 'E-commerce',
  href: '/industries/ecommerce-development',
  description: 'Storefronts & checkout built for real traffic'
}, {
  id: 'real-estate',
  label: 'Real Estate',
  href: '/industries/real-estate-software-development',
  description: 'Listing platforms & CRM integrations'
}, {
  id: 'travel',
  label: 'Travel',
  href: '/industries/travel-software-development',
  description: 'Booking engines & itinerary tools'
}];

export function isIndustriesNavActive(pathname) {
  return pathname.startsWith('/industries');
}
