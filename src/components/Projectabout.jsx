import React from 'react'
import { IoClose } from "react-icons/io5";

export default function Projectabout(props) {
  return (
    <div className='fixed -left-0 top-5 z-56 w-[100vw] h-[100%] md:h-[100vh] backdrop-filter backdrop-blur-sm pb-10'>
      <div className='border border-gray-600 rounded-xl w-[90%] h-[100%] md:w-[50%] mx-auto bg-[#111827] px-3 overflow-y-scroll'>
        <div className='h-[100%]'>
            <div className='my-2 px-3 w-[100%] flex items-center justify-end'>
                <IoClose onClick={()=>props.close()} className='font-bold size-6 md:size-6 hover:text-purple-600' ></IoClose>
            </div>
            
            <div className='flex flex-col justify-between'>
                <div>
                <div className='rounded-lg h-[40%] md:h-[45%] md:rounded-2xl overflow-hidden mx-3'>
                    <img className='w-[100%] h-[100%]' src={props.item.src}></img>
                </div>

                <div className='px-5 my-3 text-start'>
                    <h1 className='text-[35px] font-bold' >{props.item.title}</h1>
                    <p className='md:text-[16px]'>{props.item.description}
                    </p>
                </div>
                    <div className='flex flex-wrap mt-3 gap-4 p-3 text-[13px] font-semibold'>
                      {
                        props.item.skills.map((item,i)=>{
                         return <span key={i} className='md:text-[18px] text-[#A855F7] bg-[#251F38] rounded-xl md:rounded-4xl px-2 md:px-3 py-1'>{item}</span>
                        })
                      }
                    </div>

                    <div className=' flex justify-between md:flex-row mt-3 px-2 mx-2 mb-5'>
                        <a className='w-[45%]' target='_blank' href={`${props.item.github}`}><button className='bg-gray-800 w-[100%] px-3 py-3 rounded-xl  text-[20px]'>View Code</button></a>
                        <a className='w-[45%]' target='_blank' href={`${props.item.project}`}><button className='bg-purple-500 w-[100%] px-3 py-3 rounded-xl text-[20px]'>View Live</button></a>
                    </div>
                </div>
            </div>

        </div>


      </div>
    </div>
  )
}
