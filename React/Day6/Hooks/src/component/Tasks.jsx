import { useState } from "react";


const Tasks = () => {
    const [show, setShow] = useState(false);

    const handleclick = ()=>{
        setShow(! show)
    }                                                                                                                                   
  return (
    <>
    <input type={show?"text":"password"}/>
    <button onClick={handleclick} >{show?"hide":"show"}</button> 
    </>
  )
}

export default Tasks