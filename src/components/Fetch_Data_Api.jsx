import React, { useEffect, useState } from 'react'

const Fetch_Data_Api = () => {

    const [apiData, setApiData] = useState([])

    useEffect(() => {

        const fetchDataFromAPI = async () => {
            const api = await fetch("https://jsonplaceholder.typicode.com/todos")
            const data = await api.json()

            setApiData(data)

            console.log("my data = ", data)
        }

        fetchDataFromAPI();
    }, [])

    return (
        <div className=''>{apiData.map((data)=>
          <div className='bg-blue-900 m-[10px] border-2 border-yellow-400 rounded-2xl text-center font-extrabold' key={data.id}>
            <h3>{data.title}</h3>
          </div>)}
        </div>
    )
}

export default Fetch_Data_Api