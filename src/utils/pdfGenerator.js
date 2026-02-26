import { jsPDF } from 'jspdf';

function extractScore(text) {
  const m = text.match(/Overall Match Score[^0-9]*(\d+)%/);
  return m ? parseInt(m[1], 10) : 0;
}
function extractATS(text) {
  const m = text.match(/\*\*(Pass|Borderline|Fail)\*\*/);
  return m ? m[1] : '—';
}
function extractInterview(text) {
  const m = text.match(/\*\*Recommended:\*\*\s*(Yes|Maybe|No)/);
  return m ? m[1] : '—';
}
function getTheme(score) {
  if (score >= 80) return { fill: [34,197,94], text: [21,128,61], track: [220,252,231] };
  if (score >= 60) return { fill: [234,179,8], text: [146,64,14], track: [254,243,199] };
  return { fill: [239,68,68], text: [153,27,27], track: [254,226,226] };
}

export async function generateScreeningPDF(reportMarkdown, providerName = 'AI') {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const W = 210, M = 18, CW = W - M * 2;
  let y = 0;
  const guard = (n = 10) => { if (y + n > 272) { doc.addPage(); y = 24; } };

  // Header
  doc.setFillColor(99,102,241); doc.rect(0,0,W,36,'F');
  doc.setFillColor(236,72,153); doc.rect(0,32,W,4,'F');
  doc.setTextColor(255,255,255);
  doc.setFont('helvetica','bold'); doc.setFontSize(18);
  doc.text('HR Screening Report', M, 15);
  doc.setFont('helvetica','normal'); doc.setFontSize(9);
  doc.text('Coventine Digital — Powered by ' + providerName, M, 25);
  doc.text('Generated: ' + new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}), M, 32);
  y = 48;

  // Score badge
  const score = extractScore(reportMarkdown);
  const ats   = extractATS(reportMarkdown);
  const intv  = extractInterview(reportMarkdown);
  const theme = getTheme(score);
  doc.setFillColor(...theme.track);
  doc.roundedRect(M,y,CW,26,4,4,'F');
  doc.setFillColor(...theme.fill); doc.circle(M+16,y+13,10,'F');
  doc.setFillColor(255,255,255); doc.circle(M+16,y+13,7,'F');
  doc.setTextColor(...theme.text);
  doc.setFont('helvetica','bold'); doc.setFontSize(9);
  doc.text(score+'%', M+16, y+14.5, {align:'center'});
  doc.setFontSize(11); doc.text('Overall Match Score', M+32, y+10);
  doc.setFillColor(187,247,208); doc.roundedRect(M+32,y+14,24,7,2,2,'F');
  doc.setTextColor(20,83,45); doc.setFontSize(7.5);
  doc.text('ATS: '+ats, M+44, y+18.8, {align:'center'});
  doc.setFillColor(191,219,254); doc.roundedRect(M+59,y+14,32,7,2,2,'F');
  doc.setTextColor(30,64,175);
  doc.text('Interview: '+intv, M+75, y+18.8, {align:'center'});
  y += 34;

  // Render lines
  reportMarkdown.split('\n').forEach(raw => {
    const l = raw.trim();
    if (!l || /^---+$/.test(l)) { y += 2; return; }
    if (l.startsWith('# ')) {
      guard(14);
      doc.setFillColor(238,242,255); doc.rect(M,y-5,CW,12,'F');
      doc.setFont('helvetica','bold'); doc.setFontSize(14); doc.setTextColor(49,46,129);
      doc.text(l.slice(2), M+4, y+3); y += 14;
    } else if (l.startsWith('## ')) {
      guard(12);
      doc.setFillColor(224,231,255); doc.rect(M,y-2,3,10,'F');
      doc.setFont('helvetica','bold'); doc.setFontSize(11); doc.setTextColor(67,56,202);
      doc.text(l.slice(3), M+6, y+5); y += 13;
    } else if (l.startsWith('### ')) {
      guard(10);
      doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(148,163,184);
      doc.text(l.slice(4).toUpperCase(), M, y+4); y += 9;
    } else if (l.startsWith('- ') || l.startsWith('• ')) {
      guard(8);
      const txt = l.replace(/^[-•]\s/,'').replace(/\*\*/g,'').replace(/\*/g,'');
      doc.setFillColor(219,234,254); doc.circle(M+2.5,y+2.5,1.5,'F');
      doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(51,65,85);
      const w = doc.splitTextToSize(txt, CW-10);
      doc.text(w, M+7, y+4); y += w.length*5+2;
    } else {
      guard(8);
      const txt = l.replace(/\*\*/g,'').replace(/\*/g,'');
      if (!txt) return;
      doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(71,85,105);
      const w = doc.splitTextToSize(txt, CW);
      doc.text(w, M, y+4); y += w.length*5+2;
    }
  });

  // Footer
  const pages = doc.internal.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFillColor(248,250,252); doc.rect(0,285,W,12,'F');
    doc.setDrawColor(226,232,240); doc.line(0,285,W,285);
    doc.setFont('helvetica','italic'); doc.setFontSize(7.5); doc.setTextColor(148,163,184);
    doc.text('Confidential – Coventine Digital Recruitment Evaluation Only', M, 291);
    doc.text(`Page ${p} of ${pages}`, W-M, 291, {align:'right'});
  }
  doc.save('HR_Screening_Report.pdf');
}
