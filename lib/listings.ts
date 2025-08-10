
export type Listing={id:string;title:string;price:number;pricePerSqm?:number;city:string;rooms?:number;size?:number;source:'ImmoScout24'|'ImmoWelt'|'Kleinanzeigen';url:string;postedAt:string;updatedAt:string;priceHistory:{at:string;price:number}[];status:'new'|'updated'}
const memory:{listings:Listing[]}={listings:[]}
const SOURCES:Listing['source'][]=['ImmoScout24','ImmoWelt','Kleinanzeigen']
function rnd(a:number,b:number){return Math.floor(Math.random()*(b-a+1))+a}
export function seedMock(cities:string[]){if(memory.listings.length)return;const now=Date.now();for(let i=0;i<22;i++){const city=cities[i%cities.length];const size=rnd(45,120);const price=rnd(85000,280000);const pricePerSqm=Math.round(price/size);const src=SOURCES[i%SOURCES.length];const id=`mock-${i}`;const posted=new Date(now-rnd(0,7)*86400000).toISOString();memory.listings.push({id,title:`Schöne ${size} m² ${Math.random()>0.5?'ETW':'Wohnung'} in ${city}`,price,pricePerSqm,city,rooms:rnd(2,5),size,source:src,url:`https://example.com/${src.toLowerCase()}/${id}`,postedAt:posted,updatedAt:posted,priceHistory:[{at:posted,price}],status:'new'})}}
export function getListings(){return memory.listings.sort((a,b)=>new Date(b.updatedAt).getTime()-new Date(a.updatedAt).getTime())}
export function applyRandomPriceMoves(prob=0.5){const now=new Date().toISOString();for(const l of memory.listings){if(Math.random()<prob){const delta=Math.floor(l.price*(Math.random()*0.06-0.03));if(delta!==0){l.price+=delta;l.pricePerSqm=l.size?Math.round(l.price/l.size):l.pricePerSqm;l.priceHistory.push({at:now,price:l.price});l.updatedAt=now;l.status='updated'}}else{l.status='new'}}}
export function addListing(listing:Listing){memory.listings.unshift(listing)}
