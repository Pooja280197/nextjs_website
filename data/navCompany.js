/** Company mega-menu */
export const COMPANY_NAV_ITEMS = [{
  id: 'aboutus',
  label: 'About Us',
  href: '/aboutus',
  description: 'Who we are & what drives us'
}, {
  id: 'careers',
  label: 'Careers',
  href: '/careers',
  description: 'Join the team'
}, {
  id: 'blog',
  label: 'Blog',
  href: '/blog',
  description: 'Insights & updates'
}, {
  id: 'contactus',
  label: 'Contact Us',
  href: '/contactUs',
  description: 'Get in touch'
}];

export function isCompanyNavActive(pathname) {
  return COMPANY_NAV_ITEMS.some(item => pathname === item.href || pathname.startsWith(`${item.href}/`));
}
