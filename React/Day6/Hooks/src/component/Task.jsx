import { useState } from "react"


const Task = () => {
  const[count,setCount]=useState(0)

  const handleclick = () =>{
    setCount(count+1)
  }

  const handledes = ()=>{

    setCount(count-1)

  }

    const handlecrest = ()=>{

      setCount(0)
    
  }
  return (
    <>

    <p>{count}</p>

    <button onClick={handleclick}>Increse</button>
    <button onClick={handledes}>Descrese</button>
    <button onClick={handlecrest}>Rest</button>
    </>
  )
}

export default Task