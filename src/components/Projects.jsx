import React, { useState, forwardRef } from 'react'
import Projectabout from './Projectabout'
import Dominosimg from '../assets/projects/dominos.png'
import Blinkitimg from '../assets/projects/blinkit.png'
import Notebook from '../assets/projects/inotebook.png'
import Movie from '../assets/projects/movie.png'
import Swiggy from '../assets/projects/swiggy.png'
import Github from '../assets/projects/github.png'

const Projects = forwardRef((props, ref) => {

const projects = [
    {
        title:"Domino's Clone", src:Dominosimg,  description:"This is a fully interactive web application that mirrors a Domino’s-style pizza ordering system. Built using React for the front end and Redux for state management, the project demonstrates how to implement a dynamic cart with persistent data saved in the browser’s localStorage.",skills:["React","Redux","JavaScript","HTML","Tailwind CSS","JSON"],github:"https://github.com/Shadab-kassar/dominos-clone",project:"https://dominos-clone-nine.vercel.app/"
    },
    {
        title:"Blinkit Clone", src:Blinkitimg,  description:"This project is a web application that simulates a “quick-commerce” grocery delivery platform similar to Blinkit. Built with React for the UI and Redux for state management, the app includes a fully functional shopping cart that persists data using localStorage.",skills:["React","Redux","JavaScript","HTML","Tailwind CSS","API","JSON","CSS"],github:"https://github.com/Shadab-kassar/blinkit-clone",project:"https://blinkit-clone-ruby.vercel.app/"
    },
    {
        title:"Swiggy Page", src:Swiggy,  description:"Developed a fully responsive Swiggy-inspired food delivery interface using React.js, focusing on clean UI design and seamless user experience. Implemented component-based architecture with dynamic rendering of restaurant listings, menus, and product details. Integrated smooth navigation, responsive layouts, and optimized state handling to enhance performance across devices. This project showcases strong skills in React, reusable components, and modern frontend development practices.",skills:["React","JavaScript","HTML","Tailwind CSS"],github:"https://github.com/Shadab-kassar/swiggy-page",project:"https://swiggy-page-pink.vercel.app/"
    },
    {
        title:"Mkv-cinemas Movie Searching app", src:Movie,  description:"Built a fully responsive movie searching website using React.js and the OMDb API, enabling users to search and explore detailed information about films in real time. Implemented efficient API integration, dynamic routing, and clean UI components for a smooth browsing experience. Designed responsive layouts for all screen sizes and optimized performance for fast data loading. This project highlights strong skills in React, API handling, state management, and modern frontend development techniques.",skills:["React","JavaScript","HTML","Tailwind CSS","API"],github:"https://github.com/Shadab-kassar/movie-search-app",project:"https://movie-search-app-three-smoky.vercel.app/"
    },
    {
        title:"iNotebook", src:Notebook,  description:"Developed a fully responsive note-taking web application using React.js with secure login and signup functionality. Implemented localStorage-based data handling to store, manage, and retrieve user notes efficiently without a backend. Designed a clean and intuitive UI with dynamic components for creating, editing, and deleting notes. The project demonstrates strong skills in React, component architecture, form handling, client-side authentication, and responsive UI development.",skills:["React","JavaScript","HTML","Tailwind CSS"],github:"https://github.com/Shadab-kassar/Simple-note-app",project:"https://simple-note-app-eta.vercel.app/"
    },
    {
        title:"Github profile detector", src:Github,  description:"GitHub Profile Detector is a sleek, fully-responsive web app built using React and JavaScript, styled with Tailwind CSS. It leverages the GitHub public API to fetch and display real-time profile data—such as user bio, repositories, and activity—when a username is entered. The clean, modern interface adapts beautifully across devices (mobile, tablet, desktop), the app provides a smooth user experience while demonstrating best practices in component-based design, API integration, and responsive web design.",skills:["React","JavaScript","HTML","Tailwind CSS","Api"],github:"https://github.com/Shadab-kassar/github-profile-detector",project:"https://github-profile-detector-iota.vercel.app/"
    },
]

const [projectabout, setProjectabout] = useState(false)
const [project, setProject] = useState(null)


const close=()=>{
    setProjectabout(false);
}

  return (
    <div ref={ref} className=''>
      <section className='w-[90%] lg:w-[60%] mx-auto text-center'>
        <div className='pt-10 md:pt-20 flex flex-col gap-5'>
            <h1 className='text-[25px] mx-auto md:text-[40px] pb-1 font-bold border-b-4 border-purple-500 mb-2' >Projects</h1>
            <p className='text-[18px] font-bold text-gray-400'>A showcase of the projects I have worked on, highlighting my skills and experience in various technologies</p>
        </div>

        <div className='border border-transparent'>
            {
                projectabout?
                <Projectabout item={project} close={close} />:""
            }
            <div className=' grid-cols-1 grid sm:grid-cols-2 md:grid-cols-3  mt-4 mb-10 [&>*]:mx-3 [&>*]:my-3 py-10 h-full'>
            {
                projects.map((item,i)=>
                    
                <div onClick={()=>{setProjectabout(true);setProject(item)}} key={i} className='border border-gray-600 rounded-xl h-130 sm:h-138 md:h-145 lg:h-170 xl:h-140 flex flex-col justify-between overflow-hidden bg-[#111827]'>
                    
                    <div className='h-[50%] xl:h-[40%]'>
                        <div className='mx-auto my-3 w-[90%] h-[85%] rounded-lg overflow-hidden'>
                            <img className='w-[100%] h-[100%]' src={item.src}></img>
                        </div>
                    </div>
                    <div className='h-[50%] xl:h-[60%] flex flex-col gap-5 justify-start'>
                        <h1 className='text-[18px] md:text-[22px] font-bold'>{item.title}</h1>
                        <p className='px-2'>{item.description.length>=150?item.description.slice(0,153)+"...":item.description}</p>
                        <div className='flex flex-wrap gap-4 p-3 text-[13px] font-semibold'>
                            {
                                item.skills?item.skills.map((skil,j)=>
                                   <span key={j} className='text-[#A855F7] bg-[#251F38] rounded-xl px-2 py-1'>{skil}</span> 
                                )
                                :""
                            }
                        </div>
                    </div>
                </div>
            )
            }

            </div>
        </div>





      </section>
    </div>
  )
})

export default Projects