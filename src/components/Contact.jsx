import { useState } from 'react'
import { FaEnvelope, FaGithub } from 'react-icons/fa'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const newErrors = {}

    if (!form.name.trim()) newErrors.name = 'Name is required.'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Enter a valid email.'
    }
    if (!form.message.trim()) newErrors.message = 'Message is required.'

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    } else {
      setSent(false)
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>Contact</h2>
        <p className="center">
          Have a question or want to connect? Send me a message.
        </p>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
            />
            {errors.name && <small>{errors.name}</small>}

            <label>Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
            />
            {errors.email && <small>{errors.email}</small>}

            <label>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your message"
              rows="5"
            />
            {errors.message && <small>{errors.message}</small>}

            <button className="btn primary" type="submit">
              Send Message
            </button>

            {sent && <p className="success">Message submitted successfully!</p>}
          </form>

          <div className="contact-info">
            <h3>Connect With Me</h3>
            <a href="mailto:niak.maray@gmail.com">
              <FaEnvelope /> niak.maray@gmail.com
            </a>
            <a href="https://github.com/nmaray" target="_blank" rel="noreferrer">
              <FaGithub /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact