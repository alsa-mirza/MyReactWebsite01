"use client"
import React from "react"

const About = () => {
    return (
        <>
            <div className="bg-[#CDEA68] w-full pb-12">
                <div className="para px-12 pt-22 pb-15 text-6xl text-zinc-800 border-b-[1px] border-zinc-500">
                    <p className="w-[90%] font-thin">We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.</p>
                </div>
                <div className="bg-[#CDEA68] about flex pt-5 w-full">
                    <div className="about-left w-[45%] text-zinc-900">
                        <h1 className="text-5xl px-12 py-8 tracking-tight">How we can help:</h1>
                        <button className="bg-zinc-900 text-white text-sm py-4 px-8 ml-12 cursor-pointer hover:bg-zinc-800 rounded-4xl">READ MORE</button>
                    </div> 
                    <div className="about-right w-[55%] flex justify-center items-start">
                       <div className="img-box w-[88%] h-[87%]">
                         <img className="object-cover rounded-2xl" src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg"/>
                       </div>
                    </div>
                </div>
             </div>
        </>
    )
}
export default About