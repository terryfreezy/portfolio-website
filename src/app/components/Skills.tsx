import { motion } from "motion/react";

export function Skills() {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Figma"],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      category: "Mobile & Backend",
      skills: ["Java", "Android Studio", "MySQL", "Logisim", "REST APIs"],
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      category: "Web3 & Blockchain",
      skills: ["Solana", "Smart Contracts", "Decentralized AI", "Web3.js", "Token Integration"],
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Skills & Ecosystems
          </h2>
          <p className="text-muted-foreground">
            A versatile tech stack spanning web, mobile, and blockchain
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`h-1 w-12 bg-gradient-to-r ${category.gradient} rounded-full`} />
                <h3 className="text-xl">{category.category}</h3>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05, duration: 0.4 }}
                    whileHover={{ x: 4 }}
                    className="px-4 py-3 bg-card/50 backdrop-blur-sm border border-border rounded-lg hover:border-purple-500/50 transition-all cursor-default"
                  >
                    <span className="text-foreground">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
