import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-[100dvh] pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background glow effects */}
      <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Student Innovation Team
              </span>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-display leading-[1.1] mb-6">
                Building digital products & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">intelligent solutions.</span>
              </h1>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
                A multidisciplinary student innovation team specializing in AI, Full Stack Development, Blockchain, Data Analytics, and Cybersecurity — turning ideas into impactful digital products.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="pl-10 h-12 bg-card/50 border-border focus-visible:ring-primary/50"
                />
              </div>
              <Button size="lg" className="h-12 px-8 font-medium shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-shadow">
                Connect With Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative hidden lg:block h-[600px]"
          >
            {/* Team member floating cards */}
            <motion.div 
              variants={cardVariants}
              className="absolute top-10 right-10 z-30"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="bg-card/80 backdrop-blur-md border border-border rounded-xl p-4 shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-lg">
                  NG
                </div>
                <div>
                  <p className="font-bold text-sm">Neeraj Gahlout</p>
                  <p className="text-xs text-muted-foreground">Co-Founder, DATA/WEB</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={cardVariants}
              className="absolute top-1/3 left-0 z-20"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="bg-card/80 backdrop-blur-md border border-border rounded-xl p-4 shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">
                  DR
                </div>
                <div>
                  <p className="font-bold text-sm">Dipin Roka</p>
                  <p className="text-xs text-muted-foreground">Web Dev & AI</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={cardVariants}
              className="absolute bottom-1/4 right-20 z-10"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="bg-card/80 backdrop-blur-md border border-border rounded-xl p-4 shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center font-bold text-lg">
                  PD
                </div>
                <div>
                  <p className="font-bold text-sm">Prince Dubey</p>
                  <p className="text-xs text-muted-foreground">Co-Founder, ML/BI</p>
                </div>
              </div>
            </motion.div>

            {/* Stat card */}
            <motion.div 
              variants={cardVariants}
              className="absolute bottom-10 left-10 z-40"
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              <div className="bg-gradient-to-br from-primary/20 to-blue-500/20 backdrop-blur-xl border border-primary/30 rounded-2xl p-6 shadow-2xl max-w-xs">
                <p className="text-3xl font-display font-bold text-white mb-2">10+</p>
                <p className="text-sm font-medium text-primary-100">Hackathons — National & International</p>
              </div>
            </motion.div>
            
            {/* Connecting lines abstract SVG */}
            <svg className="absolute inset-0 w-full h-full text-border/50" preserveAspectRatio="none">
              <path d="M100 100 Q 200 50 300 150 T 400 200" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <path d="M150 250 Q 250 300 350 200 T 450 100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <path d="M50 400 Q 150 350 250 450 T 350 300" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
