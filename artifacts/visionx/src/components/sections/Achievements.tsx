import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Briefcase, Award, FlaskConical, Leaf, Rocket } from "lucide-react";

import img1 from "@assets/IMG_20260612_164738298_1781530479748.jpg";
import img4 from "@assets/IMG_20260612_164631307_1781530479750.jpg";
import img7 from "@assets/IMG_20260612_164404918_1781530479752.jpg";
import img9 from "@assets/IMG-20260604-WA0021_1781530479753.jpg";
import img10 from "@assets/IMG-20260604-WA0020_1781530479754.jpg";
import img13 from "@assets/IMG-20260604-WA0015_1781530479755.jpg";
import img14 from "@assets/IMG-20260604-WA0014_1781530479756.jpg";
import img15 from "@assets/IMG-20260604-WA0013_1781530479756.jpg";
import img16 from "@assets/IMG-20260530-WA0017_1781530479757.jpg";
import img19 from "@assets/IMG-20260215-WA0033_1781530479758.jpg";

const achievements = [
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Hackathons",
    subtitle: "30+ Participated",
    desc: "National and international including India AI Impact Buildathon, ET Gen AI Hackathon, GreenHack.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20"
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Internships",
    subtitle: "Multiple Experiences",
    desc: "AICTE × 1M1B Green Skills Internship, Codec Technologies, IIT Kanpur.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20"
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Certifications",
    subtitle: "Continuous Learning",
    desc: "Top 20 National Quant Finance Olympiad (IIT Guwahati), Power BI, SQL, IBM Linux, JP Morgan.",
    color: "text-blue-300",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  },
  {
    icon: <FlaskConical className="w-6 h-6" />,
    title: "Research & Innovation",
    subtitle: "Emerging Tech",
    desc: "Blockchain, AI for sustainability, voice detection, predictive analytics.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20"
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Sustainability",
    subtitle: "Green Tech Focus",
    desc: "EcoWise AI, AirSense, GreenHack — building for a greener planet.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20"
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Startup Initiatives",
    subtitle: "Entrepreneurship",
    desc: "Vision X, VisionX Nexus, and multiple products in development.",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    border: "border-sky-500/20"
  }
];

const photoStrip = [img1, img7, img9, img10, img13, img14, img15, img16, img4, img19];
const photoStrip2 = [...photoStrip].reverse();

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
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-96 h-64 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-16">
            <span className="inline-block px-3 py-1 mb-4 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">Achievements</span>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Milestones & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-300">recognition</span>.
            </h2>
            <p className="text-muted-foreground text-lg">The receipts of hard work and relentless building.</p>
          </motion.div>

          {/* Achievement Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`bg-card border ${item.border} rounded-xl p-6 hover:shadow-[0_0_25px_rgba(59,130,246,0.1)] transition-all`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${item.bg} ${item.color}`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold font-display mb-1">{item.title}</h3>
                <p className={`text-sm font-medium ${item.color} mb-3`}>{item.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Team Photo Strip */}
          <motion.div variants={itemVariants} className="mb-6">
            <h3 className="text-2xl font-bold font-display mb-2">Team <span className="text-primary">moments</span>.</h3>
            <p className="text-muted-foreground text-sm mb-8">Snapshots from our journey — hackathons, events, and milestones.</p>
          </motion.div>

          {/* Scrolling strip row 1 */}
          <div className="relative overflow-hidden mb-4 rounded-xl" style={{ maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}>
            <motion.div
              className="flex gap-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              style={{ width: "max-content" }}
            >
              {[...photoStrip, ...photoStrip].map((src, i) => (
                <div key={i} className="w-52 h-36 flex-shrink-0 rounded-xl overflow-hidden border border-border group">
                  <img
                    src={src}
                    alt={`Team moment ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Scrolling strip row 2 — reverse */}
          <div className="relative overflow-hidden rounded-xl" style={{ maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}>
            <motion.div
              className="flex gap-4"
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
              style={{ width: "max-content" }}
            >
              {[...photoStrip2, ...photoStrip2].map((src, i) => (
                <div key={i} className="w-52 h-36 flex-shrink-0 rounded-xl overflow-hidden border border-border group">
                  <img
                    src={src}
                    alt={`Team moment ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
