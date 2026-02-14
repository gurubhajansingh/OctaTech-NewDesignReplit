import { motion } from "framer-motion";
import { Zap, Users, Target, Globe } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
           <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
           <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold mb-6"
          >
            We Are <span className="text-primary">OctaTech Studio</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground leading-relaxed"
          >
            Founded in 2021, we are a team of visionaries, designers, and engineers dedicated to building the digital future. With offices in Ashburn, VA and Noida, India, we bridge the gap between creative design and technical excellence.
          </motion.p>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-heading font-bold">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To empower businesses with scalable, user-centric digital solutions that drive growth and engagement. We believe in the power of technology to transform ideas into reality.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary mb-4">
                <Globe className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-heading font-bold">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To be a global leader in web innovation, setting new standards for quality, speed, and design in the digital landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "50+", label: "Projects Delivered" },
              { number: "25", label: "Days Avg. Delivery" },
              { number: "100%", label: "Client Satisfaction" },
              { number: "24/7", label: "Support Available" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-4xl md:text-5xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-6">Meet the Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
            Our diverse team of experts brings together decades of combined experience in design, development, and digital strategy.
          </p>
          <div className="inline-flex items-center justify-center p-12 border border-dashed border-border rounded-2xl bg-card/30 w-full max-w-4xl mx-auto">
            <div className="text-center">
               <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
               <h3 className="text-xl font-bold mb-2">Want to join us?</h3>
               <p className="text-muted-foreground">We are always looking for talent. Email us at careers@octatechstudio.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
