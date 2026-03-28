import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full rounded-t-[3rem] mt-20 bg-[#e9e8e4]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-8 md:px-12 py-16 max-w-7xl mx-auto">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="h-14 w-14 object-contain rounded-full" />
            <div>
              <div className="text-lg font-bold text-[#2e2f2d] font-headline">Mama's Cuisine</div>
              <div className="text-xs text-[#5b5c59]">Restaurant & Catering</div>
            </div>
          </div>
          <p className="text-[#5b5c59] text-sm leading-relaxed max-w-xs">
            Authentic South Indian & Kerala cuisine in the heart of Abu Dhabi. Free home delivery available.
          </p>
          <div className="flex items-center gap-2">
            <span className="bg-[#fdc003] text-[#3d2b00] text-xs font-bold px-3 py-1 rounded-full">Free Home Delivery</span>
            <span className="text-xs text-[#5b5c59]">All Prices VAT Included</span>
          </div>
        </div>

        <div className="space-y-5">
          <h4 className="font-bold text-[#2e2f2d] uppercase tracking-widest text-xs">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3 text-[#5b5c59]">
              <MapPin size={16} className="text-[#fdc003] shrink-0 mt-0.5" />
              Near Km Trading Najda, Abu Dhabi, UAE
            </li>
            <li className="flex items-center gap-3 text-[#5b5c59]">
              <Phone size={16} className="text-[#fdc003] shrink-0" />
              <div className="flex flex-col gap-0.5">
                <a href="tel:028843213" className="hover:text-[#755700] transition-colors">02 884 3213</a>
                <a href="tel:0502533213" className="hover:text-[#755700] transition-colors">050 253 3213</a>
                <a href="tel:0504103213" className="hover:text-[#755700] transition-colors">050 410 3213</a>
              </div>
            </li>
          </ul>
          <p className="text-xs text-[#5b5c59]">Party Hall Available · Party Orders · Outdoor Catering</p>
        </div>

        <div className="space-y-5">
          <h4 className="font-bold text-[#2e2f2d] uppercase tracking-widest text-xs">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="text-[#5b5c59] hover:text-[#755700] transition-colors">Home</Link></li>
            <li><Link to="/menu" className="text-[#5b5c59] hover:text-[#755700] transition-colors">Full Menu</Link></li>
            <li><Link to="/about" className="text-[#5b5c59] hover:text-[#755700] transition-colors">About & Reserve</Link></li>
          </ul>
          <div className="pt-2 space-y-2 text-xs text-[#5b5c59]">
            <div>
              <a href="https://instagram.com/mamas.cuisine" target="_blank" rel="noreferrer" className="hover:text-[#755700] transition-colors">
                @mamas.cuisine
              </a>
            </div>
            <div>We accept Visa & Mastercard</div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#aeadaa]/30 py-6 px-8 text-center text-xs text-[#5b5c59]">
        © 2026 Mama's Cuisine Restaurant & Catering. All rights reserved.
      </div>
    </footer>
  );
}
