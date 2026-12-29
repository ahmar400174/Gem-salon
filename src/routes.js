export const sitePages = [
  {path:'/',label:'Home',title:'Beautiful hair. Unmistakably you.',description:'A more personal salon experience at GEMS in Virgil, New York. Explore hair, color, artistry, and a little everyday luxury.'},
  {path:'/services',label:'Services',title:'The service edit.',description:'Explore GEMS haircuts, color, styling, treatments, extensions, and bridal services. Sample menu for the client presentation.'},
  {path:'/about',label:'About GEMS',title:'More than beautiful hair.',description:'Get to know GEMS Salon: a personal, welcoming approach to how you look and feel, in the heart of Virgil, New York.'},
  {path:'/artists',label:'Our artists',title:'Find your kind of artist.',description:'Meet Cassondra, Marsena, and Jasmine, and plan a personal salon experience with the GEMS team.'},
  {path:'/lookbook',label:'Lookbook',title:'A little hair inspiration.',description:'Explore the GEMS editorial inspiration edit: dimensional color, considered cuts, and soft movement.'},
  {path:'/visit',label:'Visit us',title:'Your little corner of luxury.',description:'Find GEMS Salon at 1267 NY-392, Cortland, NY 13045. Call (607) 835-6699 for current hours and appointments.'},
  {path:'/book',label:'Book a visit',title:'A little time for you.',description:'Explore a guided four-step appointment demo. Choose services, a stylist, and a sample date and time.'},
  {path:'/cart',label:'Your cart',title:'Your next look, collected.',description:'Review your selected GEMS services, sample starting estimate, and appointment duration before planning your visit.'},
  ...['cassondra','marsena','jasmine'].map(id=>({path:`/artists/${id}`,label:id[0].toUpperCase()+id.slice(1),title:`Meet ${id[0].toUpperCase()+id.slice(1)}.`,description:`Get to know ${id[0].toUpperCase()+id.slice(1)} at GEMS Salon and plan your next visit.`})),
];

export function parseLocation(value='/') {
  const url=new URL(value,'https://gems.example');
  const pathname=url.pathname.replace(/\/+$/,'')||'/';
  return {pathname,search:url.search};
}
export function currentLocation() {
  if(typeof window==='undefined')return '/';
  if(window.location.protocol==='file:')return window.location.hash.slice(1)||'/';
  return window.location.pathname+window.location.search;
}
export function pageHref(path) {
  return typeof window!=='undefined'&&window.location.protocol==='file:'?`#${path}`:path;
}
export function navigateTo(path) {
  if(typeof window==='undefined')return;
  window.location.assign(pageHref(path));
}
export function pageMetadata(pathname) {
  return sitePages.find(page=>page.path===pathname)||{path:pathname,label:'Page not found',title:'A little off the beaten path.',description:'Find your way back to GEMS Salon.'};
}
export function bookingPath(ids=[],artist='any') {
  const query=new URLSearchParams();
  if(ids.length)query.set('services',[...new Set(ids)].join(','));
  if(artist!=='any')query.set('artist',artist);
  return '/book'+(query.size?`?${query}`:'');
}
