import React from 'react';
import './MarkdownRenderer.css';

function inline(t) {
  return t
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
}

function MarkdownRenderer({ content }) {
  if (!content) return null;
  const lines = content.split('\n');
  const out = []; let lis = []; let inList = false;
  const flush = (k) => {
    if (lis.length) { out.push(<ul key={`ul${k}`} className="md-ul">{lis}</ul>); lis = []; inList = false; }
  };
  lines.forEach((raw, i) => {
    const l = raw.trimEnd();
    if (l.startsWith('- ') || l.startsWith('• ')) {
      inList = true;
      lis.push(<li key={i} dangerouslySetInnerHTML={{ __html: inline(l.replace(/^[-•]\s/,'')) }} />);
      return;
    }
    flush(i);
    if      (l.startsWith('# '))   out.push(<h1 key={i} className="md-h1">{l.slice(2)}</h1>);
    else if (l.startsWith('## '))  out.push(<h2 key={i} className="md-h2">{l.slice(3)}</h2>);
    else if (l.startsWith('### ')) out.push(<h3 key={i} className="md-h3">{l.slice(4)}</h3>);
    else if (/^---+$/.test(l))     out.push(<hr key={i} className="md-hr" />);
    else if (l === '')             out.push(<div key={i} style={{height:6}} />);
    else out.push(<p key={i} className="md-p" dangerouslySetInnerHTML={{ __html: inline(l) }} />);
  });
  flush('end');
  return <div className="md-body">{out}</div>;
}

export default MarkdownRenderer;
