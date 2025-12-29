import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Github, Mail, Instagram } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container max-w-4xl mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About <span className="neon-text">AL Box</span></h1>
          <p className="text-xl text-muted-foreground">
            The story behind the smoothest AI experience on the web.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              AL Box was born from a desire to make cutting-edge AI technology as simple and intuitive as possible. We noticed that while AI was becoming more powerful, the interfaces remained clunky or gated behind expensive subscriptions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              We decided to change that. AL Box is designed to be your seamless AI companion—smart, fast, and always ready to help you navigate the complexities of modern life.
            </p>
          </div>
          <div className="relative">
             <img src="/images/logo.png" alt="AL Logo" className="w-64 h-64 mx-auto neon-glow rounded-full" />
             <div className="absolute inset-0 bg-accent/20 blur-3xl -z-10 rounded-full"></div>
          </div>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">The Creator</h2>
          <div className="bg-card border border-border p-8 md:p-12 rounded-2xl neon-glow text-center max-w-2xl mx-auto">
             <div className="w-32 h-32 bg-gradient-to-br from-accent to-secondary rounded-full mx-auto mb-8 shadow-2xl" />
             <h3 className="text-3xl font-bold mb-2">H-Ngomijana</h3>
             <p className="text-accent text-xl mb-6">Visionary Developer & AI Architect</p>
             <p className="text-muted-foreground text-lg mb-8">
               Dedicated to pushing the boundaries of what's possible in human-computer interaction. H-Ngomijana believes that the future of tech lies in accessibility and beauty.
             </p>
             <div className="flex justify-center gap-8">
               <a href="mailto:huguesblessy@gmail.com" className="text-muted-foreground hover:text-accent transition flex items-center gap-2">
                 <Mail className="w-6 h-6" /> <span>Email</span>
               </a>
               <a href="https://github.com/H-Ngomijana" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition flex items-center gap-2">
                 <Github className="w-6 h-6" /> <span>GitHub</span>
               </a>
               <a href="https://instagram.com/ngomijana_" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition flex items-center gap-2">
                 <Instagram className="w-6 h-6" /> <span>Instagram</span>
               </a>
             </div>
          </div>
        </section>

        <div className="text-center">
          <Link href="/">
            <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
