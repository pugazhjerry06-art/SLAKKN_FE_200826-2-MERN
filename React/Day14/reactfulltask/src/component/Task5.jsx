import { useEffect, useState } from "react"


const Task5 = () => {
    const[data,setData]=useState([])

    const apple = async()=>{
        try{
        const res= await fetch("https://dummyjson.com/products")
        const change = await res.json()
        setData(change.products)
        

        }catch(error){

        }
       

    }

    useEffect(()=>{
        apple()
    },[])
  return (
    <>

    {data.length==0?<p>not data</p>:data.map((e)=>(
        <div key={e.id}>
            <img src={e.thumbnail} />
            <h3>{e.title}</h3>
            <p>{e.price}</p>
            <p>{e.category}</p>
        </div>
    ))}
    
    </>
  )
}

export default Task5