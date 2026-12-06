import { ArrowRight, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Artwork({ name, width, height, className = '', alt = '', eager = false }) {
  return (
    <img className={className} src={`${import.meta.env.BASE_URL}images/${name}.svg`}
      width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  );
}

export function Portrait() {
  return <Artwork name="portrait" width={420} height={370} className="portrait" alt="Illustrated portrait of Thanh Nguyen in glasses and a black hoodie" eager />;
}

export function PageHero({ eyebrow, title, accent, description, art, badge }) {
  return (
    <section className={`page-hero ${badge ? 'page-hero-contact' : ''}`} data-stage="1">
      <div className="page-hero-copy">
        <div className={badge ? 'status-pill' : 'eyebrow'}>{eyebrow}</div>
        <h1>{title} <span className="gradient-text">{accent}</span></h1>
        <p>{description}</p>
      </div>
      <Artwork name={art} width={badge ? 510 : 520} height={badge ? 245 : 210} className="hero-art" eager />
    </section>
  );
}

export function SectionHeading({ title, caption, children }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {caption && <p>{caption}</p>}
      {children}
    </div>
  );
}

export function Callout({ title, description, action, to }) {
  const body = <>{action}<ArrowRight size={18} aria-hidden="true" /></>;
  return (
    <section className="callout glow-panel" data-stage="3">
      <span className="callout-icon"><Send size={26} aria-hidden="true" /></span>
      <div className="callout-copy"><h2>{title}</h2><p>{description}</p></div>
      {to.startsWith('#') ? <a className="button button-primary" href={to}>{body}</a> :
        <Link className="button button-primary" to={to}>{body}</Link>}
    </section>
  );
}
