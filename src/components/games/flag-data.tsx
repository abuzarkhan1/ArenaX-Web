import type { ReactElement } from 'react';

/* Small hand-drawn flags (30 x 20). Only flags simple enough to draw correctly are here;
   flags with text or detailed emblems are left out rather than drawn wrong. */

function star(cx: number, cy: number, r: number, fill: string, rot = -90) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = ((rot + i * 36) * Math.PI) / 180;
    const rr = i % 2 === 0 ? r : r * 0.4;
    return `${(cx + Math.cos(a) * rr).toFixed(2)},${(cy + Math.sin(a) * rr).toFixed(2)}`;
  });
  return <polygon points={pts.join(' ')} fill={fill} />;
}

const h3 = (a: string, b: string, c: string) => (
  <>
    <rect width="30" height="6.67" fill={a} />
    <rect y="6.67" width="30" height="6.67" fill={b} />
    <rect y="13.33" width="30" height="6.67" fill={c} />
  </>
);
const v3 = (a: string, b: string, c: string) => (
  <>
    <rect width="10" height="20" fill={a} />
    <rect x="10" width="10" height="20" fill={b} />
    <rect x="20" width="10" height="20" fill={c} />
  </>
);

export const FLAGS: Record<string, { name: string; svg: ReactElement }> = {
  PK: {
    name: 'Pakistan',
    svg: (
      <>
        <rect width="30" height="20" fill="#FFFFFF" />
        <rect x="7.5" width="22.5" height="20" fill="#01411C" />
        <circle cx="18.6" cy="10.4" r="5.2" fill="#FFFFFF" />
        <circle cx="20" cy="9.2" r="4.6" fill="#01411C" />
        {star(21.6, 7.6, 1.9, '#FFFFFF', -50)}
      </>
    ),
  },
  AE: {
    name: 'United Arab Emirates',
    svg: (
      <>
        {h3('#00732F', '#FFFFFF', '#000000')}
        <rect width="7.5" height="20" fill="#FF0000" />
      </>
    ),
  },
  QA: {
    name: 'Qatar',
    svg: (
      <>
        <rect width="30" height="20" fill="#8A1538" />
        {/* White band with a nine-point serrated edge */}
        <polygon
          fill="#FFFFFF"
          points={['0,0', '8,0', ...Array.from({ length: 9 }, (_, k) => `11,${((k + 0.5) * 20) / 9} 8,${((k + 1) * 20) / 9}`), '0,20'].join(' ')}
        />
      </>
    ),
  },
  KW: {
    name: 'Kuwait',
    svg: (
      <>
        {h3('#007A3D', '#FFFFFF', '#CE1126')}
        <polygon points="0,0 7.5,6.67 7.5,13.33 0,20" fill="#000000" />
      </>
    ),
  },
  TR: {
    name: 'Türkiye',
    svg: (
      <>
        <rect width="30" height="20" fill="#E30A17" />
        <circle cx="11" cy="10" r="5" fill="#FFFFFF" />
        <circle cx="12.25" cy="10" r="4" fill="#E30A17" />
        {star(16.6, 10, 2, '#FFFFFF', 180)}
      </>
    ),
  },
  BD: {
    name: 'Bangladesh',
    svg: (
      <>
        <rect width="30" height="20" fill="#006A4E" />
        <circle cx="13.5" cy="10" r="6" fill="#F42A41" />
      </>
    ),
  },
  ID: {
    name: 'Indonesia',
    svg: (
      <>
        <rect width="30" height="10" fill="#CE1126" />
        <rect y="10" width="30" height="10" fill="#FFFFFF" />
      </>
    ),
  },
  TH: {
    name: 'Thailand',
    svg: (
      <>
        <rect width="30" height="20" fill="#A51931" />
        <rect y="3.33" width="30" height="13.33" fill="#F4F5F8" />
        <rect y="6.67" width="30" height="6.67" fill="#2D2A4A" />
      </>
    ),
  },
  VN: {
    name: 'Vietnam',
    svg: (
      <>
        <rect width="30" height="20" fill="#DA251D" />
        {star(15, 10.4, 6, '#FFFF00')}
      </>
    ),
  },
  PH: {
    name: 'Philippines',
    svg: (
      <>
        <rect width="30" height="10" fill="#0038A8" />
        <rect y="10" width="30" height="10" fill="#CE1126" />
        <polygon points="0,0 17.3,10 0,20" fill="#FFFFFF" />
        <circle cx="5.8" cy="10" r="2.4" fill="#FCD116" />
      </>
    ),
  },
  JP: {
    name: 'Japan',
    svg: (
      <>
        <rect width="30" height="20" fill="#FFFFFF" />
        <circle cx="15" cy="10" r="6" fill="#BC002D" />
      </>
    ),
  },
  NG: { name: 'Nigeria', svg: v3('#008751', '#FFFFFF', '#008751') },
  DE: { name: 'Germany', svg: h3('#000000', '#DD0000', '#FFCE00') },
  FR: { name: 'France', svg: v3('#002395', '#FFFFFF', '#ED2939') },
  IT: { name: 'Italy', svg: v3('#009246', '#FFFFFF', '#CE2B37') },
  GB: {
    name: 'United Kingdom',
    svg: (
      <>
        <rect width="30" height="20" fill="#012169" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.4" />
        <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.4" />
      </>
    ),
  },
  CO: {
    name: 'Colombia',
    svg: (
      <>
        <rect width="30" height="10" fill="#FCD116" />
        <rect y="10" width="30" height="5" fill="#003893" />
        <rect y="15" width="30" height="5" fill="#CE1126" />
      </>
    ),
  },
  PE: { name: 'Peru', svg: v3('#D91023', '#FFFFFF', '#D91023') },
  CL: {
    name: 'Chile',
    svg: (
      <>
        <rect width="30" height="10" fill="#FFFFFF" />
        <rect y="10" width="30" height="10" fill="#D52B1E" />
        <rect width="10" height="10" fill="#0039A6" />
        {star(5, 5.3, 3, '#FFFFFF')}
      </>
    ),
  },
  BR: {
    name: 'Brazil',
    svg: (
      <>
        <rect width="30" height="20" fill="#009C3B" />
        <polygon points="15,2 28,10 15,18 2,10" fill="#FFDF00" />
        <circle cx="15" cy="10" r="4.6" fill="#002776" />
      </>
    ),
  },
};
