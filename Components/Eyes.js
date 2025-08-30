"use client"
import React, { useEffect, useState } from "react"

const Eyes = () => {
    const [rotate, setRotate] = useState(0)
    useEffect(() => {
        window.addEventListener("mousemove", (e) => {
            let mouseX = e.clientX;
            let mouseY = e.clientY;

            let deltaX = mouseX - window.innerWidth / 2;
            let deltaY = mouseY - window.innerHeight / 2;

            var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
            setRotate(angle - 180)
        })
    })
    return (
        <>
            <div className="relative w-full h-screen">
                <div className="w-full h-full bg-cover bg-[url('https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg')]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-10">
                    <div className="cursor-pointer flex items-center justify-center w-[16vw] h-[16vw] bg-zinc-100 rounded-full">
                        <div className="relative h-2/3 w-2/3 rounded-full bg-zinc-900">
                            <div style={{ transform: `translate(-50%,-50%) rotate(${rotate}deg` }} className="absolute top-1/2 left-1/2 line w-full h-10">
                                <div className="h-12 w-12 bg-zinc-100 rounded-full"></div>
                            </div>

                        </div>
                    </div>
                    <div className="cursor-pointer flex items-center justify-center w-[16vw] h-[16vw] bg-zinc-100 rounded-full">
                        <div className="relative h-2/3 w-2/3 rounded-full bg-zinc-900">
                            <div style={{ transform: `translate(-50%,-50%) rotate(${rotate}deg` }} className="absolute top-1/2 left-1/2 line w-full h-10">
                                <div className="h-12 w-12 bg-zinc-100 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Eyes