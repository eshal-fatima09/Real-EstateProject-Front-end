const CITIES = [
   'Lahore','Karachi','Islamabad','Rawalpindi','Sadiqabad','Multan','Faisalabad','Peshawar',
   'Quetta','Gujranwala','Sialkot','Bahawalpur','Hyderabad','Abbottabad','Sukkur','Rahim Yar Khan','Khanpur'
];

const OWNERS = [
   'Ahmed Raza','Hamza Malik','Usman Ali','Bilal Ahmed','Sana Tariq','Ayesha Khan','Zainab Hussain','Fahad Mehmood',
   'Hassan Raza','Maryam Iqbal','Kashif Javed','Saad Qureshi','Rabia Noor','Imran Sheikh','Noman Butt','Hira Aslam',
   'Danish Mirza','Faisal Chaudhry','Sidra Batool','Tariq Mehmood'
];

const PROPERTIES_BASE = [
   { city:'Lahore',         area:'DHA Phase 6',             type:'villa',    offer:'sale',   title:'Luxury Villa With Lawn',        bhk:5, bed:5, bath:6, sqft:4500, size:'1 Kanal',   price:95000000,  status:'ready to move',      furnished:'semi-furnished', date:'2026-12-05', floors:2,  age:2 },
   { city:'Karachi',        area:'Clifton Block 5',         type:'flat',     offer:'sale',   title:'Sea View Apartment',            bhk:3, bed:3, bath:3, sqft:1800, size:'1800 Sqft', price:42000000,  status:'ready to move',      furnished:'furnished',      date:'2026-12-04', floors:18, floor:12, age:3 },
   { city:'Islamabad',      area:'F-11 Markaz',             type:'flat',     offer:'rent',   title:'Furnished Executive Flat',      bhk:2, bed:2, bath:2, sqft:1100, size:'1100 Sqft', price:95000,     status:'ready to move',      furnished:'furnished',      date:'2026-12-04', floors:8,  floor:4,  age:5 },
   { city:'Rawalpindi',     area:'Bahria Town Phase 8',     type:'house',    offer:'sale',   title:'Modern 10 Marla House',         bhk:4, bed:4, bath:4, sqft:2250, size:'10 Marla',  price:38500000,  status:'ready to move',      furnished:'unfurnished',    date:'2026-12-03', floors:2,  age:1 },
   { city:'Multan',         area:'Model Town',              type:'bungalow', offer:'sale',   title:'Spacious Family Bungalow',      bhk:5, bed:5, bath:5, sqft:4500, size:'1 Kanal',   price:55000000,  status:'ready to move',      furnished:'unfurnished',    date:'2026-12-02', floors:1,  age:6 },
   { city:'Faisalabad',     area:'Canal Road',              type:'house',    offer:'sale',   title:'Corner House Near Canal Road',  bhk:3, bed:3, bath:3, sqft:1125, size:'5 Marla',   price:16500000,  status:'ready to move',      furnished:'unfurnished',    date:'2026-12-01', floors:2,  age:4 },
   { city:'Peshawar',       area:'Hayatabad Phase 3',       type:'house',    offer:'resale', title:'Well Maintained Family House',  bhk:4, bed:4, bath:4, sqft:2250, size:'10 Marla',  price:29000000,  status:'ready to move',      furnished:'semi-furnished', date:'2026-11-30', floors:2,  age:8 },
   { city:'Quetta',         area:'Satellite Town',          type:'house',    offer:'rent',   title:'Peaceful House For Rent',       bhk:3, bed:3, bath:2, sqft:1800, size:'8 Marla',   price:60000,     status:'ready to move',      furnished:'unfurnished',    date:'2026-11-29', floors:1,  age:10 },
   { city:'Sadiqabad',      area:'Satellite Town',          type:'house',    offer:'sale',   title:'Affordable 5 Marla House',      bhk:3, bed:3, bath:2, sqft:1125, size:'5 Marla',   price:8500000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-28', floors:2,  age:3 },
   { city:'Gujranwala',     area:'Citi Housing',            type:'villa',    offer:'sale',   title:'Brand New Designer Villa',      bhk:4, bed:4, bath:4, sqft:1800, size:'8 Marla',   price:24000000,  status:'under construction', furnished:'unfurnished',    date:'2026-11-26', floors:2,  age:0 },
   { city:'Sialkot',        area:'Cantt',                   type:'bungalow', offer:'resale', title:'Classic Cantt Bungalow',        bhk:4, bed:4, bath:4, sqft:4500, size:'1 Kanal',   price:36000000,  status:'ready to move',      furnished:'semi-furnished', date:'2026-11-25', floors:1,  age:12 },
   { city:'Bahawalpur',     area:'Model Town A',            type:'house',    offer:'rent',   title:'Spacious House With Garden',    bhk:3, bed:3, bath:3, sqft:2250, size:'10 Marla',  price:45000,     status:'ready to move',      furnished:'unfurnished',    date:'2026-11-24', floors:1,  age:7 },
   { city:'Hyderabad',      area:'Latifabad Unit 7',        type:'flat',     offer:'sale',   title:'Cozy 2 Bed Apartment',          bhk:2, bed:2, bath:2, sqft:950,  size:'950 Sqft',  price:6500000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-22', floors:5,  floor:2,  age:5 },
   { city:'Abbottabad',     area:'Mandian',                 type:'villa',    offer:'sale',   title:'Mountain View Villa',           bhk:4, bed:4, bath:4, sqft:2250, size:'10 Marla',  price:32000000,  status:'ready to move',      furnished:'semi-furnished', date:'2026-11-20', floors:2,  age:2 },
   { city:'Sukkur',         area:'Barrage Road',            type:'shop',     offer:'sale',   title:'Commercial Shop On Main Road',  bhk:0, bed:0, bath:1, sqft:400,  size:'400 Sqft',  price:12000000,  status:'ready to move',      furnished:'unfurnished',    date:'2026-11-18', floors:2,  age:4 },
   { city:'Rahim Yar Khan', area:'Model Town',              type:'house',    offer:'sale',   title:'Double Storey House',           bhk:3, bed:3, bath:3, sqft:1575, size:'7 Marla',   price:11000000,  status:'ready to move',      furnished:'unfurnished',    date:'2026-11-16', floors:2,  age:5 },
   { city:'Lahore',         area:'Gulberg III',             type:'shop',     offer:'rent',   title:'Prime Location Shop',           bhk:0, bed:0, bath:1, sqft:600,  size:'600 Sqft',  price:350000,    status:'ready to move',      furnished:'unfurnished',    date:'2026-11-14', floors:4,  age:6 },
   { city:'Karachi',        area:'Gulshan-e-Iqbal Block 13',type:'flat',     offer:'rent',   title:'Family Flat For Rent',          bhk:2, bed:2, bath:2, sqft:1000, size:'1000 Sqft', price:55000,     status:'ready to move',      furnished:'semi-furnished', date:'2026-11-12', floors:6,  floor:3,  age:9 },
   { city:'Islamabad',      area:'Bahria Enclave Sector A', type:'bungalow', offer:'sale',   title:'Luxury Bungalow',               bhk:6, bed:6, bath:7, sqft:4500, size:'1 Kanal',   price:78000000,  status:'ready to move',      furnished:'furnished',      date:'2026-11-10', floors:2,  age:1 },
   { city:'Faisalabad',     area:'Peoples Colony No 1',     type:'villa',    offer:'rent',   title:'Modern Villa For Rent',         bhk:4, bed:4, bath:4, sqft:2250, size:'10 Marla',  price:120000,    status:'ready to move',      furnished:'semi-furnished', date:'2026-11-08', floors:2,  age:3 },
   { city:'Multan',         area:'Gulgasht Colony',         type:'house',    offer:'sale',   title:'Neat 5 Marla Family House',     bhk:3, bed:3, bath:2, sqft:1125, size:'5 Marla',   price:5500000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-07', floors:2,  age:4 },
   { city:'Lahore',         area:'Bahria Town',             type:'flat',     offer:'sale',   title:'Budget Friendly Apartment',     bhk:2, bed:2, bath:2, sqft:850,  size:'850 Sqft',  price:4500000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-07', floors:6,  floor:3,  age:2 },
   { city:'Karachi',        area:'Scheme 33',               type:'flat',     offer:'sale',   title:'Affordable 2 Bed Flat',         bhk:2, bed:2, bath:2, sqft:900,  size:'900 Sqft',  price:3800000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-06', floors:5,  floor:2,  age:6 },
   { city:'Islamabad',      area:'G-13',                    type:'flat',     offer:'sale',   title:'Compact Apartment In G-13',     bhk:2, bed:2, bath:2, sqft:800,  size:'800 Sqft',  price:5900000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-05', floors:4,  floor:1,  age:8 },
   { city:'Rawalpindi',     area:'Gulraiz Housing Society', type:'house',    offer:'sale',   title:'Simple 5 Marla House',          bhk:3, bed:3, bath:2, sqft:1125, size:'5 Marla',   price:5200000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-04', floors:2,  age:5 },
   { city:'Faisalabad',     area:'Madina Town',             type:'house',    offer:'sale',   title:'Cozy 3 Marla Home',             bhk:2, bed:2, bath:2, sqft:675,  size:'3 Marla',   price:3200000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-03', floors:2,  age:3 },
   { city:'Peshawar',       area:'University Town',         type:'flat',     offer:'sale',   title:'Student Friendly Flat',         bhk:2, bed:2, bath:1, sqft:750,  size:'750 Sqft',  price:3500000,   status:'ready to move',      furnished:'semi-furnished', date:'2026-11-02', floors:5,  floor:3,  age:7 },
   { city:'Gujranwala',     area:'Satellite Town',          type:'house',    offer:'sale',   title:'Corner 5 Marla House',          bhk:3, bed:3, bath:3, sqft:1125, size:'5 Marla',   price:4800000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-11-01', floors:2,  age:6 },
   { city:'Sialkot',        area:'Paris Road',              type:'shop',     offer:'sale',   title:'Shop On Paris Road',            bhk:0, bed:0, bath:1, sqft:300,  size:'300 Sqft',  price:5500000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-30', floors:2,  age:5 },
   { city:'Quetta',         area:'Jinnah Town',             type:'house',    offer:'sale',   title:'Family House In Jinnah Town',   bhk:3, bed:3, bath:3, sqft:1800, size:'8 Marla',   price:5900000,   status:'under construction', furnished:'unfurnished',    date:'2026-10-28', floors:1,  age:0 },
   { city:'Hyderabad',      area:'Qasimabad',               type:'house',    offer:'sale',   title:'Peaceful House In Qasimabad',   bhk:3, bed:3, bath:2, sqft:1350, size:'6 Marla',   price:4200000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-26', floors:2,  age:4 },
   { city:'Sukkur',         area:'Military Road',           type:'house',    offer:'sale',   title:'Spacious 7 Marla House',        bhk:3, bed:3, bath:3, sqft:1575, size:'7 Marla',   price:5800000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-24', floors:1,  age:9 },
   { city:'Bahawalpur',     area:'Satellite Town',          type:'house',    offer:'sale',   title:'Modern 5 Marla House',          bhk:3, bed:3, bath:2, sqft:1125, size:'5 Marla',   price:4400000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-22', floors:2,  age:2 },
   { city:'Abbottabad',     area:'Jinnahabad',              type:'flat',     offer:'sale',   title:'Hill View Apartment',           bhk:2, bed:2, bath:2, sqft:900,  size:'900 Sqft',  price:5600000,   status:'ready to move',      furnished:'furnished',      date:'2026-10-20', floors:5,  floor:3,  age:3 },
   { city:'Rahim Yar Khan', area:'Gulshan-e-Iqbal',         type:'house',    offer:'sale',   title:'Neat 4 Marla House',            bhk:2, bed:2, bath:2, sqft:900,  size:'4 Marla',   price:2800000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-18', floors:2,  age:5 },
   { city:'Lahore',         area:'Johar Town',              type:'flat',     offer:'rent',   title:'Neat 2 Bed Flat For Rent',      bhk:2, bed:2, bath:2, sqft:950,  size:'950 Sqft',  price:40000,     status:'ready to move',      furnished:'unfurnished',    date:'2026-10-16', floors:5,  floor:2,  age:6 },
   { city:'Multan',         area:'Cantt',                   type:'house',    offer:'rent',   title:'House For Rent In Cantt',       bhk:3, bed:3, bath:3, sqft:2250, size:'10 Marla',  price:50000,     status:'ready to move',      furnished:'semi-furnished', date:'2026-10-14', floors:2,  age:8 },
   { city:'Karachi',        area:'DHA Phase 6',             type:'bungalow', offer:'sale',   title:'Grand Bungalow In DHA',         bhk:6, bed:6, bath:7, sqft:4500, size:'1 Kanal',   price:150000000, status:'ready to move',      furnished:'furnished',      date:'2026-10-12', floors:2,  age:2 },

   // ---------- Sadiqabad ----------
   { city:'Sadiqabad',      area:'Housing Colony',          type:'house',    offer:'sale',   title:'Brand New 7 Marla House',       bhk:3, bed:3, bath:3, sqft:1575, size:'7 Marla',   price:13500000,  status:'ready to move',      furnished:'unfurnished',    date:'2026-10-10', floors:2,  age:0 },
   { city:'Sadiqabad',      area:'Ghalla Mandi Road',       type:'shop',     offer:'sale',   title:'Commercial Shop Near Ghalla Mandi', bhk:0, bed:0, bath:1, sqft:450, size:'450 Sqft', price:9500000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-09', floors:2,  age:3 },
   { city:'Sadiqabad',      area:'Model Town',              type:'bungalow', offer:'sale',   title:'Elegant Kanal Bungalow',        bhk:5, bed:5, bath:5, sqft:4500, size:'1 Kanal',   price:32000000,  status:'ready to move',      furnished:'semi-furnished', date:'2026-10-08', floors:2,  age:4 },
   { city:'Sadiqabad',      area:'Jinnah Colony',           type:'house',    offer:'rent',   title:'Family House For Rent',         bhk:3, bed:3, bath:3, sqft:2250, size:'10 Marla',  price:40000,     status:'ready to move',      furnished:'unfurnished',    date:'2026-10-07', floors:1,  age:6 },

   // ---------- Rahim Yar Khan ----------
   { city:'Rahim Yar Khan', area:'Sheikh Zayed Road',       type:'villa',    offer:'sale',   title:'Modern Villa On Zayed Road',    bhk:4, bed:4, bath:4, sqft:2250, size:'10 Marla',  price:28000000,  status:'ready to move',      furnished:'semi-furnished', date:'2026-10-06', floors:2,  age:2 },
   { city:'Rahim Yar Khan', area:'Shahi Road',              type:'flat',     offer:'sale',   title:'2 Bed Apartment On Shahi Road', bhk:2, bed:2, bath:2, sqft:900,  size:'900 Sqft',  price:4800000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-05', floors:4,  floor:2,  age:3 },
   { city:'Rahim Yar Khan', area:'Station Road',            type:'shop',     offer:'rent',   title:'Busy Market Shop For Rent',     bhk:0, bed:0, bath:1, sqft:350,  size:'350 Sqft',  price:60000,     status:'ready to move',      furnished:'unfurnished',    date:'2026-10-04', floors:2,  age:8 },
   { city:'Rahim Yar Khan', area:'Satellite Colony',        type:'house',    offer:'rent',   title:'Neat 6 Marla House For Rent',   bhk:3, bed:3, bath:2, sqft:1350, size:'6 Marla',   price:35000,     status:'ready to move',      furnished:'unfurnished',    date:'2026-10-03', floors:2,  age:5 },

   // ---------- Khanpur ----------
   { city:'Khanpur',        area:'Model Town',              type:'house',    offer:'sale',   title:'Simple 5 Marla House',          bhk:3, bed:3, bath:2, sqft:1125, size:'5 Marla',   price:6800000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-02', floors:2,  age:4 },
   { city:'Khanpur',        area:'Main Bazaar',             type:'shop',     offer:'sale',   title:'Shop In Main Bazaar',           bhk:0, bed:0, bath:1, sqft:300,  size:'300 Sqft',  price:7500000,   status:'ready to move',      furnished:'unfurnished',    date:'2026-10-01', floors:2,  age:10 },
   { city:'Khanpur',        area:'Zafar Colony',            type:'bungalow', offer:'sale',   title:'Spacious Corner Bungalow',      bhk:5, bed:5, bath:5, sqft:4500, size:'1 Kanal',   price:24000000,  status:'ready to move',      furnished:'unfurnished',    date:'2026-09-30', floors:1,  age:7 },
   { city:'Khanpur',        area:'Housing Scheme',          type:'villa',    offer:'sale',   title:'Designer Villa In Housing Scheme', bhk:4, bed:4, bath:4, sqft:1800, size:'8 Marla', price:19500000,  status:'under construction', furnished:'unfurnished',    date:'2026-09-29', floors:2,  age:0 }
];

const AMENITY_LIST = [
   'lifts','security guards','play ground','gardens','water supply','power backup',
   'parking area','gym','shopping mall','hospital','schools','market area'
];


const rng = (prefix, from, to) => Array.from({ length: to - from + 1 }, (_, k) => prefix + (from + k) + '.jpg');

const IMAGE_POOLS = {
   house:         rng('house-img-', 1, 17),          // nayi house pics aaen to 17 ki jagah 21 likhna
   villa:         rng('villa-img-', 1, 6),
   bungalow:      rng('bungalow-img-', 1, 7),
   flat:          ['flat-img-1.jpg', 'flat-img-8.jpg'],   // nayi flat building pics yahan add karna
   flatInterior:  ['flat-img-2.jpg','flat-img-3.jpg','flat-img-4.jpg','flat-img-5.jpg',
                   'flat-img-6.jpg','flat-img-7.jpg','flat-img-9.jpg','flat-img-10.jpg'],
   shop:          ['shop-img-1.jpg','shop-img-3.jpg','shop-img-4.jpg','shop-img-5.jpg','shop-img-6.jpg','shop-img-7.jpg'],
   shopInterior:  ['shop-img-2.jpg'],
   hall:          ['hall-img-1.jpg','hall-img-2.jpg','hall 3.jpg','hall-img-3.webp','hall-img-4.jpg','hall-img-5.jpg','hall-img-6.jpg','hall 7.jpg'],
   kitchen:       ['kitchen 1.jpg','kitchen 2.jpg','kitchen 3.jpg','kitchen 4.jpg','kitchen 5.jpg','kitchen 6.jpg','kitchen 7.jpg',
                   'kitchen-img-1.webp','kitchen-img-2.webp','kitchen-img-3.webp','kitchen-img-4.webp','kitchen-img-5.webp','kitchen-img-6.webp'],
   bathroom:      rng('bathroom-img-', 1, 6)
};

// exteriorIdx = is type ki kitni-wi property hai, n = property ka overall number
function buildGallery(type, exteriorIdx, n){
   const P = IMAGE_POOLS;
   const own = (P[type] && P[type].length) ? P[type] : P.house;
   const gallery = [own[exteriorIdx % own.length]];
   const round = Math.floor(n / P.hall.length);

   if(type === 'shop'){
      gallery.push(P.shopInterior[exteriorIdx % P.shopInterior.length]);
   }else if(type === 'flat'){
      const fi = P.flatInterior;
      gallery.push(
         fi[(exteriorIdx * 2) % fi.length],
         fi[(exteriorIdx * 2 + 1) % fi.length],
         P.bathroom[(n + round * 2 + 2) % P.bathroom.length]
      );
   }else{
      gallery.push(
         P.hall[n % P.hall.length],
         P.kitchen[(n + round) % P.kitchen.length],
         P.bathroom[(n + round * 2 + 2) % P.bathroom.length]
      );
   }
   return gallery;
}

const typeCount = {};
const PROPERTIES = PROPERTIES_BASE.map((p, i) => {
   const isFlat = p.type === 'flat';
   const isShop = p.type === 'shop';
   typeCount[p.type] = (typeCount[p.type] || 0);
   const gallery = buildGallery(p.type, typeCount[p.type]++, i);
   const amen = {
      'lifts': isFlat || isShop || p.floors > 4,
      'security guards': p.type !== 'house' || i % 2 === 0,
      'play ground': isFlat ? i % 3 === 0 : p.sqft >= 2250,
      'gardens': !isShop && !isFlat,
      'water supply': true,
      'power backup': i % 4 !== 3,
      'parking area': true,
      'gym': isFlat && p.price > 4000000 || p.type === 'villa' && p.price > 50000000,
      'shopping mall': i % 3 !== 1,
      'hospital': true,
      'schools': !isShop,
      'market area': true
   };
   return Object.assign({}, p, {
      id: i + 1,
      owner: OWNERS[i % OWNERS.length],
      phone: '03' + ((i % 4) * 1) + (i % 10) + '-' + String(1000000 + i * 7919).slice(0, 7),
      balcony: isFlat ? 1 + (i % 2) : (p.floors > 1 ? 1 : 0),
      deposit: p.offer === 'rent' ? p.price * 2 : 0,
      loan: p.offer === 'rent' ? 'not available' : 'available',
      floor: p.floor || 0,
      gallery: gallery,
      amenities: amen,
      description:
         'This ' + p.type + ' is located in ' + p.area + ', ' + p.city + ', one of the most sought-after neighbourhoods in the city. ' +
         (isShop
            ? 'It sits on a busy commercial road with heavy foot traffic, making it ideal for retail, an office or a service business. '
            : 'It offers ' + p.bhk + ' spacious, well-ventilated bedrooms with plenty of natural light, a modern kitchen and clean bathrooms. ') +
         'Gas, water and electricity are available, and schools, markets, hospitals and public transport are close by. ' +
         'Contact the owner today to arrange a visit.'
   });
});