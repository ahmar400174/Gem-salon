import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {createServer} from 'vite';
import {renderToStaticMarkup} from 'react-dom/server';
import React from 'react';
import {services,categories,totalSelection,imageUrl} from '../src/data.js';
import {sitePages,bookingPath,parseLocation} from '../src/routes.js';

test('Multi-service selection totals only selected services, even with duplicate or stale IDs',()=>{
  assert.deepEqual(totalSelection(['balayage','gloss','gloss','removed-service']),{price:210,duration:180});
  assert.deepEqual(totalSelection([]),{price:0,duration:0});
  assert.deepEqual(totalSelection(['extensions']),{price:0,duration:30});
});

test('Every browsable category has services with valid unique identifiers and durations',()=>{
  assert.equal(new Set(services.map(s=>s.id)).size,services.length);
  for(const category of categories)assert.ok(services.some(s=>s.category===category),category);
  for(const service of services){assert.ok(categories.includes(service.category));assert.ok(service.duration>0);assert.ok(service.price>=0);}
});

test('Portable image routing uses embedded assets and safely falls back to local files',()=>{
  assert.equal(imageUrl('hero'),'/images/hero.webp');
  globalThis.__GEMS_ASSETS__={hero:'data:image/webp;base64,embedded'};
  assert.equal(imageUrl('hero'),'data:image/webp;base64,embedded');
  assert.equal(imageUrl('bob'),'/images/bob.webp');
  delete globalThis.__GEMS_ASSETS__;
});

test('React renders the homepage and booking states without server-side errors',async()=>{
  const vite=await createServer({server:{middlewareMode:true},appType:'custom'});
  try{
    const {default:App}=await vite.ssrLoadModule('/src/App.jsx');
    const {default:Booking}=await vite.ssrLoadModule('/src/Booking.jsx');
    const home=renderToStaticMarkup(React.createElement(App));
    assert.match(home,/Beautiful hair/);
    for(const path of ['/services','/about','/artists','/lookbook','/visit'])assert.match(home,new RegExp(`href="${path}"`));
    assert.match(home,/tel:\+16078356699/);
    assert.match(home,/gems-original-logo.jpeg/);
    assert.match(home,/https:\/\/www.facebook.com\/GEMSsalonVirgil\//);
    assert.match(home,/https:\/\/x.com\/gemsalon/);
    const booking=renderToStaticMarkup(React.createElement(Booking,{selected:['balayage','gloss'],setSelected:()=>{},onClose:()=>{},initialArtist:'jasmine'}));
    assert.match(booking,/\$210\+/);
    assert.match(booking,/3 hr estimated/);
    assert.match(booking,/Remove Dimensional balayage/);
    assert.match(booking,/No live appointments are created/);
    assert.match(booking,/<dialog[^>]+aria-label="Plan your GEMS appointment"/);
  }finally{await vite.close();}
});

test('Portable deliverable includes all required imagery and fonts with no network script or stylesheet dependencies',async()=>{
  const html=await readFile(new URL('../GEMS-client-preview.html',import.meta.url),'utf8');
  assert.ok(Buffer.byteLength(html)<1500000,'Portable file stays below 1.5 MB');
  assert.ok(!/<script[^>]+src=/.test(html),'No external JavaScript');
  assert.ok(!/<link[^>]+rel="stylesheet"/.test(html),'No external stylesheet');
  assert.ok(!/<link[^>]+rel="preload"/.test(html),'No network preload');
  assert.match(html,/globalThis\.__GEMS_ASSETS__/);
  assert.equal((html.match(/data:image\/webp;base64,/g)||[]).length,4);
  assert.equal((html.match(/data:font\/woff2;base64,/g)||[]).length,3);
  assert.match(html,/data:image\/jpeg;base64,/);
  for(const image of ['hero','balayage','bob','salon'])assert.ok((await stat(new URL(`../dist/images/${image}.webp`,import.meta.url))).size>1000);
});

test('Each page has its own static HTML, a single main heading, and direct links',async()=>{
  const titles=new Set();
  for(const page of sitePages){
    const path=`../dist${page.path==='/'?'':page.path}/index.html`;
    const html=await readFile(new URL(path,import.meta.url),'utf8');
    assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,page.path);
    const title=html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title,page.path);
    assert.ok(!titles.has(title),`Unique title: ${page.path}`);titles.add(title);
    assert.match(html,/GEMS Salon — original crystal emblem and wordmark/);
    assert.match(html,/href="\/about"/);
    assert.ok(!html.includes('href="#services"'),'Navigation uses pages rather than landing anchors');
  }
  const about=await readFile(new URL('../dist/about/index.html',import.meta.url),'utf8');
  assert.match(about,/THE HEART OF GEMS/);
  const servicesPage=await readFile(new URL('../dist/services/index.html',import.meta.url),'utf8');
  assert.match(servicesPage,/Add to cart/);
  const booking=await readFile(new URL('../dist/book/index.html',import.meta.url),'utf8');
  assert.match(booking,/booking-inline/);
  assert.ok(!booking.includes('<dialog'),'Booking is a full page');
});

test('Booking links carry unique services and stylist preference through direct navigation',()=>{
  const path=bookingPath(['balayage','gloss','balayage'],'jasmine');
  const {pathname,search}=parseLocation(path);
  assert.equal(pathname,'/book');
  assert.equal(new URLSearchParams(search).get('services'),'balayage,gloss');
  assert.equal(new URLSearchParams(search).get('artist'),'jasmine');
  assert.equal(parseLocation('/artists/cassondra/').pathname,'/artists/cassondra');
});
