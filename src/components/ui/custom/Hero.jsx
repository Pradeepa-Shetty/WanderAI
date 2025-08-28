import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='flex flex-col items-center mx-56 gap-9'>
      <h1
      className='font-extrabold text-[48px] text-center mt-16'
      ><span className='text-[red]'>Let AI Plan,You Explore </span>
Personalized Itineraries at Your Fingertips</h1>
<p className='text-xl text-gray-500'>WanderAI is your intelligent travel companion that helps you discover, plan, and optimize your trips effortlessly.</p>

    <Link to={'/create-trip'}>
    <button className='bg-black text-white px-5 py-2 rounded-md hover:bg-gray-800 transition'>Get started,Its free</button>
    </Link>
</div>
  )
}

export default Hero