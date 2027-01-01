// import { useEffect, useState } from "react"


// const Fetchdata = () => {

//   const [data,setData]=useState([])

//   const [search,setSearch]=useState("")



//   let copy = [...data]

//   if(search){
//     copy=copy.filter((e,i)=>e.title.toLowerCase().includes(search.toLowerCase())|| e.price.toString().includes(search))
    
//   }





//   const apple = async ()=>{

//     try{
//        const show = await fetch ("https://dummyjson.com/products")
//        const res = await show.json()
//        setData(res.products)

//     }catch(error){

//       console.log("this is error")

//     }
   
//   }

//   useEffect(()=>{
//     apple()
//   },[])



//   return (
//    <>

//    <input type="text" onChange={(e)=>setSearch(e.target.value)}/>

//    {copy.length==0?<p>empty data</p>:copy.map((e)=>(
//     <div key={e.id}>
//       <img src={e.thumbnail} />
//       <h2>{e.title}</h2>
//       <h2>{e.category}</h2>
//       <h2>{e.price}</h2>
//     </div>
//    ))}

   
//    </>
//   )
// }

// export default Fetchdata



import { useEffect, useState } from "react"

const Fetchdata = () => {

  const [data,setData]=useState([])
 
  const [categorys,setCategorys]=useState("")

  const [search,setSearch]=useState("")


   let product = [...data]


  if(search){
    product=product.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))
    
  }

  




  const catdog = product.map((e)=>e.category)

  const textdata = [...new Set(catdog)]

  if(categorys){
    product=product.filter((e,i)=>e.category==categorys)

  }




  const apple = async()=>{
    try{
    const res = await fetch("https://dummyjson.com/products")
    const change = await res.json()
    setData(change.products)

    }catch(error){

      console.log("this a error")

    }

  }
  useEffect(()=>{
    apple()
  },[])
   



  return (
    <>



    <input type="text" onChange={(e)=>setSearch(e.target.value)} />

    <select onChange={(e)=>setCategorys(e.target.value)}>

      <option value="">all</option>

      {textdata.map((e,i)=>(
        <option  value={e} key={i}>{e}</option>
      ))}

    </select>



    {product.length==0?<p>empty data</p>:product.map((e)=>(
      <div key={e.id}>
        <img src={e.thumbnail} />
        <h3>{e.title}</h3>
        <h3>{e.category}</h3>
        <h3>{e.price}</h3>
      </div>
    ))}


    
    </>
   
  )
}

export default Fetchdata