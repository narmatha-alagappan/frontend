
import { useState, useEffect, useContext } from 'react';
import usercontext from './usecontext.js';
import { AiFillCrown, AiFillCloseCircle } from "react-icons/ai";
import axios from 'axios';

const Welcome = () => {
    const [title,setTitle]=useState('');
    const[body,setBody]=useState('');
    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
            const response=await axios.post('https://jsonplaceholder.typicode.com/posts',{
                title:title,
                body:body
            })
            console.log(response)
            if(!title || !body){
                alert('missing fields')
            }
            else{
                alert('created successfully')
            }
        }
        catch(err){
            console.log(err);
        }
    }
    const data = useContext(usercontext);

    // const [users, setUsers] = useState([]);

    // useEffect(() => {

    //     const fetchdata = async () => {
    //         try {
    //             const response = await axios.get(
    //                 "https://jsonplaceholder.typicode.com/posts"
    //             );

    //             console.log(response.data);
    //             setUsers(response.data);

    //         } catch (err) {
    //             console.log(err);
    //         }
    //     };

    //     fetchdata();

    // }, []);

    return (
        <>
            <h1>{data}</h1>

            <AiFillCrown />
            <AiFillCloseCircle />
{/* 
            {users.map((item) => (
                <div key={item.id}>
                    <h3>{item.id}</h3>
                    <p>{item.title}</p>
                </div>
                
            ))} */}
            <form onSubmit={handleSubmit}>
                <input type='text' placeholder="enter title" name='title' onChange={(e)=>setTitle(e.target.value)} value={title}/>
                <input type='text' placeholder="enter body" name='body' onChange={(e)=>setBody(e.target.value)} value={body}/>
                <button type='submit'>submit</button>

                    
            </form>
        </>
    );
};

export default Welcome;
