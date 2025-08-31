import React, { useRef } from 'react';
import emailjs from 'emailjs-com';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Icons
import { MdEmail, MdPhone } from 'react-icons/md';
import { FaLinkedin } from 'react-icons/fa';
import { AiOutlineUser, AiOutlineMail } from 'react-icons/ai';
import { BiMessageDetail } from 'react-icons/bi';

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_lryy2zh',   // ✅ Your Gmail Service ID
        'template_r2sqtfd',  // ✅ Your Template ID
        form.current,
        '7QeA7TielQXFtp1L9'  // ✅ Your Public Key
      )
      .then(
        () => {
          toast.success('✅ Message sent successfully!', {
            position: 'top-right',
            autoClose: 3000,
            theme: 'dark',
          });
          form.current.reset();
        },
        (error) => {
          toast.error('❌ Failed to send message. Please try again.', {
            position: 'top-right',
            autoClose: 4000,
            theme: 'dark',
          });
          console.error(error);
        }
      );
  };

  return (
    <section id="contact" className="my-5 fade-up">
      <h3 className="mb-4 text-start">Contact</h3>
      <div className="row g-4">
        {/* Contact Info Card */}
        <div className="col-md-5">
          <div className="card card-dark p-4 card-hover">
            <h5 className="mb-3">Get in Touch</h5>
            <p className="small text-muted">
              I’m currently open to opportunities and collaborations. Let’s connect!
            </p>
            <ul className="list-unstyled mt-3">
              <li className="mb-3 d-flex align-items-center">
                <MdEmail className="me-2 text-primary" size={22} />
                <a className="glow-link" href="mailto:121103ysaisathwik@gmail.com">
                  121103ysaisathwik@gmail.com
                </a>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <MdPhone className="me-2 text-success" size={22} />
                <a className="glow-link" href="tel:+918977336414">
                  +91 8977336414
                </a>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <FaLinkedin className="me-2 text-info" size={22} />
                <a
                  className="glow-link"
                  href="https://www.linkedin.com/in/y-sai-sathwik-reddy-4b8218280/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Sathwik on LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-7">
          <form
            ref={form}
            onSubmit={sendEmail}
            className="card card-dark p-4 card-hover"
          >
            <h5 className="mb-3">Send a Message</h5>

            <div className="mb-3 input-group">
              <span className="input-group-text"><AiOutlineUser /></span>
              <input
                type="text"
                name="from_name"
                className="form-control"
                placeholder="Your Name"
                required
              />
            </div>

            <div className="mb-3 input-group">
              <span className="input-group-text"><AiOutlineMail /></span>
              <input
                type="email"
                name="from_email"
                className="form-control"
                placeholder="Your Email"
                required
              />
            </div>

            <div className="mb-3 input-group">
              <span className="input-group-text"><BiMessageDetail /></span>
              <textarea
                name="message"
                className="form-control"
                rows="4"
                placeholder="Write a message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              📩 Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Toast container */}
      <ToastContainer />
    </section>
  );
}

export default Contact;
