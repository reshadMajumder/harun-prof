import { Brain, BarChart3, Presentation, Database, FileSpreadsheet, Code2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const skills = [
  {
    icon: Brain,
    title: "Analytical Skills",
    description: "Strong ability to analyze complex datasets and extract meaningful insights",
    highlight: true,
  },
  {
    icon: Presentation,
    title: "Presentations",
    description: "Effective communication of data findings through clear visualizations",
    highlight: true,
  },
  {
    icon: BarChart3,
    title: "Data Annotation",
    description: "Expert in labeling and categorizing data for machine learning models",
    highlight: true,
  },
  {
    icon: Code2,
    title: "Python",
    description: "Building analytical tools and automating data workflows",
    highlight: false,
  },
  {
    icon: Database,
    title: "SQL",
    description: "Querying and managing relational databases efficiently",
    highlight: false,
  },
  {
    icon: FileSpreadsheet,
    title: "Excel",
    description: "Advanced spreadsheet analysis and data manipulation",
    highlight: false,
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-secondary/30" />
      
      <div className="container relative z-10 px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A combination of core competencies and technical skills being developed
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <Card 
              key={skill.title}
              className={`card-gradient border-border/50 overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 ${
                skill.highlight ? 'animate-pulse-glow' : ''
              }`}
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                  skill.highlight 
                    ? 'bg-primary/20 text-primary' 
                    : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary'
                }`}>
                  <skill.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
                  {skill.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {skill.description}
                </p>
                {skill.highlight && (
                  <div className="mt-3">
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                      Top Skill
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
