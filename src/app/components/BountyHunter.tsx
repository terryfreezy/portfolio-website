import { motion } from "motion/react";
import { Trophy, Zap, Target, Award } from "lucide-react";

export function BountyHunter() {
  const achievements = [
    {
      icon: Trophy,
      title: "Superteam Earn",
      description: "Active participant completing Web3 bounties and contributing to the Solana ecosystem",
      highlight: "10+ Bounties Completed"
    },
    {
      icon: Zap,
      title: "Algora Platform",
      description: "Solving open-source challenges and earning rewards for quality code contributions",
      highlight: "Top Contributor"
    },
    {
      icon: Target,
      title: "Hackathon Veteran",
      description: "Built personal AI agents, TokenTon integrations, and participated in Nosana x ElizaOS challenges",
      highlight: "5+ Hackathons"
    },
    {
      icon: Award,
      title: "Decentralized AI",
      description: "Pioneering the intersection of AI and blockchain with agent-based solutions",
      highlight: "Innovation Focus"
    }
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-background to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-600/10 to-cyan-600/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-full mb-6">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400">Web3 Bounty Hunter</span>
          </div>

          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Active in the Web3 Arena
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Competing in hackathons, completing bounties, and building cutting-edge decentralized applications
            across multiple platforms and ecosystems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border rounded-lg hover:border-purple-500/50 transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <achievement.icon className="w-6 h-6 text-purple-400" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl">{achievement.title}</h3>
                    <span className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-full text-sm text-purple-300">
                      {achievement.highlight}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{achievement.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 p-8 bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border border-purple-500/20 rounded-lg"
        >
          <h3 className="text-2xl mb-4 text-center">Recent Hackathon Highlights</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Personal AI Agents
              </div>
              <p className="text-muted-foreground">Building autonomous blockchain-aware agents</p>
            </div>
            <div>
              <div className="text-3xl mb-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                TokenTon Integration
              </div>
              <p className="text-muted-foreground">Cross-chain token solutions</p>
            </div>
            <div>
              <div className="text-3xl mb-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Nosana x ElizaOS
              </div>
              <p className="text-muted-foreground">Decentralized AI infrastructure</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
