import React,{useState,useEffect,useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Dialog,Icon} from './ui.jsx';
import {Header,Footer} from './SiteLayout.jsx';
import PageIntro from './PageIntro.jsx';
import {HomePage,ServicesPage,AboutPage,ArtistsPage,ArtistPage,LookbookPage,VisitPage} from './Pages.jsx';
import Booking from './Booking.jsx';
import CartDrawer,{CartContents} from './Cart.jsx';
import {services,artists,imageUrl,bookingUrl} from './data.js';
import {currentLocation,parseLocation,pageMetadata,pageHref,navigateTo,bookingPath} from './routes.js';

gsap.registerPlugin(ScrollTrigger);
const cartStorageKey='gems-service-cart';
function readSelection(search) {
  const query=new URLSearchParams(search);
  let ids=query.has('services')?query.get('services').split(','):[];
  if(!query.has('services')&&typeof window!=='undefined'){
    try{const saved=JSON.parse(sessionStorage.getItem(cartStorageKey)||'[]');if(Array.isArray(saved))ids=saved;}catch{}
  }
  return [...new Set(ids)].filter(id=>services.some(service=>service.id===id));
}

export default function App({initialPath}) {
  const root=useRef(null);
  const [location,setLocation]=useState(initialPath||currentLocation());
  const {pathname,search}=parseLocation(location);
  const metadata=pageMetadata(pathname);
  const [selected,setSelected]=useState(()=>readSelection(search));
  const [cartOpen,setCartOpen]=useState(false);
  const [gallery,setGallery]=useState(null);
  const query=new URLSearchParams(search);
  const artistPreference=artists.some(artist=>artist.id===query.get('artist'))?query.get('artist'):'any';

  useEffect(()=>{
    const onHashChange=()=>{setLocation(currentLocation());setGallery(null);setCartOpen(false);window.scrollTo(0,0);};
    if(window.location.protocol==='file:')window.addEventListener('hashchange',onHashChange);
    return()=>window.removeEventListener('hashchange',onHashChange);
  },[]);
  useEffect(()=>{document.title=`${metadata.title} | GEMS Salon`;document.querySelector('meta[name="description"]')?.setAttribute('content',metadata.description);},[pathname]);
  useEffect(()=>{try{sessionStorage.setItem(cartStorageKey,JSON.stringify(selected));}catch{}},[selected]);
  useEffect(()=>{if(new URLSearchParams(search).has('services'))setSelected(readSelection(search));},[search]);
  useLayoutEffect(()=>{
    const context=gsap.context(()=>{
      const media=gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)',()=>{
        gsap.from('.hero-content > *',{y:24,opacity:0,duration:.8,stagger:.12,ease:'power3.out'});
        gsap.utils.toArray('.reveal').forEach(element=>gsap.from(element,{y:24,opacity:0,duration:.7,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 94%',once:true}}));
        if(document.querySelector('.experience-image img'))gsap.fromTo('.experience-image img',{scale:1.06},{scale:1,scrollTrigger:{trigger:'.experience',start:'top bottom',end:'bottom top',scrub:1}});
      });
      return()=>media.revert();
    },root);
    return()=>context.revert();
  },[pathname]);
  const onBook=(serviceId,artist='any')=>{
    const ids=serviceId?[...new Set([...selected,serviceId])]:selected;
    setSelected(ids);setCartOpen(false);navigateTo(bookingPath(ids,artist));
  };
  const onAdd=id=>{setSelected(previous=>previous.includes(id)?previous:[...previous,id]);setCartOpen(true);};
  const shared={onBook};
  let page;
  if(pathname==='/')page=<HomePage {...shared}/>;
  else if(pathname==='/services')page=<ServicesPage key={pathname} search={search} selected={selected} onAdd={onAdd} onCart={()=>setCartOpen(true)} {...shared}/>;
  else if(pathname==='/about')page=<AboutPage {...shared}/>;
  else if(pathname==='/artists')page=<ArtistsPage {...shared}/>;
  else if(pathname==='/lookbook')page=<LookbookPage onGallery={setGallery} {...shared}/>;
  else if(pathname==='/visit')page=<VisitPage {...shared}/>;
  else if(pathname==='/book')page=<><PageIntro eyebrow="YOUR GEMS EXPERIENCE" title="A little time" accent="just for you." description="Choose your services, find your artist, and plan your next good hair day." compact/><div className="booking-page section-shell"><Booking embedded key={location} selected={selected} setSelected={setSelected} initialArtist={artistPreference} onClose={()=>navigateTo('/services')}/><p className="booking-page-support">Prefer to speak to us? <a href="tel:+16078356699">Call (607) 835-6699</a> or <a href={bookingUrl} target="_blank" rel="noreferrer">open the live Square calendar.</a></p></div></>;
  else if(pathname==='/cart')page=<><PageIntro eyebrow="YOUR SERVICE CART" title="Your next look," accent="collected." description="A little shape, a little dimension, a little time for you. Review your services before planning your visit." compact/><section className="cart-page section-shell"><CartContents selected={selected} setSelected={setSelected} onBook={()=>onBook()}/></section></>;
  else if(pathname.startsWith('/artists/')&&artists.some(artist=>artist.id!=='any'&&`/artists/${artist.id}`===pathname))page=<ArtistPage artist={artists.find(artist=>`/artists/${artist.id}`===pathname)} {...shared}/>;
  else page=<><PageIntro eyebrow="PAGE NOT FOUND" title="A little off the" accent="beaten path." description="Let’s get you back to your next good hair day."/><div className="not-found-actions section-shell"><a href={pageHref('/')} className="button dark">Back to GEMS</a><a href={pageHref('/services')} className="button outline">Explore services</a></div></>;

  return <div ref={root} className="multipage-site">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header pathname={pathname} onBook={()=>onBook()} onCart={()=>setCartOpen(true)} cartCount={selected.length}/>
    <main id="main" key={pathname}>{page}</main>
    <Footer/>
    {pathname!=='/book'&&<div className="mobile-booking"><button className="mobile-cart-link" onClick={()=>setCartOpen(true)}><Icon name="bag" size={19}/>{selected.length?`${selected.length} in your cart`:'Your next good hair day.'}</button><button className="button dark" onClick={()=>onBook()}>Book a visit</button></div>}
    {cartOpen&&<CartDrawer onClose={()=>setCartOpen(false)} selected={selected} setSelected={setSelected} onBook={()=>onBook()}/>}
    {gallery&&<Dialog onClose={()=>setGallery(null)} label={gallery.name} className="gallery-dialog"><img src={imageUrl(gallery.image)} alt={gallery.name}/><div><p className="eyebrow">THE INSPIRATION EDIT</p><h2>{gallery.name}</h2><p>{gallery.description}</p><p>Concept photography for this presentation, not a GEMS client result.</p><button className="text-link" onClick={()=>onBook()}>Let’s find your look</button></div></Dialog>}
  </div>;
}
