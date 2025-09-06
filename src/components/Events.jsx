import React from 'react'

const Events = () => {
    const handleClick = () =>{
       alert("you click the button")
    }

    const addition = (a) =>{
      alert(a+10)
    }
  return (
    <div>
         <h1>we are learing Event</h1>
         <button className='px-2 py-3 text-white bg-red-500 rounded-2xl ' onClick={handleClick}>click this button</button>
         <button className='px-2 py-3 text-white bg-red-500 rounded-2xl'onClick={()=>addition(100)}>button2</button>
    </div>
  )
}

export default Events