// ── 1. FEATURED CATEGORY CARDS (index.html hero section) ─────────────────────


const featuredCards = [
  { img: './images/hero-featured-1.png',         hoverImg: '', alt: 'Kids wear',    title: 'Kids Collection',   desc: 'Bright, playful outfits they\'ll love.', href: 'Shop.html?gender=Kids&category=Kids%20T-Shirts' },
  { img: './images/hero-featured-2.png',         hoverImg: '', alt: 'Mens wear',    title: 'Modern Essentials', desc: 'Perfect matching outfits',    href: 'Shop.html?gender=Men&category=Casual%20Shirts' },
  { img: './images/hero-featured-3.png',         hoverImg: '', alt: 'Co-ord Sets',  title: 'Co-ord Sets',       desc: 'Super soft Tracksuits',       href: 'Shop.html?gender=Women&category=Co-ord Sets' },
  { img: './images/hero-featured-4.png',         hoverImg: '', alt: 'Saree',        title: 'Designer Sarees',   desc: 'Crafted to celebrate every occasion.',   href: 'Shop.html?gender=Women&category=Sarees' },
];

const cardContainer = document.getElementById('card-container');
if (cardContainer) {
  cardContainer.innerHTML = featuredCards.map(card => {
    const hoverSrc = card.hoverImg || card.img; // fallback: no second photo → no visible change
    return `
    <div class="category-card">
      <img class="card-img-base" src="${card.img}" alt="${card.alt}">
      <img class="card-img-hover" src="${hoverSrc}" alt="" aria-hidden="true" onerror="this.style.display='none'">
      <div class="overlay">
        <h3>${card.title}</h3>
        <p>${card.desc}</p>
        <a href="${card.href}">Explore Now</a>
      </div>
    </div>
  `;
  }).join('');
}


// ── 2. SHOP COLLECTION CARDS (index.html shop section) ───────────────────────

const shopItems = [
  { img: './images/saree-1.png',                           hoverImg: './images/saree-1.png', alt: 'Sarees',    label: 'Sarees',       href: 'Shop.html?gender=Women&category=Sarees' },
  { img: './images/Mens/Lowers/lower-men-1.png',           hoverImg: './images/Mens/Lowers/1.png', alt: 'Lowers', label: 'Lowers',    href: 'Shop.html?gender=Men&category=Lowers' },
  { img: './images/Mens/Tshirt/tshirt-12.png',             hoverImg: './images/Mens/Tshirt/tshirt-12.png', alt: 'Polos',   label: 'Polo Tshirt',      href: 'Shop.html?gender=Men&category=T-Shirts' },
  { img: './images/Mens/Jeans/1.png',                      hoverImg: './images/Mens/Jeans/jeans-1.png', alt: 'Jeans',      label: 'Jeans',         href: 'Shop.html?gender=Men&category=Jeans' }, 
  { img: './images/Mens/Kurta-pajama/kurta-pajama-1.png',  hoverImg: './images/Mens/Kurta-pajama/1.png', alt: 'Kurta',      label: 'Kurta-Pajama',  href: 'Shop.html?gender=Men&category=Kurta-Pajama' },
  { img: './images/Suits/suryajyoti/suryajyoti-3.png',     hoverImg: './images/Suits/suryajyoti/suryajyoti-3.png', alt: 'Suits',    label: 'CottonSuits',       href: 'Shop.html?gender=Women&category=Kurta Sets and Salwar Suits' },
  { img: './images/Mens/Casual-shirts/casual-shirt-1.png', hoverImg: './images/Mens/Casual-shirts/1.png', alt: 'Shirts',     label: 'Casual Shirts', href: 'Shop.html?gender=Men&category=Casual Shirts' },
];

const shopContainer = document.getElementById('shop-container');
if (shopContainer) {
  shopContainer.innerHTML = shopItems.map(item => {
    const hoverSrc = item.hoverImg || item.img; // fallback: no second photo → no visible change
    return `
    <a class="shop-cards" href="${item.href}">
      <img class="card-img-base" src="${item.img}" alt="${item.alt}">
      <img class="card-img-hover" src="${hoverSrc}" alt="" aria-hidden="true" onerror="this.style.display='none'">
      <div class="underlay">
        <span>${item.label}</span>
      </div>
    </a>
  `;
  }).join('');
}


// ── 5. PRODUCT CATALOGUE ─────────────────────────────────────────────────────

const products = [

  // ── T-Shirts ──────────────────────────────────────────────────────────────
  {
    category: 'T-Shirts', name: 'White Ribbed Zip Polo T-Shirt', img: './images/Mens/Tshirt/tshirt-men.png',
    colour: ['White'],  size: ['S','M','L','XL'],
    fit: ['Regular Fit'],         sleeve: ['Short Sleeve'],
    material: ['Cotton'],       quality: ['Basic'],      neckline: ['Polo'],
  },
  {
    category: 'T-Shirts', name: 'Classic Beige Polo T-Shirt', img: './images/Mens/Tshirt/tshirt-men-1.png',
    colour: ['Beige'], size: ['XS','S','M','L','XL','XXL'],
    fit: ['Regular Fit'],             sleeve: ['Short Sleeve'],
    material: ['Cotton'],             quality: ['Premium'],  neckline: ['Polo'],
  },
  {
    category: 'T-Shirts', name: 'Plain White Graphic T-Shirt', img: './images/Mens/Tshirt/tshirt-men-2.png',
    colour: ['White'],  size: ['S','M','L'],
    fit: ['Loose Fit'],         sleeve: ['Short Sleeve'],
    material: ['Cotton'],       quality: ['Basic'],      neckline: ['Crew Neck'],
  },
  {
    category: 'T-Shirts', name: 'Polo Collar Cotton T-Shirt', img: './images/Mens/Tshirt/tshirt-men-3.png',
    colour: ['Black'], size: ['S','M','L','XL','XXL'],
    fit: ['Regular Fit'],             sleeve: ['Short Sleeve'],
    material: ['Cotton'],             quality: ['Premium'],  neckline: ['Polo'],
  },
  {
    category: 'T-Shirts', name: 'Pink Tie-Dye Graphic T-Shirt', img: './images/Mens/Tshirt/tshirt-men-4.png',
    colour: ['Pink'],  size: ['XS','S','M','L','XL'],
    fit: ['Regular Fit'],            sleeve: ['Short Sleeve'],
    material: ['Cotton'],            quality: ['Premium'],      neckline: ['Crew Neck'],
  },
  {
    category: 'T-Shirts', name: 'Peach Cloud Wash T-Shirt', img: './images/Mens/Tshirt/tshirt-men-5.png',
    colour: ['Peach'], size: ['XS','S','M','L','XL','XXL','3XL'],
    fit: ['Regular Fit'],                                     sleeve: ['Short Sleeve'],
    material: ['Cotton'],                                     quality: ['Premium'],       neckline: ['Crew Neck'],
  },
  {
    category: 'T-Shirts', name: 'Blue Acid Wash Graphic T-Shirt', img: './images/Mens/Tshirt/tshirt-men-6.png',
    colour: ['Blue'],  size: ['S','M','L','XL'],
    fit: ['Loose Fit'],         sleeve: ['Short Sleeve'],
    material: ['Cotton'],       quality: ['Basic'],      neckline: ['Crew Neck'],
  },
  {
    category: 'T-Shirts', name: 'Acid Wash Graphic T-Shirt', img: './images/Mens/Tshirt/tshirt-men-7.png',
    colour: ['White'], size: ['S','M','L','XL','XXL'],
    fit: ['Regular Fit'],                sleeve: ['Short Sleeve'],
    material: ['Cotton'],             quality: ['Premium'],  neckline: ['Crew Neck'],
  },
  {
    category: 'T-Shirts', name: 'Vertical Striped Polo T-Shirt', imgs: {'Pink': './images/Mens/Tshirt/tshirt-men-8.png',
    'Taupe': './images/Mens/Tshirt/tshirt-men-9.png', 'Olive': './images/Mens/Tshirt/tshirt-men-10.png', 'Beige': './images/Mens/Tshirt/tshirt-men-11.png'},
    colour: ['Pink','Taupe','Olive','Beige'], size: ['S','M','L','XL'],
    fit: ['Regular Fit'],             sleeve: ['Short Sleeve'],
    material: ['Cotton'],             quality: ['Premium'],  neckline: ['Polo'],
  },
  {
    category: 'T-Shirts', name: 'Classic Solid Polo T-Shirt', imgs: {'Light Green': './images/Mens/Tshirt/tshirt-12.png', 
    'Pink': './images/Mens/Tshirt/tshirt-13.png', 'Blue': './images/Mens/Tshirt/tshirt-14.png'},
    colour: ['Light Green','Pink','Blue'], size: ['S','M','L','XL','XXL'],
    fit: ['Regular Fit'],             sleeve: ['Short Sleeve'],
    material: ['Jersey'],             quality: ['Basic'],    neckline: ['Polo'],
  },


  // ── Casual Shirts ──────────────────────────────────────────────────────────
  {
  category: 'Casual Shirts', name: 'Classic Oxford Cotton Casual Shirt',
  imgs: {'Grey': './images/Mens/Casual-shirts/casual-shirt-1.png', 'Beige': './images/Mens/Casual-shirts/casual-shirt-2.png',
    'Light Purple': './images/Mens/Casual-shirts/casual-shirt-3.png'
  },
  hoverImg: './images/Mens/Casual-shirts/1.png',
  colour: ['Grey','Beige','Light Purple'], size: ['S','M','L','XL','XXL'],
  fit: ['Regular Fit'],                 sleeve: ['Long Sleeve'],
  material: ['Cotton'],          quality: ['Premium'],   neckline: ['Button-Down Collar'],
},
{
  category: 'Casual Shirts', name: 'Textured Linen Resort Shirt',
  imgs: {'Light Purple': './images/Mens/Casual-shirts/casual-shirt-4.png','Navy': './images/Mens/Casual-shirts/casual-shirt-5.png'
  },
  hoverImg: './images/Mens/Casual-shirts/2.png', 
  colour: ['Light Purple','Navy'], size: ['S','M','L','XL'],
  fit: ['Relaxed Fit'],  sleeve: ['Short Sleeve'], material: ['Linen'],
  quality: ['Premium'], neckline: ['Camp Collar'],
},
{
  category: 'Casual Shirts', name: 'Premium Linen Cuban Collar Shirt',
  imgs: { 'Navy': './images/Mens/Casual-shirts/casual-shirt-9.png', 'Beige': './images/Mens/Casual-shirts/casual-shirt-10.png',
  'Taupe': './images/Mens/Casual-shirts/casual-shirt-11.png' },
  hoverImg: './images/Mens/Casual-shirts/3.png',
  colour: ['Navy','Beige','Taupe'],size: ['S','M','L','XL'],
  fit: ['Relaxed Fit'], sleeve: ['Short Sleeve'], material: ['Linen'],
  quality: ['Premium'],neckline: ['Cuban Collar'],
},
{
  category: 'Casual Shirts', name: 'Pastel Linen Summer Shirt',
  imgs: {
    'Light Blue': './images/Mens/Casual-shirts/casual-shirt-12.png',
    'Beige': './images/Mens/Casual-shirts/casual-shirt-13.png'
  },
  hoverImg: './images/Mens/Casual-shirts/4.png',
  colour: ['Light Blue','Beige'], size: ['S','M','L','XL'],
  fit: ['Relaxed Fit'], sleeve: ['Short Sleeve'], material: ['Linen'],
  quality: ['Premium'], neckline: ['Camp Collar'],
},
{
  category: 'Casual Shirts', name: 'Soft Tone Linen Casual Shirt',
  imgs: { 'Purple': './images/Mens/Casual-shirts/casual-shirt-14.png', 'Taupe': './images/Mens/Casual-shirts/casual-shirt-15.png'
  },
  hoverImg: './images/Mens/Casual-shirts/5.png',
  colour: ['Purple','Taupe'],  size: ['S','M','L','XL'],
  fit: ['Relaxed Fit'], sleeve: ['Short Sleeve'], material: ['Linen'],
  quality: ['Premium'], neckline: ['Cuban Collar'],
},
{
  category: 'Casual Shirts', name: 'Classic White Linen Resort Shirt',
  img: './images/Mens/Casual-shirts/casual-shirt-16.png',
  colour: ['White'],  size: ['S','M','L','XL'],
  fit: ['Relaxed Fit'], sleeve: ['Short Sleeve'], material: ['Linen'],
  quality: ['Premium'], neckline: ['Cuban Collar'],
},

  // ── Formal Shirts ──────────────────────────────────────────────────────────
  {
    category: 'Formal Shirts', name: 'Pastel Solid Formal Shirt', imgs: {'Light Green': './images/Mens/Formal-shirts/formal-shirt-1.png',
    'Cream': './images/Mens/Formal-shirts/formal-shirt-2.png','Light Purple': './images/Mens/Formal-shirts/formal-shirt-3.png',
    'Baby Pink': './images/Mens/Formal-shirts/formal-shirt-4.png'},
    colour: ['Light Green','Cream', 'Light Purple', 'Baby Pink'],         size: ['S','M','L','XL','XXL'],
    fit: ['Slim Fit'],         sleeve: ['Long Sleeve'],
    material: ['Cotton'],      quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Formal Shirts', name: 'Premium Dark Tone Formal Shirt', imgs: {'Dark Green': './images/Mens/Formal-shirts/formal-shirt-5.png',
    'Dark Blue': './images/Mens/Formal-shirts/formal-shirt-6.png','Purple': './images/Mens/Formal-shirts/formal-shirt-7.png',
    'Black': './images/Mens/Formal-shirts/formal-shirt-8.png'},
    colour: ['Dark Green','Dark Blue','Purple','Black'], size: ['S','M','L','XL'],
    fit: ['Slim Fit'],                sleeve: ['Long Sleeve'],
    material: ['Cotton'],             quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Formal Shirts', name: 'Classic Office Wear Formal Shirt', imgs: {'Pink': './images/Mens/Formal-shirts/formal-shirt-9.png',
    'Blue': './images/Mens/Formal-shirts/formal-shirt-10.png','Yellow': './images/Mens/Formal-shirts/formal-shirt-11.png',
    'Light Blue': './images/Mens/Formal-shirts/formal-shirt-12.png','Brown': './images/Mens/Formal-shirts/formal-shirt-13.png'},
    colour: ['Pink','Blue','Yellow','Light Blue','Brown'], size: ['S','M','L','XL'],
    fit: ['Slim Fit'],                sleeve: ['Long Sleeve'],
    material: ['Cotton'],             quality: ['Premium'],  neckline: [],
  },

  // ── Sweatshirts ────────────────────────────────────────────────────────────
    {
    category: 'Sweatshirts', name: 'Brown Premium Crew Neck Sweatshirt', img: './images/Mens/Sweatshirts/sweatshirt-1.png',
    hoverImg: './images/Mens/Sweatshirts/1.png',
    colour: ['Brown'], size: ['S','M','L','XL','XXL'],
    fit: ['Regular Fit'],                       sleeve: ['Long Sleeve'],
    material: ['Cotton'],                       quality: ['Premium'],  neckline: ['Crew Neck'],
  },
  {
    category: 'Sweatshirts', name: 'Olive Graphic Print Sweatshirt', img: './images/Mens/Sweatshirts/sweatshirt-2.png',
    hoverImg: './images/Mens/Sweatshirts/2.png',
    colour: ['Olive'],  size: ['S','M','L','XL'],
    fit: ['Loose Fit'],         sleeve: ['Long Sleeve'],
    material: ['Cotton'],       quality: ['Basic'],    neckline: ['Crew Neck'],
  },

  // ── Sweaters ───────────────────────────────────────────────────────────────
  
  // ── Sports T-shirts ────────────────────────────────────────────────────────
  {
    category: 'Sports T-shirts', name: 'NIKE Dry Fit Sports Tee', imgs: {'Black': './images/Mens/Sports-tshirt/sports-tshirt-men-1.png',
    'Navy': './images/Mens/Sports-tshirt/sports-tshirt-men-2.png', 'White': './images/Mens/Sports-tshirt/sports-tshirt-men-3.png'},
    colour: ['Black','Navy','White'], size: ['S','M','L','XL','XXL'],
    fit: ['Slim Fit'],                      sleeve: ['Short Sleeve'],
    material: ['Polyester'],                quality: ['Basic'],    neckline: ['Crew Neck'],
  },
  {
    category: 'Sports T-shirts', name: 'Compression T-Shirt', imgs: {'Navy': './images/Mens/Sports-tshirt/sports-tshirt-men-4.png', 
      'Grey': './images/Mens/Sports-tshirt/sports-tshirt-men-5.png', 'Black': './images/Mens/Sports-tshirt/sports-tshirt-men-6.png'},
    colour: ['Navy','Grey','Black'],   size: ['S','M','L','XL'],
    fit: ['Slim Fit'],          sleeve: ['Short Sleeve'],
    material: ['Polyester'],    quality: ['Premium'],  neckline: ['Crew Neck'],
  },
  {
    category: 'Sports T-shirts', name: 'Sleeveless T-Shirt', imgs: {'Orange': './images/Mens/Sports-tshirt/sports-tshirt-men-7.png', 
      'Light Green': './images/Mens/Sports-tshirt/sports-tshirt-men-8.png', 'White': './images/Mens/Sports-tshirt/sports-tshirt-men-9.png'},
    colour: ['Orange','Light Green','White'],   size: ['S','M','L','XL'],
    fit: ['Slim Fit'],          sleeve: ['Short Sleeve'],
    material: ['Polyester'],    quality: ['Premium'],  neckline: ['Crew Neck'],
  },

  // ── Jackets ────────────────────────────────────────────────────────────────
  {
    category: 'Jackets', name: 'Bomber Jacket', img: './images/Mens/Jackets/jacket-1.png',
    colour: ['Brown'], size: ['S','M','L','XL','XXL'],
    fit: ['Regular Fit'],             sleeve: ['Long Sleeve'],
    material: ['Polyester'],          quality: ['Premium'],  neckline: [],
  },

  // ── Rain Coats ─────────────────────────────────────────────────────────────
  {
    category: 'Rain Coats', name: 'Waterproof Rain Coat', img: './images/raincoat.png',
    colour: ['Black','Navy'],   size: ['S','M','L','XL'],
    fit: ['Regular Fit'],       sleeve: ['Long Sleeve'],
    material: ['Polyester'],    quality: ['Premium'],  neckline: [],
  },

  // ── Jeans ──────────────────────────────────────────────────────────────────
  {
    category: 'Jeans', name: 'Slim Fit Jeans', imgs:{ 'Light Blue': './images/Mens/Jeans/1.png', 
    'Dark Blue': './images/Mens/Jeans/2.png','Grey': './images/Mens/Jeans/3.png', 
    'Navy': './images/Mens/Jeans/4.png','Black': './images/Mens/Jeans/5.png', 
    'Blue': './images/Mens/Jeans/6.png' }, hoverImg: './images/Mens/Jeans/jeans-1.png', 
    colour: ['Light Blue','Dark Blue','Grey','Navy','Black','Blue'],   size: ['S','M','L','XL','XXL'],
    fit: ['Slim Fit'],          sleeve: [],
    material: ['Cotton'],       quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Jeans', name: 'Relaxed Fit Jeans', imgs: {'Blue': './images/Mens/Jeans/7.png', 
    'Light Blue': './images/Mens/Jeans/9.png', 'Navy': './images/Mens/Jeans/10.png',
    'Black': './images/Mens/Jeans/11.png'},
    hoverImg: './images/Mens/Jeans/jeans-7.png',
    colour: ['Blue','Beige','Light Blue','Navy','Black'],   size: ['M','L','XL','XXL','3XL'],
    fit: ['Relaxed Fit'],       sleeve: [],
    material: ['Cotton'],       quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Jeans', name: 'Boot Cut Jeans', imgs: {'': './images/Mens/Jeans/12.png', 
    'Navy': './images/Mens/Jeans/13.png', 'Light Blue': './images/Mens/Jeans/14.png'},
    hoverImg: './images/Mens/Jeans/jeans-12.png',
    colour: ['Black','Navy','Light Blue'],   size: ['S','M','L','XL'],
    fit: ['Boot Cut Fit'],       sleeve: [],
    material: ['Cotton'],       quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Jeans', name: 'Loose Jeans', imgs: {'Navy': './images/Mens/Jeans/15.png', 
    'Grey': './images/Mens/Jeans/16.png','Light Blue': './images/Mens/Jeans/17.png',
    'Black': './images/Mens/Jeans/18.png'},
    hoverImg: './images/Mens/Jeans/jeans-15.png',
    colour: ['Navy','Grey','Light Blue','Black'],   size: ['S','M','L','XL'],
    fit: ['Loose Fit'],       sleeve: [],
    material: ['Cotton'],       quality: ['Premium'],  neckline: [],
  },

  // ── Trousers ───────────────────────────────────────────────────────────────
  {
    category: 'Trousers', name: 'Formal Slim Trousers', imgs: {'Black': './images/Mens/Trousers/trouser-1.png', 
      'Navy': './images/Mens/Trousers/trouser-2.png', 'Taupe': './images/Mens/Trousers/trouser-3.png' },
    hoverImg: './images/Mens/Trousers/trouser-1.png',
    colour: ['Black','Navy','Taupe'], size: ['S','M','L','XL'],
    fit: ['Slim Fit'],                sleeve: [],
    material: ['Polyester'],          quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Trousers', name: 'Chino Trousers', imgs: {'Mustard': './images/Mens/Trousers/trouser-12.png', 
      'Brown': './images/Mens/Trousers/trouser-4.png', 'Olive': './images/Mens/Trousers/trouser-5.png' },
    hoverImg: './images/Mens/Trousers/trouser-12.png',
    colour: ['Mustard','Brown','Olive'], size: ['S','M','L','XL','XXL'],
    fit: ['Regular Fit'],             sleeve: [],
    material: ['Cotton'],             quality: ['Premium'],  neckline: [],
  },

  // ── Shorts ─────────────────────────────────────────────────────────────────
  {
    category: 'Shorts', name: 'Navy Trim Sports Shorts', img: './images/Mens/Shorts/shorts-men-1.png',
    hoverImg: './images/Mens/Shorts/shorts-men-1.png',
    colour: ['Dark Blue','Navy'], size: ['S','M','L','XL'],
    fit: ['Regular Fit'],             sleeve: [],
    material: ['Polyester'],             quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Shorts', name: 'Casual Cotton Shorts', img: './images/Mens/Shorts/shorts-men-2.png',
    hoverImg: './images/Mens/Shorts/shorts-men-2.png',
    colour: ['Dark Blue','Navy'], size: ['S','M','L','XL'],
    fit: ['Regular Fit'],             sleeve: [],
    material: ['Cotton'],             quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Shorts', name: 'Cargo Shorts', imgs: {'Mustard': './images/Mens/Shorts/shorts-men-4.png', 
      'Navy': './images/Mens/Shorts/shorts-men-3.png'},
    hoverImg: './images/Mens/Shorts/shorts-men-4.png',
    colour: ['Mustard','Navy'], size: ['S','M','L','XL','XXL'],
    fit: ['Loose Fit'],               sleeve: [],
    material: ['Cotton'],             quality: ['Basic'],    neckline: [],
  },

  // ── Lowers ─────────────────────────────────────────────────────────────────
  {
    category: 'Lowers', name: 'Pyjama Lowers', imgs:{ 'White': './images/Mens/Lowers/lower-men-1.png', 
      'Grey': './images/Mens/Lowers/lower-men-2.png', 'Black': './images/Mens/Lowers/lower-men-3.png' },
    colour: ['Navy','Black','White'], size: ['S','M','L','XL','XXL'],
    fit: ['Loose Fit'],               sleeve: [],
    material: ['Cotton'],             quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Lowers', name: 'Lounge Pants', imgs: {'Olive': './images/Mens/Lowers/lower-men-4.png', 
      'Mustard': './images/Mens/Lowers/lower-men-5.png'},
    colour: ['Olive','Mustard'],  size: ['S','M','L','XL','XXL'],
    fit: ['Relaxed Fit'],             sleeve: [],
    material: ['Cotton'],             quality: ['Basic'],    neckline: [],
  },
    {
    category: 'Lowers', name: 'Cargo Pants', imgs: {'Grey': './images/Mens/Lowers/lower-men-6.png', 
      'Olive': './images/Mens/Lowers/lower-men-7.png'},
    colour: ['Black','Grey','Navy'],  size: ['S','M','L','XL','XXL'],
    fit: ['Relaxed Fit'],             sleeve: [],
    material: ['Cotton'],             quality: ['Basic'],    neckline: [],
  },

  // ── Track pants & Joggers ──────────────────────────────────────────────────
  {
    category: 'Track pants & Joggers', name: 'Slim Fit Joggers', imgs: {'Mustard': './images/Mens/Track-pant/trackpant-1.png', 
      'Navy': './images/Mens/Track-pant/trackpant-2.png'},
    colour: ['Mustard','Navy'],   size: ['S','M','L','XL','XXL'],
    fit: ['Slim Fit'],                  sleeve: [],
    material: ['Cotton'],               quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Track pants & Joggers', name: 'Track Pants', imgs: {'Grey': './images/Mens/Track-pant/trackpant-3.png', 
      'White': './images/Mens/Track-pant/trackpant-4.png'},
    colour: ['Grey','White'],     size: ['M','L','XL','XXL'],
    fit: ['Regular Fit'],               sleeve: [],
    material: ['Polyester'],            quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Track pants & Joggers', name: 'Terry Joggers', img:'./images/Mens/Track-pant/trackpant-5.png',
    colour: ['Black'],          size: ['S','M','L','XL'],
    fit: ['Relaxed Fit'],               sleeve: [],
    material: ['Cotton'],               quality: ['Premium'],  neckline: [],
  },

  // ── Kurta-Pajama ───────────────────────────────────────────────────────────
  {
    category: 'Kurta-Pajama', name: 'Cotton Kurta Set', img: './images/Mens/Kurta-pajama/kurta-pajama-1.png',
    colour: ['Blue'],  size: ['S','M','L','XL','XXL'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Kurta-Pajama', name: 'Printed Kurta Pajama', imgs: {'Brown':'./images/Mens/Kurta-pajama/kurta-pajama-2.png',
       'Mustard':'./images/Kurta-pajama/kurta-pajama-3.png'},
    colour: ['Brown','Mustard'], size: ['S','M','L','XL'],
    fit: ['Loose Fit'],                sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Kurta-Pajama', name: 'Printed Kurta Pajama', img: './images/Mens/Kurta-pajama/kurta-pajama-4.png',
    colour: ['Baby Pink'], size: ['S','M','L','XL'],
    fit: ['Loose Fit'],                sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Kurta-Pajama', name: 'Printed Kurta Pajama', img: './images/Mens/Kurta-pajama/kurta-pajama-5.png',
    colour: ['Yellow'], size: ['S','M','L','XL'],
    fit: ['Loose Fit'],                sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Kurta-Pajama', name: 'Printed Kurta Pajama', img: './images/Mens/Kurta-pajama/kurta-pajama-6.png',
    colour: ['Pink'], size: ['S','M','L','XL'],
    fit: ['Loose Fit'],                sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Kurta-Pajama', name: 'Printed Kurta Pajama', img: './images/Mens/Kurta-pajama/kurta-pajama-7.png',
    colour: ['Blue'], size: ['S','M','L','XL'],
    fit: ['Loose Fit'],                sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Kurta-Pajama', name: 'Printed Kurta Pajama', img: './images/Mens/Kurta-pajama/kurta-pajama-8.png',
    colour: ['Navy'], size: ['S','M','L','XL'],
    fit: ['Loose Fit'],                sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Kurta-Pajama', name: 'Printed Kurta Pajama', img: './images/Mens/Kurta-pajama/kurta-pajama-9.png',
    colour: ['Blue'], size: ['S','M','L','XL'],
    fit: ['Loose Fit'],                sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Kurta-Pajama', name: 'Printed Kurta Pajama', img: './images/Mens/Kurta-pajama/kurta-pajama-10.png',
    colour: ['Mustard'], size: ['S','M','L','XL'],
    fit: ['Loose Fit'],                sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],    neckline: [],
  },

  // ── Dhoti ──────────────────────────────────────────────────────────────────
  {
    category: 'Dhoti', name: 'Traditional Cotton Dhoti', img: './images/Mens/Dhoti/dhoti.png',
    colour: ['White','Beige'],  size: ['M','L','XL'],
    fit: [],                    sleeve: [],
    material: ['Cotton'],       quality: ['Premium'],  neckline: [],
  },

  // ── Caps ───────────────────────────────────────────────────────────────────

  // ── Co-ord Sets ────────────────────────────────────────────────────────────
  {
    category: 'Co-ord Sets', name: 'Sunset Tropical Printed Co-ord Set', img: './images/Co-ord-set/co-ord-set.jpg',
    colour: ['Navy','Black'],   size: ['S','M','L','XL'],
    fit: ['Regular Fit'],       sleeve: ['Short Sleeve'],
    material: ['Cotton'],       quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Co-ord Sets', name: 'Ruby Floral Printed Co-ord Set', img: './images/Co-ord-set/co-ord-set-1.jpg',
    colour: ['Black','White'],  size: ['S','M','L','XL','XXL'],
    fit: ['Slim Fit'],          sleeve: ['Short Sleeve'],
    material: ['Polyester'],    quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Co-ord Sets', name: 'Mint Textured Lounge Co-ord Set', img: './images/Co-ord-set/co-ord-set-2.jpg',
    colour: ['Mustard','Red'],  size: ['S','M','L','XL'],
    fit: ['Loose Fit'],         sleeve: ['Short Sleeve'],
    material: ['Viscose'],      quality: ['Basic'],    neckline: [],
  },
  {
    category: 'Co-ord Sets', name: 'Lotus Bloom White Co-ord Set', img: './images/Co-ord-set/co-ord-set-3.png',
    colour: ['White'],  size: ['S','M','L','XL'],
    fit: ['Loose Fit'],         sleeve: ['Short Sleeve'],
    material: ['Viscose'],      quality: ['Basic'],    neckline: [],
  },


  // ── Sarees ────────────────────────────────────────────────────────────
  {
    category: 'Sarees', name: 'Rangoli Partywear Saree', imgs: {'Purple':'./images/Sarees/Rangoli/rangoli-saree-1.png', 
      'Blue':'./images/Sarees/Rangoli/rangoli-saree-2.png','Grey': './images/Sarees/Rangoli/rangoli-saree-3.png'},
    colour: ['Purple','Blue','Grey'], size: ['-Free Size'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],  neckline: [],
  },

  {
    category: 'Sarees', name: 'Anvika Partywear Saree', imgs: {'Purple':'./images/Sarees/Anvika/anvika-saree.png', 
      'Light Purple':'./images/Sarees/Anvika/anvika-saree-1.png','Green': './images/Sarees/Anvika/anvika-saree-2.png',
      'Pink': './images/Sarees/Anvika/anvika-saree-3.png','Red': './images/Sarees/Anvika/anvika-saree-4.png',
      'Blue': './images/Sarees/Anvika/anvika-saree-5.png'},
    colour: ['Purple','Light Purple','Green','Pink','Red','Blue'], size: ['-Free Size'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Basic'],  neckline: [],
  },

  {
    category: 'Sarees', name: 'Stavan Premium Saree', imgs: {'Yellow':'./images/Sarees/Stavan/stavan-1.jpeg', 
      'Indigo Blue':'./images/Sarees/Stavan/stavan-2.jpeg','Beige': './images/Sarees/Stavan/stavan-3.jpeg',
      'Green': './images/Sarees/Stavan/stavan-4.jpeg','Grey': './images/Sarees/Stavan/stavan-5.jpeg',
      'Pink': './images/Sarees/Stavan/stavan-6.jpeg','Red': './images/Sarees/Stavan/stavan-7.jpeg',
      'Cyan': './images/Sarees/Stavan/stavan-8.jpeg'},
    hoverImg: './images/Sarees/Stavan/1.jpeg',
    colour: ['Yellow','Indigo Blue','Beige','Green','Grey','Pink','Red','Cyan'], size: ['-Free Size'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },

  // ── Kurtis and Tops ────────────────────────────────────────────────────────────
  
  {
    category: 'Kurtis and Tops', name: 'Suryajyoti Tops', imgs: {'Indigo Blue':'./images/Kurtis-tops/top-1.png', 
    'Black':'./images/Kurtis-tops/top-3.png','Grey': './images/Kurtis-tops/top-9.png',
    'Purple': './images/Kurtis-tops/top-10.png','Red': './images/Kurtis-tops/top-11.png'},
    hoverImg: './images/Kurtis-tops/1.png',
    colour: ['Indigo Blue','Black','Grey', 'Purple', 'Red'], size: ['-Free Size'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },

  {
    category: 'Kurtis and Tops', name: 'Suryajyoti Tops', imgs: {'Marron':'./images/Kurtis-tops/top-2.png', 
      'Black':'./images/Kurtis-tops/top-4.png','Mustard': './images/Kurtis-tops/top-5.png',
      'Red': './images/Kurtis-tops/top-6.png','Blue': './images/Kurtis-tops/top-8.png'},
      hoverImg: './images/Kurtis-tops/2.png',
    colour: ['Marron','Black','Mustard','Red','Blue'], size: ['-Free Size'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  }, 
  
  // ── Kurta Sets and Salwar Suits ────────────────────────────────────────────────────────────
  // Kala Poshak Kurta Set
  {
    category: 'Kurta Sets and Salwar Suits', name: 'Kala Poshak Cotton Kurta Set', imgs: {'Pink':'./images/Suits/kala-poshak/Kala-poshak-suit.jpeg', 
      'Red':'./images/Suits/kala-poshak/Kala-poshak-suit1.jpeg','Green': './images/Suits/kala-poshak/Kala-poshak-suit4.jpeg',
      'Purple':'./images/Suits/kala-poshak/Kala-poshak-suit5.jpeg','Blue':'./images/Suits/kala-poshak/Kala-poshak-suit6.jpeg'},
    colour: ['Pink','Red','Green','Purple','Blue'],  size: ['L','XL','XXL','3XL'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },

  // Suryajyoti Kurta Set
  {
    category: 'Kurta Sets and Salwar Suits', name: 'Suryajyoti Cotton Kurta Set', imgs: {'Red':'./images/Suits/suryajyoti/suryajyoti-1.png', 
      'Black':'./images/Suits/suryajyoti/suryajyoti-2.png','Blue': './images/Suits/suryajyoti/suryajyoti-3.png',
      'Taupe':'./images/Suits/suryajyoti/suryajyoti-4.png'},
    colour: ['Red','Black','Blue','Taupe'],  size: ['L','XL','XXL','3XL'],
    fit: [],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },

  // Batik Queen Kurta Set
  {
    category: 'Kurta Sets and Salwar Suits', name: 'Batik Queen Vol 2 Deeptex Prints Readymade Cotton Pant', imgs: {'Purple':'./images/Suits/batik-queen/batik-suit.jpeg', 
      'Red':'./images/Suits/batik-queen/batik-suit-2.jpeg','Green': './images/Suits/batik-queen/batik-suit-5.jpeg',
      'Peach':'./images/Suits/batik-queen/batik-suit-6.jpeg'},
    colour: ['Purple','Red','Green','Peach'],  size: ['L','XL','XXL','3XL'],
    fit: [],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },
  {
    category: 'Kurta Sets and Salwar Suits', name: 'Batik Queen Vol 2 Deeptex Prints Readymade Cotton Pant', 
    imgs: {'Green':'./images/Suits/batik-queen/batik-suit-3.jpeg', 'Black':'./images/Suits/batik-queen/batik-suit-4.jpeg',
      'Blue': './images/Suits/batik-queen/batik-suit-7.jpeg','Navy':'./images/Suits/batik-queen/batik-suit-8.jpeg'},
    colour: ['Green','Black','Blue','Navy'],  size: ['L','XL','XXL','3XL'],
    fit: [],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },

  // Kutch-Express Kurta Set
  {
    category: 'Kurta Sets and Salwar Suits', name: 'Kutch-Express Cotton Kurta Set', imgs: {'Black':'./images/Suits/kutch-express/kutch-express-1.png', 
      'Blue':'./images/Suits/kutch-express/kutch-express-2.png','Purple': './images/Suits/kutch-express/kutch-express-3.png',
      'Cream':'./images/Suits/kutch-express/kutch-express-4.png','Red':'./images/Suits/kutch-express/kutch-express-5.png',
      'Green':'./images/Suits/kutch-express/kutch-express-6.png','Navy':'./images/Suits/kutch-express/kutch-express-7.png',
      'Pink':'./images/Suits/kutch-express/kutch-express-8.png'},
    colour: ['Black','Blue','Purple','Cream','Red', 'Green', 'Navy', 'Pink'],  size: ['L','XL','XXL','3XL'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },

  // Radhika-Poshak Kurta Set
  {
    category: 'Kurta Sets and Salwar Suits', name: 'Radhika-Poshak Cotton Kurta Set', imgs: {'Red':'./images/Suits/radhika-poshak/radhika-poshak-1.png', 
      'Black':'./images/Suits/radhika-poshak/radhika-poshak-2.png','Purple': './images/Suits/radhika-poshak/radhika-poshak-3.png',
      'Mustard':'./images/Suits/radhika-poshak/radhika-poshak-4.png','Blue':'./images/Suits/radhika-poshak/radhika-poshak-5.png',
      'Green':'./images/Suits/radhika-poshak/radhika-poshak-6.png','Navy':'./images/Suits/radhika-poshak/radhika-poshak-7.png',
      'Pink':'./images/Suits/radhika-poshak/radhika-poshak-8.png'},
    colour: ['Red','Black','Purple','Mustard','Blue', 'Green', 'Navy', 'Pink'],  size: ['L','XL','XXL','3XL'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },

  // ── Leggings ─────────────────────────────────────────────────────────────
    {
    category: 'Leggings', name: 'Comfort Lady Leggings', imgs: {'White':'./images/Leggings/comfort-lady.png', 
    'Black':'./images/Leggings/comfort-lady-1.png','Red': './images/Leggings/comfort-lady-2.png',
    'Yellow': './images/Leggings/comfort-lady-3.png'},
    colour: ['White','Black','Red','Yellow'], size: ['-Free Size'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },

  {
    category: 'Leggings', name: 'Lyra Churidaar Leggings', imgs: {'Red':'./images/Leggings/lyra-churidaar.png', 
    'Black':'./images/Leggings/lyra-churidaar-1.png','White': './images/Leggings/lyra-churidaar-2.png'},
    colour: ['Red','Black','White'], size: ['-Free Size'],
    fit: ['Regular Fit'],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },



 // ── Kids Collection ────────────────────────────────────────────────────────────
  {
    category: 'Kids T-Shirts', name: 'Printed Cotton Casual tshirts with Denim Cargo shorts', 
    imgs: {'Peach and Light Blue':'./images/gokidz-tshirt.jpeg', 'Red and Brown':'./images/gokidz-tshirt-2.jpeg',
      'Blue': './images/gokidz-tshirt-3.jpeg', 'Navy':'./images/gokidz-tshirt-4.jpeg',
      'Navy':'./images/gokidz-tshirt-5.jpeg','Navy':'./images/gokidz-tshirt-6.jpeg'},
    colour: ['Peach and Light Blue','Red and Brown','Blue','Navy'],  size: ['S','M','L','XL'],
    fit: [],              sleeve: [],
    material: ['Cotton'],              quality: ['Premium'],  neckline: [],
  },
];