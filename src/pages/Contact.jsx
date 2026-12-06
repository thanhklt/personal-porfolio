import { useState } from 'react';
import { AlignLeft, CalendarDays, Check, Copy, ExternalLink, Mail, MapPin, Send, Tag, UserRound } from 'lucide-react';
import { BrandMark } from '../components/Icons.jsx';
import { Callout, PageHero, SectionHeading } from '../components/Visuals.jsx';
import { contact } from '../data/profile.js';

const fields = [
  { name: 'name', label: 'Name', placeholder: 'Your name', icon: UserRound, autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email', placeholder: 'Your email', icon: Mail, type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'subject', label: 'Subject', placeholder: 'What’s this about?', icon: Tag, maxLength: 150 },
  { name: 'message', label: 'Message', placeholder: 'Write your message here…', icon: AlignLeft, maxLength: 3000 },
];

function ContactRow({ title, children, icon, style, action, sample }) {
  return (
    <li className={`contact-row contact-row-${style}`}>
      <span className="contact-icon">{icon}</span>
      <div className="contact-value">
        <span>{title}{sample && <small>Sample</small>}</span>
        <strong>{children}</strong>
      </div>
      {action}
    </li>
  );
}

function ContactInformation() {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Clipboard unavailable. You can select and copy the email address.');
    }
  }

  return (
    <section className="contact-panel panel">
      <SectionHeading title="Contact Information" />
      <p>Here are a few ways to get in touch with me.</p>
      <ul className="contact-list">
        <ContactRow title="Email" style="email" icon={<Mail size={24} />} sample={contact.emailIsSample}
          action={<button type="button" className="row-action" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
            {copyStatus === 'Email address copied.' ? <Check size={19} /> : <Copy size={19} />}
          </button>}>{contact.email}</ContactRow>
        <ContactRow title="Location" style="location" icon={<MapPin size={26} />}>{contact.location}</ContactRow>
        {['github', 'linkedin'].map((key) => {
          const name = key === 'github' ? 'GitHub' : 'LinkedIn';
          const { url, label } = contact[key];
          return <ContactRow key={key} title={name} style={key} icon={<BrandMark name={key} size={28} />} sample={!url}
            action={url && <span className="row-action" aria-hidden="true"><ExternalLink size={19} /></span>}>
            {url ? <a className="contact-profile-link" href={url} target="_blank" rel="noreferrer">{label}</a> : label}
          </ContactRow>;
        })}
        <ContactRow title="Availability" style="availability" icon={<CalendarDays size={25} />}>
          <span className="availability-dot" aria-hidden="true" />Open to new opportunities
        </ContactRow>
      </ul>
      <p className="copy-status" role="status">{copyStatus}</p>
    </section>
  );
}

function ContactField({ field, error, onChange }) {
  const { name, label, icon: Glyph, placeholder, autoComplete, maxLength, type } = field;
  const attributes = {
    id: name, name, placeholder, autoComplete, maxLength, required: true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${name}-error` : undefined,
    onChange,
  };
  return (
    <div className={`form-field form-field-${name}`}>
      <label htmlFor={name}>{label} *</label>
      <div className="input-wrap">
        <Glyph size={19} aria-hidden="true" />
        {name === 'message' ? <textarea {...attributes} rows={4} /> : <input {...attributes} type={type ?? 'text'} />}
      </div>
      {error && <span id={`${name}-error`} className="form-error">{error}</span>}
    </div>
  );
}

function ContactForm() {
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');

  function handleChange(event) {
    const { name } = event.target;
    if (errors[name]) setErrors(previous => ({ ...previous, [name]: undefined }));
    if (feedback) setFeedback('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(fields.map(({ name }) => [name, form.elements.namedItem(name).value.trim()]));
    const nextErrors = {};
    for (const { name, label } of fields) {
      if (!values[name]) nextErrors[name] = `Enter your ${label.toLowerCase()}.`;
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      form.elements.namedItem(firstError).focus();
      setFeedback('');
      return;
    }
    if (contact.emailIsSample) {
      setFeedback('Demo message validated. You can copy your message from the form.');
      return;
    }
    const body = `From: ${values.name} <${values.email}>\r\n\r\n${values.message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setFeedback('Continue in your email app to send your message.');
  }

  return (
    <section className="contact-panel panel" id="message-form">
      <SectionHeading title="Send a Message" />
      <p>Have a question, a project idea, or a job opportunity?<br className="desktop-break" /> Drop me a message and I’ll get back to you soon.</p>
      <form className="contact-form" noValidate onSubmit={handleSubmit}>
        {fields.map(field => <ContactField key={field.name} field={field} error={errors[field.name]} onChange={handleChange} />)}
        <button type="submit" className="button button-primary"><Send size={20} aria-hidden="true" /> Send Message</button>
        <p className="form-status" role="status">{feedback}</p>
      </form>
    </section>
  );
}

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Get in Touch" title="Let’s" accent="Connect" art="hero-contact" badge
        description={<>I’m open to opportunities as a <strong>backend engineer, data engineer,</strong><br className="desktop-break" /> or <strong>software engineer.</strong> If you have a project, a role, or just want to chat about tech, feel free to reach out!</>} />
      <div className="contact-grid" data-stage="2"><ContactInformation /><ContactForm /></div>
      <Callout title="Open to New Opportunities"
        description="I’m actively looking for backend engineer, data engineer, and software engineer roles." action="Let’s Talk" to="#name" />
    </>
  );
}
