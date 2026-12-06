import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { BrandMark } from '../components/Icons.jsx';
import { FilterBar, ProjectCard } from '../components/Cards.jsx';
import { PageHero } from '../components/Visuals.jsx';
import { contact } from '../data/profile.js';
import { projects } from '../data/projects.js';

const filters = [['All'], ['Backend', 'server'], ['Data', 'chart'], ['Web App', 'monitor'], ['Tool', 'wrench']];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const displayed = filter === 'All' ? projects : projects.filter(project => project.categories.includes(filter));
  return (
    <>
      <PageHero eyebrow="Projects" title="Featured" accent="Projects" art="hero-projects"
        description="A collection of my backend and data-oriented projects, focusing on system design, data engineering, and building practical, real-world solutions." />
      <section aria-label="Projects" data-stage="2">
        <FilterBar filters={filters} active={filter} onChange={setFilter} label="Filter projects" />
        <p className="visually-hidden" role="status">{displayed.length} projects</p>
        <div className="card-grid project-grid">{displayed.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
      </section>
      {contact.github.url && (
        <div className="projects-footer" data-stage="3">
          <a className="button button-outline" href={contact.github.url} target="_blank" rel="noreferrer">
            <BrandMark name="github" /> View All Projects on GitHub <ExternalLink size={20} aria-hidden="true" />
          </a>
        </div>
      )}
    </>
  );
}
