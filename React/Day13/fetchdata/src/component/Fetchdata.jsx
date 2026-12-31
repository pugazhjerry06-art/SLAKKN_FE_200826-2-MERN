import { useEffect, useState } from "react"


const Fetchdata = () => {

  const [data,setData]=useState([])

  const [search,setSearch]=useState("")



  let copy = [...data]

  if(search){
    copy=copy.filter((e,i)=>e.title.toLowerCase().includes(search.toLowerCase()))
  }





  const apple = async ()=>{

    try{
       const show = await fetch ("https://dummyjson.com/products")
       const res = await show.json()
       setData(res.products)

    }catch(error){

      console.log("this is error")

    }
   
  }

  useEffect(()=>{
    apple()
  },[])



  return (
   <>

   <input type="text" onChange={(e)=>setSearch(e.target.value)}/>

   {copy.length==0?<p>empty data</p>:copy.map((e)=>(
    <div key={e.id}>
      <img src={e.thumbnail} />
      <h2>{e.title}</h2>
      <h2>{e.category}</h2>
      <h2>{e.price}</h2>
    </div>
   ))}

   
   </>
  )
}

export default Fetchdata