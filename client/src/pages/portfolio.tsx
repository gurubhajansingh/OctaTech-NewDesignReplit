import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Luxe Realty",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    desc: "A premium real estate platform featuring virtual tours, advanced property filtering, and an agent dashboard.",
    tags: ["React", "Next.js", "Tailwind", "PostgreSQL"],
    link: "#"
  },
  {
    title: "FitTrack Pro",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    desc: "A comprehensive fitness tracking application with workout plans, progress analytics, and social sharing features.",
    tags: ["React Native", "Firebase", "Redux"],
    link: "#"
  },
  {
    title: "E-Shopify",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    desc: "A modern e-commerce storefront with a seamless checkout process, inventory management, and customer loyalty program.",
    tags: ["Shopify", "Liquid", "JavaScript"],
    link: "#"
  },
  {
    title: "FinDash",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    desc: "A financial dashboard UI designed for clarity and usability, visualizing complex data streams in real-time.",
    tags: ["Figma", "UI Design", "Prototyping"],
    link: "#"
  },
    {
    title: "TravelGo",
    category: "Web App",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    desc: "Travel booking platform connecting travelers with local guides and authentic experiences.",
    tags: ["Vue.js", "Node.js", "MongoDB"],
    link: "#"
  },
  {
    title: "EduLearn",
    category: "LMS Platform",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    desc: "Learning management system for schools, featuring video lessons, quizzes, and student progress tracking.",
    tags: ["React", "Express", "PostgreSQL"],
    link: "#"
  }
];

export default function Portfolio() {
  return (
    <div className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h1 className="text-4xl md:text-6xl font-heading font-bold">
            Our <span className="text-primary">Work</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A selection of projects that showcase our passion for quality, design, and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden group border-0 bg-card/50 backdrop-blur-sm h-full flex flex-col">
                <div className="relative overflow-hidden aspect-video">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <Badge className="bg-background/80 backdrop-blur text-foreground border-white/10 hover:bg-background">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6 flex-grow">
                  <h3 className="text-2xl font-heading font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded-md bg-secondary/10 text-secondary border border-secondary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="p-6 pt-0">
                  <a href={project.link} className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
