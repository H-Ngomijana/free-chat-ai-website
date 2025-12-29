import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Vision() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container max-w-4xl mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our <span className="neon-text">Deep Vision</span></h1>
          <p className="text-xl text-muted-foreground">
            Bridging the gap between human creativity and artificial intelligence.
          </p>
        </motion.div>

        <motion.div 
          className="mb-16 rounded-2xl overflow-hidden border border-border neon-glow"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img src="/images/vision-main.png" alt="Futuristic Vision" className="w-full h-auto" />
        </motion.div>

        <div className="prose prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-accent mb-6">Democratizing Intelligence</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our vision starts with a simple premise: advanced artificial intelligence should be accessible to everyone, regardless of their background or financial status. We are building AL to be the first truly open, powerful, and free AI companion that respects user sovereignty and privacy.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-accent mb-6">The Future of Interaction</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              In the coming years, we see AL evolving from a text-based interface into a proactive partner. Imagine an AI that doesn't just respond to commands but anticipates needs, assists in complex decision-making, and serves as a personalized bridge to the world's knowledge.
            </p>
          </section>

          <section className="mb-12 grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-card border border-border rounded-xl">
              <h3 className="text-xl font-bold mb-4">Ethical Foundation</h3>
              <p className="text-muted-foreground">We are committed to transparent AI development. Every algorithm and update is designed with safety and ethics at its core, ensuring AL remains a force for good in the digital age.</p>
            </div>
            <div className="p-8 bg-card border border-border rounded-xl">
              <h3 className="text-xl font-bold mb-4">Global Reach</h3>
              <p className="text-muted-foreground">Language and location should never be barriers. Our roadmap includes expanding AL's capabilities to every language and culture on Earth, fostering global collaboration.</p>
            </div>
          </section>

          <div className="text-center mt-16">
            <Link href="/">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-xl font-bold neon-glow-hover">
                Return to Mission Control
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
