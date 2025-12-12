import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container relative z-10 px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional journey in the data and AI industry
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />
            
            {/* Experience Card */}
            <div className="relative pl-20">
              {/* Timeline dot */}
              <div className="absolute left-6 top-8 w-5 h-5 rounded-full bg-primary glow-box border-4 border-background" />
              
              <Card className="card-gradient border-border/50 overflow-hidden hover:border-primary/30 transition-colors">
                <CardContent className="p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-foreground mb-1">
                        Data Annotator
                      </h3>
                      <p className="text-primary font-medium text-lg">Quantigo AI</p>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Oct 2024 - Aug 2025</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Contributing to AI development through precise data labeling and annotation tasks. 
                      Working as a part-time freelancer, gaining hands-on experience in the data pipeline 
                      that powers machine learning models.
                    </p>
                    
                    <div className="flex flex-wrap gap-2 pt-2">
                      {["Data Labeling", "Quality Assurance", "AI Training Data", "Remote Work"].map((tag) => (
                        <span 
                          key={tag}
                          className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
