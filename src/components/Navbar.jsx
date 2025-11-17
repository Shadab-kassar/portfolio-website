import React, { useState } from 'react'
import { FiGithub,FiMenu, } from "react-icons/fi";
import { TfiLinkedin,TfiClose  } from "react-icons/tfi";
import { useSearchParams } from 'react-router-dom';

export default function Navbar(props) {

  const [menu,setmenu] = useState(false);

  return (
    <div className='w-[100%] fixed border-b border-gray-800 backdrop-filter backdrop-blur-xl z-55'>
      <div>
        <div className='w-[90%] lg:w-[60%] mx-auto py-2 sm:py-4 px-1 flex justify-between items-center'>
          <div className='font-bold' >
            <span className='text-purple-600' >&lt;</span>
            <span>Shadab</span>
            <span className='text-purple-400' >/</span>
            <span className='text-purple-400' >&gt;</span>
          </div>

          <div className='hidden sm:flex gap-4 md:gap-4 items-center text-gray-200 font-semibold [&>*]:hover:text-purple-500'>
            <span onClick={()=>props.scrolltoSection("about")} >About</span>
            <span onClick={()=>props.scrolltoSection("skill")}>Skills</span>
            <span onClick={()=>props.scrolltoSection("project")} >Projects</span>
            <span onClick={()=>props.scrolltoSection("edu")}>Education</span>
            <span onClick={()=>props.scrolltoSection("contact")}>Contact</span>
          </div>

          <div>
            <div className='hidden sm:flex gap-4 items-center px-1 [&>*]:hover:bg-purple-500'>
              <a target='_blank' href='https://github.com/Shadab-kassar' className='bg-white hover:text-[#8245ec] p-1 rounded-full' ><FiGithub className='text-[#050414]' ></FiGithub></a>
              <a href='https://www.linkedin.com/in/shadab-kassar-735571338/' target='_blank' className='bg-white hover:text-[#8245ec] p-1 rounded-sm' ><TfiLinkedin className='text-[#050414]' ></TfiLinkedin></a>
            </div>
          </div>

          <div className='relative sm:hidden me-3'>
            {
              !menu?
              <FiMenu onClick={()=>setmenu(true)} className='size-8'></FiMenu>
              :
              <TfiClose onClick={()=>setmenu(false)} className='size-8 py-1' ></TfiClose>
            }
          </div>

        </div>
        
        {
          !menu?"":
        
        <div className='w-[80%] flex flex-col gap-3 mx-auto pb-3 sm:hidden items-center absolute top-15 left-[10%] py-4 bg-black/60 backdrop-filter backdrop-blur-lg '>
          <div className='flex flex-col gap-3 [&>*]:text-gray-200 font-semibold [&>*]:hover:text-purple-500'>
            <span onClick={()=>{props.scrolltoSection("about");setmenu(false)}} >About</span>
            <span onClick={()=>{props.scrolltoSection("skill");setmenu(false)}}>Skills</span>
            <span onClick={()=>{props.scrolltoSection("project");setmenu(false)}} >Projects</span>
            <span onClick={()=>{props.scrolltoSection("edu");setmenu(false)}}>Education</span>
            <span onClick={()=>{props.scrolltoSection("contact");setmenu(false)}}>Contact</span>
          </div>
          <div>
            <div className='flex gap-6 items-center px-1'>
              <a className='bg-white hover:text-[#8245ec] p-1 rounded-full' ><FiGithub className='text-[#050414]' ></FiGithub></a>
              <a className='bg-white hover:text-[#8245ec] p-1 rounded-sm' ><TfiLinkedin className='text-[#050414]' ></TfiLinkedin></a>
            </div>
          </div>
          
        </div>
        }

        

      </div>
    </div>
  )
}
