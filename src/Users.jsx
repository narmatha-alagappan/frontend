import { memo } from 'react';
import {Link} from 'react-router-dom';

const Users = () => {
  // const users=[{id:1,name:"nammi",email:"nammi@gmail.com",age:22},
  //   {id:2,name:"megala",email:"megala@gmail.com",age:26},
  //   {id:3,name:"vidhya",email:"vidhya@gmail.com",age:24}
  // ]
  return (
    
    <div>
      {/* {users.map((item,index)=>(
        <div key={index}>
          {item.name}
        <Link to={`/users/${item.id}`}>user</Link>
        </div>
      ))} */}
      <Link to='/users/2' state={{name:"user2",email:"user2@gmail.com"}}>single user</Link>
    </div>
    
  );
};

export default memo(Users);