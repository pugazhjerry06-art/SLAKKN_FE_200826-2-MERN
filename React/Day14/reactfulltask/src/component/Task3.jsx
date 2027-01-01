import { useEffect, useState } from "react"


const Task3 = () => {

    const [data,setData]=useState([])

    const[loading,setLoading]=useState(true)

    const[error,seterror]=useState("")

    const apple = async()=>{

        try{

        const res=await fetch("https://dummyjson.com/products?limit=0")
        const change=await res.json()
        setData(change.products)

        setLoading(false)

        }catch(error){

            seterror("Failed to fetch products")

            

        }finally {

            setLoading(false)

        }


    }

    useEffect(()=>{

        apple()

    },[])




  return (

    <>

    {loading && <p>Loading products...</p>}

    {error && <p>{error}</p>}

    <h3>product count :{data.length}</h3>

    {data.length==0?<p>empty</p>:data.map((e)=>(
        <div key={e.id}>

            <img src={e.thumbnail}/>

            <h3>Title:{e.title}</h3>
            <p>Description:{e.description}</p>
            <p>Price:{e.price}</p>
            <p>Category:{e.category}</p>
            <p>Rating:{e.rating}</p>

           


        </div>
    ))}
    
    
    
    
    
    
    </>
    
  )
}

export default Task3