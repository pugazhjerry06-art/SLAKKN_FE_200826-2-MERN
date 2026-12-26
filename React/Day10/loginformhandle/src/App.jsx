// import { useState } from "react"



// const App = () => {

//   const[formdata,setFormdata]=useState({username:"",useremail:"",userage:""});
//   const[arr,setArr]=useState([]);
//   const[edit,setEdit]=useState(null)


//   const handleinput=(e)=>{

    

//     const copy={...formdata,[e.target.name]:e.target.value}
//     setFormdata(copy)

//   }
  

//   const handlesubmit=(e)=>{

//     e.preventDefault()

//     const obj = {id:Date.now(),username:formdata.username,useremail:formdata.useremail,userage:formdata.userage}

//     setArr((p)=>[...p,obj])
    
//     setFormdata({username:"",useremail:"",userage:""})

//   }

//   const handleupdate = (e) =>{

//     e.preventDefault()

//     setArr((p)=>[...p].map((e)=>e.id==edit?{...e,...formdata}:e))

//     setFormdata({userage:"",useremail:"",username:""})

//     setEdit(null)


//   }


//   const handleedit = (user) =>{

//     setFormdata(user)
//     setEdit(user.id)
    
//   }


//   const handledelete= (userid) =>{

//     setArr((p)=>[...p].filter((e)=>e.id!==userid))
    
//   }





//   return (
//     <>

//     <form>
//       <label>Name:</label>
//       <input type="text" name="username" placeholder="Enter A Name" onChange={handleinput} value={formdata.username} />

//       <label>Email:</label>
//       <input type="text" name="useremail" placeholder="Enter A Email" onChange={handleinput} value={formdata.useremail} />

//       <label>Age:</label>
//       <input type="text" name="userage" placeholder="Enter A Age" onChange={handleinput} value={formdata.userage} />


//       {edit==null?<button onClick={handlesubmit}>submit</button>:<button onClick={handleupdate}>update</button>}

//     </form>


//     {arr.map((e)=>(
//       <div key={e.id}>
//         <p>{e.username}</p>
//         <p>{e.useremail}</p>
//         <p>{e.userage}</p>

//         <button onClick={()=>handleedit(e)}>edit</button>
//         <button  onClick={()=>handledelete(e.id)}>delete</button>
//       </div>
//     ))}
    
//     </>
//   )
// }

// export default App

