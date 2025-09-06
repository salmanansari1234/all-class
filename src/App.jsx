import React from 'react'
import Person from './Person'
import Product from './components/Product'
import Person2 from './components/Person2'
import Person3 from './components/Person3'
import Laptop from './components/Laptop'
import Events from './components/Events'
import Counter from './components/Counter'
import Showproduct from './components/Showproduct'
import UseEffect from './components/UseEffect'
import Fetch_Data_Api from './components/Fetch_Data_Api'
import Form from './components/Form'
import Multiple_input_Handling from './components/Multiple_input_Handling'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Team from './Pages/Team'
import Contact from './Pages/Contact'
import Material from './Pages/Material'




const App = () => {



  return (

    <>
      <div>
        {/* <Person/>
      <Product
        title="Galaxy S24 Ultra"
        brand="Sumsung"
        price={120000}
        ram="8 GB"
        rom="128 GB"
        camera="200 Mp" />

      <Product
        title="I phone - 16"
        brand="Iphone"
        price={90000}
        ram="16 GB"
        rom="256 GB"
        camera="500 Mp" />
        
      <Product
        title="Oneplus - 13"
        brand="Oneplus"
        price={40000}
        ram="6 Gb"
        rom="64 Gb"
        camera="100 Mp" /> */}
      </div>

      <div>
        {/* <Person2 name ="salman" age ="22" salary ={50000}/>
    <Person2 name ="tabrez" age ="22" salary ={80000}/>
    <Person2 name ="arshad" age ="22" salary ={90000}/> */}
      </div>

      <div>
        {/* <Person3 name="salman" age={28} panCard={true} price ={100}/> */}
      </div>

      <div>
        {/* <Laptop brandName = "hp" model ="probook" price ={150000}/>
      <Laptop brandName = "lenovo" model ="yoga" price ={250000}/>
      <Laptop brandName = "dell" model ="inspiron" price ={100000}/> */}
      </div>

      <div>
        {/* <Events/> */}
      </div>

      <div>
        {/* <Counter/> */}
      </div>

      <div>
        {/* <Showproduct/> */}
      </div>

      <div>
        {/* <UseEffect/> */}
      </div>

      <div>
        {/* <Fetch_Data_Api/> */}
      </div>

      <div>
        {/* <Form/> */}
      </div>

      <div>
        {/* <Multiple_input_Handling/> */}
      </div>

      <Router>
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/team' element={<Team />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/material' element={<Material />} />
        </Routes>
      </Router>






    </>
  )
}

export default App