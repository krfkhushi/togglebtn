import React from 'react'

const Register = ({settoggle}) => {
  return (
    <div className='register h-[78%] w-[35%] flex items-center justify-around bg-white rounded-2xl shadow-2xl flex-col'>
        <div className=' r1 h-[28%] w-full  flex items-center justify-center flex-col rounded-tl-lg rounded-tr-lg'>
            <h1 className='hh1 text-3xl font-bold'>Welcome back</h1>
            <p className='text-md text-gray-800'>sign in to your account</p>
        </div>
        <form className='r2 h-[85%] w-[90%] flex flex-col items-start justify-around '>
            <div className='h-[28%] w-full flex flex-col items-start justify-around'>
                <label htmlFor="email" className='text-blue-950 font-bold'>Email</label>
                <input type="email" id="email" placeholder='email' className='py-2 pl-6 border-gray-400 border-1  w-full h-[55%] outline-gray-500 rounded-lg'/>
            </div>
            <div className='r3 h-[28%] w-full flex flex-col items-start justify-around p-4 '>
                <label htmlFor="password" className='text-blue-950 font-bold'>Password</label>
                <input type="password" id="password" placeholder='password' className='border-gray-400 border-1  w-full h-[55%] outline-gray-500 rounded-lg pl-4'/>
            </div>
            <div className='r4 h-[28%] w-full flex flex-col items-center justify-around p-4 '>
                <button type="submit" className='h-[45%] w-full bg-black text-white py-2 px-4 rounded-lg hover:bg-blue-930 cursor-pointer'>
                    Sign in
                </button>
                <p>Don't have an account? <a href="#" onClick={()=> settoggle(true)} className='text-blue-950 hover:underline cursor-pointer'>sign up</a></p>
            </div>

        </form>

    </div>
  )
}

export default Register
