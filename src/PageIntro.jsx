import React from 'react';
import {imageUrl} from './data.js';
import {pageHref} from './routes.js';

export default function PageIntro({eyebrow,title,accent,description,image,compact=false}) {
  return <section className={`page-intro ${image?'with-image':''} ${compact?'compact-intro':''}`}>
    <div className="page-intro-copy">
      <nav aria-label="Breadcrumb" className="breadcrumb"><a href={pageHref('/')}>Home</a><span aria-hidden="true">/</span><span>{eyebrow}</span></nav>
      <p className="eyebrow">{eyebrow}</p>
      <h1 tabIndex={-1}>{title}{accent&&<><br/><em>{accent}</em></>}</h1>
      {description&&<p className="page-intro-description">{description}</p>}
    </div>
    {image&&<div className={`page-intro-image intro-image-${image}`}><img src={imageUrl(image)} alt="GEMS editorial inspiration" width="900" height="600" fetchPriority="high"/><span className="photo-note">THE GEMS INSPIRATION EDIT</span></div>}
  </section>;
}
