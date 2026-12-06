import { useEffect, useRef } from 'react';
import { MousePointer2 } from 'lucide-react';

const cursors = [
  { x: '17%', y: '22%', startX: '-200px', startY: '72px', dx: '56px', dy: '95px', color: '#22d3ee' },
  { x: '78%', y: '20%', startX: '180px', startY: '-65px', dx: '-74px', dy: '172px', color: '#a855f7' },
  { x: '47%', y: '14%', startX: '0px', startY: '-110px', dx: '80px', dy: '205px', color: '#20e6a1' },
  { x: '25%', y: '43%', startX: '-140px', startY: '125px', dx: '95px', dy: '170px', color: '#31b5ff' },
  { x: '67%', y: '39%', startX: '175px', startY: '92px', dx: '-83px', dy: '130px', color: '#ba77ff' },
  { x: '89%', y: '50%', startX: '160px', startY: '55px', dx: '-123px', dy: '146px', color: '#19deb5' },
];

export default function CursorSwarm({ onFinish, onSkip }) {
  const skipButton = useRef(null);

  useEffect(() => {
    const finish = () => {
      if (document.activeElement === skipButton.current) onSkip();
      else onFinish();
    };
    const timer = window.setTimeout(finish, 1800);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      if (preference.matches) finish();
    };
    preference.addEventListener('change', syncPreference);
    syncPreference();
    return () => {
      window.clearTimeout(timer);
      preference.removeEventListener('change', syncPreference);
    };
  }, [onFinish, onSkip]);

  return (
    <>
      <div className="cursor-swarm" aria-hidden="true">
        {cursors.map(({ x, y, startX, startY, dx, dy, color }, index) => (
          <span key={color} className="swarm-cursor" style={{
            '--x': x, '--y': y, '--start-x': startX, '--start-y': startY,
            '--dx': dx, '--dy': dy, '--cursor-color': color, '--delay': `${index * 34}ms`,
          }}><MousePointer2 size={24} fill="currentColor" stroke="white" strokeWidth={1.1} /></span>
        ))}
      </div>
      <button type="button" className="skip-intro button button-outline" ref={skipButton} onClick={onSkip}>Skip intro</button>
    </>
  );
}
