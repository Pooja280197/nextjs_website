'use client';

// IndustryFinance.tsx - Finance Industry Page
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Landmark, Shield, TrendingUp, Lock, Quote, X, Wallet, BarChart3, Check, ArrowUpRight, Gauge, AlertTriangle, RefreshCw, Eye, Key, Network } from 'lucide-react';
const injectStyles = () => {
  const id = 'finance-industry-premium';
  if (document.getElementById(id)) return;
  const style = document.createElement('style');
  style.id = id;
  style.textContent = `
    .finance-premium {
      background: #FAFBFC;
      color: #0F172A;
      overflow-x: hidden;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }

    .font-editorial {
      font-family: 'Instrument Serif', Georgia, 'Times New Roman', serif;
    }

    .heading-xl {
      font-family: 'Instrument Serif', Georgia, 'Times New Roman', serif;
      font-size: clamp(48px, 7vw, 80px);
      line-height: 1.05;
      letter-spacing: -0.03em;
    }

    .heading-lg {
      font-family: 'Instrument Serif', Georgia, 'Times New Roman', serif;
      font-size: clamp(36px, 5vw, 56px);
      line-height: 1.1;
      letter-spacing: -0.02em;
    }

    .reveal-up {
      opacity: 0;
      transform: translateY(40px);
      transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .reveal-up.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .reveal-left {
      opacity: 0;
      transform: translateX(-60px);
      transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .reveal-left.visible {
      opacity: 1;
      transform: translateX(0);
    }

    .reveal-right {
      opacity: 0;
      transform: translateX(60px);
      transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .reveal-right.visible {
      opacity: 1;
      transform: translateX(0);
    }

    .reveal-scale {
      opacity: 0;
      transform: scale(0.95);
      transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .reveal-scale.visible {
      opacity: 1;
      transform: scale(1);
    }

    .text-reveal-line {
      overflow: hidden;
      display: block;
    }
    .text-reveal-line > span {
      display: inline-block;
      transform: translateY(110%);
      transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .text-reveal-line.visible > span {
      transform: translateY(0);
    }

    .gradient-text {
      background: linear-gradient(135deg, #7C3AED 0%, #6366F1 50%, #2563EB 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .service-card-new {
      position: relative;
      background: white;
      border-radius: 24px;
      padding: 32px;
      transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      cursor: default;
      border: 1px solid #f1f5f9;
      overflow: hidden;
    }
    .service-card-new::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #7C3AED, #6366F1, #2563EB);
      opacity: 0;
      transition: opacity 0.5s ease;
    }
    .service-card-new:hover::before {
      opacity: 1;
    }
    .service-card-new:hover {
      transform: translateY(-8px);
      border-color: transparent;
      box-shadow: 0 24px 64px rgba(15,23,42,0.08), 0 8px 24px rgba(15,23,42,0.04);
    }
    .service-card-new .icon-wrap {
      width: 56px;
      height: 56px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 18px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .service-card-new:hover .icon-wrap {
      transform: scale(1.05);
      box-shadow: 0 8px 24px rgba(124,58,237,0.15);
    }
    .service-card-new .card-number {
      position: absolute;
      top: 16px;
      right: 20px;
      font-size: 48px;
      font-weight: 700;
      font-family: 'Instrument Serif', Georgia, serif;
      color: #f1f5f9;
      line-height: 1;
      transition: color 0.3s ease;
      user-select: none;
    }
    .service-card-new:hover .card-number {
      color: #e2e8f0;
    }

    .feature-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 500;
      background: #f8fafc;
      border: 1px solid #f1f5f9;
      color: #475569;
      transition: all 0.3s ease;
    }
    .feature-tag:hover {
      border-color: #7C3AED;
      color: #7C3AED;
      background: #f5f3ff;
    }

    .float-el {
      animation: floatEl 6s ease-in-out infinite;
      position: absolute;
      pointer-events: none;
    }
    .float-el:nth-child(2) { animation-delay: 1.5s; }
    .float-el:nth-child(3) { animation-delay: 3s; }

    @keyframes floatEl {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-16px) rotate(4deg); }
    }

    .divider-gradient {
      height: 2px;
      background: linear-gradient(to right, transparent, rgba(124,58,237,0.1), transparent);
      width: 80px;
      margin: 16px 0;
    }

    .security-pillar {
      background: white;
      border-radius: 16px;
      padding: 20px;
      border: 1px solid #f1f5f9;
      transition: all 0.3s ease;
    }
    .security-pillar:hover {
      border-color: #7C3AED;
      box-shadow: 0 8px 24px rgba(124,58,237,0.08);
      transform: translateY(-2px);
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
};
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale, .text-reveal-line');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });
    targets.forEach(t => observer.observe(t));
    return () => observer.disconnect();
  }, []);
  return ref;
}
function TextReveal({
  lines,
  className = ''
}) {
  return <span className={className}>
      {lines.map((line, i) => <span key={i} className="text-reveal-line" style={{
      transitionDelay: `${i * 120}ms`
    }}>
          <span>{line}</span>
        </span>)}
    </span>;
}
export default function IndustryFinance() {
  const wrapperRef = useReveal();
  const [activeService, setActiveService] = useState(null);
  useEffect(() => {
    injectStyles();
    document.title = 'Financial Software Development — NSS';
  }, []);
  const services = [{
    icon: Landmark,
    title: 'Secure Cloud Financial Platforms',
    desc: 'Lending, payments, and account management with zero-trust architecture — from day one.',
    color: '#7C3AED',
    bg: '#F5F3FF',
    features: ['Lending', 'Payments', 'Zero-Trust'],
    number: '01'
  }, {
    icon: AlertTriangle,
    title: 'Fraud Detection Systems',
    desc: 'ML models flagging anomalies in real time — before losses materialize.',
    color: '#DC2626',
    bg: '#FEF2F2',
    features: ['ML Models', 'Real-Time', 'Anomaly Detection'],
    number: '02',
    link: '/ai-ml-development-services'
  }, {
    icon: BarChart3,
    title: 'Real-Time Financial Analytics',
    desc: 'Risk, exposure, and cash position on live data — no batch delays.',
    color: '#059669',
    bg: '#ECFDF5',
    features: ['Risk Analysis', 'Live Data', 'Cash Position'],
    number: '03'
  }, {
    icon: RefreshCw,
    title: 'Financial Automation',
    desc: 'Reconciliation, reporting, and compliance workflows that remove manual error.',
    color: '#D97706',
    bg: '#FFFBEB',
    features: ['Reconciliation', 'Automated Reporting', 'Compliance'],
    number: '04'
  }, {
    icon: Network,
    title: 'Financial Integrations',
    desc: 'Payment gateways, banking APIs, and accounting systems connected properly.',
    color: '#2563EB',
    bg: '#EFF6FF',
    features: ['Payment Gateways', 'Banking APIs', 'Accounting'],
    number: '05'
  }];
  const securityFeatures = [{
    icon: Lock,
    label: 'Encryption in Transit & Rest',
    color: '#7C3AED'
  }, {
    icon: Key,
    label: 'Role-Based Access Control',
    color: '#6366F1'
  }, {
    icon: Eye,
    label: 'Audit Trails',
    color: '#2563EB'
  }, {
    icon: Shield,
    label: 'DDoS Protection',
    color: '#059669'
  }];
  return <div className="finance-premium" ref={wrapperRef}>
      
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-20 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#F5F3FF] via-white to-[#EEF2FF]" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7C3AED]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#6366F1]/5 rounded-full blur-3xl" />
          <Landmark className="float-el top-[15%] right-[8%] text-[#7C3AED]/10 w-20 h-20" />
          <Shield className="float-el bottom-[25%] right-[12%] text-[#6366F1]/10 w-16 h-16" />
          <Wallet className="float-el top-[35%] left-[85%] text-[#2563EB]/10 w-14 h-14" />
        </div>

        <div className="max-w-5xl mx-auto w-full relative z-10">
          <div className="flex items-center gap-3 mb-8 reveal-up">
            <span className="w-10 h-10 rounded-full bg-[#7C3AED]/10 flex items-center justify-center">
              <Landmark size={16} className="text-[#7C3AED]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Finance</span>
            <span className="text-xs text-slate-300">/</span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">Software Development</span>
          </div>

          <h1 className="heading-xl text-[#0F172A] reveal-up" style={{
          transitionDelay: '100ms'
        }}>
            Financial software where
            <br />
            <span className="gradient-text">trust is the feature</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mt-6 leading-relaxed reveal-up" style={{
          transitionDelay: '200ms'
        }}>
            Fintech software development with the two things finance can't compromise: security that survives audit, and accuracy that survives reconciliation.
          </p>

          <div className="flex flex-wrap gap-4 mt-10 reveal-up" style={{
          transitionDelay: '300ms'
        }}>
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#0F172A] text-white font-semibold hover:bg-[#1E293B] transition-all duration-300 hover:shadow-xl hover:scale-105">
              Discuss Your Build
              <ArrowRight size={18} />
            </a>
            <a href="#services" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-slate-200 text-[#0F172A] font-semibold hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all duration-300">
              Explore Solutions
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 reveal-up" style={{
          transitionDelay: '400ms'
        }}>
            {[{
            value: '99.99%',
            label: 'Uptime',
            icon: Gauge,
            color: '#7C3AED'
          }, {
            value: 'Real-Time',
            label: 'Analytics',
            icon: TrendingUp,
            color: '#6366F1'
          }, {
            value: 'Zero-Trust',
            label: 'Architecture',
            icon: Shield,
            color: '#2563EB'
          }, {
            value: '24/7',
            label: 'Threat Monitoring',
            icon: Eye,
            color: '#059669'
          }].map((stat, i) => <div key={i} className="p-4 rounded-2xl bg-white border border-slate-100 text-center hover:border-[#7C3AED] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <stat.icon size={20} className="mx-auto mb-2" style={{
              color: stat.color
            }} />
                <div className="text-2xl font-bold text-[#0F172A]">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>)}
          </div>
        </div>
      </section>

      {/* ===== THE CHALLENGE ===== */}
      <section className="py-24 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED] mb-4 reveal-up">
                <span className="w-1 h-5 rounded-full bg-[#7C3AED]" />
                The Challenge
              </span>
              <h2 className="heading-lg text-[#0F172A] reveal-up" style={{
              transitionDelay: '100ms'
            }}>
                The zero-tolerance domain
              </h2>
              <div className="mt-6 space-y-4 reveal-up" style={{
              transitionDelay: '150ms'
            }}>
                <p className="text-lg text-slate-600 leading-relaxed">
                  A rounding error in e-commerce is a refund; in finance it's a regulator's letter.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Financial systems demand exactness — in transactions, in audit trails, in access control — and the <span className="font-semibold text-[#0F172A]">engineering culture</span> to sustain it.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3 reveal-right" style={{
            transitionDelay: '200ms'
          }}>
              {[{
              label: 'Regulatory Risk'
            }, {
              label: 'Transaction Errors'
            }, {
              label: 'Security Gaps'
            }, {
              label: 'Audit Failures'
            }].map((item, i) => <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-100 hover:shadow-md transition-all duration-300">
                  <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <X size={14} className="text-red-500" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{item.label}</span>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHAT WE BUILD ===== */}
      <section id="services" className="py-24 px-6 md:px-12 lg:px-20 bg-[#FAFBFC] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#7C3AED]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#6366F1]/5 rounded-full blur-3xl" />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4 reveal-up">
              <span className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 flex items-center justify-center">
                <Sparkles size={18} className="text-[#7C3AED]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">Solutions</span>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h2 className="heading-lg text-[#0F172A] reveal-up" style={{
              transitionDelay: '100ms'
            }}>
                What we <span className="gradient-text">build</span>
              </h2>
              <p className="text-slate-400 text-sm reveal-up max-w-sm" style={{
              transitionDelay: '150ms'
            }}>
                5 core solutions engineered for finance — security and accuracy built in, never bolted on.
              </p>
            </div>
            
            <div className="divider-gradient reveal-up" style={{
            transitionDelay: '200ms'
          }} />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
            const Icon = service.icon;
            const isActive = activeService === i;
            return <div key={i} className="service-card-new" style={{
              borderColor: isActive ? service.color : '#f1f5f9',
              boxShadow: isActive ? `0 8px 32px ${service.color}15` : '0 1px 3px rgba(0,0,0,0.04)',
              opacity: 0,
              transform: 'translateY(30px)',
              animation: `fadeUp 0.6s ease ${i * 0.08 + 0.2}s forwards`
            }} onMouseEnter={() => setActiveService(i)} onMouseLeave={() => setActiveService(null)}>
                  <span className="card-number">{service.number}</span>

                  <div className="icon-wrap" style={{
                backgroundColor: service.bg,
                color: service.color
              }}>
                    <Icon size={24} strokeWidth={1.75} />
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] pr-12">{service.title}</h3>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">{service.desc}</p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {service.features.map((feature, idx) => <span key={idx} className="feature-tag">
                        <Check size={10} className="text-[#7C3AED]" />
                        {feature}
                      </span>)}
                  </div>

                  <div className={`mt-5 h-0.5 rounded-full transition-all duration-500 ${isActive ? 'w-16' : 'w-10'}`} style={{
                background: service.color
              }} />

                  {service.link ? <Link href={service.link} className="mt-4 text-xs font-semibold text-slate-400 hover:text-[#7C3AED] transition-colors duration-300 flex items-center gap-1 group">
                      Learn more
                      <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link> : <button className="mt-4 text-xs font-semibold text-slate-400 hover:text-[#7C3AED] transition-colors duration-300 flex items-center gap-1 group">
                      Learn more
                      <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>}
                </div>;
          })}
          </div>

          <div className="mt-12 text-center reveal-up">
            <p className="text-sm text-slate-500 mb-4">Need a custom financial solution?</p>
            <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] text-white font-medium hover:bg-[#1E293B] transition-all duration-300 hover:shadow-lg">
              Discuss Your Build
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ===== SECURITY POSTURE ===== */}
      <section className="py-24 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED] mb-4 reveal-up">
              <span className="w-1 h-5 rounded-full bg-[#7C3AED]" />
              Security Posture
            </span>
            <h2 className="heading-lg text-[#0F172A] reveal-up" style={{
            transitionDelay: '100ms'
          }}>
              Built for the <span className="gradient-text">audit</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {securityFeatures.map((feature, i) => <div key={i} className="security-pillar reveal-up" style={{
            transitionDelay: `${i * 100 + 100}ms`
          }}>
                <feature.icon size={28} className="mb-3" style={{
              color: feature.color
            }} />
                <h4 className="font-semibold text-[#0F172A] text-sm">{feature.label}</h4>
                <p className="text-xs text-slate-500 mt-1">Enterprise-grade security</p>
              </div>)}
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-[#F5F3FF] border border-[#7C3AED]/10 reveal-up">
            <p className="text-sm text-slate-600 text-center">
              <Shield size={16} className="inline mr-2 text-[#7C3AED]" />
              The same discipline that took a high-traffic financial-grade platform to <span className="font-semibold text-[#0F172A]">99.99% uptime</span> with continuous threat monitoring.
            </p>
          </div>
        </div>
      </section>

      {/* ===== PROOF ===== */}
      <section className="py-24 px-6 md:px-12 lg:px-20 bg-[#FAFBFC]">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED] mb-4 reveal-up">
                <span className="w-1 h-5 rounded-full bg-[#7C3AED]" />
                Proof
              </span>
              <h2 className="heading-lg text-[#0F172A] reveal-up" style={{
              transitionDelay: '100ms'
            }}>
                Where precision pays
              </h2>
              <div className="mt-6 space-y-4 reveal-up" style={{
              transitionDelay: '150ms'
            }}>
                <p className="text-lg text-slate-600 leading-relaxed">
                  A fintech platform needed to process high-volume transactions with zero tolerance for error — and compliance across multiple jurisdictions.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  We built a secure, cloud-native platform with real-time fraud detection, automated reconciliation, and audit-ready architecture — delivering <span className="font-semibold text-[#0F172A]">99.99% uptime</span> and fully passing regulatory review.
                </p>
              </div>
              <div className="mt-6 reveal-up" style={{
              transitionDelay: '200ms'
            }}>
                <Link href="/case-studies/fintech-platform" className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] transition-colors group">
                  Read the full case study
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="space-y-4 reveal-right" style={{
            transitionDelay: '200ms'
          }}>
              <div className="p-6 rounded-2xl bg-[#F5F3FF] border border-[#7C3AED]/10 relative">
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center">
                  <Quote size={14} className="text-white" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic mt-2">
                  "Our investors asked about security posture. We showed them the architecture and the audit reports. That closed the round."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-sm font-bold">
                    JD
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0F172A]">CTO</div>
                    <div className="text-xs text-slate-500">Fintech Platform</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[{
                value: '99.99%',
                label: 'Uptime',
                color: '#7C3AED'
              }, {
                value: 'Zero',
                label: 'Breaches',
                color: '#059669'
              }].map((item, i) => <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center hover:border-slate-200 transition-all duration-300">
                    <div className="text-xl font-bold" style={{
                  color: item.color
                }}>{item.value}</div>
                    <div className="text-[10px] text-slate-500">{item.label}</div>
                  </div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-24 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7C3AED] mb-4 reveal-up">
              <span className="w-1 h-5 rounded-full bg-[#7C3AED]" />
              FAQ
            </span>
            <h2 className="heading-lg text-[#0F172A] reveal-up" style={{
            transitionDelay: '100ms'
          }}>
              Common questions, straight answers
            </h2>
          </div>

          <div className="space-y-3">
            {[{
            q: "Can you build for regulatory compliance?",
            a: "We architect for it — audit trails, data residency, access control — and work with your compliance counsel on jurisdiction specifics. Compliance is scoped explicitly, never assumed."
          }, {
            q: "Do you build fraud detection?",
            a: "Yes — anomaly-detection models on transaction streams, deployed with monitoring and retraining. See the AI practice: /ai-ml-development-services."
          }, {
            q: "Startup MVP or bank-grade — which do you serve?",
            a: "Both, with the same security floor. Fintech startups get speed without cut corners; institutions get modernization without downtime."
          }].map((faq, i) => <div key={i} className="border border-slate-100 rounded-xl bg-[#FAFBFC] p-5 hover:border-[#7C3AED]/20 hover:shadow-sm transition-all duration-300" style={{
            opacity: 0,
            animation: `fadeUp 0.5s ease ${i * 0.08 + 0.2}s forwards`
          }}>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#7C3AED]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[10px] font-bold text-[#7C3AED]">Q</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0F172A] text-sm">{faq.q}</h3>
                    <p className="text-sm text-slate-500 mt-1 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 px-6 md:px-12 lg:px-20 bg-[#0F172A]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-6">
            <Landmark size={14} className="text-[#7C3AED]" />
            <span className="text-xs font-bold text-white/80 tracking-widest">FINANCIAL SOFTWARE</span>
          </div>
          <h2 className="heading-lg text-white">
            Ready to build where
            <br />
            <span className="gradient-text">trust is non-negotiable?</span>
          </h2>
          <p className="text-lg text-slate-400 mt-4 max-w-xl mx-auto">
            Let's discuss your financial project. We'll show you what's possible.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0F172A] font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Discuss Your Build
              <ArrowRight size={18} />
            </a>
            <a href="/case-studies" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-300">
              View Case Studies
            </a>
          </div>
          <p className="text-sm text-slate-500 mt-4">No obligation. Just a conversation.</p>
        </div>
      </section>
    </div>;
}