import { CalendarDays, GraduationCap } from 'lucide-react';
import { Artwork, Portrait, SectionHeading } from '../components/Visuals.jsx';
import { Icon } from '../components/Icons.jsx';
import { TechPills } from '../components/Cards.jsx';
import { profile, skills } from '../data/profile.js';

const specialties = [
  ['Backend', 'layers', 'cyan'], ['Data Engineering', 'database', 'purple'], ['Cloud (GCP)', 'cloud', 'green'],
];

export default function About() {
  return (
    <>
      <section className="about-hero" data-stage="1">
        <Portrait />
        <div className="about-hero-copy">
          <span className="status-pill">/about me</span>
          <h1>Thanh <span className="gradient-text">Nguyen</span></h1>
          <p className="about-role">{profile.role}</p>
          <p>{profile.bio}</p>
          <ul className="specialties">
            {specialties.map(([name, icon, color]) => <li key={name}><Icon name={icon} size={24} className={`color-${color}`} />{name}</li>)}
          </ul>
        </div>
      </section>
      <section className="about-skills" data-stage="2">
        <SectionHeading title="/skills" caption="Technologies and tools I work with to build reliable, data-driven, and scalable systems." />
        <div className="skill-list">
          {skills.map(({ title, icon, color, technologies }) => (
            <div className={`skill-row panel skill-${color}`} key={title}>
              <h3><Icon name={icon} size={30} className={`color-${color}`} />{title}</h3>
              <TechPills technologies={technologies} />
            </div>
          ))}
        </div>
      </section>
      <section className="about-school" data-stage="3">
        <SectionHeading title="/school" />
        <div className="school-card glow-panel">
          <Artwork name="sgu" width={88} height={70} className="school-logo" />
          <div className="school-name"><h3>{profile.university}</h3><p>{profile.degree}</p></div>
          <p className="school-date"><CalendarDays size={23} aria-hidden="true" />{profile.attendance}</p>
          <div className="school-gpa">
            <GraduationCap size={31} aria-hidden="true" />
            <span title={profile.gpaIsSample ? 'Sample GPA pending confirmation' : undefined}>GPA: {profile.gpa}{profile.gpaIsSample && <span className="visually-hidden"> (sample, pending confirmation)</span>}</span>
          </div>
        </div>
      </section>
    </>
  );
}
