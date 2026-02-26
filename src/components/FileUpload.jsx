import React, { useRef, useState } from 'react';
import './FileUpload.css';

export default function FileUpload({ file, onFileRead, onClear }) {
  const [drag, setDrag] = useState(false);
  const ref = useRef(null);

  const read = (f) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = (e) => onFileRead(f, e.target.result);
    r.readAsText(f);
  };

  if (file) return (
    <div className="fchip">
      <span className="fci">📎</span>
      <div className="fci-info">
        <div className="fci-name">{file.name}</div>
        <div className="fci-meta">{(file.size/1024).toFixed(1)} KB · Uploaded</div>
      </div>
      <button className="fci-rm" onClick={onClear}>✕</button>
    </div>
  );

  return (
    <div className={`uzone ${drag ? 'dragging' : ''}`}
      onDragOver={e=>{e.preventDefault();setDrag(true);}}
      onDragLeave={()=>setDrag(false)}
      onDrop={e=>{e.preventDefault();setDrag(false);read(e.dataTransfer.files[0]);}}
      onClick={()=>ref.current?.click()}
      role="button" tabIndex={0}
      onKeyDown={e=>e.key==='Enter'&&ref.current?.click()}>
      <input ref={ref} type="file" accept=".txt,.pdf,.doc,.docx"
        onChange={e=>{read(e.target.files[0]);e.target.value='';}}
        style={{display:'none'}} />
      <span style={{fontSize:26}}>☁️</span>
      <span className="uz-lbl">Drop resume here or click to browse</span>
      <span className="uz-sub">Supports .txt, .pdf, .doc, .docx</span>
      <div className="uz-types">{['.TXT','.PDF','.DOC','.DOCX'].map(t=><span key={t} className="uz-badge">{t}</span>)}</div>
    </div>
  );
}
