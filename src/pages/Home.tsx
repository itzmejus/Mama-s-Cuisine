import { Link } from 'react-router-dom';
import { ShoppingBag, Calendar, Clock, Star, Phone, MapPin, ChevronRight } from 'lucide-react';

const highlights = [
  {
    emoji: '🍛',
    name: 'Biriyani Special',
    desc: 'Dum cooked with aged basmati',
    price: 'from 13 AED',
    tag: 'BESTSELLER',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop' // Biriyani image
  },
  {
    emoji: '🔥',
    name: 'Charcoal Grill',
    desc: 'Live charcoal-grilled meats',
    price: 'from 21 AED',
    tag: 'SIGNATURE',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop' // Grilled meat image
  },
  {
    emoji: '🦐',
    name: 'Seafood Special',
    desc: 'Fresh catch, Kerala style',
    price: 'from 16 AED',
    tag: 'FRESH DAILY',
    image: 'https://media-cdn.grubhub.com/image/upload/d_search:browse-images:default.jpg/w_1200,q_auto,fl_lossy,dpr_auto,c_fill,f_auto,h_800,g_auto/tslpkj4pip9n0bwaxxek' // Seafood image
  },
  {
    emoji: '🥐',
    name: 'Broasted Chicken',
    desc: 'Crispy & juicy, family buckets',
    price: 'from 13 AED',
    tag: 'FAMILY FAV',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop' // Fried chicken image
  },
];

const categories = [
  {
    label: 'Breakfast',
    desc: 'Served 8AM – 11:30AM',
    to: '/menu?cat=breakfast',
    img: 'https://www.daringgourmet.com/wp-content/uploads/2023/06/Dosa-Recipe-3.jpg',
  },
  {
    label: 'Biriyani',
    desc: 'Dum & Charcoal styles',
    to: '/menu?cat=biriyani',
    img: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80',
  },
  {
    label: 'Chicken',
    desc: '20+ preparations',
    to: '/menu?cat=chicken',
    img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&q=80',
  },
  {
    label: 'Beef',
    desc: 'Malabar specialties',
    to: '/menu?cat=beef',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80',
  },
  {
    label: 'Seafood',
    desc: 'Fresh fish & prawns',
    to: '/menu?cat=seafood',
    img: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&q=80',
  },
  {
    label: 'Shawarma',
    desc: 'Rolls, plates & more',
    to: '/menu?cat=shawarma',
    img: 'https://www.licious.in/blog/wp-content/uploads/2020/12/Chicken-Shawarma.jpg',
  },
  {
    label: 'Broasted',
    desc: 'Meals & family buckets',
    to: '/menu?cat=broasted',
    img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=80',
  },
  {
    label: 'Drinks & Juice',
    desc: 'Fresh juices, shakes & more',
    to: '/menu?cat=drinks',
    img: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80',
  },
];

const services = [
  { icon: <ShoppingBag size={20} />, title: 'Free Home Delivery', desc: 'Fast delivery across Abu Dhabi' },
  { icon: <Calendar size={20} />, title: 'Party Hall Available', desc: 'Host your special occasions with us' },
  { icon: <Clock size={20} />, title: 'Outdoor Catering', desc: 'We come to your event' },
  { icon: <Star size={20} />, title: 'Party Orders', desc: 'Bulk orders for any occasion' },
];

export default function Home() {
  return (
    <div className="organic-bg">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="absolute top-20 right-0 w-72 h-72 bg-[#fdc003]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#e02020]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 bg-[#fdc003]/20 text-[#755700] px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">
              Near Km Trading, Najda · Abu Dhabi
            </div>
            <h1 className="text-display-lg font-headline text-[#2e2f2d]">
              Authentic Kerala<br />
              <span className="text-[#755700]">Flavours</span> in<br />
              Abu Dhabi
            </h1>
            <p className="text-[#5b5c59] text-body-lg max-w-md">
              From crispy morning dosas to slow-cooked dum biriyani, charcoal grills, fresh seafood — real home-style cooking since 1988.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="bg-[#fdc003] text-[#3d2b00] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#ecb200] hover:scale-105 transition-all active:scale-95 shadow-md shadow-[#fdc003]/30 flex items-center gap-2"
              >
                Explore Menu <ChevronRight size={16} />
              </Link>
              <a
                href="tel:0502533213"
                className="border-2 border-[#aeadaa]/40 px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#e9e8e4] transition-colors flex items-center gap-2 text-[#2e2f2d]"
              >
                <Phone size={16} /> Call Us
              </a>
            </div>
            <div className="flex flex-wrap gap-6 pt-2">
              {[
                { label: '300+', sub: 'Menu Items' },
                { label: '35+', sub: 'Years Experience' },
                { label: '3', sub: 'Phone Lines' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold text-[#755700] font-headline">{s.label}</div>
                  <div className="text-xs text-[#5b5c59] font-label uppercase tracking-wider">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Logo / visual */}
          <div className="flex justify-center lg:justify-end relative">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-black flex items-center justify-center overflow-hidden animate-[float_6s_ease-in-out_infinite]">
                <img
                  src="/logo.png"
                  alt="Mama's Cuisine"
                  className="w-52 h-52 md:w-64 md:h-64 object-cover rounded-full drop-shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl px-4 py-2.5 shadow-lg border border-[#e9e8e4]">
                <div className="text-xs font-bold text-[#755700]">Free Delivery</div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[#fdc003] rounded-2xl px-4 py-2.5 shadow-lg">
                <div className="text-xs font-bold text-[#3d2b00]">VAT Included</div>
              </div>
              <div className="absolute top-1/2 -right-8 bg-white rounded-2xl px-3 py-2 shadow-lg border border-[#e9e8e4]">
                <div className="text-xs font-bold text-[#2e2f2d]">Party Hall</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="px-6 md:px-8 py-16 bg-[#f2f1ec]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#755700] text-label-md tracking-widest uppercase font-bold block mb-3">WHAT WE SERVE</span>
            <h2 className="text-headline-md font-headline text-[#2e2f2d]">Explore Our Menu</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((c) => (
              <Link
                key={c.label}
                to={c.to}
                className="relative rounded-2xl overflow-hidden group aspect-[4/5] flex flex-col justify-end shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.03]"
              >
                {/* Background image */}
                <img
                  src={c.img}
                  alt={c.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient overlay — stronger at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
                {/* Content */}
                <div className="relative z-10 p-4">
                  <div className="font-bold text-white font-headline text-base leading-tight">{c.label}</div>
                  <div className="text-white/70 text-xs mt-0.5">{c.desc}</div>
                  <div className="mt-3 inline-flex items-center gap-1 text-[#fdc003] text-xs font-bold group-hover:gap-2 transition-all">
                    View Menu <ChevronRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="px-6 md:px-8 py-20 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[#755700] text-label-md tracking-widest uppercase font-bold block mb-3">CROWD FAVOURITES</span>
            <h2 className="text-headline-md font-headline text-[#2e2f2d]">Must-Try Specials</h2>
          </div>
          <Link to="/menu" className="text-sm font-bold text-[#755700] hover:underline flex items-center gap-1">
            Full Menu <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h) => (
            <div key={h.name} className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              {/* Responsive Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={h.image}
                  alt={h.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  srcSet={`
              ${h.image}?w=300&h=225&fit=crop 300w,
              ${h.image}?w=400&h=300&fit=crop 400w,
              ${h.image}?w=600&h=450&fit=crop 600w
            `}
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-[#fdc003]/20 text-[#755700] text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider">
                    {h.tag}
                  </span>
                </div>
                <h3 className="font-bold text-[#2e2f2d] font-headline mb-1">{h.name}</h3>
                <p className="text-[#5b5c59] text-sm mb-4">{h.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#755700] font-bold text-lg">{h.price}</span>
                  <Link
                    to="/menu"
                    className="text-xs font-bold text-[#755700] bg-[#fdc003]/10 px-3 py-1.5 rounded-full hover:bg-[#fdc003] hover:text-[#3d2b00] transition-colors"
                  >
                    Order
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services banner */}
      <section className="px-6 md:px-8 py-16 bg-[#2e2f2d] mx-4 md:mx-8 rounded-3xl mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#fdc003] text-label-md tracking-widest uppercase font-bold block mb-3">WHY CHOOSE US</span>
            <h2 className="text-headline-md font-headline text-white">More Than Just a Restaurant</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 bg-[#fdc003] rounded-full flex items-center justify-center text-[#3d2b00]">
                  {s.icon}
                </div>
                <div className="font-bold text-white font-headline">{s.title}</div>
                <div className="text-sm text-white/60">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-8 py-20 max-w-7xl mx-auto text-center">
        <div className="bg-gradient-to-br from-[#fdc003] to-[#ecb200] rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold font-headline text-[#3d2b00] mb-4">
              Ready to Order?
            </h2>
            <p className="text-[#553e00] mb-8 max-w-xl mx-auto text-lg">
              Call us now or visit us at Najda, Abu Dhabi. Free home delivery available!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:0502533213"
                className="bg-[#2e2f2d] text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3"
              >
                <Phone size={20} /> 050 253 3213
              </a>
              <a
                href="tel:028843213"
                className="bg-white/30 text-[#3d2b00] px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3"
              >
                <Phone size={20} /> 02 884 3213
              </a>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-[#553e00] text-sm">
              <MapPin size={16} /> Near Km Trading Najda, Abu Dhabi, UAE
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
