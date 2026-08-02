import React, { useRef } from 'react';
import emailjs from 'emailjs-com';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { SiGmail, SiLinkedin, SiGithub, SiLeetcode, SiHackerrank } from 'react-icons/si';
import { FaPhoneAlt, FaPaperPlane } from 'react-icons/fa';
import { AiOutlineUser, AiOutlineMail } from 'react-icons/ai';
import { BiMessageDetail } from 'react-icons/bi';
import profile from './profile';

const channels = [
  {
    icon: <SiGmail />,
    brand: 'gmail',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`
  },
  {
    icon: <FaPhoneAlt />,
    brand: 'phone',
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`
  },
  {
    icon: <SiLinkedin />,
    brand: 'linkedin',
    label: 'LinkedIn',
    value: 'Y. Sai Sathwik Reddy',
    href: profile.links.linkedin,
    external: true
  },
  {
    icon: <SiGithub />,
    brand: 'github',
    label: 'GitHub',
    value: 'ysaisathwik',
    href: profile.links.github,
    external: true
  },
  {
    icon: <SiLeetcode />,
    brand: 'leetcode',
    label: 'LeetCode',
    value: 'ysaisathwik',
    href: profile.links.leetcode,
    external: true
  },
  {
    icon: <SiHackerrank />,
    brand: 'hackerrank',
    label: 'HackerRank',
    value: '121103ysaisathwik',
    href: profile.links.hackerrank,
    external: true
  }
];

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_lryy2zh',
        'template_r2sqtfd',
        form.current,
        '7QeA7TielQXFtp1L9'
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
      <h3>Contact</h3>
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card card-dark p-4 card-hover h-100">
            <h5 className="mb-2">Get in Touch</h5>
            <p className="small text-muted">
              I’m currently open to SDE internships, full-time roles and collaborations.
              Let’s connect!
            </p>

            <ul className="list-unstyled contact-list mt-3 mb-0">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    className="contact-row"
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <span className={`contact-icon brand-${c.brand}`}>{c.icon}</span>
                    <span className="contact-text">
                      <span className="contact-label">{c.label}</span>
                      <span className="contact-value">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-lg-7">
          <form
            ref={form}
            onSubmit={sendEmail}
            className="card card-dark p-4 card-hover h-100"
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
                rows="5"
                placeholder="Write a message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              <FaPaperPlane className="me-2" />
              Send Message
            </button>
          </form>
        </div>
      </div>

      <ToastContainer />
    </section>
  );
}

export default Contact;
