import './ContactUs.css';
import { MdEmail } from "react-icons/md";

const AboutUs = () => {
  return (
    <section
        id='contactUs'
        className="contactUs-wrapper"
    >
        <div className="paddings innerWidth flexColStart contactUs-container">
          <h1 className="primaryText">Contact Us</h1>
          <div className='contactUs-row'>
            <MdEmail className="contact-icon" />
            <p>naoben@gmail.com.needed</p>
          </div>
        </div>
    </section>
  );
};

export default AboutUs;