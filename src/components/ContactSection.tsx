import { Mail, Linkedin, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto">
            I'm always eager to learn and connect with professionals in the field. 
            Feel free to reach out for opportunities or collaboration.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 group">
              <CardContent className="p-6">
                <a 
                  href="mailto:rashidharun7578@gmail.com"
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="text-foreground font-medium">rashidharun7578@gmail.com</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 group">
              <CardContent className="p-6">
                <a 
                  href="https://www.linkedin.com/in/md-harun-ar-rashid-20759a238"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-sm text-muted-foreground mb-1">LinkedIn</p>
                    <p className="text-foreground font-medium">Connect on LinkedIn</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Based in Dhaka, Bangladesh</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
