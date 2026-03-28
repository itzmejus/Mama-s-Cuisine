import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'About Us' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#f8f6f2]/90 backdrop-blur-xl border-b border-[#aeadaa]/20">
      <div className="flex justify-between items-center px-6 md:px-8 py-3 max-w-7xl mx-auto">
        <NavLink to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Mama's Cuisine" className="h-12 w-12 object-contain rounded-full" />
          <div>
            <div className="text-base font-bold text-[#2e2f2d] tracking-tight font-headline leading-tight">
              Mama's Cuisine
            </div>
            <div className="text-[10px] text-[#5b5c59] font-label tracking-widest uppercase">
              Restaurant & Catering
            </div>
          </div>
        </NavLink>

        <div className="hidden md:flex items-center gap-8 font-body">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `transition-all duration-200 hover:scale-105 text-sm font-medium ${
                  isActive
                    ? 'text-[#755700] border-b-2 border-[#fdc003] pb-0.5'
                    : 'text-[#5b5c59] hover:text-[#755700]'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="tel:0502533213"
            className="hidden md:inline-flex bg-[#fdc003] text-[#3d2b00] px-5 py-2.5 rounded-full font-bold text-sm hover:bg-[#ecb200] transition-all active:scale-95 shadow-sm"
          >
            Reserve Table
          </a>
          <button
            className="md:hidden p-2 rounded-full hover:bg-[#e9e8e4] transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-[#aeadaa]/20 px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm font-medium py-2 px-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#fdc003] text-[#3d2b00] font-bold'
                    : 'text-[#5b5c59] hover:bg-[#e9e8e4]'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href="tel:0502533213"
            onClick={() => setOpen(false)}
            className="bg-[#fdc003] text-[#3d2b00] px-5 py-2.5 rounded-full font-bold text-sm text-center mt-2"
          >
            Call to Reserve
          </a>
        </div>
      )}
    </nav>
  );
}
