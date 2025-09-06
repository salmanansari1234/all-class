import React, { useState } from 'react'

const Counter = () => {
  // let counter = 10;

   const [counter, setCounter] = useState(0);

    const increaseBy1 = () =>{
        setCounter(counter+1);
    }

    const decreaseBy1 = () => {
        setCounter(counter-1);
    }
  return (
    <>
    <div className='w-full h-screen flex items-center justify-center'>
        <div className='absolute flex items-center justify-center text-center'>
          <h1 className='mt-[-60px] bg-blue-700 w-[100px] h-[40px]  font-extrabold text-center text-xl text-white rounded-xl'> Count  {counter}</h1> 
        </div>
      <div className='mt-10'>
        <button className='px-1 py-2 bg-black text-white rounded-xl 'onClick={decreaseBy1}>Decrease</button>
        <button className=' px-1 py-2 bg-black text-white rounded-xl ml-5 ' onClick={increaseBy1}>Increase</button>
        
      </div>

    </div>
    </>
  )
}

export default Counter