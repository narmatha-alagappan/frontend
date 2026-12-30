import logo from './logo.svg';
import './App.css';
import React from 'react';
import Sample from './sample.jsx';
import Task from './Task.jsx'
import {Routes,Route} from 'react-router-dom';
import Home from './Home.jsx';
import Users from './Users.jsx';
import Welcome from './Welcome.jsx';
import Userdetails from './Userdetails.jsx';
import Usercontext from './usecontext.js'
// class Basic extends React.Component{
//   render(){
//     return(
//       <h1>This is a class component</h1>
//     )
//   }
// }
// export default Basic;


// function App(){
//   return (
//     <>
//     <h1>This is functional component</h1>
//     <h1>This is functional component</h1>

//     </>
//   )
// }

// export default App;


// function App(){
//   function handleclick(){
//     alert("Hello react");
//   }
//   return(
//     <button onClick={handleclick}>Click this</button>
//   )
// }

// export default App;

function App(){
  const data="usercontext data";
  return(
    <>
    {/* <Sample name="Narmatha" email="narmatha@gmail.com" age={22}/> */}
    {/* <Sample/> */}
    {/* <Task name="Narmatha" /> */}
    <Usercontext.Provider value={data}>
    <Routes>
      <Route path="/" element={<Welcome/>}></Route>
      <Route path="/home" element={<Home/>}></Route>
      <Route path="/users" element={<Users/>}></Route>
      <Route path="/users/2" element={<Userdetails/>}></Route>

    </Routes>
    </Usercontext.Provider>
    </>
  )
}

export default App;