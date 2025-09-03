import React from 'react'

export default function Contact() {
  return (
    <div className=' text-center p-6 py-20 lg:px-32 w0full overflow-hidden' id='Contact'>
        <h1 className=' text-2xl sm:text-4xl font-bold mb-2 text-center'>Contact <span className=' underline underline-offset-4 decoration-1 under font-light'>With Us</span></h1>
      <p className=' text-center text-gray-500 mb-12 max-w-80 mx-auto'>Ready to Make? Let's Build Your Future Together</p>
      
      <form className=' max-w-2xl mx-auto text-gray-600 pt-8'>
        <div className=' flex flex-wrap'>
          <div className='w-full md:2-1/2 text-left'>
          <input className=' w-full border border-gray-300 rounded py-3 px-4 mt-2 outline-none' name='Name' type="text" placeholder='Your Name' required/>
          </div>

                    <div className='w-full md:2-1/2 text-left md:pl-4'>
          <input className=' w-full border border-gray-300 rounded py-3 px-4 mt-2' name='Email' type="email" placeholder='Your Email' required/>
          </div>

        </div>
        <div>
          
          <textarea className=' outline-none w-full border border-gray-300 rounded py-3 px -4 mt-2 h-48 resize-none ' name="Message" placeholder='Message' required></textarea>
        </div>
        <button className=' border-2 py-2 px-10 w-40'>Submet</button>
      </form>
    </div>
  )
}
