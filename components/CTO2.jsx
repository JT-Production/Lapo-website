import React from 'react'
import load from '../assets/images/loans.png'
import Image from 'next/image'
import dot from '../assets/images/dot.png'

export default function CTO2() {
  return (
    <div className='lg:mx-30 mx-5  md:mx-10  bg-primary md:p-10 p-5 lg:px-14 rounded-2xl md:rounded-4xl mt-30'>
        <div className="grid md:grid-cols-2 gap-10">
            <div className='space-y-5 text-white '>
              <p className='md:text-5xl text-3xl'   data-aos="fade-right">Flexible Loan options <br /> for you and your <br /> business.</p>
              <p className='md:w-[350px] text-sm md:text-md' data-aos="fade-right">Enjoy Loan Products that meet all your life goals from your personal to business to education and property.</p>
              <button className='px-10 py-3 bg-white text-primary rounded-2xl' data-aos="fade-in">Get Quick Loan</button>
              <div className='absolute left-20 translate-y-24'>
                <Image src={dot} alt="dot" width={1000} height={1000}  className='w-52 mb-2 md:block hidden '   data-aos="fade-up-right"/>
              </div>
            </div>
            <div className='place-self-center max-w-[400]'>
              <Image   data-aos="fade-in" data-aos-delay="500" src={load} alt="loan" width={1000} height={1000}  className='md:w-[400px] w-[350px] h-[500px] object-cover rounded-2xl md:rounded-3xl'/>
            </div>
        </div>
    </div>
  )
}
