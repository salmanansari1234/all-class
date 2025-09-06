import React from 'react'


const Showproduct = () => {
    let Products = [
        { id: 1, title: "iphone", price: 150000 },
        { id: 2, title: "iphone", price: 120000 },
        { id: 3, title: "iphone", price: 130000 },
        { id: 4, title: "iphone", price: 140000 },
    ];

    return (
        <div>
            {Products.map((data) => (
                <div key={data.id}>
                    <h1>Title = {data.title}</h1>
                    <h2>Price = {data.price}</h2>
                </div>
            ))}
        </div>
    );
};



export default Showproduct