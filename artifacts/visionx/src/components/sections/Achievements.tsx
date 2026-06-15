import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Briefcase, Award, FlaskConical, Leaf, Rocket } from "lucide-react";

const achievements = [
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Hackathons",
    subtitle: "30+ Participated",
    desc: "National and international including India AI Impact Buildathon, ET Gen AI Hackathon, GreenHack.",
    color: "text-yellow-500",
    bg: "bg-yellow-500/10"
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Internships",
    subtitle: "Multiple Experiences",
    desc: "AICTE × 1M1B Green Skills Internship, Codec Technologies, IIT Kanpur.",
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Certifications",
    subtitle: "Continuous Learning",
    desc: "Top 20 National Quant Finance Olympiad (IIT Guwahati), Power BI, SQL, IBM Linux, JP Morgan.",
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    icon: <FlaskConical className="w-6 h-6" />,
    title: "Research & Innovation",
    subtitle: "Emerging Tech",
    desc: "Blockchain, AI for sustainability, voice detection, predictive analytics.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10"
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Sustainability",
    subtitle: "Green Tech Focus",
    desc: "EcoWise AI, AirSense, GreenHack — building for a greener planet.",
    color: "text-green-500",
    bg: "bg-green-500/10"
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Startup Initiatives",
    subtitle: "Entrepreneurship",
    desc: "Vision X, VisionX Nexus, and multiple products in development.",
    color: "text-red-500",
    bg: "bg-red-500/10"
  }
];

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="achievements" className="py-24 bg-card/30 border-y border-border relative" ref={ref}>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay pointer-events-none"></div>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Milestones & <span className="text-primary">recognition</span>.</h2>
            <p className="text-muted-foreground text-lg">The receipts of our hard work and relentless building.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 hover:border-primary/30"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${item.bg} ${item.color}`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold font-display mb-1">{item.title}</h3>
                <p className="text-sm font-medium text-primary mb-3">{item.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
