function Hero() {
  return (

    <section className="hero-section">

      <div className="hero-container">

        {/* Left Side */}

        <div className="hero-content">

          <p className="hero-welcome">
            Hello, Welcome 👋
          </p>

          <h1 className="hero-title">

            Hi, I'm
            <span className="hero-name">
              {" "}Vidhi Sharma
            </span>

          </h1>

          <h2 className="hero-role">

            AI Engineer | Machine Learning Enthusiast

          </h2>

          <p className="hero-description">

            Building intelligent AI-powered applications
            using Machine Learning, RAG systems and
            Generative AI.

          </p>

          <div className="hero-buttons">

            <a href="#projects">

              <button className="project-btn">

                View Projects

              </button>

            </a>


            <a
              href="/resume.pdf"
              download
            >

              <button className="resume-btn">

                Resume

              </button>

            </a>

          </div>

        </div>


        {/* Right Side */}

        <div className="hero-image">

          <img
            src="/profile.jpeg"
            alt="Vidhi Sharma"
            className="profile-image"
          />

        </div>

      </div>

    </section>

  )
}

export default Hero