import { Mail, Linkedin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic will be implemented later
  };

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container max-w-4xl">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
          Get in Touch
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Feel free to reach out for opportunities or collaboration.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              <a
                href="mailto:aniruddhupadhyay07@gmail.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail size={20} className="text-primary" />
                <span>aniruddhupadhyay07@gmail.com</span>
              </a>
              <a
                href="tel:+919669915010"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone size={20} className="text-primary" />
                <span>+91-9669915010</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aniruddh-upadhyay-0170a51b2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin size={20} className="text-primary" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-foreground">
                Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Your name"
                className="mt-1 bg-background border-border"
                required
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                className="mt-1 bg-background border-border"
                required
              />
            </div>
            <div>
              <Label htmlFor="message" className="text-foreground">
                Message
              </Label>
              <Textarea
                id="message"
                placeholder="Your message..."
                rows={4}
                className="mt-1 bg-background border-border resize-none"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
