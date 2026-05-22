function About() {
  return (
    <section
      id="about"
      className="about-section"
    >
      <h1 className="heading">
        About Me
      </h1>

      <div className="card max-w-5xl mx-auto">

        <p className="text-gray-300 leading-8 text-lg">

          Hello! I'm <span className="text-cyan-400 font-semibold">
          Vidhi Sharma
          </span>, an AI Engineer and aspiring Machine Learning Engineer passionate
          about building intelligent systems that solve real-world problems through
          technology and innovation.

          <br/><br/>

          I have hands-on experience in Machine Learning, Deep Learning,
          Generative AI, Retrieval-Augmented Generation (RAG), and AI application
          development. I enjoy transforming ideas into practical solutions and
          creating applications that improve user experiences through automation
          and intelligent decision-making.

          <br/><br/>

          During my internship at <span className="text-cyan-400 font-semibold">
          Kunwer.ai
          </span>, I worked on AI-powered products and NFC-based applications,
          integrated frontend systems with Flask and AWS backends, and gained
          practical exposure to AI APIs, model fine-tuning, deployment, and
          scalable system development.

          <br/><br/>

          I have also developed projects such as
          <span className="text-cyan-400 font-semibold">
          {" "}VidoGenie
          </span>,
          an AI-powered podcast and invitation video generation platform,
          and
          <span className="text-cyan-400 font-semibold">
          {" "}WellBot
          </span>,
          a RAG-based healthcare chatbot designed to deliver accurate and
          context-aware responses.

          <br/><br/>

          I am continuously learning and exploring emerging technologies in
          Artificial Intelligence, Agentic AI systems, and modern application
          development, with the goal of creating impactful and scalable solutions.

        </p>

      </div>
    </section>
  )
}

export default About