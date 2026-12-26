import { Link } from "react-router-dom"

const Navbar = ()=>{

    return(
    <>

    <header className="bg-blue-600 p-4 flex justify-between items-center">
        <div>
            <h1>logo</h1>
        </div>
        <div className=" flex gap-10">
            <Link to="/" >Home</Link>
            <Link to="/About" >About</Link>
            <Link to="/Contant" >Contant</Link>
            <Link to="/login">Login</Link>
        </div>
    </header>  

            {/* <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-300 font-bold"
              : "text-white"
          }
        >
          About
        </NavLink> */}
    
    
    </>
    )

}
export default Navbar