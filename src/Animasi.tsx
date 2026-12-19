import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';

const cols = ['#d87024', '#e68e30', '#c85a1e', '#eab54d'];
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const leaves = Array.from({length: 34}, (_, i) => ({
  x: rnd() * 720, delay: rnd() * 4, speed: 130 + rnd() * 110,
  size: 18 + rnd() * 22, phase: rnd() * 6.28, col: cols[i % 4],
}));

const Tree: React.FC<{x: number; h: number; s: number; op: number; bottom: number}> = ({x, h, s, op, bottom}) => (
  <>
    <div style={{position: 'absolute', left: x, bottom, width: 42, height: h, background: '#6e4c2e', borderRadius: 18, opacity: op}} />
    {[0, 1, 2].map((i) => {
      const d = s * (1 - i * 0.18);
      return <div key={i} style={{position: 'absolute', left: x + 21 - d / 2 + (i - 1) * 26, bottom: bottom + h - 70 + i * 68, width: d, height: d * 0.82, borderRadius: '50%', background: cols[(Math.round(x) + i) % 4], opacity: op}} />;
    })}
  </>
);

export const Animasi: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const step = Math.sin(t * 7.5);
  const bob = Math.abs(Math.sin(t * 7.5)) * 26;
  const squash = 1 + Math.sin(t * 15) * 0.035;
  const jump = spring({frame: frame - 210, fps, config: {damping: 9, stiffness: 90}});
  const jumpY = frame > 210 && frame < 228 ? -Math.sin(((frame - 210) / 18) * Math.PI) * 120 : 0;
  const armUp = frame > 210 ? interpolate(frame, [210, 218, 232, 240], [0, 150, 150, 0]) : 0;
  const blink = [48, 117, 186].some((b) => Math.abs(frame - b) < 3) ? 0.1 : 1;
  const pupilX = Math.sin(t * 1.6) * 7;

  return (
    <AbsoluteFill style={{background: 'linear-gradient(#ffe9b8,#f9cf8e 55%,#eebd7d)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', right: 90, top: 80, width: 150, height: 150, borderRadius: '50%', background: '#ffd65a', boxShadow: '0 0 90px 45px rgba(255,205,90,.55)'}} />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${-t * 22}px)`}}>
        {Array.from({length: 6}, (_, i) => <Tree key={i} x={i * 230 + 30} h={360} s={230} op={0.55} bottom={300} />)}
      </div>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${-t * 48}px)`}}>
        {Array.from({length: 5}, (_, i) => <Tree key={i} x={i * 310 + 90} h={480} s={300} op={0.95} bottom={300} />)}
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: 1600, height: 330, background: 'linear-gradient(#b7bd93,#8f9a72)', transform: `translateX(${-t * 70}px)`}}>
        {Array.from({length: 4}, (_, i) => <div key={i} style={{position: 'absolute', left: i * 420 - 120, top: -55, width: 520, height: 170, borderRadius: '50%', background: '#a4ad84'}} />)}
      </div>
      <div style={{position: 'absolute', left: '50%', bottom: 235, width: 260 - bob, height: 38, marginLeft: -(260 - bob) / 2, borderRadius: '50%', background: 'rgba(90,100,70,.45)'}} />
      <div style={{position: 'absolute', left: '50%', bottom: 245, width: 380, height: 560, marginLeft: -190, transform: `translateY(${-bob + jumpY}px) scale(${2 - squash > 1 ? 1 / squash : 1}, ${squash})`, transformOrigin: '50% 100%'}}>
        <svg viewBox="0 0 520 760" style={{width: '100%', height: '100%', overflow: 'visible'}}>
          <g style={{transform: `rotate(${26 * step}deg)`, transformOrigin: '234px 568px'}}>
            <rect x="205" y="560" width="58" height="150" rx="28" fill="#1d5fb8" stroke="#111" strokeWidth="9" />
            <ellipse cx="238" cy="722" rx="52" ry="26" fill="#123f7d" stroke="#111" strokeWidth="9" />
          </g>
          <g style={{transform: `rotate(${-20 * step - armUp}deg)`, transformOrigin: '130px 345px'}}>
            <rect x="96" y="330" width="54" height="190" rx="27" fill="#1d5fb8" stroke="#111" strokeWidth="9" transform="rotate(14 123 340)" />
            <circle cx="86" cy="528" r="34" fill="#2e78dc" stroke="#111" strokeWidth="9" />
          </g>
          <g style={{transform: `rotate(${2.5 * step}deg) scaleY(${1 + Math.sin(t * 2.8) * 0.02})`, transformOrigin: '260px 580px'}}>
            <path d="M150 300 Q260 250 370 300 L392 560 Q260 620 128 560 Z" fill="#2e78dc" stroke="#111" strokeWidth="10" />
            <ellipse cx="260" cy="470" rx="82" ry="105" fill="#78b4f5" />
          </g>
          <g style={{transform: `rotate(${4 * step}deg) translateY(${-Math.abs(step) * 6}px)`, transformOrigin: '260px 340px'}}>
            <ellipse cx="260" cy="185" rx="150" ry="165" fill="#2e78dc" stroke="#111" strokeWidth="10" />
            <g style={{transform: `scaleY(${blink})`, transformOrigin: '260px 165px'}}>
              <ellipse cx="205" cy="165" rx="42" ry="56" fill="#fff" />
              <ellipse cx="315" cy="165" rx="42" ry="56" fill="#fff" />
              <circle cx={214 + pupilX} cy="172" r="17" fill="#14141e" />
              <circle cx={324 + pupilX} cy="172" r="17" fill="#14141e" />
              <circle cx={220 + pupilX} cy="164" r="6" fill="#fff" />
              <circle cx={330 + pupilX} cy="164" r="6" fill="#fff" />
            </g>
            <path d="M205 255 Q260 300 315 255 Q260 278 205 255" fill="#fff" />
          </g>
          <g style={{transform: `rotate(${-26 * step}deg)`, transformOrigin: '291px 568px'}}>
            <rect x="262" y="560" width="58" height="150" rx="28" fill="#2e78dc" stroke="#111" strokeWidth="9" />
            <ellipse cx="298" cy="722" rx="52" ry="26" fill="#1d5fb8" stroke="#111" strokeWidth="9" />
          </g>
          <g style={{transform: `rotate(${20 * step + armUp}deg)`, transformOrigin: '390px 345px'}}>
            <rect x="372" y="330" width="54" height="190" rx="27" fill="#2e78dc" stroke="#111" strokeWidth="9" transform="rotate(-14 399 340)" />
            <circle cx="438" cy="528" r="34" fill="#2e78dc" stroke="#111" strokeWidth="9" />
          </g>
        </svg>
      </div>
      {leaves.map((l, i) => {
        const y = ((t - l.delay) * l.speed) % 1400 - 80;
        const x = l.x + Math.sin(t * 2 + l.phase) * 34;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: l.size, height: l.size * 0.62, background: l.col, borderRadius: '80% 0 80% 0', transform: `rotate(${t * 140 + l.phase * 60}deg)`, opacity: 0.92}} />;
      })}
    </AbsoluteFill>
  );
};
