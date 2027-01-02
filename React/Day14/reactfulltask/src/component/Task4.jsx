import { useEffect, useState } from "react"


const Task4 = () => {
    const[data,setData]=useState([])
    const [search,setSearch]=useState("")
    const [categorys,setCategorys]=useState("")
    const[price,setPrice]=useState("")
    const [error,setError]=useState("")
    const[sort,setSort]=useState("")
    


    let copy = [...data]

    const datatype = data.map((e)=>e.category)
    const us = [...new Set(datatype)]

    const handled =(e)=>{

        setCategorys(e.target.value)

    }

    const handler = (e)=>{

        setPrice(e.target.value)
        
    }

    const handlet = (e)=>{
        setSort(e.target.value)

    }

    if(search){
        copy=copy.filter((e,i)=>e.title.toLowerCase().includes(search.toLowerCase()))
    }

    if(categorys){

        copy=copy.filter((e,i)=>(e.category==categorys))

    }



    if(price == "Above1000"){
        copy=copy.filter((e)=>e.price>1000)
    }
    if(price == "Above2000"){

        copy=copy.filter((e)=>e.price>2000)
        
    }
    if(price == "Below 1000"){
        copy=copy.filter((e)=>e.price<1000)
        
    }
    if(price == "Below2000"){

        copy=copy.filter((e)=>e.price<2000)
        
    }
    if(price == "between 2000 to 3000"){
        copy=copy.filter((e)=>e.price >=2000 && e.price <= 3000)

    }


    if(sort == "low"){

        copy=copy.sort((a,b)=>a.price - b.price)

    }

     if(sort == "high"){

        copy=copy.sort((a,b)=>b.price - a.price)
        
    }

    const apple = async()=>{

        try{

        const res=await fetch ("https://dummyjson.com/products")
        const change=await res.json()
        setData(change.products)

        }catch(error){

            setError("This Is Error")

        }

    } 


    
    useEffect(()=>{
        apple()
    },[])



    const Rest=()=>{

        

        setSort("")
        setPrice("")
        setCategorys("")
        setSearch("")
        
    }
  return (

    <>



    <input type="text" onChange={(e)=>setSearch(e.target.value)}/>

    <select onChange={handled}>
        <option value="">All</option>
        {us.map((e,i)=>(
            <option  value={e} key={i}>{e}</option>
        ))}
    </select>


    <select onChange={handler}>
        <option value="">All</option>
        <option value="Above1000">Above 1000</option>
        <option value="Above2000">Above 2000</option>
        <option value="Below 1000">Below 1000</option>
        <option value="Below2000">Below 2000</option>
        <option value="between 2000 to 3000">between 2000 to 3000</option>

    </select>

    <select onChange={handlet}>
        <option value="">All</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
    </select>


    <button onClick={Rest}>Rest</button>



    <h3>product count : {copy.length}</h3>






    {copy.length==0?<p>not data</p>:copy.map((e)=>(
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

export default Task4