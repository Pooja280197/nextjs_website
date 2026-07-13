const LOGOS = [
  { src: '/assets/clients/BlueThinkLogo.png', name: 'Blue Think' },
  { src: '/assets/clients/CareerWaveLogo.png', name: 'Career Wave' },
  { src: '/assets/clients/ChowguleLogo.png', name: 'Chowgule' },
  { src: '/assets/clients/CrickBro.jpg', name: 'CrickBro' },
  { src: '/assets/clients/DataInfaLogo.jpg', name: 'Data Infa' },
  { src: '/assets/clients/ExatipTechnologies.jpg', name: 'Exatip Technologies' },
  { src: '/assets/clients/MindefyLogo.jpg', name: 'Mindefy' },
  { src: '/assets/clients/RRCATLOGO.png', name: 'RRCAT' },
  { src: '/assets/clients/ShyamFutureTech.jpg', name: 'Shyam Future Tech' },
  { src: '/assets/clients/SiyaTechLogo.png', name: 'Siya Tech' },
  { src: '/assets/clients/SMTLabsLogo.jpg', name: 'SMT Labs' },
  { src: '/assets/clients/Techlene.jpg', name: 'Techlene' },
];

const items = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

export default function Marquee() {
  return (
    <section className="bg-white pt-2 pb-8 border-b border-[#f0f0f0] overflow-hidden">
      <div className="marquee-track">
        {items.map((logo, i) => (
          <div key={`${logo.name}-${i}`} className="marquee-item">
            <div className="marquee-logo-box">
              <img
                src={logo.src}
                alt={logo.name}
                className="marquee-logo-img"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
