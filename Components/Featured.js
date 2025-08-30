"use client"
import React from "react"

const Featured = () => {
    return (
        <>
            <div className="w-full h-screen bg-zinc-900">
                <h1 className=" text-zinc-100 text-6xl px-15 pt-25 pb-13 border-b-[1px] border-zinc-500">Featured Projects</h1>
                <div className="pb-8 boxes h-screen w-full flex bg-zinc-900">
                    <div className="relative flex items-center justify-center w-[50%] h-full group">
                        <h1 className="opacity-0 transition-all duration-700 ease-in-out group-hover:opacity-100 whitespace-nowrap -translate-x-1/2 absolute left-full text-[#CDEA68] text-8xl leading-none tracking-tight font-semibold ml-10 z-[9]">SALIENCE LABS</h1>
                        <div className="overflow-hidden transition-transform duration-600 ease-out hover:scale-95 ml-12 img-box h-[78%] w-[88%] rounded-2xl bg-cover bg-[url('https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png')]"></div>
                    </div>
                    <div className="relative flex items-center justify-center w-[50%] h-full group">
                        <h1 className="opacity-0 transition-all duration-700 ease-in-out group-hover:opacity-100 whitespace-nowrap translate-x-1/2 absolute right-full text-[#CDEA68] text-8xl leading-none tracking-tight font-semibold ml-10 z-[9]">MEDALLA EXPERIENCES</h1>
                        <div className="overflow-hidden transition-transform duration-600 ease-out hover:scale-95 mr-12 img-box h-[78%] w-[88%] rounded-2xl bg-cover bg-[url('https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png')]"></div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Featured