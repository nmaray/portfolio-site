import { motion } from 'framer-motion'
import projects from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="section alt">
      <div className="container">
        <h2>Projects</h2>
        <p className="center">Here are a few projects I have worked on.</p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.github} target="_blank">
                  GitHub
                </a>

                {project.live && (
                  <a href={project.live} target="_blank">
                    Live Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects