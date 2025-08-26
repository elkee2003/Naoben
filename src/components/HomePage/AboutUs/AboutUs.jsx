import './AboutUs.css';

const AboutUs = () => {
  return (
    <section
        id='aboutUs'
        className="aboutUs-wrapper"
    >
        <div className="paddings innerWidth flexColStart aboutUs-container">
            <h1 className="primaryText">Welcome to Naoben International Academy</h1>
            <p className="secondaryText">
                At Naoben International Academy, we believe that education is the foundation for a brighter future. 
            </p>
            
            <h3 className='sub-head'>
                Our Mission
            </h3>

            <div className='reasons'>
              <p>
                Our mission is to nurture confident, creative, and compassionate learners prepared to thrive in a dynamic world.
              </p>
            </div>

            <h3 className='sub-head'>
                Our Pride
            </h3>

            <div className='reasons'>
              <p>
                We are proud to provide a safe, supportive, and spiritually enriched environment where every child is valued 
                and encouraged to reach their full potential. Guided by the principle “In God We Stand”, we are committed to 
                excellence in academics, character development, and global citizenship.
              </p>
            </div>


            <div className='reasons'>
              <p>
                Whether you're a prospective parent, student, or just curious about who we are, we invite you to explore our website 
                and discover what makes Naoben International Academy a unique and inspiring place to learn and grow.

                Welcome to our family.
              </p>
              <p>- The Naoben International Academy Team</p>
            </div>
        </div>
    </section>
  );
};

export default AboutUs;