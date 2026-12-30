import {useState,useEffect} from 'react';
function Task(props){
     const[loggedIn,setIsloggedin]=useState(false);
     const[count,setCount]=useState(0);
     function toggle(){
       setIsloggedin(!loggedIn);
     }
     let txt;
     let cont;
     if(loggedIn){
        txt="logout";
        cont=`welcome ${props.name}`;
        // setCount(count+1)
     }
     else{
        txt='login';
        cont='login to access'
     }
     return(
        <>
        <p>{cont}</p>
        <button onClick={toggle}>{txt}</button>
        </>
     )
}
export default Task;