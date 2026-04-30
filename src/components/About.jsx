import { motion } from 'framer-motion'

const skills = [
  'Coding',
  'Front End',
  'Back End',
  'Marketing',
  'Website Maintenance',
  'Graphics',
  'Social Platforms',
  'Data Entry',
]

function About() {
  return (
    <section id="about" className="section">
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2>About Me</h2>
        <p>
          I am a Digital Media student on the Web and Social Platforms track
          with an interest in creating engaging online experiences. I enjoy
          working with websites, social media platforms, graphics, and digital
          content.
        </p>
        <p>
          My goal is to combine technical skills, creativity, and marketing
          knowledge to build user-friendly websites and support strong digital
          communication.
        </p>

        <div className="skills">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default About