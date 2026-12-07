import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import BrandLogo, { socials } from "./BrandLogo";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:deepakkannika2@gmail.com" data-cursor="disable" className="contact-mail">
                <BrandLogo brand="gmail" size={26} />
                deepakkannika2@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+918122766882" data-cursor="disable">
                +91 81227 66882
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            {socials.map((s) => (
              <a
                key={s.brand}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                <BrandLogo brand={s.brand} size={30} />
                {s.label} <MdArrowOutward />
              </a>
            ))}
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Deepak K</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
