import React from 'react'

const Laptop = ({ brandName, model, price }) => {
    return (
        <div className='bg-gray-400 text-white  mt-4 p-6 border border-yellow-400'>
            <h3>BrandName ={brandName}</h3>
            <h3>Model ={model}</h3>
            <h3>Price ={price}</h3>

        </div>
    )
}

export default Laptop