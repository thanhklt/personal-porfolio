import {
  BarChart3, BookOpen, Cloud, CodeXml, Database, House, Layers3, Mail,
  Monitor, Network, NotebookText, Server, ShieldCheck, UserRound, Wrench,
} from 'lucide-react';

const icons = {
  book: BookOpen, chart: BarChart3, cloud: Cloud, code: CodeXml, database: Database,
  home: House, layers: Layers3, mail: Mail, monitor: Monitor, network: Network,
  note: NotebookText, server: Server, shield: ShieldCheck, user: UserRound, wrench: Wrench,
};

export function Icon({ name, size = 20, ...props }) {
  const Glyph = icons[name];
  return <Glyph size={size} aria-hidden="true" {...props} />;
}

export function BrandMark({ name, size = 20 }) {
  const marks = {
    github: <path fill="currentColor" d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.52.1.72-.23.72-.5v-2.02c-2.92.64-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.54-1.17-1.54-.96-.65.07-.64.07-.64 1.06.07 1.62 1.08 1.62 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.2 0-1.15.41-2.09 1.08-2.82-.11-.26-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.1 10.1 0 0 1 5.25 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.53.1 2.79.67.73 1.08 1.67 1.08 2.82 0 4.04-2.45 4.93-4.79 5.19.38.33.71.96.71 1.95v2.95c0 .28.19.61.72.5A10.5 10.5 0 0 0 12 1.5Z"/>,
    linkedin: <path fill="currentColor" d="M3 9h4v12H3zm2-6a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 3zm5 6h3.8v1.7a4 4 0 0 1 3.6-2C21 8.7 22 11 22 14v7h-4v-6.2c0-1.6-.4-2.6-1.9-2.6-1.5 0-2.1 1-2.1 2.6V21h-4z"/>,
    x: <path fill="currentColor" d="M2 3h5.2l5.7 7.6L19 3h2l-7.1 8.9L22 21h-5.2l-6-7.9L4.2 21H2l7.8-9.2L2 3Zm3 1.5 12.5 15H19L6.6 4.5H5Z"/>,
    youtube: <><rect x="1" y="5" width="22" height="14" rx="4" fill="currentColor"/><path d="m10 8 6 4-6 4z" fill="var(--page-bg)"/></>,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">{marks[name]}</svg>;
}

export function LogoMark() {
  return (
    <svg width="30" height="27" viewBox="0 0 30 27" fill="none" aria-hidden="true">
      <path d="m9 7-6 6.5L9 20" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="m18 5-6 17" stroke="var(--logo-middle)" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="m21 7 6 6.5-6 6.5" stroke="var(--logo-end)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const techMarks = {
  Python: <><path fill="#287fc5" d="M13 2c-5.7 0-7 2-7 4.8V9h8v1H4.7C2 10 1 12 1 15s1.5 5 4.8 5H8v-3.2c0-2.2 1.7-4 4-4h5a3 3 0 0 0 3-3V6.9C20 3.6 18 2 13 2Z"/><path fill="#ffd248" d="M13 23c5.7 0 7-2 7-4.8V16h-8v-1h9.3c2.7 0 3.7-2 3.7-5s-1.5-5-4.8-5H20v4.7c0 2.2-1.7 4-4 4h-5a3 3 0 0 0-3 3v1.4c0 3.3 1.1 4.9 5 4.9Z" transform="translate(0 1)"/><circle cx="10" cy="5.6" r="1.2" fill="#0d1b31"/><circle cx="16.3" cy="21" r="1.2" fill="#4d3b16"/></>,
  FastAPI: <><circle cx="13" cy="13" r="11.5" fill="#00a79f"/><path d="M15.4 3.5 7.7 14h4.9l-2 8.5L19 11.8h-5z" fill="#ecffff"/></>,
  PostgreSQL: <><path d="M12 4C7 0 1 2.6 1.8 8.7c.9 6.9 3 11.2 5.9 9.4l3-.9c.2 4.5 1.4 6.9 4.1 6.9 2.3 0 3.8-2.1 3.8-6.3 2.2.8 4-.2 4.8-2.2l-2.6-.1c2.3-3.3 4.2-6 3.6-9C23.7 2.8 18.2 1 12 4Z" fill="#2e6791" stroke="#eef8ff" strokeWidth="1.15"/><path d="M12 4c-4 2.1-5 6-4.3 10.6.9 2.6 2.2 1.8 3 2.6m2.6-12.6c4.8 1.2 5.2 5.6 4.6 8.2l.7 5M8 9.5l2 .5m7.4-.3 2-.5" stroke="#eef8ff" fill="none" strokeLinecap="round"/></>,
  Redis: <><path d="m1 17 12-5 12 5v4l-12 5-12-5z" fill="#a81927"/><path d="m1 12 12-5 12 5v4l-12 5-12-5z" fill="#e72a31"/><path d="m1 7 12-5 12 5v4l-12 5L1 11z" fill="#ff3c36"/><path d="m1 7 12 5 12-5-12-5z" fill="#ff5047"/><path d="m6 7 3-1 3 1-3 1zm7-2 2-1 3 1-2 1zm.5 3 5-1-2 3z" fill="#fff"/></>,
  Kafka: <g stroke="currentColor" strokeWidth="1.5" fill="none"><path d="m9 7 3 4m-3 7 3-4m3-2 3-3m0 8-3-3m-7 6v2"/><circle cx="7.5" cy="4.5" r="2.5"/><circle cx="13" cy="13" r="3"/><circle cx="20" cy="7.3" r="2.5"/><circle cx="20" cy="18.7" r="2.5"/><circle cx="7.5" cy="19.7" r="2.5"/><circle cx="7.5" cy="24" r="1.2"/></g>,
  Spark: <path d="m15 2 2.6 6.7 7.3.5-5.7 4.6 1.9 7-6.1-4-6 4L11 14l-5.7-4.8 7.2-.5L15 2Z" fill="none" stroke="#ff7624" strokeWidth="2.2" strokeLinejoin="round"/>,
  BigQuery: <g fill="none" stroke="#4582ff" strokeWidth="2.5" strokeLinecap="round"><circle cx="11.6" cy="11.7" r="9"/><path d="m18.7 18.7 5 5M8.4 12v2.3m3.1-5.7V15m3.2-4.1v3.5"/></g>,
  GCP: <g fill="none" strokeWidth="4.7" strokeLinecap="round"><path d="M5.6 12a7 7 0 0 1 11.2-6.6" stroke="#ff443e"/><path d="M16.8 5.4a7 7 0 0 1 2.8 5.2 5.5 5.5 0 0 1-1.4 10.7h-5.3" stroke="#2982f8"/><path d="M5.3 20a5.5 5.5 0 0 0 3.2 1.3h4.4" stroke="#36bb63"/><path d="M5.3 20a5.5 5.5 0 0 1 3-9.1" stroke="#ffce42"/></g>,
  Docker: <path fill="#03acf0" d="M8 9h4v3H8zm5 0h4v3h-4zm-5-4h4v3H8zm5 0h4v3h-4zm0-4h4v3h-4zm5 8h3v3h-3zM3 9h4v3H3zm-2 4h20.2c.7-.3 1.2-1.2 1.3-2.5 1.5.2 2.6.9 3.1 2.1-1 1.5-2.2 2.3-3.8 2.4-2 6-6.9 8.3-13 8.3C2.8 23.3 1 19 1 13Z"/>,
  SQLAlchemy: <text x="13" y="22" textAnchor="middle" fontFamily="Georgia" fontWeight="bold" fontSize="28" fill="#e94431">A</text>,
  dbt: <path d="M4 3c2.4-1 6 2 9.1 5.6C16.7 5.1 21.3 2 23 4c2 2.6-1 7.2-4.9 10.2 3.4 3.2 5.7 7.2 3.7 9-2.2 1.8-6.1-1-9.7-5-3.6 4-7.4 6-9.3 4-1.7-2.5 1.7-6.4 5.1-9.3C4.1 9.7 1.1 4.9 4 3Zm9 7.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Z" fill="#ff6a53" fillRule="evenodd"/>,
  Nginx: <><path d="m13 1 11 6v12l-11 6-11-6V7z" fill="#10984d"/><path d="M8 19V7l10 12V7" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinejoin="round"/></>,
  Git: <><rect x="4" y="4" width="18" height="18" rx="1.4" transform="rotate(45 13 13)" fill="#f2543d"/><path d="m9 7 8 8m-4-4v8" stroke="#451b1c" strokeWidth="1.6"/><circle cx="13" cy="12" r="1.7" fill="#451b1c"/><circle cx="13" cy="19" r="1.7" fill="#451b1c"/><circle cx="17" cy="15" r="1.7" fill="#451b1c"/></>,
  React: <g fill="none" stroke="#00d6ef" strokeWidth="1.1"><ellipse cx="13" cy="13" rx="12" ry="4.6"/><ellipse cx="13" cy="13" rx="12" ry="4.6" transform="rotate(60 13 13)"/><ellipse cx="13" cy="13" rx="12" ry="4.6" transform="rotate(120 13 13)"/><circle cx="13" cy="13" r="2.1" fill="#00d6ef"/></g>,
  TypeScript: <><rect x="1" y="1" width="24" height="24" rx="2" fill="#087aca"/><text x="24" y="21" textAnchor="end" fontFamily="Arial" fontWeight="bold" fontSize="14" fill="#fff">TS</text></>,
  'Tailwind CSS': <path d="M1 12c3-6.7 7.6-8.2 13-4 4 3.2 7.6 2.8 11-1.4-2.1 6.4-7.1 8.6-12.8 4.4C8.3 8.1 4.7 8.5 1 12Zm0 7.5c3-6.7 7.6-8.2 13-4 4 3.2 7.6 2.8 11-1.4-2.1 6.4-7.1 8.6-12.8 4.4C8.3 15.6 4.7 16 1 19.5Z" fill="#23c9e6"/>,
  'Node.js': <><path d="m13 2 10 5.5v11L13 24 3 18.5v-11z" fill="none" stroke="#78cb50" strokeWidth="2"/><text x="13" y="17" textAnchor="middle" fontFamily="Arial" fontSize="11" fontWeight="bold" fill="#78cb50">JS</text></>,
  Flink: <><path d="M6 20c-4-4-1-10 3-10l2-6 5 2 1 4 4 3-4 3-1 5z" fill="#c65ade"/><path d="m6 20 9-7 5 1-3 3 2 4-9 3z" fill="#f05ba1"/><circle cx="15.5" cy="9" r="1" fill="#fff"/></>,
  Java: <><path d="M8 16h10l-2 5h-6zm10 1h3l-2 3M6 23h15" fill="none" stroke="#3893c9" strokeWidth="1.5"/><path d="M13 14c-5-5 7-6 2-12m.5 11c1.8-2.7 5-2.5 5-5" fill="none" stroke="#fa643e" strokeWidth="1.3"/></>,
  Airflow: <><path d="m13 13 1-10 7 5z" fill="#28c5ef"/><path d="m13 13 10 1-5 7z" fill="#2a9bf2"/><path d="m13 13-1 10-7-5z" fill="#18ab8a"/><path d="m13 13-10-1 5-7z" fill="#fc6050"/><circle cx="13" cy="13" r="2" fill="#fff"/></>,
  'Next.js': <><circle cx="13" cy="13" r="12" fill="#08090a"/><path d="M8 19V7l12 15M17 7v10" stroke="#fff" strokeWidth="1.7" fill="none"/></>,
  NestJS: <path d="m3 12 5-2 1-5 5 1 3-4 2 5 4 2 1 6-4 7-5 3 1-5-5 1-5-4v-3z" fill="#ef3157"/>,
  MongoDB: <><path d="M13 1c1 5 7 7 7 13 0 4-3 7-7 9-4-2-7-5-7-9 0-6 5-9 7-13Z" fill="#32e770"/><path d="M13 12v13" stroke="#146630" strokeWidth="1.3"/></>,
  Dataflow: <><path d="m6 2 14 0 6 11-6 11H6L0 13z" fill="#1489f6"/><path d="m6 13 7-6 7 6-7 6zM13 7v12" fill="none" stroke="#fff" strokeWidth="1.3"/></>,
  JavaScript: <><rect x="1" y="1" width="24" height="24" rx="2" fill="#f5d938"/><text x="24" y="21" textAnchor="end" fontFamily="Arial" fontWeight="bold" fontSize="14" fill="#201c15">JS</text></>,
  Vite: <path d="m1 3 11 22L25 3l-9 2-2-4-5 11 5-1-2 7 5-9-4 1 2-6z" fill="#a86bff"/>,
};

export function TechLogo({ name, size = 23, wordmark = false }) {
  if (name === 'Spark' && wordmark) {
    return (
      <svg className="tech-logo spark-wordmark" viewBox="0 0 66 40" width={size * 1.65} height={size} aria-hidden="true">
        <text x="2" y="34" fill="currentColor" fontSize="21" fontWeight="700" fontStyle="italic" letterSpacing="-.8">Spark</text>
        <path d="m53 3 3 7 8 1-6 5 2 8-7-4-6 4 2-8-6-5 8-1Z" fill="none" stroke="#ff7624" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  }
  return <svg className="tech-logo" viewBox="0 0 26 26" width={size} height={size} aria-hidden="true">{techMarks[name]}</svg>;
}
