import React from 'react'
import { useEffect, useState } from 'react'

const UseEffect = () => {

    const [Counter, setCounter] = useState(10)

    useEffect(() => {

        document.title = Counter


        console.log("useEffct is runnig...")
    }, [Counter])
    return (
        <>
            <div className='text-center mt-20'>
                <h1>{Counter}</h1>
                <div className='flex items-center justify-center gap-4 '>
                    <button onClick={() => setCounter(Counter + 1)}>Increase</button>
                    <button onClick={() => setCounter(Counter - 1)}>Decrease</button>
                </div>
            </div>

        </>
    )
}

export default UseEffect