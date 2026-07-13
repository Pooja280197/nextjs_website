'use client';

import Link from 'next/link';
import { HeartPulse, Factory, Landmark, ShoppingCart, Home, Plane } from 'lucide-react';
import { ScrollTextReveal } from '@/components/ScrollTextReveal';

const industries = [
  {
    icon: HeartPulse,
    title: 'Healthcare',
    description: 'HIPAA-ready platforms, patient portals, and clinical workflow software built for compliance and care quality alike.',
    href: '/industries/healthcare-software-development',
    bg: '#fee2e2',
    accent: '#dc2626',
  },
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'IoT telemetry, plant-floor dashboards, and DevOps pipelines that keep production lines running and releases safe.',
    href: '/industries/manufacturing-software-solutions',
    bg: '#ffedd5',
    accent: '#ea580c',
  },
  {
    icon: Landmark,
    title: 'Fintech',
    description: 'Secure, auditable systems for payments, lending, and financial reporting — built to survive real regulatory scrutiny.',
    href: '/industries/fintech-software-development',
    bg: '#dbeafe',
    accent: '#2563eb',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    description: 'Storefronts, checkout flows, and inventory systems engineered to hold up under real traffic and real sales spikes.',
    href: '/industries/ecommerce-development',
    bg: '#dcfce7',
    accent: '#16a34a',
  },
  {
    icon: Home,
    title: 'Real Estate',
    description: 'Listing platforms, CRM integrations, and transaction tools that make property software feel less like paperwork.',
    href: '/industries/real-estate-software-development',
    bg: '#f3e8ff',
    accent: '#9333ea',
  },
  {
    icon: Plane,
    title: 'Travel',
    description: 'Booking engines, itinerary tools, and aggregation platforms built to handle peak-season load without breaking.',
    href: '/industries/travel-software-development',
    bg: '#cffafe',
    accent: '#0891b2',
  },
];

export default function IndustriesHubPage() {
  return (
    <section className="bg-white py-16 px-6 overflow-hidden pt-40">
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="text-center mb-14 sr w-full max-w-[1100px] mx-auto px-2">
          <ScrollTextReveal
            tag="h2"
            align="center"
            className="w-full"
            wordGap="0.2em"
            style={{
              fontFamily: 'Inter,sans-serif',
              fontWeight: 600,
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              letterSpacing: '0.02em',
              lineHeight: 1.25,
              maxWidth: '100%',
            }}
            words={[
              { text: 'Industries' },
              { text: 'we build' },
              { text: 'software' },
              { text: 'for' },
            ]}
          />
          <p className="text-[#666] text-base font-normal leading-[1.75] tracking-[0.01em] mx-auto mt-6 max-w-[42rem]">
            Domain-specific software shaped by the rules, workflows, and edge cases that actually matter in each industry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <Link
                key={ind.title}
                href={ind.href}
                className={`service-hover-card sr sr-d${(i % 5) + 1}`}
                style={{
                  '--service-bg': ind.bg,
                  '--service-accent': ind.accent,
                }}
              >
                <span className="service-hover-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.85} />
                </span>
                <div className="service-hover-card__cap">
                  <h3 className="service-hover-card__title">{ind.title}</h3>
                  <div className="service-hover-card__desc-wrap">
                    <p className="service-hover-card__desc">{ind.description}</p>
                  </div>
                </div>
                <span className="service-hover-card__btn">Read More</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
