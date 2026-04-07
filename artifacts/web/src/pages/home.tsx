import { Button } from "@/components/ui/button";
import { ArrowRight, MoveRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useEffect } from "react";

export default function Home() {
  // Simple intersection observer for reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-12");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-12">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-background/50 backdrop-blur-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="text-xs font-medium uppercase tracking-wider">Now accepting new clients</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] mb-6 reveal opacity-0 translate-y-12 transition-all duration-1000">
              Design with <br />
              <span className="italic text-secondary">intention.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-md leading-relaxed reveal opacity-0 translate-y-12 transition-all duration-1000 delay-100">
              We craft meaningful spaces and digital experiences that reflect the true essence of your vision. Minimal, warm, and distinctly yours.
            </p>
            <div className="flex flex-wrap gap-4 reveal opacity-0 translate-y-12 transition-all duration-1000 delay-200">
              <Button size="lg" className="rounded-none font-serif tracking-wide px-8 h-14 text-lg">
                View Our Work
              </Button>
              <Button variant="outline" size="lg" className="rounded-none font-serif tracking-wide px-8 h-14 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                Our Approach
              </Button>
            </div>
          </div>
          
          <div className="lg:col-span-7 relative h-[60vh] lg:h-[80vh] w-full reveal opacity-0 translate-y-12 transition-all duration-1000 delay-300">
            <div className="absolute inset-0 bg-primary/5 -z-10 translate-x-4 translate-y-4"></div>
            <img 
              src="/images/hero.png" 
              alt="Warm modern architectural interior" 
              className="w-full h-full object-cover object-center shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Manifesto / About Snippet */}
      <section className="py-24 md:py-32 bg-primary text-primary-foreground" id="about">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8 reveal opacity-0 translate-y-12 transition-all duration-1000">
              "We believe that true elegance lies in restraint. It is the careful curation of what remains that gives a design its power."
            </h2>
            <p className="text-primary-foreground/70 text-lg uppercase tracking-widest text-sm font-medium reveal opacity-0 translate-y-12 transition-all duration-1000 delay-100">
              The Aura Manifesto
            </p>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 md:py-32" id="services">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 reveal opacity-0 translate-y-12 transition-all duration-1000">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Expertise</h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive design solutions tailored to individuals and brands who value quality, longevity, and aesthetic precision.
              </p>
            </div>
            <Button variant="link" className="mt-6 md:mt-0 font-serif text-lg group h-auto p-0">
              See all services <MoveRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                title: "Interior Architecture",
                desc: "Creating functional, beautiful spaces that flow naturally and inspire daily living.",
                number: "01"
              },
              {
                title: "Brand Identity",
                desc: "Distilling your core values into a cohesive visual language that commands attention.",
                number: "02"
              },
              {
                title: "Digital Experience",
                desc: "Crafting intuitive, immersive digital platforms that feel handcrafted and premium.",
                number: "03"
              }
            ].map((service, i) => (
              <div 
                key={i} 
                className="group border-t border-border pt-8 reveal opacity-0 translate-y-12 transition-all duration-1000"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="text-secondary font-mono text-sm mb-4 block">{service.number}</span>
                <h3 className="text-2xl font-serif mb-4 group-hover:text-secondary transition-colors">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Image Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="order-2 md:order-1 relative aspect-[4/3] reveal opacity-0 translate-y-12 transition-all duration-1000">
              <img 
                src="/images/feature1.png" 
                alt="Hands working at desk" 
                className="w-full h-full object-cover shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-secondary/10 -z-10"></div>
            </div>
            <div className="order-1 md:order-2 reveal opacity-0 translate-y-12 transition-all duration-1000 delay-100">
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                The beauty of <br />
                <span className="italic text-secondary">the process.</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Behind every refined outcome is a rigorous methodology. We immerse ourselves in your context, iterating relentlessly until every detail aligns with the overarching vision.
              </p>
              <ul className="space-y-4">
                {["Research & Discovery", "Conceptual Development", "Refinement & Execution"].map((step, i) => (
                  <li key={i} className="flex items-center gap-4 border-b border-border pb-4 last:border-0">
                    <ArrowRight className="w-5 h-5 text-secondary" />
                    <span className="font-serif text-lg">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery / Showcase */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-4xl md:text-5xl font-serif mb-16 text-center reveal opacity-0 translate-y-12 transition-all duration-1000">
            Selected Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            <div className="space-y-8 md:space-y-16 mt-0 md:mt-16 reveal opacity-0 translate-y-12 transition-all duration-1000">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-6 aspect-[4/5] bg-muted">
                  <img src="/images/feature2.png" alt="Project 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif mb-2">The Kyoto Residence</h3>
                    <p className="text-muted-foreground">Interior Architecture</p>
                  </div>
                  <span className="text-sm font-mono text-secondary">2024</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-8 md:space-y-16 reveal opacity-0 translate-y-12 transition-all duration-1000 delay-200">
              <div className="group cursor-pointer">
                <div className="overflow-hidden mb-6 aspect-[4/5] bg-muted">
                  <img src="/images/hero.png" alt="Project 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif mb-2">Botanica Branding</h3>
                    <p className="text-muted-foreground">Visual Identity</p>
                  </div>
                  <span className="text-sm font-mono text-secondary">2023</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center reveal opacity-0 translate-y-12 transition-all duration-1000 delay-300">
             <Button variant="outline" size="lg" className="rounded-none font-serif tracking-wide px-12 h-14 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                View Archive
              </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/10 -z-10"></div>
        <div className="container mx-auto px-6 md:px-12 text-center reveal opacity-0 translate-y-12 transition-all duration-1000">
          <h2 className="text-5xl md:text-7xl font-serif mb-8">
            Ready to begin?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            Let's discuss how we can bring your vision to life with intentionality and craft.
          </p>
          <Button size="lg" className="rounded-none font-serif tracking-wide px-12 h-16 text-xl bg-primary text-primary-foreground hover:bg-primary/90">
            Start a Conversation
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
