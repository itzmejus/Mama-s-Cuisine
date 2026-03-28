import { MapPin, Phone, Calendar, Users, ChefHat, Clock } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 organic-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-8 pb-20">

        {/* Hero */}
        <section className="py-16 relative">
          <div className="absolute top-0 left-0 w-80 h-80 bg-[#fdc003]/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-7">
              <span className="bg-[#fdc003]/20 text-[#755700] px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">
                OUR STORY
              </span>
              <h1 className="text-display-lg font-headline text-[#2e2f2d]">
                From a humble kitchen<br />
                to an <span className="text-[#755700]">Abu Dhabi icon</span>
              </h1>
              <p className="text-[#5b5c59] text-body-lg leading-relaxed max-w-lg">
                Mama's Cuisine began as a shared dream rooted in the authentic flavours of Kerala and South India.
                Today, we stand as a beacon of homestyle cooking in Najda, Abu Dhabi — preserving recipes
                passed down through generations with love and spice.
              </p>
              <p className="text-[#5b5c59] text-sm leading-relaxed max-w-lg">
                From morning dosas served fresh at 8AM to late-night charcoal grills,
                our kitchen never sleeps. We serve over 300 dishes, offer free home delivery,
                and cater parties and outdoor events across Abu Dhabi.
              </p>
              <div className="flex items-center gap-2">
                <span className="italic text-[#755700] font-bold font-headline">"Taste the legacy in every bite"</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: '35+', sub: 'Years of Excellence', icon: <Clock size={20} /> },
                { label: '300+', sub: 'Menu Items', icon: <ChefHat size={20} /> },
                { label: '3', sub: 'Contact Lines', icon: <Phone size={20} /> },
                { label: '∞', sub: 'Happy Customers', icon: <Users size={20} /> },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-[#e9e8e4] hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 bg-[#fdc003]/20 rounded-full flex items-center justify-center text-[#755700] mx-auto mb-3">
                    {s.icon}
                  </div>
                  <div className="text-3xl font-extrabold text-[#755700] font-headline">{s.label}</div>
                  <div className="text-xs text-[#5b5c59] mt-1 font-label tracking-wider uppercase">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What we offer */}
        <section className="py-16 bg-[#f2f1ec] rounded-3xl px-8 mb-16">
          <div className="text-center mb-12">
            <span className="text-[#755700] text-label-md tracking-widest uppercase font-bold block mb-3">SERVICES</span>
            <h2 className="text-headline-md font-headline text-[#2e2f2d]">Everything We Offer</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { emoji: '🚴', title: 'Free Home Delivery', desc: 'Fast and free delivery across Abu Dhabi.' },
              { emoji: '🎉', title: 'Party Hall Available', desc: 'Host your celebrations in our dedicated party hall.' },
              { emoji: '🍱', title: 'Party Orders', desc: 'Bulk orders for weddings, birthdays, and corporate events.' },
              { emoji: '🌿', title: 'Outdoor Catering', desc: 'We bring the kitchen to your outdoor event.' },
              { emoji: '💳', title: 'Card Accepted', desc: 'We accept Visa and Mastercard payments.' },
              { emoji: '🌙', title: 'Late Night Service', desc: 'We serve until late — because hunger has no schedule.' },
            ].map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-6 flex gap-4 hover:shadow-md transition-shadow">
                <div>
                  <div className="font-bold text-[#2e2f2d] font-headline mb-1">{s.title}</div>
                  <div className="text-[#5b5c59] text-sm">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Reservation */}
        <section className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-headline-md font-headline text-[#2e2f2d] mb-4">Get in Touch</h2>
                <p className="text-[#5b5c59] text-body-lg">
                  Whether it's a reservation, a party booking, or you're just craving something good — reach out.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#e9e8e4]">
                  <div className="w-12 h-12 bg-[#fdc003]/20 rounded-full flex items-center justify-center text-[#755700] shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#755700] tracking-widest uppercase mb-1">Visit Us</div>
                    <div className="font-bold text-[#2e2f2d]">Near Km Trading Najda</div>
                    <div className="text-[#5b5c59] text-sm">Abu Dhabi, UAE</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#e9e8e4]">
                  <div className="w-12 h-12 bg-[#fdc003]/20 rounded-full flex items-center justify-center text-[#755700] shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#755700] tracking-widest uppercase mb-1">Call Us</div>
                    <div className="space-y-1">
                      {[
                        { num: '02 884 3213', href: '028843213' },
                        { num: '050 253 3213', href: '0502533213' },
                        { num: '050 410 3213', href: '0504103213' },
                      ].map((n) => (
                        <a key={n.num} href={`tel:${n.href}`} className="block font-bold text-[#2e2f2d] hover:text-[#755700] transition-colors">
                          {n.num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#e9e8e4]">
                  <div className="w-12 h-12 bg-[#fdc003]/20 rounded-full flex items-center justify-center text-[#755700] shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#755700] tracking-widest uppercase mb-1">Hours</div>
                    <div className="font-bold text-[#2e2f2d]">Breakfast: 8:00 AM – 11:30 AM</div>
                    <div className="text-[#5b5c59] text-sm">Full Menu: All Day</div>
                  </div>
                </div>
              </div>

              <a
                href="https://instagram.com/mamas.cuisine"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-[#5b5c59] hover:text-[#755700] transition-colors"
              >
                Follow us @mamas.cuisine
              </a>
            </div>

            {/* Reservation Form */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#e9e8e4]">
              <div className="flex items-center gap-3 mb-8">
                <Calendar size={24} className="text-[#755700]" />
                <h3 className="text-title-lg font-headline text-[#2e2f2d]">Reserve Your Table</h3>
              </div>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-bold text-[#5b5c59] uppercase tracking-widest block mb-2">Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-[#f2f1ec] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#fdc003] border-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[#5b5c59] uppercase tracking-widest block mb-2">Phone</label>
                    <input
                      type="tel"
                      placeholder="050 xxx xxxx"
                      className="w-full bg-[#f2f1ec] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#fdc003] border-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-bold text-[#5b5c59] uppercase tracking-widest block mb-2">Date</label>
                    <input
                      type="date"
                      className="w-full bg-[#f2f1ec] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#fdc003] border-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[#5b5c59] uppercase tracking-widest block mb-2">Guests</label>
                    <select className="w-full bg-[#f2f1ec] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#fdc003] border-none">
                      <option>2 People</option>
                      <option>4 People</option>
                      <option>6 People</option>
                      <option>8 People</option>
                      <option>10+ People</option>
                      <option>Party Hall</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-[#5b5c59] uppercase tracking-widest block mb-2">Special Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="Party orders, dietary requirements, outdoor catering..."
                    className="w-full bg-[#f2f1ec] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#fdc003] border-none resize-none"
                  />
                </div>
                <a
                  href="tel:0502533213"
                  className="block w-full bg-[#fdc003] text-[#3d2b00] py-4 rounded-full font-bold text-center hover:bg-[#ecb200] hover:scale-[1.01] transition-all active:scale-95 shadow-md"
                >
                  Call to Confirm Reservation
                </a>
                <p className="text-center text-xs text-[#5b5c59]">
                  Or call directly: 050 253 3213 · 02 884 3213
                </p>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
