import React from 'react'
import { FileText, Download, X } from 'lucide-react';
import { motion } from "motion/react"

function Card({ data, reference }) {
    return (
        <motion.div drag dragConstraints={reference} whileHover={{
            scale: 1.1,

        }} dragElastic={0.5} dragTransition={{bounceStiffness: 100, bounceDamping: 10}} className='relative w-60 h-72 rounded-[30px] bg-zinc-900/90 text-white  px-8 py-10 overflow-hidden'>

            <FileText />
            <p className='text-sm leading-tight mt-5 font-semibold'>{data.desc}</p>
            <div className='footer absolute bottom-0 w-full  left-0'>
                <div className='flex items-center justify-between px-8 py-3 mb-1'>
                    <h5>{data.filesize}</h5>
                    <span className='w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center'>
                        {data.close ? <X /> : <Download size={20} color='#fff' />}
                    </span>
                </div>

                {
                    data.tag.isOpen && <div className='tag w-full py-4 bg-green-600 flex items-center justify-center cursor-pointer'>
                        <h3 className='text-sm font-semibold'>{data.tag.tegTitle}</h3>
                    </div>
                }

                {/* <div className='tag w-full py-4 bg-green-600 flex items-center justify-center'>
                    <h3 className='text-sm font-semibold'>Download Now</h3>
                </div> */}


            </div>


        </motion.div>
    )
}

export default Card