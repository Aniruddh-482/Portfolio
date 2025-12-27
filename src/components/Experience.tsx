import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Full-Stack Developer Intern",
      period: "Apr – Jul 2025",
      points: [
        "Optimized Next.js static assets and removed unused components for better performance",
        "Built responsive UI using Tailwind CSS and React Hooks",
        "Implemented authentication and email features using JWT, Passport.js (Google OAuth), and Nodemailer",
        "Debugged APIs with Postman and Chrome DevTools",
        "Collaborated using Git/GitHub with proper branching",
      ],
    },
    {
      title: "Freelance Full-Stack Developer",
      period: "Jul 2023 – Mar 2025",
      points: [
        "Built websites and features for small businesses and individual clients",
        "Developed landing pages, UI components, forms with email/WhatsApp integration",
        "Worked with third-party APIs (Instagram, YouTube, Shopify customization)",
        "Delivered reusable Shopify UI components",
        "Direct client communication and requirement handling",
      ],
    },
    {
      title: "Front-End Developer Intern",
      period: "Jan – May 2023",
      points: [
        "Built responsive UI from design mockups",
        "Improved front-end performance and interactions",
        "Debugged and refined layouts across devices",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container max-w-3xl">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 border-l-2 border-border pb-8 last:pb-0"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                <Briefcase size={10} className="text-primary-foreground" />
              </div>
              <div className="mb-2">
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  {exp.title}
                </h3>
                <p className="text-primary text-sm">{exp.period}</p>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                {exp.points.map((point, i) => (
                  <li key={i} className="text-sm leading-relaxed">
                    • {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
