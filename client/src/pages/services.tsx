import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Code, Palette, ShoppingCart, Rocket, Monitor, Smartphone, Server, LineChart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Monitor,
    title: "Web Development",
    desc: "Custom websites built from scratch using React, Node.js, and modern technologies. We focus on performance, SEO, and scalability.",
    features: ["Custom Web Apps", "Responsive Design", "API Integration", "Performance Optimization"]
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Intuitive and engaging user interfaces designed with a research-first approach. We create experiences that users love.",
    features: ["User Research", "Wireframing & Prototyping", "Design Systems", "Usability Testing"]
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce",
    desc: "Full-featured online stores that drive sales. From product catalogs to secure payment gateways, we handle it all.",
    features: ["Shopify & WooCommerce", "Custom E-commerce", "Payment Gateway Setup", "Inventory Management"]
  },
  {
    icon: LineChart,
    title: "Digital Marketing",
    desc: "Strategic marketing campaigns to increase your reach and ROI. We help you find and convert your target audience.",
    features: ["SEO Optimization", "PPC Campaigns", "Content Strategy", "Social Media Marketing"]
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile applications for iOS and Android. Seamless performance on every device.",
    features: ["React Native", "iOS & Android", "App Store Optimization", "Maintenance"]
  },
  {
    icon: Server,
    title: "Technical Support",
    desc: "Reliable maintenance and support to keep your digital assets running smoothly. 24/7 monitoring and updates.",
    features: ["Server Management", "Security Audits", "Bug Fixes", "Performance Monitoring"]
  }
];

export default function Services() {
  return (
    <div className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h1 className="text-4xl md:text-6xl font-heading font-bold">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We provide comprehensive digital solutions tailored to your business needs. 
            From concept to launch, we are your partners in growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 group">
                <CardContent className="p-8 space-y-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7" />
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-heading font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-card border border-border rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">How We Work</h2>
            <p className="text-muted-foreground">Our proven process ensures successful project delivery.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "We analyze your requirements and research your market." },
              { step: "02", title: "Strategy", desc: "We create a roadmap and design the architecture." },
              { step: "03", title: "Development", desc: "We build your solution using agile methodologies." },
              { step: "04", title: "Launch", desc: "We deploy, test, and provide ongoing support." }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-4xl font-heading font-bold text-primary/10 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 w-full h-[2px] bg-gradient-to-r from-border to-transparent -mr-4 z-[-1]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
