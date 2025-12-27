import { MapPin, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16">
      <div className="container text-center">
        <p className="text-primary font-medium mb-4">Hello, I'm</p>
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4">
          Aniruddh Upadhyay
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-6">
          Software Engineer / Full-Stack Developer
        </p>
        <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8">
          <MapPin size={18} />
          <span>Indore, Madhya Pradesh, India</span>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg">
            <a href="#contact">Get in Touch</a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="#projects">View Projects</a>
          </Button>
        </div>
        <a
          href="#about"
          className="inline-flex items-center justify-center mt-16 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Scroll to about section"
        >
          <ArrowDown size={24} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
