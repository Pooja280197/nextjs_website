'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SERVICE_MEGA_COLUMNS } from '../data/serviceItems';
import { NavDropdownCaret } from './NavDropdownCaret';
function isItemActive(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
export function ServicesDropdown({
  open,
  menuId,
  arrowLeft = null,
  onMouseEnter,
  onMouseLeave,
  onClose
}) {
  const panelRef = useRef(null);
  const pathname = usePathname();
  useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  let linkIndex = 0;
  return <div id={menuId} role="menu" aria-label="Services menu" aria-hidden={!open} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} className={`services-dropdown hidden lg:block absolute inset-x-0 top-full z-40 pt-2 ${open ? 'services-dropdown--open pointer-events-auto' : 'pointer-events-none'}`}>
      <NavDropdownCaret left={arrowLeft} visible={open} />
      <div className="max-w-[920px] mx-auto px-4">
        <div ref={panelRef} className={`services-dropdown__panel ${open ? 'services-dropdown__panel--open' : ''}`}>
          <div className="services-dropdown__card">
            <div className="services-dropdown__shine" aria-hidden="true" />
            <div className="services-dropdown__grid">
              {SERVICE_MEGA_COLUMNS.map((column, colIndex) => {
              const titleDelay = linkIndex++;
              return <div key={column.id} className={`services-dropdown__col ${open ? 'services-dropdown__col--in' : ''}`} style={{
                transitionDelay: open ? `${colIndex * 55 + 60}ms` : '0ms'
              }} role="group" aria-label={column.title}>
                  <h3 className="services-dropdown__col-title">
                    <Link href={column.href} role="menuitem" onClick={onClose} aria-label={`View ${column.title} overview`} aria-current={isItemActive(pathname, column.href) ? 'page' : undefined} className={`services-dropdown__link services-dropdown__link--heading ${open ? 'services-dropdown__link--in' : ''} ${isItemActive(pathname, column.href) ? 'services-dropdown__link--active' : ''}`} style={{
                    transitionDelay: open ? `${titleDelay * 28 + 100}ms` : '0ms'
                  }}>
                      {column.title}
                    </Link>
                  </h3>
                  <ul className="services-dropdown__list">
                    {column.items.map(item => {
                    const delay = linkIndex++;
                    return <li key={item.id}>
                          <Link href={item.href} role="menuitem" onClick={onClose} aria-current={isItemActive(pathname, item.href) ? 'page' : undefined} className={`services-dropdown__link ${open ? 'services-dropdown__link--in' : ''} ${isItemActive(pathname, item.href) ? 'services-dropdown__link--active' : ''}`} style={{
                        transitionDelay: open ? `${delay * 28 + 100}ms` : '0ms'
                      }}>
                            {item.label}
                          </Link>
                        </li>;
                  })}
                  </ul>
                </div>;
            })}
            </div>
          </div>
        </div>
      </div>
    </div>;
}
export function ServicesMobileList({
  onNavigate
}) {
  const pathname = usePathname();
  return <div className="mt-1 pb-4 space-y-6">
      {SERVICE_MEGA_COLUMNS.map(column => <div key={column.id}>
          <h3 className="services-dropdown__col-title">
            <Link href={column.href} onClick={onNavigate} aria-label={`View ${column.title} overview`} aria-current={isItemActive(pathname, column.href) ? 'page' : undefined} className={`services-dropdown__link services-dropdown__link--heading text-lg py-3 ${isItemActive(pathname, column.href) ? 'services-dropdown__link--active' : ''}`}>
              {column.title}
            </Link>
          </h3>
          <ul className="services-dropdown__list">
            {column.items.map(item => <li key={item.id}>
                <Link href={item.href} onClick={onNavigate} aria-current={isItemActive(pathname, item.href) ? 'page' : undefined} className={`services-dropdown__link text-lg py-3 ${isItemActive(pathname, item.href) ? 'services-dropdown__link--active' : ''}`}>
                  {item.label}
                </Link>
              </li>)}
          </ul>
        </div>)}
    </div>;
}