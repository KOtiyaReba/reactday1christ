import React from 'react'

const Login = () => {
  return (
    <div>
      <h3 className='text-3xl font-bold mb-6'>Welcome to Login Page</h3>
      <input type="text" placeholder='username' className='border p-2 rounded'/>
      <br /><br />
      <input type="password" placeholder='Password' className='border p-2 rounded' />
      <br /><br />
      <button className='bg-blue-500 text-white px-4 py-2 rounded'>Login</button>
    </div>
  )
}

export default Login
