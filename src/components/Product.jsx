import React from 'react'

const Product = ({ title, brand, price, rom, ram, camera }) => {

  return (
    <div>
      <h2>Mobile Name = {title}</h2>
      <h2>Brand Name = {brand}</h2>
      <h2>Price = {price}</h2>
      <h3>Rom = {rom}</h3>
      <h3>Ram = {ram}</h3>
      <h3>Camera = {camera}</h3>

    </div>
  )
}

export default Product