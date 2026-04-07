import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
          Aura
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-sm font-medium hover:text-secondary transition-colors">
            About
          </Link>
          <Link href="#services" className="text-sm font-medium hover:text-secondary transition-colors">
            Services
          </Link>
          <Link href="#journal" className="text-sm font-medium hover:text-secondary transition-colors">
            Journal
          </Link>
          <Button variant="default" className="rounded-none px-8 font-serif tracking-wide">
            Book Consultation
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-6 md:hidden shadow-lg">
          <Link
            href="#about"
            className="text-lg font-serif"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="#services"
            className="text-lg font-serif"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            href="#journal"
            className="text-lg font-serif"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Journal
          </Link>
          <Button variant="default" className="rounded-none w-full font-serif tracking-wide mt-4">
            Book Consultation
          </Button>
        </div>
      )}
    </nav>
  );
}
