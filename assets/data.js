/* Sanggie Somany: shared data layer for the website, the app and the admin panel.
   Everything lives in localStorage so an order placed on the shop or in the app shows up in the admin (same origin). Keys are prefixed "sg1_".
   DATA NOTES: photographs come from the label's own Instagram (rack and hanger shots, no model photography). Piece NAMES and PRICES are concept values for this demo and are NOT the real catalogue. Lead times, shipping and the seed orders are made up. */
(function(){
const K={products:'sg1_products',orders:'sg1_orders',customers:'sg1_customers',appts:'sg1_appts',coupons:'sg1_coupons',settings:'sg1_settings',news:'sg1_news',cart:'sg1_cart',wish:'sg1_wish',user:'sg1_user',seeded:'sg1_seed_v2',notes:'sg1_notes'};
const read=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const SIZES=['XS','S','M','L','XL','XXL'];
const CATS=[['lehengas','Lehengas'],['suits','Suits & kurtas'],['jackets','Jackets & drapes']];
const OCCASIONS=['Wedding','Sangeet','Reception','Festive','Cocktail'];
const STATUSES=['New','Confirmed','In production','Ready to ship','Shipped','Delivered','Cancelled'];

const P0=[
 {id:1,slug:'amethyst',name:'Amethyst',cat:'suits',coll:'Suits & kurtas',price:48000,a:'amethyst',b:null,colour:'Purple, zardozi embroidery',occ:['Festive','Sangeet'],tag:'First edit',blurb:'A deep amethyst suit worked in dense zardozi. Heirloom embroidery on a clean, easy silhouette.'},
 {id:2,slug:'sindoor',name:'Sindoor',cat:'suits',coll:'Suits & kurtas',price:42000,a:'sindoor',b:null,colour:'Sindoor red, tonal embroidery',occ:['Wedding','Festive'],tag:'First edit',blurb:'A long kurta in sindoor red with tonal embroidery. Made for the first day of a wedding.'},
 {id:3,slug:'silver-zardozi',name:'Silver Zardozi',cat:'suits',coll:'Suits & kurtas',price:55000,a:'silver_zardozi',b:null,colour:'Silver and grey, zardozi',occ:['Reception','Cocktail'],tag:'New',blurb:'Silver zardozi on a soft grey base. Quiet shimmer for the evening functions.'},
 {id:4,slug:'champagne',name:'Champagne',cat:'suits',coll:'Suits & kurtas',price:38000,a:'champagne',b:null,colour:'Champagne, fine embroidery',occ:['Festive','Reception'],tag:'New',blurb:'Champagne tones with fine thread work. A set that photographs warm in any light.'},
 {id:5,slug:'midnight',name:'Midnight',cat:'suits',coll:'Suits & kurtas',price:46000,a:'midnight',b:null,colour:'Midnight, embroidered',occ:['Reception','Cocktail'],tag:'New',blurb:'A midnight set with tone-on-tone embroidery. Dark, rich and easy to wear late.'},
 {id:6,slug:'noir-jacket',name:'Noir Jacket',cat:'jackets',coll:'Jackets & drapes',price:36000,a:'noir_jacket',b:null,colour:'Black, embroidered jacket',occ:['Cocktail','Reception'],tag:'Signature',blurb:'An embroidered black jacket cut to sit over a plain set, a saree or a lehenga.'},
 {id:7,slug:'noir-drape',name:'Noir Drape',cat:'jackets',coll:'Jackets & drapes',price:44000,a:'noir_drape',b:null,colour:'Black, embroidered drape',occ:['Cocktail','Sangeet'],tag:'Signature',blurb:'A fluid black drape with an embroidered edge. Structured shoulder, soft fall.'},
 {id:8,slug:'zari-blouse',name:'Zari Blouse',cat:'jackets',coll:'Jackets & drapes',price:24000,a:'zari_blouse',b:null,colour:'Gold zari, hand-worked',occ:['Wedding','Festive'],tag:'Edit',blurb:'A hand-worked zari blouse to wear with a plain saree or lehenga skirt.'},
 {id:9,slug:'gulabi',name:'Gulabi',cat:'lehengas',coll:'Lehengas',price:95000,a:'gulabi',b:null,colour:'Rose pink, embroidered',occ:['Wedding','Sangeet'],tag:'Bridal',blurb:'A rose pink lehenga with rich embroidery and a full, easy flare.'},
 {id:10,slug:'kesar',name:'Kesar',cat:'lehengas',coll:'Lehengas',price:135000,a:'kesar',b:null,colour:'Saffron, heavy embroidery',occ:['Wedding','Reception'],tag:'Bridal',blurb:'A saffron lehenga with heavy embroidery, made to be the piece you remember.'}
];
P0.forEach(p=>{p.sku='SG-'+String(p.id).padStart(3,'0');p.published=true;p.sizes=SIZES;p.mto=true;p.weeks='4 to 6';p.stock=null});

const COUPONS0=[
 {code:'WELCOME5',type:'percent',value:5,min:30000,active:true,uses:0,note:'5% off your first piece'},
 {code:'SANGGIE2026',type:'flat',value:3000,min:90000,active:true,uses:0,note:'Rs 3,000 off orders above Rs 90,000'},
 {code:'FREESHIP',type:'ship',value:0,min:0,active:false,uses:0,note:'Free shipping'}
];
const SETTINGS0={name:'Sanggie Somany',email:'orders@sanggiesomanyss.demo',phone:'Instagram DM',address:'Chattarpur, New Delhi (by appointment, exact address to confirm)',
 ship:{freeAbove:25000,standard:1000,express:2500,pickup:0},advancePct:50,gst:'Prices include GST (to confirm)',currency:'INR',
 payments:{upi:true,card:true,netbanking:true,cod:false},tz:'Asia/Kolkata'};

/* seeded PRNG so the demo data is stable */
function rng(seed){return()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296}}
const NAMES=['Aanya Kapoor','Ishita Malhotra','Meera Sethi','Tanya Arora','Riya Chawla','Simran Bedi','Kritika Anand','Naina Khanna','Prisha Bansal','Avni Gupta','Sara Mehra','Diya Oberoi','Kiara Sood','Mahi Luthra','Anika Dhawan','Zoya Rastogi','Tara Bhasin','Ira Sahni','Vanya Jain','Myra Taneja','Sneha Verma','Pooja Nagpal','Ritika Suri','Jasleen Gill','Aditi Rao'];
const CITIES=[['New Delhi','Delhi','110074'],['Gurugram','Haryana','122001'],['Noida','Uttar Pradesh','201301'],['Jaipur','Rajasthan','302001'],['Chandigarh','Chandigarh','160017'],['Mumbai','Maharashtra','400050'],['Ludhiana','Punjab','141001'],['Kolkata','West Bengal','700019'],['Hyderabad','Telangana','500034'],['Dubai','UAE','00000'],['London','UK','W1U 8EW'],['Toronto','Canada','M5V 2T6']];
function seed(){
 const r=rng(20261202),now=Date.now(),D=864e5,orders=[],cust={};
 let n=1041;
 for(let i=0;i<58;i++){
  const age=Math.floor(Math.pow(r(),.9)*58);               // days ago
  const t=now-age*D-Math.floor(r()*D*.9);
  const nm=NAMES[Math.floor(r()*NAMES.length)],c=CITIES[Math.floor(r()*CITIES.length)];
  const k=1+(r()<.18?1:0),items=[];
  for(let j=0;j<k;j++){const p=P0[Math.floor(r()*P0.length)];if(items.some(x=>x.pid===p.id))continue;
   const size=p.sizes[Math.floor(r()*p.sizes.length)];items.push({pid:p.id,name:p.name,size,qty:1,price:p.price,img:p.a,mto:p.mto})}
  const sub=items.reduce((a,b)=>a+b.price*b.qty,0);
  const intl=['UAE','UK','Canada'].includes(c[1]);
  const method=intl?'International':(r()<.2?'Express':(r()<.15?'Studio pickup':'Standard'));
  const fee=sub>=25000&&method==='Standard'?0:(method==='Express'?2500:method==='Studio pickup'?0:(intl?0:1000));
  const code=r()<.15&&sub>=40000?'WELCOME5':'';const disc=code?Math.round(sub*.05):0;
  const total=sub-disc+fee;
  const hasMto=items.some(x=>x.mto);
  let status;
  if(age>30)status=r()<.08?'Cancelled':'Delivered';
  else if(age>18)status=r()<.7?'Delivered':'Shipped';
  else if(age>10)status=['Shipped','In production','Ready to ship','Delivered'][Math.floor(r()*4)];
  else if(age>3)status=['In production','Confirmed','Ready to ship'][Math.floor(r()*3)];
  else status=['New','New','Confirmed'][Math.floor(r()*3)];
  if(!hasMto&&status==='In production')status='Confirmed';
  const advance=hasMto&&status!=='Delivered'&&status!=='Cancelled'&&status!=='Shipped'&&r()<.7;
  const payStatus=status==='Cancelled'?'Refunded':(advance?'Advance paid':(status==='New'&&r()<.2?'Pending':'Paid'));
  const paid=payStatus==='Paid'?total:payStatus==='Advance paid'?Math.round(total*.5):payStatus==='Refunded'?0:0;
  const method2=['UPI','UPI','Card','Netbanking','Card'][Math.floor(r()*5)];
  const tl=[{s:'New',t}];
  const idx=STATUSES.indexOf(status);
  if(status==='Cancelled'){tl.push({s:'Cancelled',t:t+D*1.2})}
  else for(let q=1;q<=idx;q++)tl.push({s:STATUSES[q],t:t+q*D*(1+r()*2)});
  const email=nm.toLowerCase().replace(' ','.')+'@example.com',phone='+91 9'+String(100000000+Math.floor(r()*899999999)).slice(0,9);
  orders.push({id:'SG-'+(n+i),created:t,status,items,customer:{name:nm,email,phone},ship:{addr:(10+Math.floor(r()*80))+', Sample Street',city:c[0],state:c[1],pin:c[2],country:intl?c[1]:'India',method,fee},
   subtotal:sub,discount:disc,code,total,pay:{method:method2,status:payStatus,paid,advancePct:advance?50:0},notes:'',tracking:['Shipped','Delivered'].includes(status)?'DEMO'+Math.floor(1e7+r()*9e7):'',timeline:tl,demo:true});
  const c0=cust[email]||(cust[email]={email,name:nm,phone,city:c[0],since:t,marketing:r()<.7,demo:true});
  c0.since=Math.min(c0.since,t);
 }
 orders.sort((a,b)=>b.created-a.created);
 const appts=[];const base=new Date();base.setHours(0,0,0,0);
 [['Aanya Kapoor','Wedding / bridal',1,'12:00'],['Meera Sethi','Reception',2,'14:00'],['Riya Chawla','Sangeet',2,'16:00'],['Naina Khanna','Wedding / bridal',4,'12:00'],['Zoya Rastogi','Video call',5,'18:00'],['Avni Gupta','Engagement',7,'14:00']].forEach(([nm,occ,d,tm],i)=>{
  const dt=new Date(base.getTime()+d*D);appts.push({id:'AP-'+(210+i),name:nm,phone:'+91 98'+(10000000+i*1234567),date:dt.toISOString().slice(0,10),time:tm,occasion:occ,note:'',status:i<3?'Confirmed':'Requested',created:now-i*D*.5,demo:true})});
 write(K.orders,orders);write(K.customers,Object.values(cust));write(K.appts,appts);write(K.products,P0);write(K.coupons,COUPONS0);write(K.settings,SETTINGS0);write(K.news,[{email:'guest1@example.com',t:now-5*D},{email:'guest2@example.com',t:now-2*D}]);write(K.seeded,1);
}
if(!read(K.seeded,0))seed();
const reset=()=>{[K.orders,K.customers,K.appts,K.products,K.coupons,K.settings,K.news,K.cart,K.wish,K.user,K.seeded,K.notes].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});seed()};
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const date=(t,o)=>new Date(t).toLocaleDateString('en-IN',o||{day:'numeric',month:'short',year:'numeric'});
const dtime=t=>new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
window.HT={K,read,write,SIZES,CATS,OCCASIONS,STATUSES,money,date,dtime,reset,
 products:()=>read(K.products,P0),saveProducts:v=>write(K.products,v),
 orders:()=>read(K.orders,[]),saveOrders:v=>write(K.orders,v),
 customers:()=>read(K.customers,[]),saveCustomers:v=>write(K.customers,v),
 appts:()=>read(K.appts,[]),saveAppts:v=>write(K.appts,v),
 coupons:()=>read(K.coupons,COUPONS0),saveCoupons:v=>write(K.coupons,v),
 settings:()=>read(K.settings,SETTINGS0),saveSettings:v=>write(K.settings,v),
 catName:s=>(CATS.find(c=>c[0]===s)||[0,s])[1],
 inStock:p=>p.mto||Object.values(p.stock||{}).some(v=>v>0)};
})();
