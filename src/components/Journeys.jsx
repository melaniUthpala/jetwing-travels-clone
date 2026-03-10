import { useState, useEffect } from "react"
import { journeys } from "../data/journeysData"

export default function Journeys(){

const visible = 5

const [start,setStart] = useState(0)
const [selected,setSelected] = useState(2)

const total = journeys.length

const next = () =>{
setStart((prev)=> (prev + 1) % total)
}

const prev = () =>{
setStart((prev)=> (prev - 1 + total) % total)
}

useEffect(()=>{

const autoplay = setInterval(()=>{
setStart((prev)=> (prev + 1) % total)
},4000)

return ()=> clearInterval(autoplay)

},[])

const visibleItems = Array.from({length:visible}).map((_,i)=>{

const index = (start + i) % total

return{
...journeys[index],
realIndex:index
}

})

return(

<section className="py-20 bg-[#f5f2eb]">

<div className="text-center mb-16">

<p className="text-xs tracking-widest text-gray-500">
The paths are many — you choose.
</p>

<h2 className="text-5xl font-serif mt-2">
What’s your journey?
</h2>

<p className="text-gray-500">
Your adventure. Your way.
</p>

</div>

<div className="flex items-center justify-center gap-10 relative">

<button
onClick={prev}
className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[#c6b44a] flex items-center justify-center text-[#c6b44a] hover:bg-[#c6b44a] hover:text-white transition"
>
←
</button>

<div className="flex gap-16">

{visibleItems.map((item,i)=>{

const index = item.realIndex

return(

<div
key={index}
onClick={()=>setSelected(index)}
className="text-center cursor-pointer group"
>

<div className="border-2 border-dashed border-[#c6b44a] p-1 rounded-full transition">

<div
className={`w-24 h-24 rounded-full overflow-hidden border-2 transition-all duration-500
group-hover:shadow-lg group-hover:scale-105
${selected === index
? "border-pink-500 scale-110 shadow-xl"
: "border-transparent"
}`}
>

<img
src={item.image}
className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
/>

</div>

</div>

<h3 className="mt-4 font-semibold text-lg transition group-hover:text-black">
{item.title}
</h3>

<p className="text-gray-500 text-sm">
{item.subtitle}
</p>

</div>

)

})}

</div>

<button
onClick={next}
className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#c6b44a] text-white flex items-center justify-center hover:scale-110 transition"
>
→
</button>

</div>

<div className="mt-20 relative h-[420px] overflow-hidden">

<img
src={journeys[selected].hero}
className="absolute w-full h-full object-cover transition-all duration-700 scale-110 translate-y-6"
/>

<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>

<div className="absolute bottom-16 left-20 text-white">

<h3 className="text-6xl font-serif drop-shadow-lg">
{journeys[selected].title}
</h3>

<button className="mt-6 bg-[#002D72] px-6 py-3 rounded-lg text-white shadow-lg hover:scale-105 transition">
View more tours →
</button>

</div>

</div>

</section>

)

}