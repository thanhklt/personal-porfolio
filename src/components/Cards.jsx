import { ArrowRight, ArrowUpRight, CalendarDays, Clock3, ExternalLink, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Artwork } from './Visuals.jsx';
import { BrandMark, Icon, TechLogo } from './Icons.jsx';

export function FilterBar({ filters, active, onChange, label }) {
  return (
    <div className="filter-bar" role="group" aria-label={label}>
      {filters.map(([name, icon]) => (
        <button type="button" key={name} aria-pressed={name === active} onClick={() => onChange(name)}>
          {icon && <Icon name={icon} size={18} />}{name}
        </button>
      ))}
    </div>
  );
}

export function TechPills({ technologies, logos = true }) {
  return (
    <ul className={`tech-pills ${logos ? '' : 'tech-pills-text'}`} aria-label="Technologies">
      {technologies.map(name => <li key={name}>{logos && <TechLogo name={name} size={18} />}{name}</li>)}
    </ul>
  );
}

export function ProjectCard({ project, featured = false }) {
  const content = featured ? project.featured : project;
  const githubLink = project.github && (
    <a href={project.github} className="card-action" aria-label={`${project.title} on GitHub`} target="_blank" rel="noreferrer">
      <BrandMark name="github" size={featured ? 17 : 20} />
      {!featured && !project.url && <ExternalLink size={19} className="color-mint" aria-hidden="true" />}
    </a>
  );

  return (
    <article className={`project-card panel ${featured ? 'project-card-compact' : ''}`}>
      <Artwork name={content.cover} width={720} height={featured ? 310 : 320} className="card-cover" eager />
      <div className="card-copy">
        <div className="project-title-row">
          <h3>
            {!featured && <Icon name={project.icon} className={`project-icon color-${project.color}`} size={22} />}
            <Link to={`/projects/${project.slug}`} className="cover-link" data-card-title={project.title}>{project.title}
              {featured && <ArrowUpRight size={16} aria-hidden="true" />}
            </Link>
          </h3>
          {featured && githubLink}
        </div>
        <p>{content.description}</p>
        <div className="card-bottom">
          <TechPills technologies={content.technologies} logos={!featured} />
          {!featured && githubLink}
          {project.url && (
            <a href={project.url} className="card-action color-green" aria-label={`Visit ${project.title}`} target="_blank" rel="noreferrer">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ArticleMeta({ article }) {
  return (
    <div className="article-meta">
      <span><CalendarDays size={16} aria-hidden="true" /><time dateTime={article.date}>{article.dateLabel}</time></span>
      <span><Clock3 size={16} aria-hidden="true" />{article.minutes} min read</span>
    </div>
  );
}

export function ArticleCard({ article }) {
  const cardTitle = article.title.replaceAll(' vs ', '\u00a0vs ');

  return (
    <article className="article-card panel">
      <Artwork name={article.cover} width={720} height={220} className="card-cover" eager />
      <div className="card-copy">
        <h2><Link className="cover-link" to={`/articles/${article.slug}`} data-card-title={article.title}>{cardTitle}</Link></h2>
        <p>{article.description}</p>
        <ArticleMeta article={article} />
      </div>
    </article>
  );
}

export function FeaturedArticle({ article }) {
  return (
    <article className="featured-article glow-panel" data-stage="2">
      <Artwork name={article.cover} width={720} height={275} className="card-cover" eager />
      <div className="featured-article-copy">
        <div className="feature-pill"><Star size={14} fill="currentColor" aria-hidden="true" /> Featured Article</div>
        <h2>{article.title}</h2>
        <p>{article.description}</p>
        <ArticleMeta article={article} />
      </div>
      <Link className="button button-primary cover-link" to={`/articles/${article.slug}`} data-card-title={article.title}
        aria-label={`Read article: ${article.title}`}>Read Article<ArrowRight size={16} aria-hidden="true" /></Link>
    </article>
  );
}
