import { motion } from "motion/react";
import { Code2, Database, Blocks } from "lucide-react";

export function About() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm a Computer Science student with a passion for practical problem-solving that spans
              from architecting complex database structures to competing in fast-paced blockchain hackathons.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey combines academic rigor with real-world impact—building intuitive user interfaces,
              developing native mobile applications, and actively contributing to the Web3 ecosystem through
              hackathons and developer bounties on platforms like Superteam Earn and Algora.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Code2,
              title: "Web Development",
              description: "Crafting responsive, performant applications with React, Next.js, and modern JavaScript"
            },
            {
              icon: Database,
              title: "Backend & Mobile",
              description: "Building robust Android apps with Java and designing scalable database architectures"
            },
            {
              icon: Blocks,
              title: "Web3 Ecosystem",
              description: "Pioneering decentralized solutions on Solana with smart contracts and dApps"
            }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="p-6 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border rounded-lg hover:border-purple-500/50 transition-colors"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
