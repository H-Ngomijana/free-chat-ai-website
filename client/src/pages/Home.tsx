import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Zap, Brain, MessageSquare, Github, Linkedin, Mail, ExternalLink, Cpu, Sparkles } from "lucide-react";
import { Link } from "wouter";

/**
 * Design Philosophy: Futuristic Neon Dark Mode
 * - Dark background (#0A0E27) with neon pink (#FF1493) and purple (#9D4EDD) accents
 * - Smooth animations reflecting "Smooth Conversations" tagline
 * - Premium typography with Space Grotesk for headings, Inter for body
 * - Neon glow effects on interactive elements
 */

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <img src="/images/logo.png" alt="AL Box" className="w-10 h-10 rounded-full border border-accent neon-glow" />
            <span className="text-xl font-bold neon-text">AL Box</span>
          </Link>
          <div className="hidden md:flex gap-8">
            <Link href="/features" className="hover:text-accent transition">Features</Link>
            <Link href="/about" className="hover:text-accent transition">About</Link>
            <Link href="/vision" className="hover:text-accent transition">Vision</Link>
            <a href="#contact" className="hover:text-accent transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/images/hero-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.4,
          }}
        />

        {/* Content */}
        <motion.div
          className="relative z-10 container max-w-4xl mx-auto px-4 text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <img
              src="/images/logo.png"
              alt="AL Box"
              className="w-24 h-24 mx-auto mb-6 float-animation rounded-full border-2 border-accent neon-glow"
            />
          </motion.div>

          <motion.h1 variants={itemVariants} className="mb-4">
            Free chat <span className="neon-text">AI</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-muted-foreground mb-8">
            Your seamless AI companion. Smart, fast, and always ready for the future.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="https://smooth-ai-chat--huguesblessy.replit.app/chat/7" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground neon-glow-hover px-8 py-6 text-lg font-semibold"
              >
                Start using AL <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </a>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10 px-8 py-6 text-lg font-semibold"
              >
                Learn More
              </Button>
            </Link>
          </motion.div>

          {/* Feature Pills */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
            <div className="px-4 py-2 bg-card border border-border rounded-full text-sm">
              <span className="neon-text">✨</span> Future Gen Intelligence
            </div>
            <div className="px-4 py-2 bg-card border border-border rounded-full text-sm">
              <span className="neon-text">⚡</span> Neural Speed
            </div>
            <div className="px-4 py-2 bg-card border border-border rounded-full text-sm">
              <span className="neon-text">🚀</span> Instant Evolution
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Preview Section */}
      <section id="features" className="py-20 bg-card/30 border-t border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Futuristic Features</h2>
            <p className="text-lg text-muted-foreground">
              Built with the next generation of AI technology
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Cpu,
                title: "Neural Core",
                description: "Deep processing power for complex problem solving and creative thinking.",
              },
              {
                icon: Sparkles,
                title: "Creative Engine",
                description: "Generate stunning visuals and prose with unprecedented artistic flair.",
              },
              {
                icon: Zap,
                title: "Warp Speed",
                description: "Zero latency responses powered by our edge computing network.",
              },
            ].map((feature, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="bg-background border-border hover:border-accent transition p-8 neon-glow-hover">
                  <feature.icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-12">
            <Link href="/features">
              <Button variant="ghost" className="text-accent hover:text-accent/80">
                View All Future Features →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Vision Preview Section */}
      <section id="vision" className="py-20 border-t border-border">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6">The AL Vision</h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We're not just building a tool; we're crafting the future of human-AI synergy. Our vision is a world where everyone has a genius-level companion in their pocket.
            </p>
            <Link href="/vision">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-semibold neon-glow-hover">
                Explore Our Vision
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Creator Section */}
      <section className="py-20 bg-card/30 border-t border-border">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-12">Meet the Visionary</h2>
            <Card className="bg-background border-border p-12 neon-glow max-w-md mx-auto">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-secondary rounded-full mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-2">H-Ngomijana</h3>
              <p className="text-accent mb-4">Creator & Architect</p>
              <p className="text-muted-foreground mb-8">
                Building the future of accessible AI. Dedicated to smooth, smart, and beautiful technology.
              </p>
              <div className="flex gap-4 justify-center">
                <a
                  href="https://github.com/H-Ngomijana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition flex items-center gap-1"
                >
                  <Github className="w-4 h-4" /> <span>GitHub</span>
                </a>
                <a
                  href="https://instagram.com/ngomijana_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition flex items-center gap-1"
                >
                   <span>Instagram</span>
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-border">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-12">Get in Touch</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              {[
                { icon: Mail, label: "Email", value: "huguesblessy@gmail.com", href: "mailto:huguesblessy@gmail.com" },
                { icon: Github, label: "GitHub", value: "H-Ngomijana", href: "https://github.com/H-Ngomijana" },
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 bg-card border border-border rounded-xl hover:border-accent transition group"
                >
                  <item.icon className="w-10 h-10 text-accent mx-auto mb-4 group-hover:scale-110 transition" />
                  <h3 className="font-bold mb-2">{item.label}</h3>
                  <p className="text-sm text-muted-foreground break-all">{item.value}</p>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-card/30">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/features" className="hover:text-accent transition">Features</Link></li>
                <li><a href="#" className="hover:text-accent transition">Pricing</a></li>
                <li><a href="#" className="hover:text-accent transition">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-accent transition">About</Link></li>
                <li><Link href="/vision" className="hover:text-accent transition">Vision</Link></li>
                <li><a href="#" className="hover:text-accent transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">Privacy</a></li>
                <li><a href="#" className="hover:text-accent transition">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://instagram.com/ngomijana_" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">Instagram</a></li>
                <li><a href="https://github.com/H-Ngomijana" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 AL Box. All rights reserved. Built with passion by H-Ngomijana.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
