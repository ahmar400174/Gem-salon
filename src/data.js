export const categories = ['Cut & style', 'Color & blonding', 'Treatments', 'Extensions', 'Bridal & occasion'];
export const services = [
  {id:'signature-cut',category:'Cut & style',name:'Signature haircut & finish',description:'A thoughtful consultation, precision cut, and a finish that feels like you.',price:65,duration:60},
  {id:'blowout',category:'Cut & style',name:'Signature blowout',description:'Soft movement, beautiful volume, and a little extra confidence.',price:40,duration:45},
  {id:'short-cut',category:'Cut & style',name:'Short cut & refresh',description:'Clean lines and considered detail, tailored to your everyday style.',price:35,duration:30},
  {id:'balayage',category:'Color & blonding',name:'Dimensional balayage',description:'Hand-painted light and lived-in dimension with a beautifully natural grow-out.',price:165,duration:150},
  {id:'color',category:'Color & blonding',name:'Signature color',description:'Rich, luminous color customized to complement your skin tone and style.',price:85,duration:90},
  {id:'highlights',category:'Color & blonding',name:'Full highlights',description:'Seamless ribbons of light, from a subtle refresh to a brighter transformation.',price:140,duration:120},
  {id:'gloss',category:'Treatments',name:'Gloss & shine ritual',description:'Refresh your tone and restore a beautiful, light-reflecting finish.',price:45,duration:30},
  {id:'repair',category:'Treatments',name:'Deep repair treatment',description:'A restorative reset for hair that needs a little extra love.',price:35,duration:30},
  {id:'extensions',category:'Extensions',name:'Extension consultation',description:'Discover a personalized approach to length, fullness, and a seamless blend.',price:0,duration:30},
  {id:'occasion',category:'Bridal & occasion',name:'Special occasion styling',description:'From effortless waves to a timeless updo, made for your moment.',price:85,duration:60},
  {id:'bridal',category:'Bridal & occasion',name:'Bridal consultation',description:'Let’s bring your wedding-day vision to life with a personal styling plan.',price:0,duration:30},
];
export const artists = [
  {id:'any',name:'Match me with a stylist',role:'A little help finding your fit',initials:'G',specialty:'Choose this if you’re new to GEMS or open to any artist.'},
  {id:'cassondra',name:'Cassondra',role:'Owner & stylist',initials:'C',specialty:'A personal approach to your cut, color, and overall salon experience.',detail:'Start with a conversation about your hair, your routine, and what you want to feel when you leave the salon.'},
  {id:'marsena',name:'Marsena',role:'Core stylist',initials:'M',specialty:'Explore your next look with a member of the GEMS core styling team.',detail:'Book a consultation to discuss your hair goals and choose the right service for your visit.'},
  {id:'jasmine',name:'Jasmine',role:'Protégé stylist',initials:'J',specialty:'Thoughtful attention and a fresh perspective on your everyday style.',detail:'Find a service that fits your routine, and share your inspiration before your appointment.'},
];
export function priceLabel(service) { return service.price ? `From $${service.price}` : 'Consultation'; }
export function totalSelection(ids) { return services.filter(s=>ids.includes(s.id)).reduce((r,s)=>({price:r.price+s.price,duration:r.duration+s.duration}),{price:0,duration:0}); }
export function formatDuration(minutes) { return minutes>=60 ? `${Math.floor(minutes/60)} hr${minutes%60 ? ` ${minutes%60} min` : ''}` : `${minutes} min`; }
export const bookingUrl = 'https://gems-107467.square.site/';
export const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=GEMS+Salon+1267+NY-392+Cortland+NY+13045';
export function imageUrl(name) { return globalThis.__GEMS_ASSETS__?.[name] || `/images/${name}.webp`; }
export function logoUrl() { return globalThis.__GEMS_ASSETS__?.logo || '/images/gems-original-logo.jpeg'; }
