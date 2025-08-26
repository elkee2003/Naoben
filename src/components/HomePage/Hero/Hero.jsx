import { useState, useEffect, useMemo, useRef } from 'react';
import gsap from "gsap";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Hero.css";

// Custom hook to get screen size category
const useScreenCategory = () => {
  const [category, setCategory] = useState("large");

  useEffect(() => {
    const checkCategory = () => {
      const width = window.innerWidth;
      if (width >= 1100) setCategory("large");
      else if (width >= 500) setCategory("medium");
      else setCategory("small");
    };

    checkCategory();
    window.addEventListener("resize", checkCategory);
    return () => window.removeEventListener("resize", checkCategory);
  }, []);

  return category;
};

const Hero = () => {
  const textRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const screenCategory = useScreenCategory();

   // Define different sets for large / medium / small
  const mediaSets = useMemo(() => {
    return {
      large: [
        { type: "video", src: "/NaobenStudTeach.mp4" },
        { type: "image", src: "/NaobenPupilWriting.png" },
        { type: "image", src: "/NaobenStudentsPainting.png" },
      ],
      medium: [
        { type: "video", src: "/NaobenStudTeach.mp4" },
        { type: "image", src: "/NaobenPupilWriting.png" },
        { type: "image", src: "/NaobenStudentsPainting.png" },
      ],
      small: [
        { type: "video", src: "/NaobenStudTeach.mp4" },
        { type: "image", src: "/NaobenPupilWriting.png" },
        { type: "image", src: "/NaobenStudentsPainting.png" },
      ],
    };
  }, []);

  const media = mediaSets[screenCategory] || [];

  // Background changer (images auto-change, videos wait for `ended`)
  useEffect(() => {
    if (!media.length) return;

    const current = media[currentIndex];

    let timeoutId;

    if (current.type === "image") {
      // Change after 4s for images
      timeoutId = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % media.length);
      }, 4000);
    }

    return () => clearTimeout(timeoutId);
  }, [currentIndex, media]);

  const currentMedia = media[currentIndex];

  useEffect(() => {
    if (!textRef.current) return;

    // Split text into spans for staggered animation
    const chars = textRef.current.querySelectorAll("span, :not(span)");

    gsap.fromTo(
      chars,
      { opacity: 0, y: 50 },   // starting state
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.5           // each letter/word comes in one after the other
      }
    );
  }, []);

  return (
    <div
      id="hero"
      className="hero-background"
    >


      {/* Show either video or image */}
      {currentMedia?.type === "video" ? (
        <video
          key={currentMedia.src}
          src={currentMedia.src}
          autoPlay
          muted
          loop={false}
          playsInline
          className="hero-media"
          onEnded={() => setCurrentIndex((prev) => (prev + 1) % media.length)}
        />
      ) : (
        <div
          key={currentMedia.src}
          className="hero-media"
          style={{ backgroundImage: `url(${currentMedia.src})` }}
        />
      )}
      
      {/* Write up section */}
      <div 
        ref={textRef}
        className="writeup-container"
      >
        Welcome<span> To</span> Naoben<span> International School</span>
      </div>

      {/* Hero Overlay */}
      <div className="hero-Overlay" />

      {/* Button container */}
      <div className="hero-book-session-container">
        {/* Mail with subject and body */}
        <a
            href="mailto:ivanoceanoltd@gmail.com?subject=Consultation%20Request&body=Hi%20Ivanoceano%2C%0AI%20would%20like%20to%20book%20a%20consultation.%20Please%20get%20back%20to%20me%20with%20available%20times."
            className="hero-button"
            >
            Book a consultation
        </a>
        {/* <a
            href="mailto:ivanoceanoltd@gmail.com"
            className="hero-button"
        >
            Book a consultation
        </a> */}
      </div>

      {/* Social Media accounts */}
      {/* <div className="hero-socialmedia-container">
        <a
          href="https://www.instagram.com/answer_ace?igsh=djJ6OGhqdmVzNGdx"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram className="social-media-icon" />
        </a>
        <a
          href="https://x.com/answer_ace"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaXTwitter className="social-media-icon" />
        </a>
      </div> */}
    </div>
  );
};

export default Hero;