import React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GithubIcon,
  WhatsappIcon,
  Linkedin02Icon,
  MailAtSign01Icon
} from '@hugeicons/core-free-icons'
import './Contact.css'

function Contact() {
  return (
    <div className="contact-section">

      <div className="contact-background">
        <div className="contact-glow contact-glow-one"></div>
        <div className="contact-glow contact-glow-two"></div>
        <div className="contact-glow contact-glow-three"></div>
      </div>

      <div className="contact-card">

        <div className="contact-content">

          <h2 className="text-2xl font-semibold contact-title">
            Let's Connect
          </h2>
          <div className="flex justify-center gap-3 mt-6">

            <a
              href="#"
              className="contact-social"
              aria-label="GitHub"
            >
              <HugeiconsIcon icon={GithubIcon} size={21} />
            </a>

            <a
              href="#"
              className="contact-social"
              aria-label="WhatsApp"
            >
              <HugeiconsIcon icon={WhatsappIcon} size={21} />
            </a>

            <a
              href="#"
              className="contact-social"
              aria-label="LinkedIn"
            >
              <HugeiconsIcon icon={Linkedin02Icon} size={21} />
            </a>

            <a
              href="#"
              className="contact-social"
              aria-label="Email"
            >
              <HugeiconsIcon icon={MailAtSign01Icon} size={21} />
            </a>

          </div>

        </div>
      </div>

    </div>
  )
}

export default Contact