import { ExternalLink } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const Projects = () => {
  const projects = [
    {
      title: "qtFashion",
      description:
        "Redesigned product listing, collections, navbar, footer, breadcrumbs, and responsive layouts for a fashion e-commerce platform.",
      tags: ["Shopify", "Liquid", "CSS", "JavaScript"],
    },
    {
      title: "qtSurveys",
      description:
        "Full authentication system with email verification, password reset, Google OAuth, surveys backend & frontend integration.",
      tags: ["Next.js", "Node.js", "MongoDB", "JWT"],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="bg-background border-border hover:border-primary/50 transition-colors"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="font-heading text-xl text-foreground">
                    {project.title}
                  </CardTitle>
                  <ExternalLink size={18} className="text-muted-foreground" />
                </div>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2 pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
