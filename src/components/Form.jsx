import React, { useState } from 'react'

const Form = () => {

    const [Name, setName] = useState('')
    const [Email, setEmail] = useState('')
    const [Password, setPassword] = useState('')

    const handleSubmit = (e) => {
     e.preventDefault();

     setName("");
     setEmail("")
     setPassword("")
    }
  

  return (
    <div className=' w-[30%] h-[30%] ml-[40%] mt-[15%] rounded-2xl border-2 border-amber-300'>
        <form className='text-center mt-[%] p-2  ' onSubmit={handleSubmit} >
            <div className=''>
                <input className='border-2 border-blue-600 w-full p-2 rounded-2xl' value={Name} 
                onChange={(e)=> setName (e.target.value)} type="Name" 
                placeholder='Enter your Name'/>
            </div>

             <div>
                <input className='border-2 border-blue-600 w-full p-2 rounded-2xl mt-2' value={Email} 
                onChange={(e)=> setEmail (e.target.value)} type="Email" 
                placeholder='Enter your Email'/>
            </div>

             <div>
                <input className='border-2 border-blue-600 w-full p-2 rounded-2xl mt-2' value={Password}
                onChange={(e)=> setPassword (e.target.value)} type="password" 
                placeholder='Enter your Password'/>
            </div>

              <button className='px-4 py-2 bg-blue-700 text-center  mt-4 rounded-2xl'>Submit</button>

           


        </form>
       
    </div>
  )
}

export default Form