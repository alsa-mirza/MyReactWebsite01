"use client"
import { motion } from "framer-motion"
import React from "react"

const Marquee = () => {

    return (
        <>
            <div className="w-full py-12 bg-[#004D43]">
                <div className="text overflow-hidden border-t-2 border-b-2 border-zinc-500 flex font-semibold leading-none whitespace-nowrap text-green-200 tracking-[-5px]">
                    <motion.h1 initial={{ x: "0" }} animate={{ x: "-100%" }} transition={{ ease: "linear", repeat: Infinity, duration: 6 }} className="text-[19vw] pr-10 py-2 ">OCHI</motion.h1>
                    <motion.h1 initial={{ x: "0" }} animate={{ x: "-100%" }} transition={{ ease: "linear", repeat: Infinity, duration: 6 }} className="text-[19vw] pr-10 py-2 ">OCHI</motion.h1>
                    <motion.h1 initial={{ x: "0" }} animate={{ x: "-100%" }} transition={{ ease: "linear", repeat: Infinity, duration: 6 }} className="text-[19vw] pr-10 py-2 ">OCHI</motion.h1>
                </div>
            </div>
        </>
    )
}
export default Marquee