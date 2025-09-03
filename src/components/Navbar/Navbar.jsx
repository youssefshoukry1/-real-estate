import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import Header from '../Header/Header'
import About from '../About/About'
import Projects from '../Projects/Projects'
import Testimonials from '../Testimonials/Testimonials'
import Contact from '../Contact/Contact'

export default function Navbar() {
  const [show, setShow] = useState(false)

  useEffect(()=>{
    if(show){
      document.body.style.overflow = 'hidden'
    }else{
      document.body.style.overflow = 'auto'
    }
  },[show])
  return (
    <>
        <div className=' absolute top-0 left-0 w-full z-10'>
      <div className='container mx-auto flex justify-between items-center py-4 px-6 md:pax-20 lg:px-32 bg-transparent'>
        <img src={assets.logo} alt="" />
        <ul className='hidden md:flex gap-7 text-white'>
          <a href="#Header" className=' cursor-pointer hover:text-gray-400'>Home</a>
          <a href="#About" className=' cursor-pointer hover:text-gray-400'>About</a>
          <a href="#Projects" className=' cursor-pointer hover:text-gray-400'>Projects</a>
          <a href="#Testimonials" className=' cursor-pointer hover:text-gray-400'>Testimonials</a>
        </ul>
        <button className=' hidden md:block bg-white px-8 py-2 rounded-full'>Sign up</button>
          {/*----mobile----*/ }
        <img onClick={()=>setShow(true)} src={assets.menu_icon} className='md:hidden w-7 cursor-pointer' alt="" />
      </div>
      <div className={`md:hidden  ${show ? 'fixed w-full' : 'h-0 w-0'}  right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
        <div className='flex justify-end p-6 cursor-pointer'>
          <img onClick={()=>setShow(false)} src={assets.cross_icon} className='w-6' alt="" />
        </div>
            <ul className='flex flex-col items-center gap-1 mt-5 px-5 text-lg font-medium '>
        <a  onClick={()=>setShow(false)} src={assets.cross_icon}  href="#Header" className='px-4 py-2 rounded-full inline-block'>Home</a>
        <a  onClick={()=>setShow(false)} src={assets.cross_icon}  href="#About" className='px-4 py-2 rounded-full inline-block'>About</a>
        <a  onClick={()=>setShow(false)} src={assets.cross_icon}  href="#Projects" className='px-4 py-2 rounded-full inline-block'>Project</a>
        <a  onClick={()=>setShow(false)} src={assets.cross_icon}  href="#Testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</a>
      </ul>  
      </div>
    </div>
    <Header/>
    <About/>
    <Projects/>
    <Testimonials/>
    <Contact/>
    </>

  )
}

