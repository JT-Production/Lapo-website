import Link from 'next/link'
import React from 'react'
import logo from '../assets/images/lapo-logo.png'
import Image from 'next/image'


export default function Navbar() {
  return (
    <div className={`mx-30  mt-2  bg-no-repeat bg-cover bg-center `}>
        <div className='bg-[#012413] p-3.5 px-7 flex justify-between items-center rounded-[40px] shadow-md'>
            <Link href={"/"}> <Image src={logo} className='w-28' width={1000} height={1000}/></Link>
            <ul className='flex justify-between gap-6 items-center text-white'>
                <li>About</li>
                <li>Product</li>
                <li>Sustainability</li>
                <li>Media</li>
                <li>Contact Us</li>
            </ul>
            <div className='flex justify-between gap-2 text-white'>
                <button className='border-2 border-primary py-2 px-6 rounded-4xl text-l'>Sign in</button>
                <button className='bg-primary text-white rounded-4xl px-8 text-l'>Join LAO</button>
            </div>
           

        </div>
         
    </div>
  )
}
