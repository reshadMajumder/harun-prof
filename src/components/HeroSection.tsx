import { Mail, Linkedin, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float delay-300" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container relative z-10 px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-border mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Available for opportunities</span>
          </div>

          {/* Name */}
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-4 animate-slide-up opacity-0 delay-100">
            Md Harun Ar <span className="text-gradient">Rashid</span>
          </h1>

          {/* Title */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 animate-slide-up opacity-0 delay-200">
            Data Annotator · Data Enthusiast · Software Engineering Student
          </p>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8 animate-slide-up opacity-0 delay-300">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Dhaka, Bangladesh</span>
          </div>

          {/* Summary */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up opacity-0 delay-400">
            A passionate Software Engineering student exploring how data drives innovation. 
            Currently building expertise in Python, SQL, and Excel to solve real-world problems through data analysis.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up opacity-0 delay-500">
            <Button 
              size="lg" 
              className="gap-2 glow-box"
              asChild
            >
              <a href="mailto:rashidharun7578@gmail.com">
                <Mail className="w-4 h-4" />
                Get in Touch
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="gap-2"
              asChild
            >
              <a 
                href="https://www.linkedin.com/in/md-harun-ar-rashid-20759a238" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn Profile
              </a>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
