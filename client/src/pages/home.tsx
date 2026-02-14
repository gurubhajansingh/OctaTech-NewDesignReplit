import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Code, Palette, ShoppingCart, Rocket, ChevronRight, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Abstract Tech Background" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-3xl mx-auto text-center space-y-8"
          >
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Now accepting new projects for Q4
            </motion.div>

            <motion.h1 variants={item} className="text-5xl md:text-7xl font-heading font-bold leading-tight">
              We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Experiences</span> That Scale
            </motion.h1>

            <motion.p variants={item} className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Research-driven web design and development for forward-thinking brands. We turn complex problems into elegant, user-centric solutions.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/contact" 
                className={cn(buttonVariants({ size: "lg" }), "h-12 px-8 text-lg font-heading rounded-full")}
              >
                Start Your Project
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link 
                href="/portfolio" 
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-8 text-lg font-heading rounded-full bg-background/50 backdrop-blur-sm border-white/10 hover:bg-white/10")}
              >
                View Our Work
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Our Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine design thinking with technical excellence to deliver products that drive growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Code, title: "Web Development", desc: "Scalable websites and applications built with modern frameworks." },
              { icon: Palette, title: "UI/UX Design", desc: "User-centric interfaces that engage and convert." },
              { icon: ShoppingCart, title: "E-Commerce", desc: "Robust online stores with seamless payment integrations." },
              { icon: Rocket, title: "Digital Marketing", desc: "Data-driven strategies to grow your online presence." }
            ].map((service, i) => (
              <Card key={i} className="group hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-heading font-bold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                  <Link href="/services" className="inline-flex items-center text-sm font-medium text-primary hover:underline mt-2">
                      Learn more <ChevronRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Value Prop */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left" />
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                Why Choose <span className="text-primary">OctaTech?</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Research-Driven", desc: "Every pixel is backed by data and user behavior analysis." },
                  { title: "Fast Turnaround", desc: "We launch most custom websites within 25 days." },
                  { title: "Scalable Tech", desc: "Built on modern stacks that grow with your business." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex-shrink-0 flex items-center justify-center text-secondary font-bold text-xl">
                      0{i+1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-30 blur-2xl rounded-full" />
              <div className="relative bg-card border border-border rounded-2xl p-8 aspect-square flex items-center justify-center overflow-hidden">
                <div className="grid grid-cols-2 gap-4 w-full h-full opacity-50">
                   <div className="bg-primary/20 rounded-lg w-full h-3/4 self-end animate-pulse" />
                   <div className="bg-secondary/20 rounded-lg w-full h-full" />
                   <div className="bg-secondary/20 rounded-lg w-full h-full" />
                   <div className="bg-primary/20 rounded-lg w-full h-1/2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 container mx-auto px-4">
        <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/20 rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold">Ready to transform your digital presence?</h2>
            <p className="text-lg text-muted-foreground">
              Let's discuss your project and see how we can help you achieve your goals.
            </p>
            <Link 
              href="/contact" 
              className={cn(buttonVariants({ size: "lg" }), "h-12 px-8 text-lg font-heading rounded-full shadow-lg shadow-primary/20")}
            >
              Get a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
