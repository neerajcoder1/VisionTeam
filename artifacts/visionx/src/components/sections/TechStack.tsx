import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    name: "Frontend",
    techs: ["React", "HTML/CSS/JS", "Tailwind", "Vue.js", "Responsive Design"]
  },
  {
    name: "Backend & AI",
    techs: ["Python", "FastAPI", "TensorFlow", "LLMs", "Node.js"]
  },
  {
    name: "Data & Infra",
    techs: ["Power BI", "Blockchain", "Security", "Databases", "Docker"]
  }
];

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="tech" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Tools we <span className="text-primary">wield</span>.</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We are framework-agnostic but highly opinionated about using the right tool for the job. 
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-12">
            {categories.map((cat, i) => (
              <motion.div key={i} variants={itemVariants} className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>
                <h3 className="text-2xl font-bold font-display mb-6 relative z-10">{cat.name}</h3>
                <div className="flex flex-wrap gap-4 relative z-10">
                  {cat.techs.map(tech => (
                    <motion.div
                      key={tech}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-background border border-border rounded-lg text-sm font-semibold shadow-sm hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                    >
                      {tech}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
