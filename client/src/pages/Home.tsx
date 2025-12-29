import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Zap, Brain, MessageSquare, Github, Linkedin, Mail, ExternalLink } from "lucide-react";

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
          <div className="flex items-center gap-2">
            <img src="/images/ai-avatar.png" alt="Free Chat AI" className="w-10 h-10" />
            <span className="text-xl font-bold neon-text">Free Chat AI</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#features" className="hover:text-accent transition">Features</a>
            <a href="#about" className="hover:text-accent transition">About</a>
            <a href="#vision" className="hover:text-accent transition">Vision</a>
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
              src="/images/ai-avatar.png"
              alt="Free Chat AI"
              className="w-24 h-24 mx-auto mb-6 float-animation"
            />
          </motion.div>

          <motion.h1 variants={itemVariants} className="mb-4">
            Free Chat <span className="neon-text">AI Box</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-muted-foreground mb-8">
            Your seamless AI companion. Smart, fast, and always ready.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="https://smooth-ai-chat--huguesblessy.replit.app" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground neon-glow-hover px-8 py-6 text-lg font-semibold"
              >
                Start Using AI <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="border-accent text-accent hover:bg-accent/10 px-8 py-6 text-lg font-semibold"
            >
              Learn More
            </Button>
          </motion.div>

          {/* Feature Pills */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
            <div className="px-4 py-2 bg-card border border-border rounded-full text-sm">
              <span className="neon-text">✨</span> Smooth Conversations
            </div>
            <div className="px-4 py-2 bg-card border border-border rounded-full text-sm">
              <span className="neon-text">⚡</span> Powered by Copilot
            </div>
            <div className="px-4 py-2 bg-card border border-border rounded-full text-sm">
              <span className="neon-text">🚀</span> Instant Responses
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-card/30 border-t border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need for intelligent conversations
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
                icon: MessageSquare,
                title: "Smart Conversations",
                description: "Engage in natural, context-aware conversations with advanced AI understanding.",
              },
              {
                icon: Brain,
                title: "Intelligent Responses",
                description: "Get accurate, thoughtful answers powered by cutting-edge language models.",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Instant responses without delays. Experience seamless real-time interactions.",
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
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 border-t border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Simple, intuitive, and powerful
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { step: "1", title: "Ask", description: "Type your question or prompt" },
              { step: "2", title: "Process", description: "AI analyzes your input" },
              { step: "3", title: "Generate", description: "Smart response creation" },
              { step: "4", title: "Deliver", description: "Instant answer received" },
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariants} className="text-center">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 neon-glow">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card/30 border-t border-border">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6">About Free Chat AI Box</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Free Chat AI Box is a modern, accessible AI companion designed to make intelligent conversations available to everyone. Built with cutting-edge technology and a focus on user experience, we're committed to providing fast, accurate, and helpful AI interactions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our mission is to democratize AI technology, making it seamless and intuitive for users of all backgrounds. Whether you need quick answers, creative assistance, or technical support, Free Chat AI Box is here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-20 border-t border-border">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6">Our Vision</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We envision a future where AI is not just a tool, but a trusted companion that understands context, respects privacy, and empowers users to achieve their goals. Our long-term vision includes continuous improvement in response quality, expanded capabilities, and a thriving community of users.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                { title: "Continuous Improvement", description: "Constantly evolving AI models and features" },
                { title: "Community-Driven", description: "Building with user feedback and collaboration" },
                { title: "Ethical AI", description: "Responsible, transparent, and accessible technology" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 bg-card border border-border rounded-lg"
                >
                  <h3 className="font-bold mb-2 text-accent">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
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
            <h2 className="mb-12">Meet the Creator</h2>
            <Card className="bg-background border-border p-12 neon-glow max-w-md mx-auto">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-secondary rounded-full mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-2">Ngomijana H</h3>
              <p className="text-accent mb-4">Creator & Developer</p>
              <p className="text-muted-foreground mb-8">
                Passionate about building innovative AI solutions that make technology accessible and user-friendly.
              </p>
              <div className="flex gap-4 justify-center">
                <a
                  href="https://instagram.com/ngomijana_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition"
                >
                  <span className="text-sm">Instagram</span>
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
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Mail, label: "Email", value: "Contact us" },
                { icon: Github, label: "GitHub", value: "Follow us" },
                { icon: Linkedin, label: "LinkedIn", value: "Connect" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 bg-card border border-border rounded-lg hover:border-accent transition"
                >
                  <item.icon className="w-8 h-8 text-accent mx-auto mb-4" />
                  <h3 className="font-bold mb-2">{item.label}</h3>
                  <p className="text-sm text-muted-foreground">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent/10 to-secondary/10 border-t border-border">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6">Ready to Experience AI?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start your journey with Free Chat AI Box today. It's free, fast, and always ready to help.
            </p>
            <a href="https://smooth-ai-chat--huguesblessy.replit.app" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground neon-glow-hover px-8 py-6 text-lg font-semibold"
              >
                Start Using AI Now <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </a>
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
                <li><a href="#features" className="hover:text-accent transition">Features</a></li>
                <li><a href="#" className="hover:text-accent transition">Pricing</a></li>
                <li><a href="#" className="hover:text-accent transition">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-accent transition">About</a></li>
                <li><a href="#vision" className="hover:text-accent transition">Vision</a></li>
                <li><a href="#" className="hover:text-accent transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition">Privacy</a></li>
                <li><a href="#" className="hover:text-accent transition">Terms</a></li>
                <li><a href="#" className="hover:text-accent transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://instagram.com/ngomijana_" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition">Instagram</a></li>
                <li><a href="#" className="hover:text-accent transition">Twitter</a></li>
                <li><a href="#" className="hover:text-accent transition">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Free Chat AI Box. All rights reserved. Built with passion by Ngomijana H.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
