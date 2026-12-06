import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArticleMeta, TechPills } from '../components/Cards.jsx';
import { BrandMark } from '../components/Icons.jsx';
import { Artwork } from '../components/Visuals.jsx';

export default function Detail({ entry, type }) {
  const isProject = type === 'projects';
  return (
    <article className="detail">
      <header className="detail-header" data-stage="1">
        <Link to={`/${type}`} className="detail-back"><ArrowLeft size={17} /> All {type}</Link>
        <div className="eyebrow">{isProject ? 'Sample project' : 'Sample article'}</div>
        <h1>{entry.title}</h1>
        <p>{entry.description}</p>
        {isProject ? <TechPills technologies={entry.technologies} /> : <ArticleMeta article={entry} />}
        {(entry.github || entry.url) && <div className="detail-actions">
          {entry.github && <a className="button button-outline" href={entry.github} target="_blank" rel="noreferrer"><BrandMark name="github" /> GitHub</a>}
          {entry.url && <a className="button button-primary" href={entry.url} target="_blank" rel="noreferrer">Visit project <ExternalLink size={17} /></a>}
        </div>}
      </header>
      <Artwork name={entry.cover} width={720} height={isProject ? 320 : entry.minutes === 12 ? 275 : 220} className="detail-cover" eager />
      <div className="detail-prose" data-stage="3">
        {entry.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      </div>
    </article>
  );
}
