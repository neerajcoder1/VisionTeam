import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

const team = [
  {
    name: "Neeraj Gahlout",
    role: "Co-Founder",
    tags: ["DATA", "WEB"],
    initials: "NG",
    color: "bg-blue-500/20 text-blue-400 border-blue-500/30"
  },
  {
    name: "Dipin Roka",
    role: "Web Dev & AI",
    tags: ["AI", "FRONTEND"],
    initials: "DR",
    color: "bg-primary/20 text-primary border-primary/30"
  },
  {
    name: "Prince Dubey",
    role: "Co-Founder",
    tags: ["ML", "BI"],
    initials: "PD",
    color: "bg-green-500/20 text-green-400 border-green-500/30"
  },
  {
    name: "Aryan Singh Thapa",
    role: "Backend & Cybersecurity",
    tags: ["BACKEND", "SECURITY"],
    initials: "AT",
    color: "bg-red-500/20 text-red-400 border-red-500/30"
  },
  {
    name: "Sai Srujan Murthy",
    role: "Core Member",
    tags: ["AI", "PYTHON"],
    initials: "SM",
    color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
  }
];

export default function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="team" className="py-24 bg-card/30 border-y border-border relative" ref={ref}>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          <motion.div variants={variants} className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">builders</span>.</h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              A cross-functional unit of specialists. We bring different perspectives but share the same obsession with shipping quality products.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div 
                key={i} 
                variants={variants}
                className="group relative bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[50px] group-hover:bg-primary/10 transition-colors pointer-events-none"></div>
                
                <div className="flex items-center gap-6 mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-display font-bold text-2xl border ${member.color}`}>
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors">{member.name}</h3>
                    <p className="text-muted-foreground text-sm font-medium">{member.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-2 mb-8">
                  {member.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-bold tracking-wider bg-background border border-border rounded-md text-foreground/70">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3 pt-6 border-t border-border">
                  <a href="#" className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:bg-primary/10 transition-all">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:bg-primary/10 transition-all">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary hover:bg-primary/10 transition-all">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
