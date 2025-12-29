import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { MessageSquare, Zap, Cpu, Sparkles, Shield, Globe } from "lucide-react";
import { Link } from "wouter";

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const features = [
    {
      icon: MessageSquare,
      title: "Real-time Free Chat",
      description: "Experience lag-free, instantaneous responses with our optimized neural processing core. No credit cards, no limits, just pure intelligence."
    },
    {
      icon: Zap,
      title: "Hyper-speed Reasoning",
      description: "Powered by the next generation of LLMs, delivering complex analysis in milliseconds. Perfect for coding, creative writing, and deep research."
    },
    {
      icon: Cpu,
      title: "Advanced Neural Context",
      description: "Our AI remembers your conversation flow across thousands of tokens, maintaining perfect context and understanding of your intent."
    },
    {
      icon: Sparkles,
      title: "Multi-modal Creativity",
      description: "Generate images, analyze data, and write code all within a single chat window. The ultimate creative multi-tool for the modern era."
    },
    {
      icon: Shield,
      title: "Privacy-First Architecture",
      description: "Your data is encrypted end-to-end. We believe intelligence shouldn't come at the cost of your personal privacy."
    },
    {
      icon: Globe,
      title: "Global Knowledge Base",
      description: "Trained on the vast expanse of human knowledge, updated in real-time to provide the most current information available."
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Realistic <span className="neon-text">AL Features</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the next generation of AI capabilities. Built for speed, precision, and the future of human-machine collaboration.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src="/images/feature-main.png" 
              alt="Futuristic AI Interface" 
              className="rounded-2xl border border-border shadow-2xl neon-glow"
            />
          </motion.div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-6">Future Generation Intelligence</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              AL isn't just another chatbot. It's a fundamental shift in how we interact with information. By leveraging decentralized computing and advanced transformer architectures, we provide a level of responsiveness previously thought impossible.
            </p>
            <Link href="/">
              <Button className="w-fit bg-accent hover:bg-accent/90 text-accent-foreground neon-glow-hover px-8 py-6 text-lg font-semibold">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {features.map((feature, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="bg-card border-border hover:border-accent transition p-8 neon-glow-hover h-full">
                <feature.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
