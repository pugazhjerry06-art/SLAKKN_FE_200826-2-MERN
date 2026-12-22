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













