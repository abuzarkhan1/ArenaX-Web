import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface PageHeroProps {
  /** Small label after "ArenaX /" in the breadcrumb pill. */
  crumb: string;
  /** Plain part of the title. */
  title: ReactNode;
  /** Highlighted (green) part of the title. */
  highlight?: ReactNode;
  subtitle?: ReactNode;
  /** Key-art background in /public/art. */
  image: string;
  children?: ReactNode;
}

/** Shared banner for support and legal pages: key art, breadcrumb pill, condensed title. */
export default function PageHero({ crumb, title, highlight, subtitle, image, children }: PageHeroProps) {
  return (
    <header className="ag-page-hero">
      <div className="ag-page-hero-bg" aria-hidden="true">
        <img src={image} alt="" width="1600" height="1200" />
      </div>
      <nav aria-label="Breadcrumb" className="ag-crumb">
        <Link to="/">ArenaX</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{crumb}</span>
      </nav>
      <h1>
        {title} {highlight && <em>{highlight}</em>}
      </h1>
      {subtitle && <p className="ag-page-sub">{subtitle}</p>}
      {children}
    </header>
  );
}
