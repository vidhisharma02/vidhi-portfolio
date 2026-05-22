function Skills() {

const skills = [

"Machine Learning",
"Deep Learning",
"Generative AI",
"RAG Systems",
"Agentic AI",
"Python",
"Flask",
"AWS",
"FAISS",
"Git",
"API Integration",
"AI Application Development"

]

return(

<section
id="skills"
className="skills-section"
>

<h1 className="heading">

Skills

</h1>

<p className="skills-subtitle">

Technologies and tools I use to build
AI-powered applications and intelligent systems.

</p>

<div className="skills-container">

{

skills.map((skill,index)=>(

<div
key={index}
className="skill-card"
>

{skill}

</div>

))

}

</div>

</section>

)

}

export default Skills