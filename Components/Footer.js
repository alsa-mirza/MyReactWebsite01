"use client"
import React from "react"

const Footer = () => {
    return (
        <>
            <div className="flex w-full h-screen bg-[#F1F1F1]">
                <div className="w-1/2 h-full">
                    <h1 className="text-zinc-900 text-8xl font-bold tracking-[-0.03em] leading-none px-12 pt-22 pb-80">EYE-<br />OPENING</h1>
                    <img className="px-12" src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" />
                </div>
                <div className="w-1/2 h-full">
                    <h1 className="text-zinc-900 text-[5.5vw] font-bold tracking-[-0.04em] px-3 leading-none pt-22">PRESENTATIONS</h1>
                    <div className="flex flex-col px-3 py-12">
                        <h3 className="text-3xl font-semibold mb-6">S:</h3>
                        <a className="text-lg underline py-1 hover:text-zinc-700"  href="">Facebook</a>
                        <a className="text-lg underline py-1 hover:text-zinc-700" href="">Instagram</a>
                        <a className="text-lg underline py-1 hover:text-zinc-700" href="">Youtube</a>
                        <a className="text-lg underline py-1 hover:text-zinc-700" href="">Linkedin</a>
                        <h3 className="text-3xl font-semibold mb-6 mt-6">L:</h3>
                        <a className="text-lg underline py-1 hover:text-zinc-700" href="">Vancouver Canada</a>
                        <a className="text-lg underline py-1 hover:text-zinc-700" href="">Lviv Ukraine</a>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Footer