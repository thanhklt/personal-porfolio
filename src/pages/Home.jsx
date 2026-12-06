import { Link } from 'react-router-dom';
import { ArrowRight, CodeXml, GraduationCap, Send, Trophy } from 'lucide-react';
import { ProjectCard } from '../components/Cards.jsx';
import { BrandMark, TechLogo } from '../components/Icons.jsx';
import { Callout, Portrait, SectionHeading } from '../components/Visuals.jsx';
import { contact, homeStack, profile } from '../data/profile.js';
import { projects } from '../data/projects.js';

const socials = [['github', 'GitHub'], ['linkedin', 'LinkedIn'], ['x', 'X'], ['youtube', 'YouTube']];

export default function Home() {
  const featured = projects.filter(project => project.featured);
  return (
    <>
      <section className="home-hero" data-stage="1">
        <div className="home-hero-copy">
          <span className="status-pill">Available for opportunities</span>
          <h1>Hi, I’m Thanh —<br /><span className="gradient-text">Backend Engineer</span></h1>
          <p>I build reliable APIs, data pipelines, and scalable systems<br className="desktop-break" /> that turn ideas into real, production-ready services.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact"><Send size={18} aria-hidden="true" /> Get In Touch</Link>
            <Link className="button button-outline" to="/projects"><BrandMark name="github" /> View Projects</Link>
          </div>
          <ul className="social-icons" aria-label="Social profiles">
            {socials.map(([name, label]) => (
              <li key={name}>{contact[name].url ?
                <a href={contact[name].url} aria-label={label} target="_blank" rel="noreferrer"><BrandMark name={name} size={21} /></a> :
                <span role="img" aria-label={`${label} (sample)`} title={`${label} (sample)`}><BrandMark name={name} size={21} /></span>
              }</li>
            ))}
          </ul>
        </div>
        <Portrait />
      </section>
      <section className="home-stats panel" aria-label="Career at a glance" data-stage="2">
        <div><CodeXml className="color-cyan" size={31} aria-hidden="true" /><span><strong>{featured.length}+</strong><small>Featured Projects</small></span></div>
        <div><GraduationCap className="color-purple" size={37} aria-hidden="true" /><strong>Final-year IT Student</strong></div>
        <div><Trophy className="color-mint" size={32} aria-hidden="true" /><strong>GPA {profile.gpa}{profile.gpaIsSample && <span className="visually-hidden"> (sample)</span>}</strong></div>
      </section>
      <section className="home-stack" data-stage="2">
        <SectionHeading title="Tech Stack" caption="Technologies I use to build reliable, data-driven, and scalable backend systems." />
        <ul className="stack-grid">
          {homeStack.map(name => <li className="panel" key={name}><TechLogo name={name} size={40} wordmark /><span>{name}</span></li>)}
        </ul>
      </section>
      <section className="home-projects" data-stage="3">
        <SectionHeading title="Featured Projects">
          <Link className="section-link" to="/projects">View All Projects <ArrowRight size={15} aria-hidden="true" /></Link>
        </SectionHeading>
        <div className="card-grid">{featured.map(project => <ProjectCard key={project.slug} project={project} featured />)}</div>
      </section>
      <Callout title="Let’s build something together"
        description="I’m open to collaborations, internship opportunities, or interesting backend projects." action="Contact Me" to="/contact" />
    </>
  );
}
