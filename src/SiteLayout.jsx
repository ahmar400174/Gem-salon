import React,{useState} from 'react';
import {Brand,Icon} from './ui.jsx';
import {pageHref} from './routes.js';
import {bookingUrl} from './data.js';

const navigation=[['Home','/'],['Services','/services'],['About GEMS','/about'],['Our artists','/artists'],['Lookbook','/lookbook'],['Visit us','/visit']];
export function Header({pathname,onBook,onCart,cartCount}) {
  const [menu,setMenu]=useState(false);
  return <>
    <div className="announcement"><span>A little time for you. A little GEMS magic.</span><a href={pageHref('/visit')}><Icon name="pin" size={14}/>VIRGIL, NEW YORK</a></div>
    <header className="site-header"><Brand/>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([label,path])=><a key={path} href={pageHref(path)} aria-current={(path==='/'?pathname==='/':pathname.startsWith(path))?'page':undefined}>{label}</a>)}</nav>
      <div className="nav-actions"><button className="cart-trigger" onClick={onCart} aria-label={`Open service cart, ${cartCount} ${cartCount===1?'service':'services'}`}><Icon name="bag" size={23}/><span className="cart-count">{cartCount}</span></button><button className="button dark header-book" onClick={onBook}>Book a visit</button><button className="icon-button mobile-toggle" onClick={()=>setMenu(!menu)} aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} aria-controls="mobile-menu"><Icon name={menu?'close':'menu'}/></button></div>
      {menu&&<nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(([label,path])=><a key={path} href={pageHref(path)} aria-current={pathname===path?'page':undefined} onClick={()=>setMenu(false)}>{label}</a>)}<a href={pageHref('/cart')} onClick={()=>setMenu(false)}>Your service cart ({cartCount})</a><button className="button dark" onClick={()=>{setMenu(false);onBook();}}>Book an appointment</button></nav>}
    </header>
  </>;
}

export function Footer() {
  return <footer className="site-footer"><div className="footer-main">
    <div><Brand footer/><p>Personal style. A little everyday luxury.<br/>Beautifully you, in the heart of Virgil.</p></div>
    <nav className="footer-links" aria-label="Footer navigation">{navigation.map(([label,path])=><a key={path} href={pageHref(path)}>{label}</a>)}<a href={pageHref('/book')}>Book an appointment</a><a href={pageHref('/cart')}>Your service cart</a></nav>
    <div className="footer-contact"><a href="tel:+16078356699">(607) 835-6699</a><span>1267 NY-392<br/>Cortland, NY 13045</span><div className="footer-socials"><a href="https://www.facebook.com/GEMSsalonVirgil/" target="_blank" rel="noreferrer" aria-label="GEMS Salon on Facebook"><Icon name="facebook" size={21}/><span>Facebook</span></a><a href="https://x.com/gemsalon" target="_blank" rel="noreferrer" aria-label="GEMS Salon on X"><Icon name="x" size={19}/><span>X</span></a></div></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} GEMS Salon. A little magic, every day.</span><span>Client concept · Sample pricing · Concept photography</span><a href={bookingUrl} target="_blank" rel="noreferrer">Visit the current GEMS site</a></div></footer>;
}
