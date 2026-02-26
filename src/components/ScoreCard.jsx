import React from 'react';
import './ScoreCard.css';

function getTheme(s) {
  if (s >= 80) return { bg:'linear-gradient(135deg,#f0fdf4,#dcfce7)', border:'#bbf7d0', txt:'#15803d', ring:'#22c55e', track:'#dcfce7' };
  if (s >= 60) return { bg:'linear-gradient(135deg,#fffbeb,#fef3c7)', border:'#fde68a', txt:'#92400e', ring:'#f59e0b', track:'#fef3c7' };
  return         { bg:'linear-gradient(135deg,#fff1f2,#fee2e2)', border:'#fecaca', txt:'#991b1b', ring:'#ef4444', track:'#fee2e2' };
}
function pillClass(v) {
  if (!v) return 'pill-blue';
  if (v === 'Pass' || v === 'Yes') return 'pill-green';
  if (v === 'Fail' || v === 'No') return 'pill-red';
  return 'pill-yellow';
}

export default function ScoreCard({ score, ats, interview }) {
  if (score === null || score === undefined) return null;
  const t = getTheme(score);
  return (
    <div className="sc" style={{ background: t.bg, borderColor: t.border }}>
      <div className="sc-ring" style={{ background: `conic-gradient(${t.ring} 0% ${score}%, ${t.track} ${score}% 100%)` }}>
        <span className="sc-num" style={{ color: t.txt }}>{score}%</span>
      </div>
      <div className="sc-info">
        <h4 style={{ color: t.txt }}>Overall Match Score</h4>
        <div className="sc-pills">
          {ats      && <span className={`pill ${pillClass(ats)}`}>ATS: {ats}</span>}
          {interview && <span className={`pill ${pillClass(interview)}`}>Interview: {interview}</span>}
        </div>
      </div>
    </div>
  );
}
