import { Outlet } from "react-router-dom"
import Navbar from '../component/Navbar'

const Mainlayout = () => {
  return (
    <>

        <Navbar/>
        <Outlet/>
   

    </>
  )
}

export default Mainlayout