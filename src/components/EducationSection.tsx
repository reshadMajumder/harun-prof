import { GraduationCap, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const education = [
  {
    degree: "Software Engineering",
    institution: "Daffodil International University",
    period: "August 2022 - June 2026",
    current: true,
    description: "Pursuing a comprehensive degree in Software Engineering, building strong foundations in programming, system design, and data structures."
  },
  {
    degree: "HSC - Science",
    institution: "Qadirabad Cantonment Sapper College",
    period: "2018 - 2020",
    current: false,
    description: "Completed Higher Secondary Certificate with a focus on Science, developing analytical thinking and problem-solving skills."
  }
];

const EducationSection = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="absolute inset-0 bg-secondary/30" />
      
      <div className="container relative z-10 px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Academic background and qualifications
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <Card 
              key={edu.institution}
              className="card-gradient border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-300 group"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${
                    edu.current 
                      ? 'bg-primary/20 text-primary' 
                      : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary'
                  }`}>
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {edu.degree}
                      </h3>
                      {edu.current && (
                        <span className="px-2 py-0.5 text-xs bg-primary/20 text-primary rounded-full font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <p className="text-primary font-medium mb-2">{edu.institution}</p>
                    
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.period}</span>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
