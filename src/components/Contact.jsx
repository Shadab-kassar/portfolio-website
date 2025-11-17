import React, { forwardRef, useRef, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import emailjs from '@emailjs/browser'
import { IoLogoInstagram } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa6";
import { IoLogoVercel } from "react-icons/io5";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";

const Contact = forwardRef((props, refs)=>{


  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [subject,setSub] = useState("");
  const [message,setMess] = useState("");
  
  const form = useRef();

  const submit = (e) => {
    e.preventDefault();
    if (!email || !name || !subject || !message) {
      toast.error('Please fill in all fields.');
      return;
    }
    emailjs.sendForm(
      "service_g4es29s", 
      "template_jgn1qyk", 
      form.current,
      "s1Evla9t2vn_sQMna"
    )
    .then(() => {
      toast.success('Message sent successfully!');
      setEmail('');
      setName('');
      setSub('');
      setMess('');
    })
    .catch((error) => {
      console.log('FAILED...', error);
      toast.error('Failed to send message. Please try again.');
    });
  };

  return (
    <section ref={refs} >
      <div className='w-[90%] md:w-[60%] mx-auto pb-10'>
        <div className='pt-20 py-10'>
          <div className='flex flex-col text-center gap-5'>
            <h1 className='text-[25px] md:text-[40px] border-b-4 border-purple-600 mx-auto font-bold'>CONTACT</h1>
            <p className='text-[18px] font-bold text-gray-400'>I’d love to hear from you—reach out for any opportunities or questions!</p>
          </div>
        </div>

        <div className='w-[90%] lg:[60%] xl:w-[50%] text-center mx-auto border rounded-lg pb-10 border-gray-600 bg-[#111827]'>
          <div className='py-6'>
            <h1 className='text-[20px] font-bold'>Connect With Me  🚀</h1>
          </div>
          <form ref={form} onSubmit={submit} className='flex flex-col gap-6'>
            <input value={email} name='user_email' onChange={(e)=>setEmail(e.target.value)} className=' outline-gray-600 outline-2 focus:outline-3 focus:outline-purple-900 px-2 w-[80%] h-12 mx-auto rounded-lg' type='email' placeholder='Your Email'></input>
            <input value={name}  name='user_name' onChange={(e)=>setName(e.target.value)} className=' outline-gray-600 outline-2 focus:outline-3 focus:outline-purple-900 px-2 w-[80%] h-12 mx-auto rounded-lg' type='text' placeholder='Your Name'></input>
            <input value={subject}  name='subject' onChange={(e)=>setSub(e.target.value)} className=' outline-gray-600 outline-2 focus:outline-3 focus:outline-purple-900 px-2 w-[80%] h-12 mx-auto rounded-lg' type='text' placeholder='Subject'></input>
            <textarea value={message}  name='message' onChange={(e)=>setMess(e.target.value)} className=' outline-gray-600 outline-2 focus:outline-3 focus:outline-purple-900 p-2 w-[80%] h-30 mx-auto rounded-lg' type='text' placeholder='Your Email'></textarea>
            <button type='submit' className='px-2 w-[80%] h-12 mx-auto rounded-lg bg-gradient-to-l from-pink-600 to-purple-600 font-bold' >Send</button>
            <ToastContainer />
          </form>

          
        </div>

        <div className=' text-center mt-30'>
          <h1 className='text-[23px] font-bold text-purple-600'>Shadab</h1>
          <div className='flex flex-wrap gap-6 font-semibold [&>*]:hover:text-purple-500 justify-center my-7'>
            <span>About</span>
            <span>Skills</span>
            <span>Experience</span>
            <span>Projects</span>
            <span>Education</span>
          </div>
          <div className='flex flex-wrap gap-6 font-semibold [&>*]:hover:text-purple-500 justify-center my-7 items-center'>
            <a href="https://www.instagram.com/activ_sadab?igsh=MXYyMjdkNXNmZWVjYQ==" target='_blank'><IoLogoInstagram className='size-5'></IoLogoInstagram></a>
            <a href="https://www.linkedin.com/in/shadab-kassar-735571338/" target='_blank'><FaLinkedinIn className='size-5'></FaLinkedinIn></a>
            <a href="https://vercel.com/shadab-kassars-projects" target='_blank'><IoLogoVercel className='size-5'></IoLogoVercel></a>
            <a href="" target='_blank'><FaXTwitter className='size-5'></FaXTwitter></a>
            <a href="" target='_blank'><FaFacebook className='size-5'></FaFacebook></a>
          </div>

          <p>© 2025 Shadab. All rights reserved.</p>
        </div>


      </div>
    </section>
  )
}
)

export default Contact