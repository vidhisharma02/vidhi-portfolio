function Education() {

const education = [

{
degree:"Bachelor of Technology (B.Tech)",
field:"Computer Science & Engineering",

college:"SGT University, Gurugram",

duration:"2022 - 2026",

score:"SGPA: 9.50"
}

]

return(

<section
id="education"
className="education-section"
>

<h1 className="heading">

Education

</h1>

<p className="education-subtitle">

My academic journey and educational background.

</p>


<div className="education-container">

{

education.map((item,index)=>(

<div
key={index}
className="education-card"
>

<h2 className="education-degree">

{item.degree}

</h2>

<h3 className="education-field">

{item.field}

</h3>

<p className="education-college">

{item.college}

</p>

<div className="education-bottom">

<span>

{item.duration}

</span>

<span>

{item.score}

</span>

</div>

</div>

))

}

</div>

</section>

)

}

export default Education