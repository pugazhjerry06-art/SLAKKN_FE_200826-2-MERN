
import { Route, Routes } from 'react-router-dom'

import Home from "../Pages/Home"
import About from "../Pages/About"
import Contant from "../Pages/Contant"
import Mainlayout from '../layout/mainlayout'
import Login from '../Pages/login'

const Approuters = () => {
  return (
    <>
    
    <Routes>

      <Route element={<Mainlayout/>}>

        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Contant" element={<Contant/>}/>

      </Route>



        <Route path="/login" element={<Login/>}/>


    </Routes>
    </>
  )
}

export default Approuters