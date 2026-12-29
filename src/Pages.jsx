import React,{useState} from 'react';
import PageIntro from './PageIntro.jsx';
import {Gem,Icon} from './ui.jsx';
import {services,categories,priceLabel,formatDuration,imageUrl,logoUrl,bookingUrl} from './data.js';
import {pageHref,navigateTo} from './routes.js';
import {Hero,CareStrip,ServicesPreview,ExperienceSection,ArtistsSection,Testimonials,VisitSection,FAQ,FinalCTA} from './Sections.jsx';

export function HomePage({onBook}) {
  const explore=category=>navigateTo('/services'+(category?`?category=${encodeURIComponent(category)}`:''));
  return <><Hero openBooking={onBook}/><CareStrip/><ServicesPreview explore={explore} openBooking={onBook}/>
    <div className="home-about-link"><span>Good hair begins with being heard.</span><a className="text-link" href={pageHref('/about')}>Get to know GEMS</a></div>
    <ExperienceSection openBooking={onBook}/><Testimonials/><FinalCTA openBooking={onBook}/></>;
}

export function ServicesPage({search,selected,onAdd,onCart,onBook}) {
  const requested=new URLSearchParams(search).get('category');
  const [category,setCategory]=useState(categories.includes(requested)?requested:categories[0]);
  const changeCategory=value=>{setCategory(value);if(typeof window!=='undefined'&&window.location.protocol!=='file:'){const url=new URL(window.location.href);url.searchParams.set('category',value);window.history.replaceState(null,'',url);}};
  const visible=services.filter(service=>service.category===category);
  return <>
    <PageIntro eyebrow="THE SERVICE MENU" title="A little refresh." accent="A whole new feeling." description="From your signature cut to your next color story, find the service that feels like you." image="balayage"/>
    <section className="service-catalog section-shell"><aside className="category-sidebar"><p className="eyebrow">FIND YOUR NEXT LOOK</p><nav aria-label="Service categories">{categories.map(c=><button key={c} className={category===c?'active':''} aria-pressed={category===c} onClick={()=>changeCategory(c)}><span>{c}</span><span>{services.filter(s=>s.category===c).length}</span></button>)}</nav><div className="category-help"><Gem size={27}/><h2>A little guidance?</h2><p>We’ll help you find the right place to start.</p><a href="tel:+16078356699">Call (607) 835-6699</a></div></aside>
    <div className="catalog-main"><div className="catalog-heading"><h2>{category}</h2><span>{visible.length} services</span></div><p className="pricing-note">Sample starting prices for this client presentation. Confirm current pricing with GEMS before booking.</p>
      <div className="catalog-services" aria-live="polite">{visible.map(service=><article className="catalog-service" key={service.id}><div><h3>{service.name}</h3><p>{service.description}</p><span className="catalog-service-meta"><Icon name="clock" size={16}/>{formatDuration(service.duration)}</span></div><div className="catalog-service-action"><strong>{priceLabel(service)}</strong><button className={`button ${selected.includes(service.id)?'outline':'dark'}`} onClick={()=>selected.includes(service.id)?onCart():onAdd(service.id)}>{selected.includes(service.id)?'View in cart':'Add to cart'}<Icon name={selected.includes(service.id)?'check':'plus'} size={17}/></button></div></article>)}</div>
      <div className="service-inclusions"><p className="eyebrow">A LITTLE MORE PERSONAL</p><h3>Your hair. Your routine. Your vision.</h3><p>Tell us what you love, what you’d like to change, and how much time you spend on your hair. The right service begins with a conversation.</p><button className="text-link" onClick={()=>onBook()}>Plan your visit</button></div>
    </div></section><FinalCTA openBooking={onBook}/>
  </>;
}

export function AboutPage({onBook}) {
  return <>
    <PageIntro eyebrow="ABOUT GEMS" title="More than" accent="beautiful hair." description="A space to feel welcome. A conversation that starts with you. A little everyday luxury, in the heart of Virgil." image="salon"/>
    <section className="about-story section-shell"><div className="about-logo-panel"><img src={logoUrl()} alt="The original GEMS Salon logo" width="320" height="320"/><span>GEMS SALON · VIRGIL, NEW YORK</span></div><div className="about-story-copy"><p className="eyebrow">THE HEART OF GEMS</p><h2>Good hair begins<br/><em>with feeling good.</em></h2><p>GEMS is a full-service salon in Virgil, New York, built around the connection between how people look and how they feel. Our goal is to create a sense of personal wholeness for our guests.</p><p>We believe your salon visit should make space for you: your ideas, your everyday routine, and the person you want to see in the mirror. A subtle refresh or a new direction, thoughtfully considered.</p><p>Come as you are. Bring your inspiration. Let’s find a look that feels naturally, confidently yours.</p><a className="text-link" href={pageHref('/artists')}>Meet the people behind GEMS</a></div></section>
    <section className="about-values section-shell"><div className="section-heading"><div><p className="eyebrow">THE WAY WE SEE BEAUTY</p><h2>Personal by nature.<br/><em>Thoughtful by choice.</em></h2></div></div><div className="values-grid">{[
      ['A conversation first.','Your goals lead the way. Share your inspiration, ask your questions, and tell us what good hair means to you.'],
      ['A look that fits your life.','The best style belongs to you. Think movement, dimension, and a finish that feels at home in your everyday routine.'],
      ['A little room to recharge.','Set aside a moment for yourself. A welcoming space and a personal approach are at the heart of the GEMS experience.'],
    ].map(([title,text])=><article key={title}><Gem size={28}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="about-visit-band"><p className="eyebrow">YOUR SALON, CLOSE TO HOME</p><h2>Rooted in Virgil.<br/><em>Focused on you.</em></h2><p>1267 NY-392, Cortland, NY 13045</p><a className="button outline" href={pageHref('/visit')}>Plan your first visit</a></section>
    <FinalCTA openBooking={onBook}/>
  </>;
}

export function ArtistsPage({onBook}) {
  return <><PageIntro eyebrow="THE GEMS ARTISTS" title="A familiar face." accent="A fresh perspective." description="Get to know the people behind your next look. Start with the artist you love, or let us help you find your fit."/>
    <ArtistsSection setProfile={artist=>navigateTo(`/artists/${artist.id}`)}/>
    <section className="artist-match section-shell"><div><p className="eyebrow">NEW TO GEMS?</p><h2>Your artist is<br/><em>out there.</em></h2></div><div><p>You don’t have to have it all figured out. Choose “Match me with a stylist” in the appointment planner, or call us to talk through your hair goals.</p><button className="button dark" onClick={()=>onBook()}>Help me find my fit</button></div></section><FinalCTA openBooking={onBook}/></>;
}

export function ArtistPage({artist,onBook}) {
  return <><section className="artist-profile-page section-shell"><div className="profile-portrait-concept"><div className="artist-orbit"/><span>{artist.initials}</span><p>GEMS SALON</p></div><div className="artist-profile-copy"><nav className="breadcrumb" aria-label="Breadcrumb"><a href={pageHref('/artists')}>Our artists</a><span>/</span><span>{artist.name}</span></nav><p className="eyebrow">{artist.role}</p><h1>Meet <em>{artist.name}.</em></h1><p className="profile-lead">{artist.specialty}</p><p>{artist.detail}</p><div className="profile-approach"><h2>Your visit starts with you.</h2><p>Bring a photo, an idea, or just a feeling. We’ll help you choose a service and discuss the look you have in mind.</p></div><button className="button dark" onClick={()=>onBook(undefined,artist.id)}>Plan a visit with {artist.name}</button><p className="profile-approval-note">Full biography, experience, portrait, and exact specialties pending salon approval.</p></div></section><section className="profile-next section-shell"><div><p className="eyebrow">FIND YOUR STARTING POINT</p><h2>A look <em>you’ll love.</em></h2></div><div><a href={pageHref('/services?category=Cut%20%26%20style')}>Explore cut & style</a><a href={pageHref('/services?category=Color%20%26%20blonding')}>Explore color & blonding</a><a href={pageHref('/artists')}>Meet all the GEMS artists</a></div></section></>;
}

const inspiration=[
  {image:'balayage',name:'Lived-in dimension',type:'Color',description:'Soft ribbons of light. A natural sense of depth. A color story to discuss with your stylist.'},
  {image:'bob',name:'The effortless cut',type:'Cut',description:'Considered shape, a little texture, and a fresh perspective on your everyday style.'},
  {image:'hero',name:'Soft, beautiful movement',type:'Style',description:'Luminous waves and touchable movement. An idea for your next good hair day.'},
];
export function LookbookPage({onGallery,onBook}) {
  const [filter,setFilter]=useState('All inspiration');
  const items=inspiration.filter(item=>filter==='All inspiration'||item.type===filter);
  return <><PageIntro eyebrow="THE LOOKBOOK" title="Find a feeling." accent="Make it yours." description="A small edit of beautiful possibilities. Save an idea, share it with your stylist, and start a conversation about your next look."/>
    <section className="lookbook-page section-shell"><div className="gallery-toolbar"><p>THE EDITORIAL INSPIRATION COLLECTION</p><div aria-label="Lookbook filters">{['All inspiration','Color','Cut','Style'].map(value=><button aria-pressed={filter===value} className={filter===value?'active':''} key={value} onClick={()=>setFilter(value)}>{value}</button>)}</div></div><div className={`inspiration-grid ${items.length===1?'single-inspiration':''}`} aria-live="polite">{items.map(item=><article className="inspiration-card" key={item.name}><button onClick={()=>onGallery(item)} aria-label={`View ${item.name}`}><img src={imageUrl(item.image)} alt={`${item.name} — editorial concept inspiration`} width="512" height="700"/><span className="inspiration-expand"><Icon name="plus" size={22}/></span></button><span>{item.type} inspiration</span><h2>{item.name}</h2><p>{item.description}</p><button className="text-link" onClick={()=>onBook()}>Find your version</button></article>)}</div><p className="section-note">Concept photography for this presentation, not GEMS client results or before-and-after transformations.</p></section>
    <section className="real-gems section-shell"><div><p className="eyebrow">BEYOND THE INSPIRATION EDIT</p><h2>See GEMS<br/><em>in real life.</em></h2></div><div><p>For salon updates and more from the GEMS community, follow the salon on social media.</p><div className="real-social-links"><a className="button dark" href="https://www.facebook.com/GEMSsalonVirgil/" target="_blank" rel="noreferrer"><Icon name="facebook" size={19}/>Follow on Facebook</a><a className="button outline" href="https://x.com/gemsalon" target="_blank" rel="noreferrer"><Icon name="x" size={18}/>Follow on X</a></div></div></section></>;
}

export function VisitPage({onBook}) {
  return <><PageIntro eyebrow="VISIT GEMS" title="Good hair." accent="Close to home." description="Your little corner of luxury in Virgil, New York. Here’s everything you need to plan your visit."/>
    <VisitSection/><section className="visit-planning section-shell"><div><p className="eyebrow">BEFORE YOUR FIRST VISIT</p><h2>Let’s make<br/><em>yourself at home.</em></h2></div><div><h3>A little inspiration goes a long way.</h3><p>Bring a photo you love, a few thoughts about your routine, and any questions for your stylist. If you’re unsure which service to choose, give us a call before you book.</p><h3>Appointments & current hours</h3><p>Please check with the salon for current opening hours, holiday schedules, and service availability.</p><div className="visit-planning-actions"><a className="button dark" href="tel:+16078356699">Call GEMS</a><a className="button outline" href={bookingUrl} target="_blank" rel="noreferrer">Open live Square booking</a></div></div></section><FAQ/><FinalCTA openBooking={onBook}/></>;
}
