import { useState } from "react"


const Task2 = () => {
  const [data,setData]=useState({username:"",userage:"",useremail:""})
  const [arr,setarr]=useState([])
  const [edit,setEdit]=useState(null)
  

  const handlechange = (e)=>{

    const copy = {...data , [e.target.name]:e.target.value}

    setData(copy)


  }

  const handleclick = ()=>{

    

    const obj = {id:Date.now(),username:data.username,userage:data.userage,useremail:data.useremail}


    setarr((p)=>[...p,obj])


    setData({username:"",userage:"",useremail:""})


    
  }

   const handleupdate = ()=>{

    const copy = [...arr]  // y - the data in arr so we [] arr brackets

    const datad=copy.map((e)=>e.id==edit?{...e,...data}:e)

    setarr(datad)

    setData({username:"",userage:"",useremail:""})

    setEdit(null)  
  }
    const deleted = (userid)=>{

      const copy = [...arr]

      const apple=copy.filter((e)=>e.id!==userid)

      setarr(apple) 
    }

      const edite = (usere)=>{

        setData(usere)
        setEdit(usere.id)



    
    }





  return (

    <>
    <input type="text" name="username" onChange={handlechange} value={data.username}/>
    <input type="text" name="userage" onChange={handlechange} value={data.userage}/>
    <input type="text" name="useremail" onChange={handlechange} value={data.useremail}/>
    {edit==null?<button onClick={handleclick}>submit</button>:<button onClick={handleupdate}>update</button>}


    {arr.length==0?<p>empty</p>:arr.map((e,i)=>(
        <div key={i}>

            <p>{e.username}</p>
            <p>{e.userage}</p>
            <p>{e.useremail}</p>

            <button onClick={()=>edite(e,i)}>Edit</button>
            <button onClick={()=>deleted(e.id)}>Delete</button>

        </div>
    ))}






    </>
    
  )
}

export default Task2