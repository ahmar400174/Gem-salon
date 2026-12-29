import React from 'react';
import {Dialog,Icon} from './ui.jsx';
import {services,totalSelection,formatDuration,priceLabel,imageUrl} from './data.js';
import {pageHref} from './routes.js';

export function CartContents({selected,setSelected,onBook,onClose,drawer=false}) {
  const chosen=services.filter(s=>selected.includes(s.id));
  const total=totalSelection(selected);
  const remove=id=>setSelected(previous=>previous.filter(item=>item!==id));
  if(!chosen.length)return <div className="empty-cart"><span className="empty-cart-icon"><Icon name="bag" size={36}/></span><h2>A little possibility<br/><em>starts here.</em></h2><p>Your cart is ready for your next look. Explore our service menu and add something just for you.</p><a className="button dark" href={pageHref('/services')} onClick={onClose}>Explore services</a></div>;
  return <div className={`cart-content ${drawer?'drawer-cart-content':''}`}>
    <div className="cart-items">{chosen.map(service=><article className="cart-item" key={service.id}>
      <img src={imageUrl(service.category==='Color & blonding'?'balayage':service.category==='Cut & style'?'bob':'salon')} alt="" width="86" height="106"/>
      <div><span className="cart-category">{service.category}</span><h3>{service.name}</h3><p>{formatDuration(service.duration)} · {priceLabel(service)}</p><button className="cart-remove" onClick={()=>remove(service.id)}>Remove</button></div>
      <strong>{service.price?`$${service.price}+`:'Consultation'}</strong>
    </article>)}<button className="text-link clear-cart" onClick={()=>setSelected([])}>Clear cart</button></div>
    <aside className="cart-order-summary"><p className="eyebrow">YOUR VISIT, AT A GLANCE</p><div><span>{chosen.length} {chosen.length===1?'service':'services'}</span><span>{formatDuration(total.duration)}</span></div><div className="cart-subtotal"><span>Sample starting estimate</span><strong>{total.price?`$${total.price}+`:'Consultation'}</strong></div><p>Sample pricing for this client demo. Final pricing and service suitability are confirmed by the salon. No payment is collected.</p><button className="button dark" onClick={onBook}>Continue to booking</button><a href={pageHref('/services')} onClick={onClose} className="cart-continue">Keep exploring services</a></aside>
  </div>;
}
export default function CartDrawer({onClose,...props}) {
  return <Dialog onClose={onClose} label="Your service cart" className="cart-drawer"><p className="eyebrow">A LITTLE TIME FOR YOU</p><h2>Your service <em>cart.</em></h2><p className="cart-drawer-intro">Your next look is coming together.</p><CartContents {...props} onClose={onClose} drawer/><a className="text-link view-cart-page" href={pageHref('/cart')}>View your full cart</a></Dialog>;
}
