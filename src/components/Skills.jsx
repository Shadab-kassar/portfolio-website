import React from 'react'
import { forwardRef } from 'react'
import Html from '../assets/tech_logo/html.png'
import Css from '../assets/tech_logo/css.png'
import Reactjs from '../assets/tech_logo/reactjs.png'
import Redux from '../assets/tech_logo/redux.png'
import Tailwind from '../assets/tech_logo/tailwindcss.png'
import Javascript from '../assets/tech_logo/javascript.png'
import Bootstrap from '../assets/tech_logo/bootstrap.png'
import Clang from '../assets/tech_logo/c.png'
import Java from '../assets/tech_logo/java.png'
import Python from '../assets/tech_logo/python.png'
import Netlify from '../assets/tech_logo/netlify.png'
import Vscode from '../assets/tech_logo/vscode.png'
import Git from '../assets/tech_logo/git.png'
import Github from '../assets/tech_logo/github.png'
import Postman from '../assets/tech_logo/postman.png'
import Vercel from '../assets/tech_logo/vercel.png'
import Figma from '../assets/tech_logo/figma.png'

const Skills = forwardRef((props, ref) => {
  return (
    <div ref={ref} className='clip-path-custom bg-[linear-gradient(38.73deg,rgba(204,0,187,0.15)_0%,rgba(201,32,184,0)_50%),linear-gradient(141.27deg,rgba(0,70,209,0)_50%,rgba(0,70,209,0.15)_100%)] pt-10'>
      <div className='w-[90%] lg:w-[60%] mx-auto py-8 pb-30'>
        <div className='flex flex-col text-center gap-5'>
            <h1 className='text-[25px] md:text-[40px] border-b-4 border-purple-600 mx-auto font-bold'>SKILLS</h1>
            <p className='text-[18px] font-bold text-gray-400'>A collection of my technical skills and expertise honed through various projects and experiences</p>
        </div>

        <div className=' flex flex-col md:flex-row flex-wrap my-3'>

            <div className='border border-gray-600 bg-[#111827] w-[70%] md:w-[42%] mx-auto mt-5 rounded-2xl'>
                <h1 className='text-[30px] text-center font-bold pt-3'>Frontend</h1>

                <div className='flex grid grid-cols-2 lg:grid-cols-3 my-3'>

                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Html}></img>
                        </div>
                        <p className='text-[13px]'>HTML</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Css}></img>
                        </div>
                        <p className='text-[13px]'>CSS</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img className='w-[100%] h-[100%]' src={Javascript}></img>
                        </div>
                        <p className='text-[13px]'>JavaScript</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Reactjs}></img>
                        </div>
                        <p className='text-[13px]'>React</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Redux}></img>
                        </div>
                        <p className='text-[13px]'>Redux</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Tailwind}></img>
                        </div>
                        <p className='text-[13px]'>Tailwind CSS</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Bootstrap}></img>
                        </div>
                        <p className='text-[13px]'>Bootstrap</p>
                    </div>
                </div>
            </div>

            <div className='border border-gray-600  bg-[#111827] w-[70%] md:w-[42%] mx-auto pt-3 mt-5 rounded-2xl'>
                <h1 className='text-[30px] text-center font-bold'>Languages</h1>

                <div className='flex grid grid-w-[40%] grid-cols-2 lg:grid-cols-3 my-3'>

                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Clang}></img>
                        </div>
                        <p className='text-[13px]'>C</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Python}></img>
                        </div>
                        <p className='text-[13px]'>Python</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img className='w-[100%] h-[100%]' src={Javascript}></img>
                        </div>
                        <p className='text-[13px] text-wrap'>JavaScript</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Java}></img>
                        </div>
                        <p className='text-[13px]'>Kotlin</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Java}></img>
                        </div>
                        <p className='text-[13px]'>Java</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Tailwind}></img>
                        </div>
                        <p className='text-[13px]'>Tailwind CSS</p>
                    </div>
                    
                </div>
            </div>

            <div className='border border-gray-600  bg-[#111827] w-[70%] md:w-[42%] mx-auto pt-3 mt-8 rounded-2xl mx-3'>
                <h1 className='text-[30px] text-center font-bold'>Tools</h1>

                <div className='flex grid grid-cols-2 lg:grid-cols-3 my-3'>

                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Git}></img>
                        </div>
                        <p className='text-[13px]'>Git</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Github}></img>
                        </div>
                        <p className='text-[13px]'>GitHub</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Vscode}></img>
                        </div>
                        <p className='text-[13px]'>VS Code</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Postman}></img>
                        </div>
                        <p className='text-[13px]'>Postman</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Vercel}></img>
                        </div>
                        <p className='text-[13px]'>Vercel</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img src={Netlify}></img>
                        </div>
                        <p className='text-[13px]'>Netlify</p>
                    </div>
                    <div className='flex border border-gray-600  gap-2 rounded-3xl items-center p-2 mx-2 mb-5'>
                        <div className='w-5 h-5'>
                            <img className='w-[100%] h-[100%]' src={Figma}></img>
                        </div>
                        <p className='text-[13px]'>Figma</p>
                    </div>
                </div>
            </div>

            
            





        </div>








      </div>
    </div>
  )
})

export default Skills

