import { GraduationCap } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-20">
      <div className="container max-w-3xl">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Education
        </h2>
        <div className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <GraduationCap size={24} className="text-primary" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold text-foreground">
              B.Tech in Information Technology
            </h3>
            <p className="text-muted-foreground">
              Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              2019 – 2023 • CGPA: 7.13
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
