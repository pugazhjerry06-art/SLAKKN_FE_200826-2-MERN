// import { useState } from "react"



// const Formhandle = () => {

//   const [texted,setTexted]=useState("")
//   const [input,setInput]=useState([])
//   const [edit,setEdit]=useState(null)

//   const text =(e)=>{

//     setTexted(e.target.value)

//   }

//   const submit=()=>{

//     const copy = [...input,texted]
//     setInput(copy)
//     setTexted("")

//   }
//   const updatedata =()=>{

//     setInput((p)=>[...p].map((e,i)=>i==edit?texted:e))

//     setTexted("")
//     setEdit(null)


//   }

//   const editid = (user,item)=>{

//     setTexted(user)
//     setEdit(item)

//   }


// const deleteid = (id) => {

//   const copy = input.filter((e,i) => i !== id);

//   setInput(copy);

// };

 

//   return (
//     <>
//       <div>
//         <input type="text" onChange={text} value={texted} />
//         {edit==null?<button onClick={submit}>adding</button>:<button onClick={updatedata}>update</button>}


//       </div>

//       <ul>
//         {input.map((e,i)=>(

//           <>
//           <li key={i}>{e}</li>


//         <button onClick={()=>{editid(e,i)}}>edit</button>
//         <button onClick={()=>{deleteid(i)}}>delete</button>

//         </>



//         ))}
       
//       </ul>


//     </>
//   )
// }

// export default Formhandle



import { useState } from "react";
const Formhandle = () => {
    const[data,setData]=useState({username:"",userage:"",useremail:""}); 
    const[input,setInput]=useState([]); // it is array braket [] and storage a data so we are using a array braket
   const [edit, setEdit] = useState(null);

    const changename = (e)=>{
        const datachange={...data,[e.target.name]:e.target.value}
        setData(datachange)
    }

    const handleSumbit = (e)=>{

        e.preventDefault();
         alert("Datas submit")

        setInput([...input,data])

        setData({username:"",userage:"",useremail:""})

    }

    const handleupdate =(e)=>{
             e.preventDefault()

     setInput((p)=>[...p].map((e,i)=>i==edit?{...e,...data}:e))

     alert("Datas Updated")

     setData({userage:"",useremail:"",username:""})

     setEdit(null)

    }

    const edita =(user,item)=>{

        setData(user) // why hear using setdata - > because we edit a from data so setData call means to the form input then edit and click to submit .
        setEdit(item) // 
    }

    const deletea=(id)=>{
        const copy = input.filter((e,i)=>i!==id)
        alert("Datas deletea")
       setInput(copy)
    }

  return (
    <>


        <form onSubmit={edit==null?handleSumbit:handleupdate}> 
            <input type="text" name="username" onChange={changename} value={data.username}/>
            <input type="text" name="userage" onChange={changename} value={data.userage}/>
            <input type="text" name="useremail" onChange={changename} value={data.useremail}/>
            <input type="submit" value={edit==null?"Adding":"Update"} />
        </form>


        <div>
            {input.map((e,i)=>(
                <div key={i}>
                    <p>Name:{e.username}</p>
                    <p>Age:{e.userage}</p>
                    <p>Email:{e.useremail}</p>
                    <button onClick={()=>{edita(e,i)}}>edit</button>
                    <button onClick={()=>{deletea(i)}}>delete</button>
                </div>
            ))}
        </div>




  
    
    </>
  )
}

export default Formhandle
