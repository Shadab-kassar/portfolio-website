import React, { forwardRef } from 'react'
import Hrit from '../assets/education_logo/hrit.jpeg'
import Nios from '../assets/education_logo/nios.png'
import Board from '../assets/education_logo/upboard.png'

const Education = forwardRef((props, ref)=>{
    
const education =[
{title:"Bachelor of Computer Applications - (BCA)", logo:Hrit, des:"“Enthusiastic and detail-oriented BCA graduate from CCSU University with a solid foundation in programming, software development, and web technologies. I have hands-on experience in HTML, CSS, JavaScript, and responsive web design, along with an understanding of backend concepts and databases. Through academic projects, I’ve applied problem-solving skills to build user-friendly web applications and have collaborated effectively within teams. I’m passionate about creating clean, efficient, and scalable code, and am eager to contribute as a junior web developer in a dynamic organization where I can further grow and continuously learn.”", time:"Sep 2022 - July 2025", university:"Chaudhary Charan Singh University (CCSU), Meerut", grade:"Grade: 6.3 CGPA" },

{title:"NIOS(XII)-Arts", logo:Nios, des:"I successfully completed my Class 12 education from Bharam Rishi Krishan Dutt (BKD) Inter College, Ghaziabad, under the NIOS board, with a focus on the Arts stream. My academic curriculum included English, History, and Sociology, which helped me develop strong communication skills, critical thinking abilities, and a deeper understanding of social structures and historical contexts. Studying under the flexible and self-directed NIOS system also strengthened my discipline, time-management, and independent learning capabilities. This educational foundation has equipped me with analytical skills and a broad perspective that I continue to apply in both academic and professional environments.", time:"Mar 2021 - July 2022", university:"Bharam rishi krishan dutt(BKD) Inter College, Ghaziabad", grade:"Grade: 54%" },

{title:"Up-Board (X)", logo:Board, des:"I completed my Class 10 education from New Saraswati Inter College, Salemabad, Ghaziabad, under the CBSE board, with a strong academic foundation in Science along with Computer studies. This combination helped me develop logical reasoning, analytical thinking, and a solid understanding of fundamental scientific concepts. Studying Computer as a core subject further strengthened my interest in technology and enhanced my basic technical skills, problem-solving abilities, and digital awareness. My Class 10 education has provided me with a well-rounded base of knowledge, discipline, and curiosity that continues to support my academic growth and career aspirations.", time:"Mar 2019 - July 2020", university:"New Saraswati Inter Collage Salemabad, Ghaziabad", grade:"Grade: 61.17%" },

]

  return (
    <section ref={ref} className='clip-path-custom bg-[linear-gradient(38.73deg,rgba(204,0,187,0.15)_0%,rgba(201,32,184,0)_50%),linear-gradient(141.27deg,rgba(0,70,209,0)_50%,rgba(0,70,209,0.15)_100%)]'>
        <div className='w-[90%] lg:w-[60%] mx-auto'>
            <div className='pt-10 md:pt-20 flex flex-col gap-5'>
                <h1 className='text-[25px] mx-auto md:text-[40px] pb-1 font-bold border-b-4 border-purple-500 mb-2' >Education</h1>
                <p className='text-[18px] text-center font-bold text-gray-400'>My education has been a journey of learning and development. Here are the details of my academic background</p>
            </div>

            <div className='relative pt-20 my-5 overflow-hidden'>

                <div className='absolute z-1 sm:left-1/2 left-18 transform -translate-x-1/2 sm:translate-x-0 w-1 bg-white h-full'></div>
                {
                    education.map((item,i)=>
                    
                <div key={i} className={`flex flex-col sm:flex-row items-center mb-25 md:mb-10 ${i %2 == 0 ? "justify-start" : "justify-end"} h-160 md:h-140 relative`} >

                    <div className={`border border-gray-600 rounded-lg py-3 w-[85vw] sm:w-[68vw] md:w-[50vw] lg:w-[40vw] xl:w-[30vw] z-18 bg-[#111827] absolute top-0 ${i%2==0?"md:left-[8%]":"md:right-[10%]"}`}>
                        <div className='absolute w-15 h-15 rounded-full border-3 overflow-hidden border-purple-500 top-38 left-60'>
                            <img className='h-[100%] w-[100%]' src={item.logo}></img>
                        </div>
                        <div className=' flex items-center mx-2 my-4'>
                            <div className='w-30 md:w-23 h-18 rounded-3xl overflow-hidden mx-2 md:mx-5'>
                                <img className='w-[100%] h-[100%]' src={item.logo}></img>
                            </div>
                            <div className='px-3'>
                                <h1 className='font-bold text-[18px] md:text-[20px]'>{item.title}</h1>
                                <p className='text-[14px] text-gray-200 font-normal'>{item.university}</p>
                                <span className='text-[14px] text-gray-400'>{item.time}</span>
                            </div>
                        </div>
                        <div className='mx-4 flex flex-col text-gray-400 font-medium gap-4'>
                            <p className='font-bold'>{item.grade}</p>
                            <p>{item.des}</p>
                        </div>
                    </div>
                </div>
                )
                }





            </div>




        </div>
    </section>
  )
}
)

export default Education