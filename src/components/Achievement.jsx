function Achievement() {

const achievements=[

{
title:"Code Sangam Hackathon",
description:"Secured 3rd Prize by developing an innovative solution and demonstrating problem-solving skills."
},

{
title:"Deloitte Australia Data Analytics Job Simulation",
description:"Completed practical tasks involving data analysis, business insights, and visualization."
},

{
title:"British Airways Data Science Job Simulation",
description:"Worked on real-world data science tasks and gained exposure to predictive analysis concepts."
},

{
title:"I-SHINE AI 2025",
description:"Participated in paper presentation and explored AI research and emerging technologies."
}

]

return(

<section
id="achievement"
className="achievement-section"
>

<h1 className="heading">

Achievements

</h1>

<p className="achievement-subtitle">

Recognitions, certifications and milestones from my academic and professional journey.

</p>

<div className="achievement-container">

{

achievements.map((item,index)=>(

<div
key={index}
className="achievement-card"
>

<h2 className="achievement-title">

🏆 {item.title}

</h2>

<p className="achievement-description">

{item.description}

</p>

</div>

))

}

</div>

</section>

)

}

export default Achievement