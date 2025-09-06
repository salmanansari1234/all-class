import React from 'react'

const Person = () => {

    const person = {
    name : "salman",
    age: 25,
    gmail : "salman@gmail.com",
    pincod: 821112
  }

  const product = {
    title: "iphone",
    model : "iphone -16",
    price : 750000
  }

    
  return (
    <>
     <div>
       <h1>name = {person.name}</h1>
      <h1>age = {person.age}</h1>
      <h1>gmail = {person.gmail}</h1>
      <h1>pincod = {person.pincod}</h1>
    </div>

    <div>
      <h2>title = {product.title}</h2>
      <h2>model = {product.model}</h2>
      <h2>price = {product.price}</h2>

    </div>
    </>
  )
}

export default Person