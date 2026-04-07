import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 border-b border-primary-foreground/20 pb-16">
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-3xl font-bold tracking-tight inline-block mb-6">
              Aura
            </Link>
            <p className="text-primary-foreground/70 max-w-sm text-sm leading-relaxed">
              Crafting intentional spaces and experiences that resonate with purpose, warmth, and quiet elegance.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li><Link href="#about" className="hover:text-secondary transition-colors">Our Story</Link></li>
              <li><Link href="#services" className="hover:text-secondary transition-colors">Services</Link></li>
              <li><Link href="#journal" className="hover:text-secondary transition-colors">Journal</Link></li>
              <li><Link href="#contact" className="hover:text-secondary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Connect</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li><a href="#" className="hover:text-secondary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">hello@aurastudio.com</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Aura Studio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
