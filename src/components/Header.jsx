import React, { useState, useEffect } from "react";
import { FaSearch, FaHome, FaPhone } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { label: "HOME", href: "#" },
  { label: "ABOUT US", href: "#about" },
  { label: "DESTINATIONS", href: "#destinations" },
  { label: "EXPERIENCES", href: "#experiences" },
  { label: "TOURS", href: "#tours" },
  { label: "CONTACT US", href: "#contact" },
];

const sideMenu = [
  "DESTINATIONS",
  "TOURS",
  "HOTELS",
  "SUSTAINABILITY",
  "OFFERS",
  "EXPERIENCES",
  "GALLERY",
  "BLOG",
  "PLAN YOUR TRIP",
  "FAQ",
];

const Header = () => {

const [scrolled,setScrolled] = useState(false)
const [menuOpen,setMenuOpen] = useState(false)
const [searchOpen,setSearchOpen] = useState(false)
const [aboutOpen,setAboutOpen] = useState(false)
const [videoOpen,setVideoOpen] = useState(false)

useEffect(()=>{
const handleScroll = ()=> setScrolled(window.scrollY > 40)
window.addEventListener("scroll",handleScroll)
return ()=> window.removeEventListener("scroll",handleScroll)
},[])

return (
<>

<header className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "bg-white shadow-lg" : "bg-transparent"}`}>

{/* TOP BAR */}

<div className={`hidden md:flex justify-end items-center gap-6 px-10 py-2 text-xs ${scrolled ? "text-gray-600 bg-gray-50" : "text-white"}`}>

<span>Email:</span>

<a href="mailto:inquiries@jetwingtravels.com" className="hover:text-green-400">
inquiries@jetwingtravels.com
</a>

<a href="tel:+94777265746" className="flex items-center gap-2">
<FaPhone size={12}/> Call Us
</a>

<button
onClick={()=>setVideoOpen(true)}
className="bg-pink-600 px-3 py-1 text-white text-xs"
>
Video Chat
</button>

</div>


{/* NAVBAR */}

<div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

<img
src="https://jetwingtravels.com/wp-content/uploads/2023/03/main-logo.png"
className="h-10 md:h-12"
alt="logo"
/>

<nav className="hidden md:flex gap-10 text-sm font-semibold tracking-wide">

{navLinks.map((item)=>{

if(item.label==="ABOUT US"){
return(

<div
key={item.label}
className="relative"
onMouseEnter={()=>setAboutOpen(true)}
onMouseLeave={()=>setAboutOpen(false)}
>

<span className={`${scrolled ? "text-gray-800" : "text-white"} cursor-pointer`}>
ABOUT US +
</span>

{aboutOpen && (

<div className="absolute top-8 bg-[#2f3a46] text-white w-48 p-5 shadow-lg">

<p className="py-2 hover:text-green-400 cursor-pointer">
LEADERSHIP
</p>

<p className="py-2 hover:text-green-400 cursor-pointer">
VISION AND MISSION
</p>

</div>

)}

</div>

)
}

return(

<a
key={item.label}
href={item.href}
className={`${scrolled ? "text-gray-800" : "text-white"} hover:text-green-400`}
>

{item.label}

</a>

)

})}

</nav>


<div className={`flex items-center gap-6 ${scrolled ? "text-gray-700" : "text-white"}`}>

<div className="w-10 h-10 flex items-center justify-center border border-white rounded-full cursor-pointer">
<FaHome size={14}/>
</div>

<div
onClick={()=>setSearchOpen(true)}
className="w-10 h-10 flex items-center justify-center border border-white rounded-full cursor-pointer"
>
<FaSearch size={14}/>
</div>

<button
onClick={()=>setMenuOpen(true)}
className="flex flex-col items-center gap-1"
>

<HiMenuAlt3 size={28}/>

<span className="text-xs tracking-widest">
MENU
</span>

</button>

</div>

</div>

</header>


{/* SEARCH BOX */}

{searchOpen && (

<div className="fixed right-32 top-36 bg-white p-8 w-[340px] shadow-xl z-50">

<button
onClick={()=>setSearchOpen(false)}
className="absolute right-4 top-4"
>
✕
</button>

<input
placeholder="Search here"
className="w-full border-b p-2 outline-none"
/>

<button className="mt-4 text-yellow-500 font-semibold">
Search ▶
</button>

</div>

)}


{/* SIDE MENU */}

{menuOpen && (

<div className="fixed inset-0 bg-black/70 z-50 flex">

<button
onClick={()=>setMenuOpen(false)}
className="absolute top-10 right-10 text-white"
>
<HiX size={30}/>
</button>

<div className="ml-auto w-[420px] bg-[#2f3a46] text-white h-full p-14 flex flex-col gap-6 text-lg">

{sideMenu.map((item)=>(

<a
key={item}
href="#"
className="hover:text-green-400"
>

{item}

</a>

))}

</div>

</div>

)}


{/* VIDEO CHAT MODAL */}

{videoOpen && (

<div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

<div className="bg-white w-[900px] max-h-[90vh] overflow-y-auto p-16 relative">

<button
onClick={()=>setVideoOpen(false)}
className="absolute right-8 top-6 text-2xl"
>
✕
</button>

<div className="grid grid-cols-2 gap-12">

<div>
<p className="text-sm mb-3 font-semibold">Your Name*</p>
<input className="w-full border-b pb-2 outline-none"/>
</div>

<div>
<p className="text-sm mb-3 font-semibold">Your Email*</p>
<input className="w-full border-b pb-2 outline-none"/>
</div>

<div>
<p className="text-sm mb-3 font-semibold">Phone*</p>
<input className="w-full border-b pb-2 outline-none"/>
</div>

<div>
<p className="text-sm mb-3 font-semibold">Country*</p>
<select className="w-full border-b pb-2 outline-none">
<option>Select</option>
<option>Sri Lanka</option>
<option>USA</option>
<option>UK</option>
<option>Australia</option>
</select>
</div>

<div>
<p className="text-sm mb-3 font-semibold">Your Date</p>
<input type="date" className="w-full border-b pb-2 outline-none"/>
</div>

<div>
<p className="text-sm mb-3 font-semibold">Your Time</p>
<select className="w-full border-b pb-2 outline-none">
<option>Select Time</option>
<option>9:00 AM</option>
<option>9:30 AM</option>
<option>10:00 AM</option>
<option>10:30 AM</option>
<option>11:00 AM</option>
</select>
</div>

</div>

<div className="mt-10">

<p className="text-sm mb-3 font-semibold">Message</p>

<textarea className="w-full border-b pb-2 outline-none"/>

</div>

<div className="flex justify-end mt-12">

<button className="bg-[#8c8f00] text-white px-10 py-3 flex items-center gap-3">
Submit ▶
</button>

</div>

</div>

</div>

)}

</>

)

}

export default Header