import {useState,useEffect} from 'react';

// const Sample=(props)=>{
//     //  const[text,setText]=useState(' ')
//      const obj={
//         name:"Narmatha",
//         email:"nammi@gmail.com"
//      }
//      const arr=["Apple","Mango","Orange"]
//      const arr1=[
//         {
//         name:"Narmatha",
//         email:"nammi@gmail.com"    
//         },
//         {
//         name:"Manimegalai",
//         email:"mani@gmail.com"  
//         }
//      ]
//      return(
//         <>
//         {/* <h1>{props.name}</h1>
//         <h2>{props.email}</h2>
//         <h1>{props.age}</h1> */}
//         {obj.name}<br/>
//         {obj.email}
        
       

//         {arr.map((item,index)=>(
//             <div key={index}>
//                 {item}
//             </div>
//         ))}
//         {arr1.map((item,index)=>(
//             <div key={index}>
//                {item.name}
//                {item.email}
//             </div>
//         ))

//         }
//         </>
//      );
// };

// export default Sample;
// const Sample=()=>{
//     const[loggedIn,setLoggedin]=useState(false);
//     function toggle(){
//         setLoggedin(!loggedIn);
//     }
//     let buttontext;
//     let content;
//     if(loggedIn){
//         buttontext='logout';
//         content="welcome"
//     }
//     else{
//        buttontext='login';
//        content="please login"
//     }
//     return(
//         <>
//         <p>{content}</p>
//         <button onClick={toggle}>{buttontext}</button>
//         </>
//     )
// }

// export default Sample;

function Sample(){
   const[count,setCount]=useState(0);
   const handleclick=()=>{
    setCount(count+1);
   }
   useEffect(()=>{
    console.log("count updated")
   },[count])
   return(
    <>
    <h1>{count}</h1>
    <button onClick={handleclick}>click</button>
    <button>Click</button>
    </>
   )
}


export default Sample;