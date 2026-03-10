import { useState } from "react"
import { categories, destinations } from "../data/destinationsData"
import map from "../assets/images/map.jpg"

import img1 from "../assets/images/categories/1.jpg"
import img2 from "../assets/images/categories/2.jpg"
import img3 from "../assets/images/categories/3.jpg"
import img4 from "../assets/images/categories/4.jpg"
import img5 from "../assets/images/categories/5.jpg"
import img6 from "../assets/images/categories/6.jpg"

const categoryImages = {
  beaches: img1,
  history: img2,
  wildlife: img3,
  lesser: img4,
  adventure: img5,
  food: img6
}

export default function Destinations(){

const [activeCategory,setActiveCategory] = useState(null)

const activeDestinations =
categories.find(c=>c.id===activeCategory)?.destinations || []


/* ORDER FIX (Jetwing layout) */

const leftOrder = ["beaches","wildlife","adventure"]
const rightOrder = ["history","lesser","food"]

const leftCategories = leftOrder.map(id => categories.find(c=>c.id===id))
const rightCategories = rightOrder.map(id => categories.find(c=>c.id===id))

return(

<section className="py-28">

{/* TOP */}

<div className="text-center mb-24">

<p className="text-sm text-gray-500 mb-3">
Places, people, pleasures – all yours to discover.
</p>

<h2 className="text-4xl font-serif mb-2">
Our Island
</h2>

<p className="text-xl text-gray-700 mb-5">
Sri Lanka
</p>

<button className="text-[#a8a83a] font-medium hover:underline">
View All Experiences →
</button>

</div>


<div className="max-w-7xl mx-auto grid grid-cols-3 items-center">

{/* LEFT */}

<div className="flex flex-col gap-20 items-end">

{leftCategories.map(cat=>{

const active = activeCategory===cat.id

return(

<div
key={cat.id}
onMouseEnter={()=>setActiveCategory(cat.id)}
onClick={()=>setActiveCategory(cat.id)}
className={`relative flex items-center rounded-[45px] h-[85px] w-[300px] pl-16 cursor-pointer transition-all duration-500
${active ? "bg-[#a8a83a] text-white shadow-lg scale-[1.02]" : "bg-gray-200"}
`}
>

<h3 className="text-lg font-serif">
{cat.title}
</h3>

<div className="absolute -left-14 w-[100px] h-[100px] rounded-full border-2 border-dashed border-pink-500 p-1 bg-white">

<img
src={categoryImages[cat.id]}
className="w-full h-full rounded-full object-cover"
/>

</div>

</div>

)

})}

</div>


{/* MAP */}

<div className="relative w-[520px] mx-auto">

<img src={map} />

{destinations.map((d,i)=>{

const active = activeDestinations.includes(d.name)

return(

<div
key={i}
className="absolute"
style={{top:d.y,left:d.x}}
>

{/* PIN */}

<div className="relative flex items-center justify-center">

<div className={`w-3 h-3 rounded-full border-2
${active
? "bg-pink-500 border-pink-500"
: "bg-gray-300 border-gray-300"}
`}/>

{active && (

<span className="absolute w-6 h-6 rounded-full border-2 border-pink-400 animate-ping"/>

)}

</div>

{/* LABEL */}

{active && (

<div className="absolute left-5 -top-2 bg-white px-2 py-1 rounded shadow text-xs animate-fadeIn">

{d.name}

</div>

)}

</div>

)

})}

</div>


{/* RIGHT */}

<div className="flex flex-col gap-20 items-start">

{rightCategories.map(cat=>{

const active = activeCategory===cat.id

return(

<div
key={cat.id}
onMouseEnter={()=>setActiveCategory(cat.id)}
onClick={()=>setActiveCategory(cat.id)}
className={`relative flex items-center justify-end rounded-[45px] h-[85px] w-[300px] pr-16 cursor-pointer transition-all duration-500
${active ? "bg-[#a8a83a] text-white shadow-lg scale-[1.02]" : "bg-gray-200"}
`}
>

<h3 className="text-lg font-serif">
{cat.title}
</h3>

<div className="absolute -right-14 w-[100px] h-[100px] rounded-full border-2 border-dashed border-pink-500 p-1 bg-white">

<img
src={categoryImages[cat.id]}
className="w-full h-full rounded-full object-cover"
/>

</div>

</div>

)

})}

</div>

</div>

</section>

)

}