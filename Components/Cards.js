"use client"
import React from "react"

const Cards = () => {
    return (
        <>
            <div className="flex w-full h-screen bg-zinc-900 mt-40 border-t-[1px] border-zinc-400">
                <div className="flex items-center justify-center card-container w-1/2 h-full">
                    <div className="transition-transform duration-500 ease-out hover:scale-96 flex items-center justify-center mr-4 ml-13 rounded-2xl h-110 w-full bg-[#004D43]">
                        <img src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" />
                    </div>
                </div>
                <div className="flex items-center justify-center card-container h-full w-1/2">
                    <div className="transition-transform duration-500 ease-out hover:scale-96 flex items-center justify-center w-90 h-110 bg-zinc-700 mx-2 rounded-2xl">
                        <img src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" />
                    </div>
                    <div className="transition-transform duration-500 ease-out hover:scale-96 flex items-center justify-center mr-10 w-90 h-110 bg-zinc-700 mx-2 rounded-2xl">
                        <img src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" />
                    </div>
                </div>
            </div>
        </>
    )
}
export default Cards