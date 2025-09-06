import React, { useState } from 'react'

const Multiple_input_Handling = () => {

    const [FormData, setFormData] = useState({
        name: '',
        email:'',
        password:'',
        age: '',
        phone: '',
    })

    const onChangeHandler = (e) =>{
       const {name,value} = e.target 

       setFormData({...FormData,[name]:value})
    }

    const submitHandler = (e) =>{
        e.preventDefault();

        setFormData({
        name: '',
        email:'',
        password:'',
        age: '',
        phone: '',
    })
    }
  return (
    <>
    <form onSubmit={submitHandler} >
       <div>
        <input value={FormData.name} name='name'
        onChange={onChangeHandler}
         type="name" 
        placeholder='Enter your name'/>
       </div>

        <div>
        <input value={FormData.email} name='email'
          onChange={onChangeHandler}
         type="email" 
        placeholder='Enter your email'/>
       </div>

        <div>
        <input value={FormData.password} name='password' 
          onChange={onChangeHandler}
        type="password" 
        placeholder='Enter your password'/>
       </div>

        <div>
        <input value={FormData.age} name='age'
          onChange={onChangeHandler}
         type="number" 
        placeholder='Enter your age'/>
       </div>

        <div>
        <input value={FormData.phone} name='phone'
          onChange={onChangeHandler}
         type="number" 
        placeholder='Enter your mobile-nimber'/>
       </div>

       <div>
        <button>Submit</button>
       </div>
    </form>
    
    </>
  )
}

export default Multiple_input_Handling