export default function Page() {
  return (
    <section className="hero-bg min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
          letterSpacing: '-0.02em',
          color: '#1b1d1e',
        }}
      >
        ShowtimeBro
      </h1>
      <p className="text-[#666] text-base font-normal leading-[1.75] tracking-[0.01em] mx-auto mt-6 mb-10 max-w-[38rem]">
        We&apos;re putting the finishing touches on this product. Check back soon.
      </p>
      <a href="/our-products" className="nav-cta-btn nav-cta-btn--cta">
        <span className="nav-cta-btn__label">Explore Our Other Products</span>
        <span className="nav-cta-btn__icon">
          <svg viewBox="0 0 10 10" fill="none">
            <path d="M2 8L8 2M8 2H3M8 2V7" stroke="#111" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      </a>
    </section>
  );
}
