import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import { profile } from "../data/profile";

function Contact() {
  const [state, handleSubmit] = useForm("myegwqvo");

  if (state.succeeded) {
    return (
      <section id="contact" className="section contact-section">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-dot"></span>
            <h2>Let's Connect</h2>
          </div>

          <div className="contact-success">
            <div className="contact-success-icon">
              ✓
            </div>

            <h3>Message Sent Successfully</h3>

            <p>
              Thanks for reaching out. I'll get back to you as soon as possible.
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="send-button"
            >
              Send Another Message
            </button>
          </div>

        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-dot"></span>
          <h2>Let's Connect</h2>
        </motion.div>


        <div className="contact-grid">

          {/* Contact information */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <h3>Have a project or opportunity?</h3>

            <p>
              I'm always open to discussing software development
              opportunities, interesting projects, and new ideas.
            </p>


            <div className="contact-details">

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-icon">
                  <Mail size={18} />
                </div>

                <div>
                  <span>Email</span>
                  <strong>{profile.email}</strong>
                </div>
              </a>


              <div className="contact-detail">

                <div className="contact-icon">
                  <MapPin size={18} />
                </div>

                <div>
                  <span>Location</span>
                  <strong>Bhubaneswar, Odisha, India</strong>
                </div>

              </div>

            </div>

          </motion.div>


          {/* Contact form */}

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="name">
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                />

              </div>


              <div className="form-group">

                <label htmlFor="email">
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                />

                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />

              </div>

            </div>


            <div className="form-group">

              <label htmlFor="subject">
                Subject
              </label>

              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="How can I help?"
                required
              />

            </div>


            <div className="form-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>

              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
              />

            </div>


            {/* General error */}

            <ValidationError
              errors={state.errors}
            />


            <button
              type="submit"
              className="send-button"
              disabled={state.submitting}
            >

              {state.submitting ? (
                <>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={16} />
                </>
              )}

            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}

export default Contact;