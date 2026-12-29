import React, { useEffect, useRef } from 'react';
import {logoUrl} from './data.js';
import {pageHref} from './routes.js';

export function Icon({name='arrow',size=20,...props}) {
  if(name==='bag')return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}><path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>;
  if(name==='facebook')return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M22 12a10 10 0 1 0-11.56 9.88V14.9H7.9V12h2.54V9.8c0-2.51 1.5-3.9 3.78-3.9 1.1 0 2.25.2 2.25.2v2.47H15.2c-1.24 0-1.64.77-1.64 1.56V12h2.78l-.44 2.9h-2.34v6.98A10 10 0 0 0 22 12Z"/></svg>;
  if(name==='x')return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M18.9 2h3.3L15 10.3 23.5 22h-6.7l-5.2-7.2L5.3 22H2l8.1-9.3L1.5 2h6.8l4.8 6.6L18.9 2Zm-1.2 18h1.8L7.3 3.9H5.4L17.7 20Z"/></svg>;
  const paths={arrow:<><path d="M4 12h15M13 5l7 7-7 7"/></>,diagonal:<><path d="M6 18 18 6M6 6h12v12"/></>,pin:<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,phone:<path d="m7 3 3 5-3 3c2 3 3 4 6 6l3-3 5 3c-1 6-6 5-12 0S1 5 7 3Z"/>,clock:<><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,close:<path d="m6 6 12 12M6 18 18 6"/>,menu:<path d="M4 7h16M4 12h16M4 17h16"/>,check:<path d="m5 12 4 4L19 6"/>,plus:<path d="M12 5v14M5 12h14"/>,minus:<path d="M5 12h14"/>,chevron:<path d="m9 5 7 7-7 7"/>,instagram:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 6.5h.01"/></>,spark:<><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/></>};
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
export function Gem({size=30}) { return <svg width={size} height={size} viewBox="0 0 40 44" fill="none" stroke="currentColor" strokeWidth=".9" aria-hidden="true"><path d="M20 2 37 15 20 41 3 15ZM3 15h34M12 15 20 2 28 15 20 41Z"/></svg>; }
export function Brand({footer=false}) { return <a href={pageHref('/')} className={`brand original-brand ${footer?'brand-footer':''}`} aria-label="GEMS Salon home"><img src={logoUrl()} alt="GEMS Salon — original crystal emblem and wordmark" width={footer?120:96} height={footer?120:96}/></a>; }
export function Dialog({onClose,children,label,className=''}) {
  const ref=useRef(null);
  useEffect(()=>{
    const dialog=ref.current;
    const previous=document.activeElement;
    dialog.showModal();
    const old=document.body.style.overflow;
    document.body.style.overflow='hidden';
    return ()=>{document.body.style.overflow=old; if(dialog.open)dialog.close(); previous?.focus();};
  },[]);
  return <dialog ref={ref} aria-label={label} className={`dialog ${className}`} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();}}}><button className="icon-button dialog-close" onClick={onClose} aria-label="Close dialog"><Icon name="close"/></button>{children}</dialog>;
}
