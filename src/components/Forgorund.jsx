import React, { useRef } from 'react'
import Card from './Card'
import { useState } from 'react'


function Foreground() {

    const ref = useRef(null);

const data =[
    {
        desc:"Hi mishti how are you today?  ",
        filesize:".4mb",
        close:true,
        tag:{isOpen:false, tegTitle:"Download", tagColor:"green"
        }
    },
     {
        desc:"Hi mishti how are you today?  ",
        filesize:".4mb",
        close:true,
        tag:{isOpen:false, tegTitle:"Download", tagColor:"green"
        }
    },
     {
        desc:"Hi mishti how are you today?  ",
        filesize:".4mb",
        close:true,
        tag:{isOpen:false, tegTitle:"Download", tagColor:"green"
        }
    }
]

    return (
        <div ref={ref} className='fixed top-0 left-0 z-[3] w-full h-full flex gap-5 p-6 '>


            {
                data.map((item,index)=>(
                    <Card  data={item} reference={ref} />
                ))
            }
        </div>
    )
}

export default Foreground