import React, { forwardRef } from 'react'
import Logo from '../assets/logo1.png'
import { Typewriter } from 'react-simple-typewriter'

const Home = forwardRef((props, ref)=>{
  
  return (
    <div ref={ref} >
      <div className='w-[90%] lg:w-[60%] mx-auto items-center flex flex-col-reverse sm:flex-row text-center pt-20'>

        <div className='w-[100%] md:w-[60%] lg:w-[50%] py-3'>
           <h1 className='text-[30px] md:text-[40px] font-bold' >Hi, I am</h1>
           <h1 className='text-[38px] md:text-[50px] font-bold' >Shadab</h1>
           <div className='text-center mt-2'>
            <p className='text-[25px] font-bold'>I am a <span className='text-purple-600' ><Typewriter words={['Frontend Developer', 'React Developer', 'UI Designer']} loop={true} cursor cursorStyle="|" typeSpeed={70} deleteSpeed={50} delaySpeed={1500}/></span></p>
           </div>

           <p className='my-5'>I recently completed my training in HTML, CSS, JavaScript, and React, and I’m excited to transform designs into clean, responsive, and user-friendly web experiences.

          As a fresh developer, I bring energy, curiosity, and a strong willingness to grow. I’m looking for opportunities where I can contribute, learn from experienced teammates, and create meaningful user experiences.</p>

          <a target='_blank' href='https://drive.google.com/file/d/1wYT3uwibUpS1vNbc3huzsr__JeJpLBi9/view?usp=drivesdk '><button className='bg-purple-700 hover:bg-purple-900 font-bold px-7 py-3 rounded-4xl'>DOWNLOAD CV</button></a>
        </div>

        <div className='w-[70%] md:w-[40%] lg:w-[45%] mx-auto flex items-center'>
          <div className='rounded-full m-10 md:m-5 mx-auto border-8 border-purple-500'>
            <img className='rounded-full' src={Logo} ></img>
          </div>
        </div>

      </div>
    </div>
  )
})

export default Home
