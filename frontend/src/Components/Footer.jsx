import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        {/*-------Left section-------*/}
        <div>
          <img className='mb-5 w-40' src={assets.logo} alt='' />
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>Easily schedule appointments anytime, anywhere. Our platform connects you with trusted professionals for healthcare, beauty, wellness, and more — all in just a few clicks. Secure, fast, and hassle-free booking you can rely on.</p>
        </div>

        {/*------- center section-------*/}
        <div>
           <p className='text-xl font-medium mb-5'>COMPANY</p>
           <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
           </ul>
        </div>

        {/*------- rigth dection-------*/}
        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+91-87965-23568</li>
            <li>+99-98687-12345</li>
            <li>appointment.on20@gmail.Com</li>
          </ul>
        </div>
      </div>

      {/*------- Copyright text -------*/}
      <div>
        <hr />
         <p className='py-5 text-sm text-center'>Copyrigth 2025@ APPOINTRX - All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
