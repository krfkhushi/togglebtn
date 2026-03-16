import React from 'react'
import "tailwindcss";

const Login = ({settoggle}) => {
  return (
    <div className='login h-[90vh] w-[33%] flex items-center justify-around bg-white rounded-2xl shadow-2xl flex-col  sm:w-[80%] md:w-[60%] lg:w-[40%] xl:w-[33%]'>
        <div className=' d1 bg-white-100 h-[25%] w-full flex items-center justify-center flex-col rounded-tl-lg rounded-tr-lg'>
            <h2 className='text-3xl font-bold'>Create Account</h2>
            <p className='text-gray-600'>join us today </p>
        </div>
      <form className='d2 h-[75%] w-full flex items-center justify-around flex-col'>
        <div className='h-[23%] w-[90%]  flex flex-col items-start justify-center gap-2'> 
          <label htmlFor="fullname" className='text-gray-700 font-bold'>Fullname</label>
          <input type="text" id="fullname" placeholder='your name' className='border-gray-400 border-1 w-full  h-[55%] outline-gray-500 rounded-lg p-2'/>
        </div>
        <div  className='d3 h-[23%] w-[90%] flex flex-col items-start justify-center gap-2'>
          <label htmlFor="email" className='text-gray-700 font-bold'>Email</label>
          <input type="email" id="email" placeholder='your email' className='border-gray-400 border-1 w-full  h-[55%] outline-gray-500 rounded-lg p-2'/>
        </div>
        <div className='d4 h-[23%] w-[90%]  flex flex-col items-start justify-center gap-2'>
          <label htmlFor="password" className='text-gray-700 font-bold'>Password</label>
          <input type="password" id="password" placeholder='your password' className='border-gray-400 border-1 w-full h-[55%] outline-gray-500 rounded-lg p-2'/>
        </div>
        <div className=' d5 h-[25%] w-full flex items-center justify-center flex-col gap-4'>
            <button type="submit" className='h-[45%] w-[90%] bg-black text-white py-2 px-4 rounded-2xl hover:bg-blue-930 cursor-pointer'>Sign up</button>
            <p className='text-gray-600'>Already have an account? <a href="#" className='text-blue-950 hover:underline cursor-pointer' onClick={()=> settoggle(false)}>sign in</a></p>
        </div>
      </form>
    </div>
  )
}

export default Login
