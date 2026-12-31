import { memo } from 'react';
import {Link,useParams} from 'react-router-dom';
import {useLocation} from 'react-router-dom';
const Userdetails = () => {
    const {id}=useParams();
     const users=[{id:1,name:"nammi",email:"nammi@gmail.com",age:22},
    {id:2,name:"megala",email:"megala@gmail.com",age:26},
    {id:3,name:"vidhya",email:"vidhya@gmail.com",age:24}
  ]
  // const user=users.find((item)=>(item.id===Number(id)));
  const location=useLocation();
  return (
    <>
    <div>
      <h2>Userdetails</h2>
      {/* <h2>{id}</h2>
      <div>{user.email}</div>
      <div>{user.name}</div>
      <div>{user.age}</div> */}
      <h1>{location.pathname}</h1>
    <h1>{location.state.name}</h1>
    <h1>{location.state.email}</h1>
    </div>
    
    <Link to={'/users'}>back</Link>
    </>
  );
};

export default memo(Userdetails);