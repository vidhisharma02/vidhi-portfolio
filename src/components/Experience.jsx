function Experience() {

const experiences = [

{
role:"AI App Developer",
company:"Kunwwer.ai",
duration:"July 2025 - February 2026",

points:[

"Built core features for TableTap, a digital restaurant menu and ordering app using NFC.",

"Integrated frontend UI with Flask + AWS backend services.",

"Worked with AI APIs, prompt engineering and AI-generated content.",

"Gained hands-on experience in deployment, debugging and scalable application development."

]

}

]

return(

<section
id="experience"
className="experience-section"
>

<h1 className="heading">

Experience

</h1>

<p className="experience-subtitle">

My professional journey and practical experience
in Artificial Intelligence and application development.

</p>


<div className="experience-container">

{

experiences.map((exp,index)=>(

<div
key={index}
className="experience-card"
>

<div className="experience-top">

<h2 className="experience-role">

{exp.role}

</h2>

<span className="experience-duration">

{exp.duration}

</span>

</div>


<h3 className="experience-company">

{exp.company}

</h3>

<ul className="experience-points">

{

exp.points.map((point,i)=>(

<li key={i}>

{point}

</li>

))

}

</ul>

</div>

))

}

</div>

</section>

)

}

export default Experience