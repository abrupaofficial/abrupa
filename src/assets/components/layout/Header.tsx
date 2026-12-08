import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import brandLogo from "../../images/Brand Logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-[#A52630]/30 bg-[#FFF8ED] transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-8">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden"
          aria-label="Open menu"
        >
          <Menu size={24} strokeWidth={1.5} />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-sm font-medium tracking-wide md:flex">
          <a href="#" className="transition hover:text-[#941F29]">
            SAMBALPURI
          </a>

          <a href="#" className="transition hover:text-[#941F29]">
            HANDLOOM
          </a>

          <a href="#" className="transition hover:text-[#941F29]">
            JEWELRY
          </a>
        </nav>

        {/* Logo */}
        <img
          src={brandLogo}
          alt="ABRUPA"
          className="absolute left-1/2 h-10 w-48 -translate-x-1/2 object-contain md:h-12"
        />

        {/* Right Icons */}
        <div className="ml-auto flex items-center gap-4 md:gap-5">
          <button
            className="hidden transition hover:text-[#941F29] sm:block"
            aria-label="Search"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>

          <button
            className="hidden transition hover:text-[#941F29] sm:block"
            aria-label="Account"
          >
            <User size={20} strokeWidth={1.5} />
          </button>

          <button
            className="hidden transition hover:text-[#941F29] md:block"
            aria-label="Wishlist"
          >
            <Heart size={20} strokeWidth={1.5} />
          </button>

          <button
            className="relative transition hover:text-[#941F29]"
            aria-label="Shopping bag"
          >
            <ShoppingBag size={21} strokeWidth={1.5} />

            {/* Cart Count */}
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#941F29] text-[9px] text-white">
              0
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#FFF8ED]">
          {/* Menu Header */}
          <div className="flex h-20 items-center justify-between border-b border-[#A52630]/30 px-5">
            <span className="text-xl font-bold tracking-[0.3em] text-[#941F29]">
              ABRUPA
            </span>

            <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={26} strokeWidth={1.5} />
            </button>
          </div>

          {/* Menu Links */}
          <nav className="flex flex-col gap-7 px-6 py-10 text-xl font-medium">
            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[#941F29]"
            >
              SAMBALPURI
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[#941F29]"
            >
              HANDLOOM
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[#941F29]"
            >
              JEWELRY
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[#941F29]"
            >
              NEW ARRIVALS
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[#941F29]"
            >
              OFFERS
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
