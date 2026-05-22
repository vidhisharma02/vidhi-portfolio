function Projects() {

const projects = [

{
title:"VidoGenie",

tech:"Generative AI | Flask | Automation",

description:
"An AI-powered platform that generates podcasts and personalized invitation videos using prompt-based script generation, text-to-speech, and automated media processing.",

features:[

"AI script generation",
"Voice narration",
"Automated video creation",
"End-to-end workflow automation"

],

link:"https://vidogenie.in"

},

{
title:"WellBot",

tech:"RAG | FAISS | LLM | Flask",

description:
"A healthcare chatbot built using Retrieval-Augmented Generation (RAG) that combines LLMs with vector-based document retrieval for accurate responses.",

features:[

"FAISS vector search",
"Document embeddings",
"Real-time responses",
"Context-aware answers"

],

},

{
title:"TableTap",

tech:"NFC | Flask | AWS",

description:
"A smart restaurant menu and ordering application using NFC technology to provide faster and more interactive customer experiences.",

features:[

"NFC integration",
"Dynamic menu system",
"Backend APIs",
"Scalable architecture"

],

link:"https://play.google.com/store/apps/details?id=com.kunwwer.ai.MenuTag"

}

]

return(

<section
id="projects"
className="projects-section"
>

<h1 className="heading">
Projects
</h1>

<p className="projects-subtitle">
Some of my AI-powered projects and practical solutions.
</p>

<div className="projects-container">

{

projects.map((project,index)=>(

<div
key={index}
className="project-card"
>

<h2 className="project-title">

{project.title}

</h2>

<p className="project-tech">

{project.tech}

</p>

<p className="project-description">

{project.description}

</p>

<ul className="project-features">

{

project.features.map((feature,i)=>(

<li key={i}>
{feature}
</li>

))

}

</ul>

{
project.link && (

<a
href={project.link}
target="_blank"
rel="noreferrer"
className="project-link"
>

View Project →

</a>

)
}

</div>

))

}

</div>

</section>

)

}

export default Projects