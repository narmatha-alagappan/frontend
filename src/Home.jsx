import { memo } from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {useState} from 'react';
import {useContext} from 'react';
// import Usercontext from './usecontext';
const Home = () => {
    const[email,setEmail]=useState('');
    const navigate=useNavigate();
    const[password,setPassword]=useState('');
    function handlelogin(){
        if(email==='nammi@gmail.com' && password==='nammi@123'){
            navigate('/users')
        }
        else{
            alert("invalid credentials")
        }
    }
    const handlechange=(e)=>{
        setEmail(e.target.value);
    }
    const handlechange1=(e)=>{
        setPassword(e.target.value);
    }
   const data=useContext(Usercontext)
  return (
    <div>
      <h2>Home</h2>
      <input type="email" placeholder="enter email" onChange={handlechange}/>
      <input type="password" placeholder="enter password" onChange={handlechange1}/>
      <button onClick={handlelogin}>Login</button>
      <Link to="/users">Users</Link>
      <h1>{data}</h1>
    </div>
  );
};

export default memo(Home );