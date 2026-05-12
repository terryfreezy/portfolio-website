import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "MathPlay - Early Learning Platform",
      category: "Education • Web Development",
      description: "An interactive mathematics learning platform designed for early childhood education (ages 1-5), featuring gamified lessons and engaging UI/UX elements.",
      challenge: "Create an intuitive, age-appropriate interface that makes learning math fun and accessible for very young children while providing progress tracking for parents.",
      solution: "Built with React and modern web technologies, featuring colorful interactive elements, animation-driven feedback, and a reward system that keeps children engaged while learning fundamental math concepts.",
      tech: ["React", "Tailwind CSS", "Motion", "Interactive UI/UX"],
      gradient: "from-pink-500 to-rose-500",
      link: "#",
      github: "#"
    },
    {
      title: "CS Academy - Learning Management System",
      category: "Education • Mobile Development",
      description: "A comprehensive e-learning application for computer science students, built natively for Android with a focus on course management, progress tracking, and interactive coding challenges.",
      challenge: "Develop a robust, offline-capable mobile learning platform that handles complex course structures, code execution, and multimedia content efficiently on Android devices.",
      solution: "Engineered using Java and Android Studio with a clean architecture pattern, implementing local database caching with MySQL for offline access, integrated code editor, and real-time progress synchronization.",
      tech: ["Java", "Android Studio", "MySQL", "Material Design"],
      gradient: "from-blue-500 to-cyan-500",
      link: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-muted-foreground">
            Building impactful solutions across web and mobile platforms
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group"
            >
              <div className="p-8 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm border border-border rounded-lg hover:border-purple-500/50 transition-all">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className={`inline-block px-3 py-1 bg-gradient-to-r ${project.gradient} bg-opacity-10 border border-purple-500/30 rounded-full text-sm mb-3`}>
                      {project.category}
                    </div>
                    <h3 className="text-3xl mb-2">{project.title}</h3>
                    <p className="text-lg text-muted-foreground">{project.description}</p>
                  </div>

                  <div className="flex gap-3">
                    <motion.a
                      href={project.link}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-purple-500/20 transition-colors"
                      aria-label="View project"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-purple-500/20 transition-colors"
                      aria-label="View on GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </motion.a>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="mb-2 text-purple-400">Challenge</h4>
                    <p className="text-muted-foreground">{project.challenge}</p>
                  </div>
                  <div>
                    <h4 className="mb-2 text-cyan-400">Solution</h4>
                    <p className="text-muted-foreground">{project.solution}</p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 text-sm text-muted-foreground">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-secondary/50 border border-border rounded-md text-sm hover:border-purple-500/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
